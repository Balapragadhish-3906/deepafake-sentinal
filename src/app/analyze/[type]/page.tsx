"use client";

import { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUser, useFirestore } from "@/firebase";
import { analyzeUploadedMedia } from "@/ai/flows/analyze-uploaded-media-for-deepfake";
import { storage } from "@/lib/firebase";
import { uploadMediaFile } from "@/firebase/storage-upload";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileCheck, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Music as MusicIcon, 
  ArrowLeft,
  X,
  Terminal,
  Cpu,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

type ScanType = "image" | "video" | "audio";

export default function AnalyzePage() {
  const params = useParams();
  const type = params.type as ScanType;
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<{ code: string; message: string; bucket: string; path: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startAnalysis = async () => {
    if (!file || !user || !firestore) return;

    setIsScanning(true);
    setUploadProgress(0);
    setUploadError(null);

    try {
      // 1. Upload to Firebase Storage using shared helper
      const uploadResult = await uploadMediaFile({
        file,
        uid: user.uid,
        mediaType: type,
        onProgress: (p) => setUploadProgress(p * 0.4) // 0% to 40%
      });

      // 2. Convert to Base64 for Genkit Flow
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      const base64Data = await base64Promise;
      setUploadProgress(60);

      // 3. Execute AI Analysis
      const analysisResult = await analyzeUploadedMedia({
        mediaDataUri: base64Data,
        mediaType: type
      });
      setUploadProgress(80);

      const riskLevel = analysisResult.isDeepfake ? (analysisResult.confidence > 80 ? "HIGH" : "MEDIUM") : (analysisResult.confidence < 20 ? "LOW" : "MEDIUM");
      const technicalSummary = analysisResult.isDeepfake 
        ? 'Temporal/spatial anomalies detected in neural structure.' 
        : 'Source verified. No synthetic markers identified.';

      const hashId = Math.random().toString(36).substring(7).toUpperCase();

      // 4. Save Private Scan Record
      const scanDoc = await addDoc(collection(firestore, "scans"), {
        userId: user.uid,
        createdAt: serverTimestamp(),
        scanDate: new Date().toISOString(),
        mediaType: type,
        riskScore: Math.round(analysisResult.confidence),
        riskLevel: riskLevel,
        confidence: Math.round(analysisResult.confidence),
        hashId: hashId,
        status: "COMPLETED",
        modelVersion: "v4.2.0",
        filePath: uploadResult.fullPath,
        mediaUrl: uploadResult.downloadURL,
        result: analysisResult.isDeepfake ? "Likely Deepfake" : "Likely Real",
        notes: technicalSummary
      });

      // 5. Log Anonymized Global Incident
      await addDoc(collection(firestore, "incidents"), {
        incidentId: "DF-" + hashId,
        mediaType: type,
        riskLevel: riskLevel,
        confidence: Math.round(analysisResult.confidence),
        detectedAt: new Date().toISOString(),
        status: analysisResult.isDeepfake ? "Detected" : "Resolved",
        summary: technicalSummary,
        modelVersion: "v4.2.0"
      });
      
      setUploadProgress(100);
      toast({ title: "Analysis Complete", description: "Detection packet finalized and vaulted." });
      router.push(`/scan/${scanDoc.id}`);
    } catch (error: any) {
      console.error(error);
      setUploadError({
        code: error.code || 'unknown',
        message: error.message || 'An error occurred during upload',
        bucket: storage.app.options.storageBucket || 'unknown',
        path: `uploads/${user.uid}/${type}/...`
      });
      toast({ variant: "destructive", title: "Analysis Failed", description: error.message || "Terminal error in neural buffer." });
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUploadError(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-mono text-[10px] uppercase tracking-widest">
        <ArrowLeft className="h-3 w-3" />
        Abort_Procedure
      </Link>

      <Card className="border-cyan-500/20 bg-slate-900/60 cyber-glass overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-cyan-500 to-slate-900" />
        <CardHeader>
          <div className="flex items-center gap-2 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-2">
            <Cpu className="h-3 w-3" />
            Neural_Analysis_Unit
          </div>
          <CardTitle className="capitalize text-3xl font-black uppercase">{type} Detection</CardTitle>
          <CardDescription className="text-slate-500 font-mono text-[10px] uppercase">Upload media payload for deepfake artifact detection.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!file ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-cyan-500/10 rounded-2xl p-20 flex flex-col items-center justify-center gap-6 transition-all group hover:border-cyan-400/40 hover:bg-cyan-500/5 cursor-pointer"
            >
              <div className="p-6 bg-slate-950 rounded-2xl border border-cyan-500/20 group-hover:scale-110 transition-transform">
                {type === 'image' && <ImageIcon className="h-10 w-10 text-cyan-400" />}
                {type === 'video' && <VideoIcon className="h-10 w-10 text-emerald-400" />}
                {type === 'audio' && <MusicIcon className="h-10 w-10 text-cyan-400" />}
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-bold uppercase font-mono">Select_Payload</p>
                <p className="text-[10px] text-slate-600 uppercase font-mono tracking-widest">Supports: MP4, WAV, JPG, PNG</p>
              </div>
            </div>
          ) : (
            <div className="border border-cyan-500/20 rounded-2xl p-6 bg-slate-950/80 space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <FileCheck className="h-6 w-6 text-cyan-400" />
                  <div>
                    <p className="text-xs font-bold font-mono truncate max-w-[200px]">{file.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
                {!isScanning && (
                  <Button variant="ghost" size="icon" onClick={() => setFile(null)} className="text-slate-500 hover:text-destructive">
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {isScanning && (
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-mono font-bold tracking-widest">
                    <span className="text-cyan-400 animate-pulse uppercase">Neural_Processing...</span>
                    <span className="text-slate-400">{Math.round(uploadProgress)}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-1 bg-slate-900" />
                </div>
              )}

              {uploadError && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl space-y-2 font-mono text-[10px] uppercase">
                  <p className="text-destructive font-bold flex items-center gap-2">
                    <AlertCircle className="h-3 w-3" />
                    Storage_Link_Failure
                  </p>
                  <div className="grid grid-cols-1 gap-1 text-slate-400">
                    <p><span className="text-slate-500">CODE:</span> {uploadError.code}</p>
                    <p><span className="text-slate-500">MSG:</span> {uploadError.message}</p>
                    <p><span className="text-slate-500">BUCKET:</span> {uploadError.bucket}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileChange} 
          />
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black uppercase font-mono tracking-[0.2em] h-14" 
            disabled={!file || isScanning} 
            onClick={startAnalysis}
          >
            {isScanning ? <Terminal className="h-5 w-5 animate-spin mr-2" /> : "Initiate Scan"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
