'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function DashboardError({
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
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
      <div className="p-4 bg-destructive/10 rounded-full">
        <AlertCircle className="h-12 w-12 text-destructive" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-black uppercase tracking-tight">System Exception</h2>
        <p className="text-slate-500 font-mono text-xs max-w-md">
          A client-side error occurred while rendering the dashboard buffer. 
          Error Digest: {error.digest || 'UNKNOWN_SIG'}
        </p>
      </div>
      <Button 
        onClick={() => reset()}
        className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold uppercase"
      >
        <RefreshCw className="mr-2 h-4 w-4" />
        Reload_Interface
      </Button>
    </div>
  );
}