import type {Metadata} from 'next';
import './globals.css';
import { AuthProvider } from '@/context/auth-context';
import { AuthGuard } from '@/components/auth-guard';
import { Navbar } from '@/components/navbar';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Deepfake Sentinel | AI Detection Platform',
  description: 'Advanced AI-powered deepfake detection for security and verification professionals.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-slate-950 text-slate-100 grid-bg">
        <FirebaseClientProvider>
          <AuthProvider>
            <AuthGuard>
              <div className="relative flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 container mx-auto px-4 py-8">
                  {children}
                </main>
                <footer className="py-8 border-t border-cyan-500/10">
                  <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      SYSTEM_LINK_SECURE // ENCRYPTION: AES-256
                    </div>
                    <div>&copy; {new Date().getFullYear()} DEEPFAKE SENTINEL // AI VERIFICATION DIV.</div>
                  </div>
                </footer>
              </div>
              <Toaster />
            </AuthGuard>
          </AuthProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
