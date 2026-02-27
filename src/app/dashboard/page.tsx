
"use client";

import { useUser } from "@/firebase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Music as MusicIcon, 
  Activity, 
  Cpu, 
  ShieldAlert, 
  ShieldCheck, 
  BarChart3, 
  FileSearch, 
  History,
  RefreshCw,
  XCircle,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import React, { useState, useMemo, useEffect } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// SAFE_MODE: Set to true to disable all Firebase data operations
const SAFE_MODE = true;

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSyncTelemetry = () => {
    toast({ 
      variant: "destructive", 
      title: "Sync Link Offline", 
      description: "Telemetry synchronization is temporarily paused for system maintenance." 
    });
  };

  const stats = useMemo(() => {
    return { total: "--", highRisk: "--", mediumRisk: "--", lowRisk: "--" };
  }, []);

  const chartData = useMemo(() => {
    return [{ name: "Link Offline", value: 1, color: "#1e293b" }];
  }, []);

  const StatusModule = ({ label, value, colorClass = "text-cyan-400", showPulse = false }: { label: string, value: string, colorClass?: string, showPulse?: boolean }) => (
    <div className="flex flex-col gap-1 px-6 py-4 border-r border-cyan-500/10 last:border-0 min-w-fit flex-1 justify-center">
      <span className="text-[8px] font-mono text-slate-500 uppercase tracking-[0.2em]">{label}</span>
      <div className="flex items-center gap-2">
        {showPulse && (
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
          </span>
        )}
        <span className={`text-[10px] font-mono font-black uppercase tracking-widest ${colorClass} truncate`}>
          {value}
        </span>
      </div>
    </div>
  );

  if (isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <Activity className="h-10 w-10 text-cyan-400 animate-spin" />
        <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-widest">Establishing_Secure_Link...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-6">
      {/* SAFE MODE BANNER */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <XCircle className="h-5 w-5 text-amber-500" />
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-500">
            SYSTEM_SAFE_MODE: Live data synchronization is currently paused while Firebase permissions are being fixed.
          </p>
        </div>
      </div>

      {/* SYSTEM STATUS TELEMETRY PANEL */}
      <div className="bg-slate-900/60 border border-cyan-500/20 rounded-xl cyber-glass flex flex-wrap items-center divide-x divide-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.05)]">
        <StatusModule label="AI_Detection_Engine" value="ONLINE" colorClass="text-emerald-400" showPulse />
        <StatusModule label="System_Integrity" value="100%" colorClass="text-cyan-400" />
        <StatusModule label="Threat_Monitor" value="ACTIVE" colorClass="text-emerald-400" showPulse />
        <StatusModule label="Secure_Channel" value="ENCRYPTED" colorClass="text-cyan-400" />
        <StatusModule label="Model_Version" value="v2.0" colorClass="text-slate-400" />
      </div>

      {/* SCAN LAUNCHER GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            type: "image",
            title: "Identify Image",
            description: "Detect synthetic artifacts in JPG, PNG, and WEBP payloads.",
            icon: <ImageIcon className="h-8 w-8 text-cyan-400" />,
            border: "border-cyan-500/20",
            buttonColor: "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
          },
          {
            type: "video",
            title: "Identify Video",
            description: "Analyze temporal coherence in MP4 and WebM video streams.",
            icon: <VideoIcon className="h-8 w-8 text-emerald-400" />,
            border: "border-emerald-500/20",
            buttonColor: "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
          },
          {
            type: "audio",
            title: "Identify Audio",
            description: "Verify vocoder fingerprints in MP3, WAV, and M4A audio data.",
            icon: <MusicIcon className="h-8 w-8 text-cyan-400" />,
            border: "border-cyan-500/20",
            buttonColor: "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
          }
        ].map((unit) => (
          <Card key={unit.type} className={`bg-slate-900/40 ${unit.border} cyber-glass group hover:border-cyan-400/40 transition-all`}>
            <CardHeader>
              <div className="mb-4 p-3 bg-slate-950 rounded-xl border border-white/5 w-fit group-hover:scale-110 transition-transform">
                {unit.icon}
              </div>
              <CardTitle className="text-xl font-black uppercase tracking-tight">{unit.title}</CardTitle>
              <CardDescription className="text-xs font-mono text-slate-500 leading-relaxed">
                {unit.description}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link href={`/analyze/${unit.type}`} className="w-full">
                <Button variant="ghost" className={`w-full font-mono text-[10px] font-bold uppercase tracking-[0.2em] border border-white/5 ${unit.buttonColor}`}>
                  Initiate_Scan
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-l-4 border-cyan-500 pl-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold tracking-[0.2em] uppercase">
            <Activity className="h-4 w-4" />
            SOC_COMMAND_CENTER
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tight text-slate-100">
            Analysis Dashboard
          </h1>
          <p className="text-slate-500 font-mono text-xs uppercase">
            SECURE_LINK: <span className="text-amber-500">SAFE_MODE</span> // OPERATOR: {user?.email?.split('@')[0]}
          </p>
        </div>
        <div className="flex gap-4">
          <Button 
            onClick={handleSyncTelemetry}
            variant="outline"
            className="border-cyan-500/20 text-cyan-400 font-mono font-bold uppercase text-[10px] h-11 px-6 hover:bg-cyan-500/5"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh_Telemetry
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-slate-900/40 border-cyan-500/10 cyber-glass md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-mono uppercase text-slate-500 tracking-widest flex items-center gap-2">
              <BarChart3 className="h-3 w-3" />
              Risk_Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[180px]">
            <div className="flex items-center justify-center h-full text-[10px] font-mono text-slate-600 uppercase">
              LINK_OFFLINE
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className="bg-slate-900/40 border-cyan-500/10 cyber-glass">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Total_Analyzed</p>
                  <p className="text-3xl font-black text-slate-100">{stats.total}</p>
                </div>
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <Cpu className="h-5 w-5 text-cyan-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/40 border-destructive/10 cyber-glass">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">High_Risk_Isolated</p>
                  <p className="text-3xl font-black text-destructive">{stats.highRisk}</p>
                </div>
                <div className="p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                  <ShieldAlert className="h-5 w-5 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/40 border-emerald-500/10 cyber-glass">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Clean_Verified</p>
                  <p className="text-3xl font-black text-emerald-400">{stats.lowRisk}</p>
                </div>
                <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="bg-slate-900/60 border-cyan-500/10 cyber-glass">
          <CardHeader className="border-b border-cyan-500/5 pb-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                   <History className="h-5 w-5 text-cyan-400" />
                   Private Scan Activity
                </CardTitle>
                <CardDescription className="text-[10px] font-mono uppercase text-slate-500">Secure internal telemetry logs (Owner-Only)</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-950/40">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-mono text-[10px] uppercase pl-6">Hash_ID</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase">Type</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase">Risk</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase">Detected</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={5} className="py-20 text-center">
                    <div className="space-y-4">
                      <p className="text-[10px] font-mono text-slate-600 uppercase">SAFE_MODE_ENABLED</p>
                      <p className="text-[10px] font-mono text-slate-500 uppercase">Live data feed temporarily paused for security updates.</p>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/60 border-cyan-500/10 cyber-glass">
          <CardHeader className="flex flex-row items-center justify-between border-b border-cyan-500/5 pb-6">
            <div className="space-y-1">
              <CardTitle className="text-xl font-black uppercase tracking-tight">Global Incident Feed</CardTitle>
              <CardDescription className="text-[10px] font-mono uppercase text-emerald-500">Privacy_Safe // Anonymized_Stream</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-950/40">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-mono text-[10px] uppercase pl-6">Incident_ID</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase">Detected</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase">Risk</TableHead>
                  <TableHead className="text-right pr-6"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center text-[10px] font-mono text-slate-600 uppercase">
                    NETWORK_FEED_RESTRICTED
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
