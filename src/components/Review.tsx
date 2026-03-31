"use client";

import React, { useState } from 'react';
import { Trash2, Upload, ArrowLeft, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCapture } from '@/context/CaptureContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function ReviewComponent() {
  const { capturedImages, setCapturedImages, setJobId } = useCapture();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const router = useRouter();

  const removeImage = (index: number) => {
    setCapturedImages(prev => prev.filter((_, i) => i !== index));
  };

  const uploadToCloudinary = async (blob: Blob) => {
    const formData = new FormData();
    formData.append("file", blob);
    formData.append("upload_preset", "3d_capture_preset"); // User needs to create this

    const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    return data.secure_url;
  };

  const handleUpload = async () => {
    if (capturedImages.length === 0) return;
    setIsUploading(true);

    try {
      const imageUrls: string[] = [];
      for (let i = 0; i < capturedImages.length; i++) {
        const url = await uploadToCloudinary(capturedImages[i]);
        imageUrls.push(url);
        setUploadProgress(Math.round(((i + 1) / capturedImages.length) * 100));
      }

      // Create Job on Backend
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
      const jobRes = await axios.post(`${backendUrl}/api/create-job`, { images: imageUrls });
      const { jobId } = jobRes.data;

      // Start Processing
      await axios.post(`${backendUrl}/api/process/${jobId}`, { images: imageUrls });

      setJobId(jobId);
      router.push('/processing');
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload/process images.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-6">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => router.back()} className="p-2 glass rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Review Capture</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {capturedImages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 glass">
            <p className="text-slate-400">No images captured yet.</p>
            <button 
              onClick={() => router.push('/capture')}
              className="mt-4 px-6 py-2 bg-primary rounded-full font-medium"
            >
              Start Capture
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-24">
              {capturedImages.map((blob, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative aspect-square rounded-2xl overflow-hidden glass group"
                >
                  <img 
                    src={URL.createObjectURL(blob)} 
                    alt={`Capture ${index}`} 
                    className="w-full h-full object-cover"
                  />
                  <button 
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 p-2 bg-red-500/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Bottom Panel */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent flex justify-center">
              <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full max-w-md py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 font-bold text-lg shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Uploading ({uploadProgress}%)
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    Process 3D Model
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
