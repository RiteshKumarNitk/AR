"use client";

export function useBlurDetection() {
  const isImageBlurry = (canvas: HTMLCanvasElement): boolean => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    let sum = 0;
    let count = 0;

    // Very simplified edge detection / variance check for sharpness
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i+1];
      const b = data[i+2];
      const brightness = (r + g + b) / 3;
      
      // Compare with neighbor (simplified)
      if (i > 4 * canvas.width) {
        const prevBrightness = (data[i - 4 * canvas.width] + data[i - 4 * canvas.width + 1] + data[i - 4 * canvas.width + 2]) / 3;
        const diff = Math.abs(brightness - prevBrightness);
        sum += diff;
        count++;
      }
    }

    const variance = sum / count;
    // Threshold needs tuning, but usually < 10 for very blurry images
    return variance < 8; 
  };

  return { isImageBlurry };
}
