"use client";

import React, { createContext, useContext, useState } from 'react';

interface CaptureContextType {
  capturedImages: Blob[];
  setCapturedImages: React.Dispatch<React.SetStateAction<Blob[]>>;
  jobId: string | null;
  setJobId: (id: string | null) => void;
}

const CaptureContext = createContext<CaptureContextType | undefined>(undefined);

export function CaptureProvider({ children }: { children: React.ReactNode }) {
  const [capturedImages, setCapturedImages] = useState<Blob[]>([]);
  const [jobId, setJobId] = useState<string | null>(null);

  return (
    <CaptureContext.Provider value={{ capturedImages, setCapturedImages, jobId, setJobId }}>
      {children}
    </CaptureContext.Provider>
  );
}

export function useCapture() {
  const context = useContext(CaptureContext);
  if (context === undefined) {
    throw new Error('useCapture must be used within a CaptureProvider');
  }
  return context;
}
