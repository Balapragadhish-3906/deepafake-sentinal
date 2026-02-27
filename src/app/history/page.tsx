
"use client";

import { useState } from "react";
import { useUser } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileSearch, 
  Terminal,
  Activity,
  ShieldOff
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// SAFE_MODE: Set to true to disable all Firebase data operations
const SAFE_MODE = true;

export default function HistoryPage() {
  const { user, isUserLoading } = useUser();
  const [loading] = useState(false);

  if (isUserLoading || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <Activity className="h-12 w-12 text-cyan-400 animate-spin" />
        <p className="text-cyan-400 font-mono font-bold text-xs uppercase tracking-[0.3em] animate-pulse">Retreiving_Analysis_History...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-l-4 border-cyan-500 pl-6 py-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-[0.2em] mb-1">
             <Terminal className="h-3 w-3" />
             History Access
          </div>
          <h1 className="text-4xl font-headline font-black uppercase tracking-tight text-slate-100 flex items-center gap-4">
            Analysis <span className="text-cyan-400">History</span>
          </h1>
          <p className="text-slate-500 font-mono text-sm font-light">Comprehensive record of all digital analysis procedures.</p>
        </div>
        <div className="bg-slate-950 border border-cyan-500/30 px-6 py-3 rounded-xl cyber-glass font-mono text-xs flex items-center gap-3">
          <Activity className="h-4 w-4 text-cyan-400" />
          <span className="text-slate-500">Total_Scans:</span>
          <span className="text-cyan-400 font-bold">--</span>
        </div>
      </div>

      {SAFE_MODE && (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
          <ShieldOff className="h-4 w-4" />
          <AlertTitle className="font-mono text-xs uppercase font-bold tracking-widest">History_Access_Restricted</AlertTitle>
          <AlertDescription className="font-mono text-[10px] uppercase leading-relaxed">
            Analysis history logs are temporarily offline while backend services undergo security maintenance.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col items-center justify-center py-32 bg-slate-900/40 rounded-3xl border border-cyan-500/10 cyber-glass">
        <div className="p-8 bg-slate-950/50 rounded-full border border-slate-900 mb-6">
          <FileSearch className="h-16 w-16 text-slate-700" />
        </div>
        <h3 className="text-2xl font-headline font-bold uppercase tracking-tight mb-2">Link Offline</h3>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">System in SAFE_MODE. Telemetry unavailable.</p>
      </div>
    </div>
  );
}
