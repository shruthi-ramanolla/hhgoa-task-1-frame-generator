import React, { useState, useRef } from 'react';
import { FrameSettings } from './types';
import { Header } from './components/Header';
import { HeroUpload } from './components/HeroUpload';
import { FrameEditor } from './components/FrameEditor';
import { ActionAndShare } from './components/ActionAndShare';
import { Footer } from './components/Footer';

const DEFAULT_SETTINGS: FrameSettings = {
  theme: 'goa-sunset-pastel',
  aspectRatio: '1:1',
  role: 'BUILDER',
  customName: '',
  adjustments: {
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rotation: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    warmth: 5,
  },
  showCoordinates: true,
  showTerminalBadge: true,
};

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filename, setFilename] = useState<string | undefined>(undefined);
  const [frameSettings, setFrameSettings] = useState<FrameSettings>(DEFAULT_SETTINGS);
  const [canvasRefState, setCanvasRefState] = useState<HTMLCanvasElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const editorSectionRef = useRef<HTMLDivElement>(null);

  const handleImageSelected = (imageSrc: string, name?: string) => {
    setIsProcessing(true);
    setSelectedImage(imageSrc);
    setFilename(name);
    setIsProcessing(false);

    // Scroll to editor smoothly
    setTimeout(() => {
      editorSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleReplaceImage = () => {
    setSelectedImage(null);
    setFilename(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#FAF8F5] via-[#F4F9F6] to-[#FAF7F2] text-emerald-950 selection:bg-emerald-200 selection:text-emerald-950">
      {/* 1. Header */}
      <Header />

      {/* Main Body */}
      <main className="flex-1 flex flex-col">
        {/* 2. Hero & Upload Area (Shown when no image or at the top) */}
        {!selectedImage ? (
          <HeroUpload onImageSelected={handleImageSelected} isLoading={isProcessing} />
        ) : (
          <div ref={editorSectionRef} className="w-full flex flex-col items-center">
            {/* 3. Frame Editor & Live Canvas Preview */}
            <FrameEditor
              imageSrc={selectedImage}
              filename={filename}
              settings={frameSettings}
              onSettingsChange={setFrameSettings}
              onReplaceImage={handleReplaceImage}
              onImageSelected={handleImageSelected}
              onCanvasReady={setCanvasRefState}
            />

            {/* 4 & 5 & 6 & 7. Action, Download, Share, Promotional Caption */}
            <ActionAndShare
              canvasElement={canvasRefState}
              customName={frameSettings.customName}
            />
          </div>
        )}
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
