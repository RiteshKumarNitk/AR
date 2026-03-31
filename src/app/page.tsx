import Link from "next/link";
import { Camera, Sparkles, Box, Smartphone } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden">
      <div className="z-10 text-center max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass border-blue-500/30 text-blue-400 text-sm font-medium animate-bounce">
          <Sparkles className="w-4 h-4" />
          Next-Gen 3D Capture
        </div>
        
        <h1 className="text-6xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
          Capture Every <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">Dish in 3D</span>
        </h1>
        
        <p className="text-lg text-slate-400 mb-10 leading-relaxed">
          The ultimate photogrammetry platform for culinary creators. Turn photos into high-fidelity 3D models ready for AR menus & social sharing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/capture"
            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 transition-transform"
          >
            <Camera className="w-6 h-6" />
            Start Capture
            <div className="absolute inset-0 rounded-2xl bg-white blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
          </Link>

          <button className="flex items-center gap-3 px-8 py-4 rounded-2xl glass border-white/10 text-white font-medium hover:bg-white/5 transition-colors">
            <Smartphone className="w-5 h-5" />
            Open Flutter App
          </button>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-blue-500/30 blur-[120px] rounded-full animate-blob" />
          <div className="absolute inset-0 bg-purple-500/20 blur-[120px] rounded-full animate-blob animation-delay-2000 translate-x-20" />
      </div>
    </main>
  );
}
