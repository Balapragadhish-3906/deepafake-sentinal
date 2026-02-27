
"use client";

import Link from "next/link";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Shield, LayoutDashboard, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-slate-950/80 backdrop-blur-md border-cyan-500/20">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Shield className="h-8 w-8 text-cyan-400 cyan-text-glow transition-transform group-hover:scale-110" />
          <span className="font-headline font-bold text-xl tracking-tighter hidden sm:inline-block uppercase">
            Deepfake<span className="text-cyan-400">Sentinel</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {user ? (
            <>
              <Link 
                href="/dashboard" 
                className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-colors hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <div className="h-6 w-px bg-cyan-500/20 hidden md:block" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full border border-cyan-500/30 p-0 overflow-hidden hover:border-cyan-400 transition-all">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.photoURL || ""} alt={user.displayName || "User"} />
                      <AvatarFallback className="bg-slate-900 text-cyan-400 font-mono">
                        {user.email?.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 mt-2 bg-slate-900 border-cyan-500/30 text-slate-100">
                  <DropdownMenuLabel className="font-mono">
                    <div className="flex flex-col space-y-1">
                      <p className="text-xs text-cyan-400 uppercase tracking-tighter">Verified Analyst</p>
                      <p className="text-sm font-bold truncate">{user.displayName || user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-cyan-500/10" />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer font-mono text-xs w-full flex items-center">
                      <LayoutDashboard className="mr-2 h-4 w-4 text-cyan-400" />
                      DASHBOARD
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive font-mono text-xs focus:bg-destructive/10 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    DISCONNECT_LINK
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Link href="/login">
              <Button size="sm" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono tracking-tighter rounded-full px-6">
                ESTABLISH_LINK
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
