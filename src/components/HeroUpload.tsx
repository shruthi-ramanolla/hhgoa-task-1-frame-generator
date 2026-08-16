import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Sparkles, AlertCircle, FileCheck, ArrowRight, FolderOpen } from 'lucide-react';
import { SAMPLE_IMAGES } from '../utils/sampleImages';

interface HeroUploadProps {
  onImageSelected: (imageSrc: string, filename?: string) => void;
  isLoading?: boolean;
}

export const HeroUpload: React.FC<HeroUploadProps> = ({ onImageSelected, isLoading = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

  const validateAndProcessFile = (file: File) => {
    setErrorMessage(null);

    // File size check
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage(`File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed size is 25MB.`);
      return;
    }

    // Supported types check
    const acceptedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    const isAccepted = acceptedMimeTypes.includes(file.type.toLowerCase()) || file.name.match(/\.(jpe?g|png|webp|heic|heif)$/i);

    if (!isAccepted) {
      setErrorMessage('Unsupported file format. Please select a JPG, PNG, WEBP, or HEIC image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        onImageSelected(result, file.name);
      } else {
        setErrorMessage('Failed to read the image file. Please try another image.');
      }
    };
    reader.onerror = () => {
      setErrorMessage('An error occurred while reading the image file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
    // Reset value so re-uploading same file still fires onChange
    e.target.value = '';
  };

  const openFilePicker = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const loadSampleImage = (url: string, name: string) => {
    setErrorMessage(null);
    onImageSelected(url, name);
  };

  return (
    <section className="w-full py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center text-center">
      {/* Hero Eyebrow & Main Title */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300/80 text-xs font-mono text-emerald-900 mb-6 shadow-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
        <span className="font-bold">HACKER HOUSE GOA 2026 • OFFICIAL TASK 1</span>
      </div>

      <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-emerald-950 max-w-4xl leading-[1.08] mb-4">
        HACKER HOUSE GOA{' '}
        <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
          2026
        </span>
      </h1>

      <p className="text-lg sm:text-2xl font-medium text-emerald-900/80 max-w-2xl mb-8 leading-relaxed">
        Frame your moment. <span className="text-emerald-700 font-bold">Share your build journey.</span>
      </p>

      {/* Large Dropzone Card */}
      <div className="w-full max-w-3xl">
        <div
          id="photo-dropzone"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={openFilePicker}
          className={`relative group cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-8 sm:p-12 flex flex-col items-center justify-center bg-white/85 backdrop-blur-md shadow-xl shadow-emerald-950/5 ${
            isDragging
              ? 'border-emerald-500 bg-emerald-50/70 scale-[1.01] shadow-2xl shadow-emerald-600/20'
              : 'border-emerald-200/90 hover:border-emerald-400 hover:bg-emerald-50/30 hover:shadow-2xl hover:shadow-emerald-900/5'
          }`}
        >
          {/* Real Native HTML File Input */}
          <input
            id="hero-file-input"
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {/* Upload Icon Container */}
          <div className="relative mb-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 group-hover:scale-110 group-hover:bg-emerald-100/80 transition-transform duration-300 shadow-md shadow-emerald-950/5">
              <UploadCloud className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <div className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white p-1 rounded-full text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-emerald-950 mb-2 group-hover:text-emerald-700 transition-colors">
            Drop your photo here, or <span className="text-emerald-700 underline underline-offset-4 decoration-emerald-400">browse files</span>
          </h3>

          <p className="text-sm text-emerald-800/80 max-w-md mb-6 leading-relaxed">
            Upload your portrait, selfie, or workspace photo. We’ll automatically place it inside the official Goa-inspired pastel photo frame.
          </p>

          {/* Explicit Choose Photo Action Button */}
          <button
            id="choose-photo-btn"
            type="button"
            onClick={openFilePicker}
            className="mb-6 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-display font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-900/15 hover:shadow-xl hover:shadow-emerald-900/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <FolderOpen className="w-4 h-4 stroke-[2.5]" />
            <span>Choose Photo from Device</span>
          </button>

          {/* Supported format pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-emerald-800">
            <span className="px-2.5 py-1 rounded-md bg-stone-50 border border-emerald-900/10 text-emerald-900 flex items-center gap-1">
              <FileCheck className="w-3 h-3 text-emerald-600" /> JPG
            </span>
            <span className="px-2.5 py-1 rounded-md bg-stone-50 border border-emerald-900/10 text-emerald-900 flex items-center gap-1">
              <FileCheck className="w-3 h-3 text-emerald-600" /> PNG
            </span>
            <span className="px-2.5 py-1 rounded-md bg-stone-50 border border-emerald-900/10 text-emerald-900 flex items-center gap-1">
              <FileCheck className="w-3 h-3 text-emerald-600" /> WEBP
            </span>
            <span className="px-2.5 py-1 rounded-md bg-stone-50 border border-emerald-900/10 text-emerald-900 flex items-center gap-1">
              <FileCheck className="w-3 h-3 text-emerald-600" /> HEIC
            </span>
            <span className="text-emerald-300">|</span>
            <span className="text-emerald-800/80 font-medium">Up to 25MB</span>
          </div>

          {isLoading && (
            <div className="absolute inset-0 bg-[#FAF8F5]/85 rounded-2xl flex flex-col items-center justify-center z-10 backdrop-blur-sm">
              <div className="w-10 h-10 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="font-mono text-sm text-emerald-900 font-bold">Processing high-res image...</p>
            </div>
          )}
        </div>

        {/* Error notice */}
        {errorMessage && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-center gap-2.5 text-left">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Sample Photo Quick Launcher */}
        <div className="mt-8 pt-6 border-t border-emerald-900/10 flex flex-col sm:row items-center justify-between gap-4">
          <span className="text-xs font-mono text-emerald-900 font-semibold flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
            No photo handy? Try with sample builders:
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {SAMPLE_IMAGES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  loadSampleImage(sample.url, sample.name);
                }}
                className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-white hover:bg-emerald-50 hover:text-emerald-900 border border-emerald-200/90 text-emerald-800 transition-all flex items-center gap-1.5 group cursor-pointer shadow-2xs"
              >
                <span>{sample.name}</span>
                <ArrowRight className="w-3 h-3 text-emerald-500 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

