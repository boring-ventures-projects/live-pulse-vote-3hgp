import React from 'react';

interface QRCodeDisplayProps {
  url: string;
  size?: number;
}

// Simple QR code generation using QR Server API
const QRCodeDisplay = ({ url, size = 256 }: QRCodeDisplayProps) => {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(url)}`;
  
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="p-4 bg-white rounded-2xl shadow-custom-lg">
        <img 
          src={qrUrl} 
          alt="QR Code for voting" 
          className="w-64 h-64 sm:w-80 sm:h-80"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <p className="text-sm text-muted-foreground text-center max-w-xs">
        Escanea este código QR con tu teléfono para votar
      </p>
    </div>
  );
};

export default QRCodeDisplay;