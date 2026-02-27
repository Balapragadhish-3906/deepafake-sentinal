"use client";

import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Mail, Lock, Terminal, Fingerprint } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const returnUrl = searchParams.get("returnUrl") || "/dashboard";

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Account Created", description: "User enrolled in the Sentinel network." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Access Granted", description: "Session link established." });
      }
      router.push(returnUrl);
    } catch (error: any) {
      toast({ variant: "destructive", title: "Authentication Failed", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Access Granted", description: "External credentials verified." });
      router.push(returnUrl);
    } catch (error: any) {
      toast({ variant: "destructive", title: "Authentication Failed", description: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[75vh] px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full -z-10" />
      
      <Card className="w-full max-w-md border-cyan-500/20 bg-slate-900/60 backdrop-blur-xl cyber-glass">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto bg-slate-950 p-4 rounded-2xl border border-cyan-500/30 w-fit relative group">
            <ShieldCheck className="h-10 w-10 text-cyan-400 cyan-text-glow group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-3xl font-headline font-black uppercase tracking-tighter">Portal_Access</CardTitle>
            <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
              {isRegistering ? "Create New User Account" : "Establish Secure Uplink"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailAuth} className="space-y-5">
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-500/50" />
                <Input
                  type="email"
                  placeholder="user_id@sentinel.net"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-slate-950/50 border-cyan-500/20 focus:border-cyan-400 transition-all font-mono text-sm h-12"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-500/50" />
                <Input
                  type="password"
                  placeholder="security_credential"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-slate-950/50 border-cyan-500/20 focus:border-cyan-400 transition-all font-mono text-sm h-12"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black uppercase font-mono tracking-widest h-12 cyber-glow-primary transition-all active:scale-[0.98]" disabled={isLoading}>
              {isLoading ? (
                <Terminal className="h-5 w-5 animate-spin" />
              ) : (
                isRegistering ? "REGISTER_ACCOUNT" : "INITIATE_AUTH"
              )}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-cyan-500/10" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-mono tracking-widest">
              <span className="bg-[#050810] px-4 text-slate-500">Cross_Verification</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full border-cyan-500/20 bg-slate-950/50 hover:bg-cyan-500/10 text-cyan-400 font-mono font-bold uppercase text-xs h-12" 
            onClick={handleGoogleAuth}
            disabled={isLoading}
          >
            <svg className="mr-3 h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google_Gateway
          </Button>
        </CardContent>
        <CardFooter className="justify-center border-t border-cyan-500/10 py-4">
          <Button variant="link" className="text-cyan-400 font-mono text-[10px] uppercase tracking-widest hover:cyan-text-glow" onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? "Existing_User?_Login" : "Need_Credentials?_Enroll"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}