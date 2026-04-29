'use client';

import { useEffect, useRef, useState } from 'react';

interface QRPreviewProps {
  url: string;
  size?: number;
}

export default function QRPreview({ url, size = 200 }: QRPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!url) return;

    // Generate QR code
    import('qrcode').then(QRCode => {
      QRCode.toDataURL(url, {
        width: size,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff',
        },
      }).then(setQrUrl).catch(console.error);
    });
  }, [url, size]);

  if (!qrUrl) {
    return (
      <div className="w-48 h-48 bg-gray-200 rounded-xl flex items-center justify-center">
        <span className="text-gray-400">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <img src={qrUrl} alt="QR Code" className="rounded-xl" />
      <a
        href={qrUrl}
        download="biolink-qr.png"
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
      >
        Download PNG
      </a>
    </div>
  );
}