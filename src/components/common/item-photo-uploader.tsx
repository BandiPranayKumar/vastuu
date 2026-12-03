"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Loader2, Image as ImageIcon, CheckCircle2 } from "lucide-react";

interface ItemPhotoUploaderProps {
  imageUrl: string;
  onChange: (url: string) => void;
  accentColor?: "indigo" | "emerald";
}

/**
 * Shared real image uploader posting to /api/upload (Cloudinary CDN when configured,
 * with local storage API fallback).
 */
export function ItemPhotoUploader({
  imageUrl,
  onChange,
  accentColor = "indigo",
}: ItemPhotoUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [provider, setProvider] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setUploadError(data.error || "Image upload failed.");
      } else {
        onChange(data.url);
        setProvider(data.provider || null);
      }
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const ringClass =
    accentColor === "emerald"
      ? "hover:border-emerald-400 focus-within:ring-emerald-500/20"
      : "hover:border-indigo-400 focus-within:ring-indigo-500/20";

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-slate-800 block">
        Item Photo <span className="font-normal text-slate-400">(Optional · JPG, PNG, WebP up to 4 MB)</span>
      </label>

      {imageUrl ? (
        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-3 flex items-center gap-4">
          <div className="relative h-20 w-24 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Uploaded item preview"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>Photo Attached</span>
              {provider && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 uppercase">
                  {provider === "cloudinary" ? "Cloudinary CDN" : "Uploaded"}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              Displayed on Pan-India discovery cards and AI Match comparison views.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onChange("");
              setProvider(null);
            }}
            className="rounded-full p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            aria-label="Remove uploaded photo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label
          className={`flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 cursor-pointer transition-colors ${ringClass}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 shadow-2xs shrink-0">
              {uploading ? (
                <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              ) : (
                <ImageIcon className="h-5 w-5" />
              )}
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 block">
                {uploading ? "Uploading photo..." : "Click to upload item photo"}
              </span>
              <span className="text-[11px] text-slate-500 block">
                Helps visual OpenCLIP matching and instant visual identification.
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs shrink-0">
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? "Uploading..." : "Choose File"}</span>
          </span>
        </label>
      )}

      {uploadError && (
        <p className="text-[11px] font-medium text-rose-600">{uploadError}</p>
      )}
    </div>
  );
}
