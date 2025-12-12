'use client';

import { useRef, useState, useEffect } from 'react';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - react-webcam types are available but linter can't resolve module
import Webcam from 'react-webcam';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - @zxing/library types are available but linter can't resolve module
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';

interface BarcodeScannerProps {
  onScan: (upc: string) => void;
  onClose: () => void;
  isActive: boolean;
}

export function BarcodeScanner({ onScan, onClose, isActive }: BarcodeScannerProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  useEffect(() => {
    // Request camera permission
    const requestCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' } // Use back camera on mobile
        });
        stream.getTracks().forEach(track => track.stop()); // Stop the test stream
        setHasPermission(true);
      } catch (err) {
        console.error('Camera permission denied:', err);
        setHasPermission(false);
        setError('Camera access denied. Please enable camera permissions and try again.');
      }
    };

    if (isActive) {
      requestCameraPermission();
    }
  }, [isActive]);

  useEffect(() => {
    if (isActive && hasPermission && webcamRef.current) {
      startScanning();
    }

    return () => {
      stopScanning();
    };
  }, [isActive, hasPermission]);

  const startScanning = async () => {
    if (!webcamRef.current || !webcamRef.current.video) {
      setError('Camera not available');
      return;
    }

    try {
      setIsScanning(true);
      setError(null);

      const codeReader = new BrowserMultiFormatReader();
      codeReaderRef.current = codeReader;

      // Configure hints for better UPC detection
      const hints = new Map();
      hints.set(2, [8, 9, 10, 11, 12]); // Try UPC formats first

      const result = await codeReader.decodeOnceFromVideoDevice(undefined, webcamRef.current.video);

      if (result) {
        const upc = result.getText();
        console.log('Scanned UPC:', upc);
        onScan(upc);
        stopScanning();
      }
    } catch (err) {
      if (err instanceof NotFoundException) {
        // No barcode found, continue scanning
        setTimeout(() => startScanning(), 100);
      } else {
        console.error('Scanning error:', err);
        setError('Failed to scan barcode. Please try again.');
        setIsScanning(false);
      }
    }
  };

  const stopScanning = () => {
    setIsScanning(false);
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
      codeReaderRef.current = null;
    }
  };

  const handleClose = () => {
    stopScanning();
    onClose();
  };

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-card-foreground">Scan Barcode</h3>
          <button
            onClick={handleClose}
            className="text-muted-foreground hover:text-card-foreground transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Camera/Error Content */}
        <div className="p-4">
          {hasPermission === false ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">📷</div>
              <h4 className="text-lg font-medium text-card-foreground mb-2">Camera Access Required</h4>
              <p className="text-muted-foreground mb-4">
                Please enable camera permissions in your browser settings to scan barcodes.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="btn-primary text-primary-foreground px-4 py-2 rounded-lg"
              >
                Try Again
              </button>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">⚠️</div>
              <h4 className="text-lg font-medium text-card-foreground mb-2">Scanning Error</h4>
              <p className="text-muted-foreground mb-4">{error}</p>
              <button
                onClick={startScanning}
                className="btn-primary text-primary-foreground px-4 py-2 rounded-lg mr-2"
              >
                Try Again
              </button>
              <button
                onClick={handleClose}
                className="btn-secondary px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  videoConstraints={{
                    facingMode: 'environment',
                    width: 640,
                    height: 480
                  }}
                  className="w-full rounded-lg border border-border"
                  screenshotFormat="image/jpeg"
                />
                {isScanning && (
                  <div className="absolute inset-0 border-2 border-primary rounded-lg animate-pulse">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-primary border-dashed rounded-lg"></div>
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  {isScanning ? 'Scanning for barcode...' : 'Position barcode within the frame'}
                </p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={isScanning ? stopScanning : startScanning}
                    className={`px-4 py-2 rounded-lg font-medium ${
                      isScanning
                        ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                        : 'btn-primary text-primary-foreground'
                    }`}
                  >
                    {isScanning ? 'Stop Scanning' : 'Start Scanning'}
                  </button>
                  <button
                    onClick={handleClose}
                    className="btn-secondary px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
