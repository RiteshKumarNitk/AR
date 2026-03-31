"use client";

import React, { useEffect, useState } from 'react';
import { Loader2, Zap, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCapture } from '@/context/CaptureContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function ProcessingComponent() {
  const { jobId } = useCapture();
  const [status, setStatus] = useState('processing');
  const router = useRouter();

  useEffect(() => {
    if (!jobId) {
      router.push('/');
      return;
    }

    const interval = setInterval(async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
        const res = await axios.get(`${backendUrl}/api/status/${jobId}`);
        setStatus(res.data.status);
        
        if (res.data.status === 'completed') {
          clearInterval(interval);
          router.push('/result');
        } else if (res.data.status === 'failed') {
          clearInterval(interval);
          alert("Generation failed.");
        }
      } catch (err) {
        console.error("Status check error:", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [jobId, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md p-10 glass"
      >
        <div className="relative w-32 h-32 mx-auto mb-8">
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
             className="absolute inset-0 border-4 border-t-blue-500 border-r-purple-500 border-b-pink-500 border-l-transparent rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)]"
           />
           <div className="absolute inset-0 flex items-center justify-center">
             <Zap className="w-12 h-12 text-blue-400 fill-current animate-pulse" />
           </div>
        </div>

        <h1 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          Generating 3D Magic
        </h1>
        <p className="text-slate-400 mb-8">
          Our AI pipeline is currently converting your images into a textured 3D mesh. This typically takes 10-15 minutes.
        </p>

        <div className="space-y-4">
           {['Downscaling images', 'Running Photogrammetry', 'Optimizing Mesh', 'Baking Textures'].map((step, i) => (
             <div key={i} className="flex items-center gap-3 text-sm text-left">
               <div className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
               </div>
               <span className={i === 1 ? 'text-blue-400 font-medium' : 'text-slate-500'}>
                 {step}...
               </span>
             </div>
           ))}
        </div>
      </motion.div>
    </div>
  );
}
