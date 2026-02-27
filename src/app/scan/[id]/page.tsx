"use client";

import { useParams, useRouter } from "next/navigation";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, deleteDoc } from "firebase/firestore";
import { storage } from "@/lib/firebase";
import { ref, getDownloadURL } from "firebase/storage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, 
  ShieldCheck, 
  ArrowLeft, 
  Terminal, 
  Download, 
  Trash2, 
  Activity, 
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { useState } from "react";

export default function ScanDetailPage() {
  const { id } = useParams();
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);

  // Memoize the doc reference to prevent hydration mismatches
  const scanRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, "scans", id as string);
  }, [firestore, id]);

  const { data: scan, isLoading, error } = useDoc(scanRef);

  const handleDelete = async () => {
    if (!firestore || !id || !confirm("CRITICAL_ACTION: Permanently delete this scan telemetry?")) return;
    try {
      await deleteDoc(doc(firestore, "scans", id as string));
      toast({ title: "Record Deleted", description: "Telemetry erased from secure buffer." });
      router.push("/dashboard");
    } catch (e) {
      toast({ variant: "destructive", title: "Action Failed", description: "Insufficient permissions to delete this record." });
    }
  };

  const handleDownload = async () => {
    if (!scan?.filePath) {
      toast({ variant: "destructive", title: "Resource Unavailable", description: "Media path not found in metadata." });
      return;
    }
    
    setIsDownloading(true);
    try {
      const url = await getDownloadURL(ref(storage, scan.filePath));
      window.open(url, '_blank');
      toast({ title: "Resource Linked", description: "Redirecting to encrypted media stream." });
    } catch (e) {
      toast({ variant: "destructive", title: "Link Failed", description: "Could not retrieve media from storage." });
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <Terminal className="h-10 w-10 text-cyan-400 animate-spin" />
        <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-widest">Retrieving_Result_Packet...</p>
      </div>
    );
  }

  // Ownership check
  if (error || !scan || (user && scan.userId !== user.uid)) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center space-y-6">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
        <div className="space-y-2">
          <h2 className="text-2xl font-black uppercase tracking-tight">Access Denied</h2>
          <p className="text-slate-500 font-mono text-xs uppercase">The requested telemetry record is restricted or has been moved.</p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="border-cyan-500/20 text-cyan-400 font-mono text-[10px] uppercase">
            Return_to_Command_Center
          </Button>
        </Link>
      </div>
    );
  }

  const isDeepfake = scan.result === "Likely Deepfake";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-mono text-[10px] uppercase tracking-widest">
        <ArrowLeft className="h-3 w-3" />
        Back_to_Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className={`border-2 cyber-glass overflow-hidden ${isDeepfake ? "border-destructive/40" : "border-emerald-500/40"}`}>
            <div className={`h-1.5 w-full ${isDeepfake ? "bg-destructive" : "bg-emerald-500"}`} />
            <CardHeader className="text-center pb-8 pt-10">
              <div className="mx-auto mb-6 bg-slate-950 p-6 rounded-full border border-slate-800 w-fit relative">
                {isDeepfake ? 
                  <ShieldAlert className="h-16 w-16 text-destructive animate-pulse" /> : 
                  <ShieldCheck className="h-16 w-16 text-emerald-400" />
                }
              </div>
              <Badge variant={isDeepfake ? "destructive" : "secondary"} className={`mb-4 h-6 px-4 font-mono font-bold uppercase tracking-widest ${!isDeepfake && "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"}`}>
                {isDeepfake ? "DEEPFAKE_DETECTED" : "SIGNATURE_AUTHENTIC"}
              </Badge>
              <CardTitle className="text-3xl font-black uppercase tracking-tighter">
                {scan.result}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 px-10 pb-10">
              <div className="grid grid-cols-2 gap-8 text-center bg-slate-950/50 rounded-2xl p-6 border border-slate-800">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-mono uppercase">Confidence</p>
                  <p className={`text-4xl font-black ${isDeepfake ? "text-destructive" : "text-emerald-400"}`}>
                    {scan.confidence}%
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-mono uppercase">Model_Ver</p>
                  <p className="text-4xl font-black text-slate-100 uppercase">
                    {scan.modelVersion}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-mono font-bold uppercase text-cyan-400 flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Neural_Inspection_Notes
                </h4>
                <div className="bg-slate-950/80 rounded-xl border border-slate-900 p-5">
                  <p className="text-xs text-slate-400 leading-relaxed font-mono italic">
                    {scan.notes || "Source verified. No synthetic markers identified in the neural buffer."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="cyber-glass border-cyan-500/20">
            <CardHeader className="pb-4 border-b border-cyan-500/10">
              <CardTitle className="text-sm font-mono font-bold uppercase flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan-400" />
                Telemetry_Metadata
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Hash_ID</span>
                  <span className="text-[10px] font-mono font-bold text-cyan-400">{scan.hashId?.substring(0, 12) || id?.toString().substring(0, 12)}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Media_Type</span>
                  <span className="text-[10px] font-mono font-bold text-slate-300 uppercase">{scan.mediaType}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Timestamp</span>
                  <span className="text-[10px] font-mono font-bold text-slate-300 uppercase">
                    {scan.createdAt ? format(scan.createdAt.toDate(), "yy-MM-dd HH:mm") : "PENDING"}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Button 
                  onClick={handleDownload}
                  disabled={isDownloading || !scan.filePath}
                  className="w-full bg-slate-950 border border-cyan-500/40 hover:bg-cyan-500/10 text-cyan-400 font-mono text-[10px] h-10 uppercase font-bold"
                >
                  <Download className="mr-2 h-3 w-3" />
                  Fetch_Payload
                </Button>
                <Button 
                  onClick={handleDelete}
                  variant="ghost"
                  className="w-full text-destructive hover:bg-destructive/10 font-mono text-[10px] h-10 uppercase"
                >
                  <Trash2 className="mr-2 h-3 w-3" />
                  Erase_Telemetry
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}