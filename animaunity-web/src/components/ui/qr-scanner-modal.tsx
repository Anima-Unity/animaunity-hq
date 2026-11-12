"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, Upload, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface QrScannerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onScanSuccess: (decodedText: string) => void;
  title?: string;
  description?: string;
}

export function QrScannerModal({
  open,
  onOpenChange,
  onScanSuccess,
  title = "Pindai QR Code Dokter",
  description = "Arahkan kamera ke QR Code Dokter atau unggah tangkapan layarnya.",
}: QrScannerModalProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"camera" | "upload">("camera");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopCamera = useCallback(async () => {
    if (!scannerRef.current) return;

    try {
      if (scannerRef.current.isScanning) {
        await scannerRef.current.stop();
      }
    } catch (err) {
      console.error("Gagal mematikan scanner:", err);
    }
    scannerRef.current = null;
  }, []);

  const handleSuccess = useCallback((rawText: string) => {
    void stopCamera();
    let finalId = rawText.trim();
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (typeof parsed === "object" && parsed !== null) {
        const payload = parsed as Record<string, unknown>;
        if (typeof payload.doctorId === "string") finalId = payload.doctorId;
        else if (typeof payload.id === "string") finalId = payload.id;
      }
    } catch {
      // Bukan payload JSON, gunakan string teks mentah
    }
    onScanSuccess(finalId);
    onOpenChange(false);
  }, [onOpenChange, onScanSuccess, stopCamera]);

  const startCamera = useCallback(async () => {
    setErrorMessage(null);
    try {
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode("qr-reader-container");
      }
      await scannerRef.current.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
        },
        (decodedText) => {
          handleSuccess(decodedText);
        },
        () => {
          // scanning continuous frame
        }
      );
    } catch {
      setErrorMessage(
        "Gagal mengakses kamera. Pastikan izin kamera aktif atau gunakan opsi Unggah Berkas."
      );
    }
  }, [handleSuccess]);

  useEffect(() => {
    if (!open || activeTab !== "camera") {
      void stopCamera();
      return;
    }

    const timer = setTimeout(() => {
      void startCamera();
    }, 300);

    return () => {
      clearTimeout(timer);
      void stopCamera();
    };
  }, [open, activeTab, startCamera, stopCamera]);


  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    try {
      const html5QrCode = new Html5Qrcode("qr-file-container");
      const result = await html5QrCode.scanFile(file, true);
      html5QrCode.clear();
      handleSuccess(result);
    } catch {
      setErrorMessage("QR Code tidak terdeteksi pada gambar. Coba gambar lain.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) stopCamera();
        onOpenChange(val);
      }}
    >
      <DialogContent className="max-w-sm sm:max-w-md p-6">
        <DialogHeader>
          <DialogTitle className="text-base font-bold flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs">{description}</DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 border-b border-border pb-2">
          <Button
            type="button"
            variant={activeTab === "camera" ? "default" : "ghost"}
            size="sm"
            className="flex-1 text-xs h-8"
            onClick={() => setActiveTab("camera")}
          >
            <Camera className="w-3.5 h-3.5 mr-1.5" />
            Kamera Langsung
          </Button>
          <Button
            type="button"
            variant={activeTab === "upload" ? "default" : "ghost"}
            size="sm"
            className="flex-1 text-xs h-8"
            onClick={() => setActiveTab("upload")}
          >
            <Upload className="w-3.5 h-3.5 mr-1.5" />
            Pilih Foto QR
          </Button>
        </div>

        {errorMessage && (
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-destructive/10 text-destructive text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex flex-col items-center justify-center min-h-[260px] bg-muted/20 rounded-xl overflow-hidden border border-border/50 relative">
          {activeTab === "camera" && (
            <div id="qr-reader-container" className="w-full h-full min-h-[240px]" />
          )}

          {activeTab === "upload" && (
            <div className="p-6 flex flex-col items-center justify-center gap-3 text-center">
              <div id="qr-file-container" className="hidden" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Upload className="w-7 h-7" />
              </div>
              <p className="text-xs text-muted-foreground">
                Pilih file foto atau screenshot QR Code dokter dari galeri
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Cari Gambar
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
