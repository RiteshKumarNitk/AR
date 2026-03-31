"use client";

import React, { useEffect, useState } from 'react';
import { Download, RefreshCw, Share2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCapture } from '@/context/CaptureContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';

// Declare custom element for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export default function ResultComponent() {
  const { jobId, setCapturedImages, setJobId } = useCapture();
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
    document.body.appendChild(script);

    fetchResult();
  }, []);

  const fetchResult = async () => {
    if (!jobId) return;
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      const res = await axios.get(`${backendUrl}/api/model/${jobId}`);
      setModelUrl(res.data.modelUrl);
    } catch (err) {
      console.error("Result fetch error:", err);
    }
  };

  const restart = () => {
    setCapturedImages([]);
    setJobId(null);
    router.push('/');
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6">
      <div className="w-full max-w-2xl bg-slate-900/40 rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="relative aspect-square">
          {modelUrl ? (
            <model-viewer
              src={modelUrl}
              alt="Generated 3D Model"
              auto-rotate
              camera-controls
              style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
              shadow-intensity="1"
              environment-image="neutral"
              exposure="1"
            />
          ) : (
            <div className="w-full h-full flex flex-center flex-col justify-center gap-4 text-slate-500">
               <Loader2 className="w-10 h-10 animate-spin mx-auto" />
               <p>Loading your masterpiece...</p>
            </div>
          )}
        </div>

        <div className="p-8">
           <h1 className="text-2xl font-bold mb-2">3D Capture Result</h1>
           <p className="text-slate-400 mb-8">Successfully generated your 3D model! You can now preview it in 360° or download the AR-ready GLB file.</p>

           <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => window.open(modelUrl || '', '_blank')}
                className="flex items-center justify-center gap-2 py-4 rounded-xl bg-primary hover:bg-primary/80 transition-colors font-bold"
              >
                <Download className="w-5 h-5" />
                Download GLB
              </button>
              <button 
                onClick={restart}
                className="flex items-center justify-center gap-2 py-4 rounded-xl glass hover:bg-white/10 transition-colors font-bold text-slate-300"
              >
                <RefreshCw className="w-5 h-5" />
                New Capture
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

const Loader2 = ({ className }: { className: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);
