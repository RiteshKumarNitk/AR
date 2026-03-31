"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCcw, Check, ChevronRight, LayoutGrid, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCapture } from '@/context/CaptureContext';
import { useRouter } from 'next/navigation';

const STEPS = [
  { id: 'top', label: 'Top Angles', target: 8, description: 'Tilt camera down at 45°' },
  { id: 'middle', label: 'Middle Level', target: 12, description: 'Keep camera eye-level' },
  { id: 'bottom', label: 'Bottom Up', target: 8, description: 'Tilt camera up at 45°' },
];

export default function CaptureComponent() {
  const router = useRouter();
  const { capturedImages, setCapturedImages } = useCapture();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isCapturing, setIsCapturing] = useState(false);

  const currentStep = STEPS[currentStepIndex];
  const stepProgress = capturedImages.length; // Simplified for this demo
  const totalTarget = STEPS.reduce((acc, step) => acc + step.target, 0);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    canvas.toBlob((blob) => {
      if (blob) {
        setCapturedImages(prev => [...prev, blob]);
        // Auto-advance logic (can be adjusted)
        if (capturedImages.length + 1 >= currentStep.target && currentStepIndex < STEPS.length - 1) {
             // We'll let the user decide to advance for now or auto-advance
        }
      }
    }, 'image/jpeg', 0.8);
  };

  return (
    <div className="relative flex flex-col items-center min-h-screen p-4 overflow-hidden">
      {/* Header Info */}
      <div className="z-10 w-full max-w-md p-6 mb-4 glass">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            {currentStep.label}
          </h2>
          <span className="text-sm font-medium text-muted">
            {capturedImages.length} / {totalTarget} Images
          </span>
        </div>
        <p className="text-sm text-slate-300">{currentStep.description}</p>
        
        {/* Progress Bar */}
        <div className="w-full h-1 mt-4 bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${(capturedImages.length / totalTarget) * 100}%` }}
          />
        </div>
      </div>

      {/* Camera Viewport */}
      <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden glass shadow-2xl">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover"
        />
        
        {/* Guided Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border-2 border-dashed border-white/40 rounded-full flex items-center justify-center">
            <div className="w-48 h-48 border border-white/20 rounded-full" />
          </div>
        </div>

        {/* Capture Indicator */}
        <AnimatePresence>
          {isCapturing && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/20 pointer-events-none"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center w-full max-w-md gap-6 mt-8">
        <button 
          onClick={startCamera}
          className="p-4 rounded-full glass hover:bg-white/10 transition-colors"
        >
          <RefreshCcw className="w-6 h-6 text-blue-400" />
        </button>

        <button 
          onClick={() => {
            setIsCapturing(true);
            takePhoto();
            setTimeout(() => setIsCapturing(false), 200);
          }}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1"
        >
          <div className="w-full h-full rounded-full bg-white shadow-lg active:scale-95 transition-transform" />
        </button>

        <button 
          onClick={() => {
            if (currentStepIndex < STEPS.length - 1) {
              setCurrentStepIndex(prev => prev + 1);
            } else {
              router.push('/review');
            }
          }}
          className="p-4 rounded-full glass hover:bg-white/10 transition-colors"
        >
          {currentStepIndex < STEPS.length - 1 ? (
             <ChevronRight className="w-6 h-6 text-purple-400" />
          ) : (
            <Check className="w-6 h-6 text-green-400" />
          )}
        </button>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
