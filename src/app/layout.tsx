import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CaptureProvider } from "@/context/CaptureContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aura 3D | Capture Every Dish",
  description: "Next-generation 3D photogrammetry for food.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CaptureProvider>
          {children}
        </CaptureProvider>
      </body>
    </html>
  );
}
