"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, BarChart3, Lock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center text-center px-4">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-secondary/50 bg-secondary/10 px-3 py-1 text-sm text-secondary cyan-glow mb-4">
            <Zap className="mr-2 h-4 w-4" />
            Advanced AI Detection
          </div>
          <h1 className="text-4xl font-headline font-bold tracking-tight text-cyan-400">
            Detect and Analyze <span className="text-primary italic">Deepfakes</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl font-light">
            Deepfake Sentinel uses state-of-the-art AI models to verify images, video, and audio for digital authenticity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <Link href="/login">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-8 py-3">
                Access Portal
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-secondary text-secondary hover:bg-secondary/10">
              Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl py-12">
        {[
          {
            icon: <ShieldCheck className="h-10 w-10 text-secondary" />,
            title: "Instant Verification",
            description: "Real-time analysis of digital signatures and GAN artifacts in uploaded media."
          },
          {
            icon: <BarChart3 className="h-10 w-10 text-secondary" />,
            title: "Confidence Scoring",
            description: "Deep learning models provide granular confidence percentages for analysis reports."
          },
          {
            icon: <Lock className="h-10 w-10 text-secondary" />,
            title: "Secure History",
            description: "End-to-end encrypted storage of all your previous scans and detections."
          }
        ].map((feature, i) => (
          <div key={i} className="p-8 rounded-2xl border border-primary/10 bg-card/30 cyber-border transition-all hover:-translate-y-2">
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-muted-foreground font-light">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}