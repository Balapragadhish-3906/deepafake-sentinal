'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ScanError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 text-center">
      <div className="p-6 bg-destructive/10 rounded-full border border-destructive/20">
        <AlertCircle className="h-16 w-16 text-destructive" />
      </div>
      <div className="space-y-3">
        <h2 className="text-3xl font-black uppercase tracking-tight">Detection Fault</h2>
        <p className="text-slate-500 font-mono text-xs max-w-lg mx-auto">
          The analysis pipeline encountered a terminal exception. This may be due to an unsupported media format 
          or an interruption in the neural processing buffer.
        </p>
      </div>
      <div className="flex gap-4">
        <Button 
          onClick={() => reset()}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold uppercase h-12 px-8"
        >
          Retry_Analysis
        </Button>
        <Link href="/dashboard">
          <Button variant="outline" className="border-slate-800 text-slate-500 font-mono text-xs h-12">
            <ArrowLeft className="mr-2 h-4 w-4" />
            ABORT_AND_RETURN
          </Button>
        </Link>
      </div>
    </div>
  );
}