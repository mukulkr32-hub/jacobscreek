import { useState, useCallback } from "react";
import { Upload, X, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ObjectUploaderProps {
  onUploadComplete: (imagePath: string) => void;
  currentImage?: string;
}

export default function ObjectUploader({ onUploadComplete, currentImage }: ObjectUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [isDragOver, setIsDragOver] = useState(false);

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      const uploadUrlRes = await fetch("/api/objects/upload", { method: "POST" });
      if (!uploadUrlRes.ok) {
        throw new Error("Failed to get upload URL");
      }
      const { uploadURL } = await uploadUrlRes.json();

      const uploadRes = await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!uploadRes.ok) {
        throw new Error("Failed to upload file");
      }

      setUploadProgress(80);

      const normalizeRes = await fetch("/api/objects/normalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: uploadURL.split("?")[0] }),
      });

      if (!normalizeRes.ok) {
        throw new Error("Failed to normalize path");
      }

      const { path } = await normalizeRes.json();
      setUploadProgress(100);
      onUploadComplete(path);
    } catch (err: any) {
      console.error("Upload error:", err);
      setError(err.message || "Upload failed");
      setPreview(currentImage || null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }
      uploadFile(file);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }
      uploadFile(file);
    }
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const clearImage = () => {
    setPreview(null);
    onUploadComplete("");
  };

  return (
    <div className="space-y-2">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative border-2 border-dashed rounded-xl p-4 transition-all ${
          isDragOver
            ? "border-primary bg-primary/10"
            : "border-white/20 hover:border-white/40"
        }`}
      >
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-32 object-contain rounded-lg bg-black/50"
            />
            <button
              onClick={clearImage}
              className="absolute top-1 right-1 p-1 bg-black/60 rounded-full hover:bg-black/80 transition-colors"
              data-testid="button-clear-image"
            >
              <X size={14} className="text-white" />
            </button>
            {isUploading && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg">
                <div className="text-center">
                  <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto mb-2" />
                  <span className="text-xs text-white/80">{uploadProgress}%</span>
                </div>
              </div>
            )}
            {!isUploading && uploadProgress === 100 && (
              <div className="absolute bottom-1 right-1 p-1 bg-green-500/80 rounded-full">
                <CheckCircle size={14} className="text-white" />
              </div>
            )}
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center h-24 cursor-pointer">
            <Upload className="w-6 h-6 text-white/40 mb-2" />
            <span className="text-xs text-white/60 text-center">
              Drop image here or click to upload
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              data-testid="input-file-upload"
            />
          </label>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
