import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  FrameSettings,
  FrameTheme,
  AspectRatio,
  BuilderRole,
  ImageAdjustments,
} from '../types';
import { renderFramedPhotoToCanvas } from '../utils/canvasRenderer';
import {
  Sliders,
  RotateCw,
  ZoomIn,
  Move,
  Sun,
  Palette,
  Layers,
  Sparkles,
  RefreshCw,
  Upload,
  User,
  Check,
  Trash2,
  AlertCircle,
} from 'lucide-react';

interface FrameEditorProps {
  imageSrc: string;
  filename?: string;
  settings: FrameSettings;
  onSettingsChange: (newSettings: FrameSettings) => void;
  onReplaceImage: () => void;
  onImageSelected?: (imageSrc: string, filename?: string) => void;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

const THEMES: { id: FrameTheme; name: string; tag: string; gradient: string; previewBg: string }[] = [
  {
    id: 'goa-sunset-pastel',
    name: 'Goa Sunset Pastel',
    tag: 'PEACH & MINT',
    gradient: 'from-[#FED7AA] via-[#FDA4AF] to-[#A7F3D0]',
    previewBg: 'bg-[#FAF7F2]',
  },
  {
    id: 'mint-palm-breeze',
    name: 'Mint Palm Breeze',
    tag: 'BOTANICAL MINT',
    gradient: 'from-[#A7F3D0] via-[#6EE7B7] to-[#10B981]',
    previewBg: 'bg-[#F4F9F6]',
  },
  {
    id: 'coastal-cream',
    name: 'Coastal Cream & Coral',
    tag: 'WARM SAND & SEA',
    gradient: 'from-[#FDE68A] via-[#FDBA74] to-[#FECDD3]',
    previewBg: 'bg-[#FFFBF5]',
  },
  {
    id: 'tropical-code',
    name: 'Tropical Terminal',
    tag: 'PALE SAGE TECH',
    gradient: 'from-[#A7F3D0] via-[#93C5FD] to-[#FED7AA]',
    previewBg: 'bg-[#F7FAF8]',
  },
];

const ASPECT_RATIOS: { id: AspectRatio; label: string; desc: string; iconSize: string }[] = [
  { id: '1:1', label: '1:1 Square', desc: 'Feed & Avatar (2048×2048)', iconSize: 'w-5 h-5' },
  { id: '4:5', label: '4:5 Portrait', desc: 'Instagram Post (1600×2000)', iconSize: 'w-4 h-5' },
  { id: '9:16', label: '9:16 Story', desc: 'Story & Status (1440×2560)', iconSize: 'w-3.5 h-6' },
];

const ROLES: BuilderRole[] = [
  'BUILDER',
  'HACKER',
  'FOUNDER',
  'FELLOW',
  'DESIGNER',
  'AI ENGINEER',
  'CREATOR',
];

export const FrameEditor: React.FC<FrameEditorProps> = ({
  imageSrc,
  filename,
  settings,
  onSettingsChange,
  onReplaceImage,
  onImageSelected,
  onCanvasReady,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const replaceFileInputRef = useRef<HTMLInputElement | null>(null);
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [isRendering, setIsRendering] = useState(true);
  const [activeTab, setActiveTab] = useState<'theme' | 'adjust' | 'badge'>('theme');
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; initialPanX: number; initialPanY: number } | null>(null);

  const [imageError, setImageError] = useState<string | null>(null);

  // Load the image element reliably
  useEffect(() => {
    if (!imageSrc) return;
    setIsRendering(true);
    setImageError(null);

    let isCancelled = false;
    const isDataOrBlob = imageSrc.startsWith('data:') || imageSrc.startsWith('blob:');

    const loadImage = (useCrossOrigin: boolean) => {
      const img = new Image();
      if (useCrossOrigin && !isDataOrBlob) {
        img.crossOrigin = 'anonymous';
      }

      img.onload = () => {
        if (isCancelled) return;
        setLoadedImage(img);
        setIsRendering(false);
        setImageError(null);
      };

      img.onerror = () => {
        if (isCancelled) return;
        // If failed with crossOrigin on an external URL, retry once without crossOrigin
        if (useCrossOrigin && !isDataOrBlob) {
          loadImage(false);
          return;
        }

        console.warn('Failed to load image element directly, attempting fallback');
        setImageError('Unable to load this image. Please select another image.');
        setIsRendering(false);
      };

      img.src = imageSrc;
    };

    loadImage(true);

    return () => {
      isCancelled = true;
    };
  }, [imageSrc]);

  // Handle in-place photo replacement
  const handleReplaceFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === 'string') {
          if (onImageSelected) {
            onImageSelected(result, file.name);
          }
        }
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const triggerReplacePicker = () => {
    replaceFileInputRef.current?.click();
  };

  // Re-render canvas whenever image or settings change
  const renderFrame = useCallback(() => {
    if (!canvasRef.current || !loadedImage) return;
    renderFramedPhotoToCanvas(canvasRef.current, loadedImage, settings);
    if (onCanvasReady) {
      onCanvasReady(canvasRef.current);
    }
  }, [loadedImage, settings, onCanvasReady]);

  useEffect(() => {
    renderFrame();
  }, [renderFrame]);

  // Mouse & Touch Pan Interactions on Canvas Preview
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDraggingCanvas(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      initialPanX: settings.adjustments.panX,
      initialPanY: settings.adjustments.panY,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingCanvas || !dragStartRef.current) return;
    const dx = (e.clientX - dragStartRef.current.x) * 1.5;
    const dy = (e.clientY - dragStartRef.current.y) * 1.5;
    onSettingsChange({
      ...settings,
      adjustments: {
        ...settings.adjustments,
        panX: Math.round(dragStartRef.current.initialPanX + dx),
        panY: Math.round(dragStartRef.current.initialPanY + dy),
      },
    });
  };

  const handleMouseUp = () => {
    setIsDraggingCanvas(false);
    dragStartRef.current = null;
  };

  // Touch Support
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      setIsDraggingCanvas(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        initialPanX: settings.adjustments.panX,
        initialPanY: settings.adjustments.panY,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingCanvas || !dragStartRef.current || e.touches.length !== 1) return;
    const dx = (e.touches[0].clientX - dragStartRef.current.x) * 1.5;
    const dy = (e.touches[0].clientY - dragStartRef.current.y) * 1.5;
    onSettingsChange({
      ...settings,
      adjustments: {
        ...settings.adjustments,
        panX: Math.round(dragStartRef.current.initialPanX + dx),
        panY: Math.round(dragStartRef.current.initialPanY + dy),
      },
    });
  };

  const handleTouchEnd = () => {
    setIsDraggingCanvas(false);
    dragStartRef.current = null;
  };

  // Adjustments helper
  const updateAdjustment = (key: keyof ImageAdjustments, value: number) => {
    onSettingsChange({
      ...settings,
      adjustments: {
        ...settings.adjustments,
        [key]: value,
      },
    });
  };

  const resetAdjustments = () => {
    onSettingsChange({
      ...settings,
      adjustments: {
        zoom: 1.0,
        panX: 0,
        panY: 0,
        rotation: 0,
        brightness: 100,
        contrast: 100,
        saturation: 100,
        warmth: 0,
      },
    });
  };

  const rotate90 = () => {
    const nextRot = (settings.adjustments.rotation + 90) % 360;
    updateAdjustment('rotation', nextRot);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8 items-start">
      {/* LEFT COLUMN: Interactive Canvas Preview */}
      <div className="w-full lg:w-7/12 flex flex-col items-center">
        {/* Preview header bar */}
        <div className="w-full flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider">
              Live Frame Preview
            </span>
            <span className="text-xs font-mono text-emerald-700/80 font-medium">
              ({settings.aspectRatio})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Hidden real file input for in-place replacement */}
            <input
              id="replace-photo-input"
              ref={replaceFileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
              className="hidden"
              onChange={handleReplaceFileChange}
            />

            <button
              id="replace-photo-btn"
              type="button"
              onClick={triggerReplacePicker}
              className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-50 hover:text-emerald-950 text-emerald-900 border border-emerald-200/90 flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
            >
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              <span>Replace Photo</span>
            </button>

            <button
              id="reset-photo-btn"
              type="button"
              onClick={onReplaceImage}
              className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-stone-100/80 hover:bg-red-50 hover:text-red-700 text-stone-600 border border-stone-200 hover:border-red-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Remove image and return to upload"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Canvas Frame Container */}
        <div className="relative w-full rounded-2xl bg-white/90 border border-emerald-900/10 p-3 sm:p-5 shadow-xl shadow-emerald-950/5 flex items-center justify-center overflow-hidden group">
          {/* Subtle ambient pastel background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-orange-50/30 to-rose-50/30 pointer-events-none" />

          {/* Real HTML5 Canvas */}
          <canvas
            id="framed-photo-canvas"
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="w-full max-h-[620px] object-contain rounded-xl cursor-grab active:cursor-grabbing shadow-lg select-none"
            style={{
              aspectRatio:
                settings.aspectRatio === '1:1'
                  ? '1 / 1'
                  : settings.aspectRatio === '4:5'
                  ? '4 / 5'
                  : '9 / 16',
            }}
          />

          {isRendering && !imageError && (
            <div className="absolute inset-0 bg-[#FAF8F5]/85 rounded-xl flex flex-col items-center justify-center z-10 backdrop-blur-xs">
              <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin mb-2" />
              <span className="text-xs font-mono text-emerald-900 font-bold">Rendering Goa frame artwork...</span>
            </div>
          )}

          {imageError && (
            <div className="absolute inset-0 bg-white/95 rounded-xl flex flex-col items-center justify-center z-20 p-6 text-center">
              <AlertCircle className="w-10 h-10 text-red-500 mb-3" />
              <p className="text-sm font-sans text-stone-800 mb-4 max-w-sm font-medium">{imageError}</p>
              <button
                type="button"
                onClick={triggerReplacePicker}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-display font-bold text-xs rounded-lg transition-all cursor-pointer shadow-sm"
              >
                Choose Another Photo
              </button>
            </div>
          )}

          {/* Quick interactive hint tooltip */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white/95 border border-emerald-900/10 text-[11px] font-mono text-emerald-900 font-medium flex items-center gap-1.5 pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity shadow-xs">
            <Move className="w-3 h-3 text-emerald-600" />
            <span>Drag photo to reposition • Fine-tune with right panel</span>
          </div>
        </div>

        {/* Quick bottom stats */}
        <div className="w-full flex items-center justify-between mt-3 text-xs font-mono text-emerald-800/80 px-1 font-medium">
          <span>{filename ? `File: ${filename}` : 'Photo loaded successfully'}</span>
          <span className="text-emerald-700 flex items-center gap-1 font-bold">
            <Check className="w-3.5 h-3.5 text-emerald-600" /> High-Resolution Ready
          </span>
        </div>
      </div>

      {/* RIGHT COLUMN: Studio Customizer Controls */}
      <div className="w-full lg:w-5/12 flex flex-col gap-6 bg-white/90 border border-emerald-900/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md shadow-xl shadow-emerald-950/5">
        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100/80 rounded-xl border border-emerald-900/10">
          <button
            type="button"
            onClick={() => setActiveTab('theme')}
            className={`py-2 px-3 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'theme'
                ? 'bg-white text-emerald-950 border border-emerald-200 shadow-xs'
                : 'text-emerald-800/70 hover:text-emerald-950'
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-emerald-600" />
            <span>Theme & Ratio</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('badge')}
            className={`py-2 px-3 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'badge'
                ? 'bg-white text-emerald-950 border border-emerald-200 shadow-xs'
                : 'text-emerald-800/70 hover:text-emerald-950'
            }`}
          >
            <User className="w-3.5 h-3.5 text-emerald-600" />
            <span>Builder Tag</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('adjust')}
            className={`py-2 px-3 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'adjust'
                ? 'bg-white text-emerald-950 border border-emerald-200 shadow-xs'
                : 'text-emerald-800/70 hover:text-emerald-950'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-600" />
            <span>Adjust Photo</span>
          </button>
        </div>

        {/* TAB 1: THEME & RATIO */}
        {activeTab === 'theme' && (
          <div className="flex flex-col gap-6">
            {/* Frame Themes */}
            <div>
              <label className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Select Goa Pastel Theme</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {THEMES.map((t) => {
                  const isSelected = settings.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSettingsChange({ ...settings, theme: t.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? `bg-emerald-50/80 border-emerald-500 shadow-sm shadow-emerald-600/10`
                          : 'bg-white border-stone-200/90 hover:border-emerald-300 hover:bg-stone-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-emerald-900/10 text-emerald-900">
                          {t.tag}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      <div className="font-display font-bold text-sm text-emerald-950">{t.name}</div>
                      {/* Swatch gradient bar */}
                      <div className={`h-2 w-full rounded-full bg-gradient-to-r ${t.gradient} mt-2.5 border border-emerald-900/10`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                <span>Aspect Ratio</span>
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {ASPECT_RATIOS.map((ratio) => {
                  const isSelected = settings.aspectRatio === ratio.id;
                  return (
                    <button
                      key={ratio.id}
                      type="button"
                      onClick={() => onSettingsChange({ ...settings, aspectRatio: ratio.id })}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950 font-bold shadow-xs'
                          : 'bg-white border-stone-200/90 text-stone-600 hover:text-emerald-950 hover:border-emerald-300'
                      }`}
                    >
                      <div
                        className={`border-2 rounded-xs ${
                          isSelected ? 'border-emerald-600 bg-emerald-200/50' : 'border-stone-400'
                        } ${ratio.iconSize}`}
                      />
                      <span className="text-xs font-bold font-mono">{ratio.label}</span>
                      <span className="text-[10px] text-stone-500 leading-none">{ratio.desc.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Display Toggles */}
            <div className="pt-4 border-t border-emerald-900/10 flex flex-col gap-3">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider font-semibold mb-1">
                Visual Elements
              </label>

              <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50/80 border border-stone-200/80">
                <span className="text-xs font-mono text-emerald-950 font-medium">Show Goa GPS Coordinates (15.2993° N)</span>
                <input
                  type="checkbox"
                  checked={settings.showCoordinates}
                  onChange={(e) => onSettingsChange({ ...settings, showCoordinates: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-0 focus:ring-offset-0 bg-white border-stone-300 cursor-pointer accent-emerald-600"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50/80 border border-stone-200/80">
                <span className="text-xs font-mono text-emerald-950 font-medium">Show Terminal Task 1 Badge</span>
                <input
                  type="checkbox"
                  checked={settings.showTerminalBadge}
                  onChange={(e) => onSettingsChange({ ...settings, showTerminalBadge: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-0 focus:ring-offset-0 bg-white border-stone-300 cursor-pointer accent-emerald-600"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BUILDER TAG & NAME */}
        {activeTab === 'badge' && (
          <div className="flex flex-col gap-5">
            {/* Role selection */}
            <div>
              <label className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Select Your Builder Role</span>
              </label>

              <div className="flex flex-wrap gap-2">
                {ROLES.map((r) => {
                  const isSelected = settings.role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onSettingsChange({ ...settings, role: r })}
                      className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-100/80 text-emerald-900 border-emerald-400 shadow-2xs'
                          : 'bg-white text-stone-600 border-stone-200 hover:text-emerald-950 hover:border-emerald-300'
                      }`}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Name / Handle input */}
            <div>
              <label className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider flex items-center justify-between mb-2">
                <span>Custom Name or Handle (Optional)</span>
                <span className="text-[10px] text-stone-500 font-normal">Appears on frame</span>
              </label>

              <div className="relative">
                <input
                  type="text"
                  maxLength={30}
                  placeholder="e.g. @alex_builder or Alex Rivera"
                  value={settings.customName}
                  onChange={(e) => onSettingsChange({ ...settings, customName: e.target.value })}
                  className="w-full bg-white border border-stone-300 focus:border-emerald-600 rounded-xl px-4 py-2.5 text-sm text-emerald-950 font-mono placeholder:text-stone-400 focus:outline-none transition-colors shadow-2xs"
                />
                {settings.customName && (
                  <button
                    type="button"
                    onClick={() => onSettingsChange({ ...settings, customName: '' })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="text-[11px] font-mono text-stone-500 mt-1.5">
                Leave blank to display the default "Hacker House Goa 2026" tagline.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: PHOTO ADJUSTMENTS */}
        {activeTab === 'adjust' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-emerald-950 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-emerald-600" />
                <span>Fine-Tune Photo</span>
              </span>
              <button
                type="button"
                onClick={resetAdjustments}
                className="text-xs font-mono text-emerald-800 hover:text-emerald-950 font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Zoom Slider */}
            <div className="bg-stone-50/80 p-3 rounded-xl border border-stone-200/80">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-emerald-950 font-medium flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-emerald-600" /> Zoom
                </span>
                <span className="text-emerald-800 font-bold">{settings.adjustments.zoom.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3.0"
                step="0.05"
                value={settings.adjustments.zoom}
                onChange={(e) => updateAdjustment('zoom', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Rotate & Quick 90deg */}
            <div className="bg-stone-50/80 p-3 rounded-xl border border-stone-200/80">
              <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                <span className="text-emerald-950 font-medium flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5 text-emerald-600" /> Rotate Angle
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-800 font-bold">{settings.adjustments.rotation}°</span>
                  <button
                    type="button"
                    onClick={rotate90}
                    className="px-2 py-0.5 text-[10px] bg-white hover:bg-emerald-50 text-emerald-900 rounded border border-stone-300 font-mono font-bold cursor-pointer"
                  >
                    +90°
                  </button>
                </div>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                step="1"
                value={settings.adjustments.rotation}
                onChange={(e) => updateAdjustment('rotation', parseInt(e.target.value))}
                className="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Warmth / Golden Hour */}
            <div className="bg-stone-50/80 p-3 rounded-xl border border-stone-200/80">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-emerald-950 font-medium flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5 text-orange-500" /> Goa Sunset Warmth
                </span>
                <span className="text-orange-700 font-bold">{settings.adjustments.warmth > 0 ? `+${settings.adjustments.warmth}%` : `${settings.adjustments.warmth}%`}</span>
              </div>
              <input
                type="range"
                min="-20"
                max="30"
                step="1"
                value={settings.adjustments.warmth}
                onChange={(e) => updateAdjustment('warmth', parseInt(e.target.value))}
                className="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Brightness & Contrast side by side */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-stone-50/80 p-3 rounded-xl border border-stone-200/80">
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-stone-600">Brightness</span>
                  <span className="text-emerald-950 font-bold">{settings.adjustments.brightness}%</span>
                </div>
                <input
                  type="range"
                  min="70"
                  max="130"
                  step="1"
                  value={settings.adjustments.brightness}
                  onChange={(e) => updateAdjustment('brightness', parseInt(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer"
                />
              </div>

              <div className="bg-stone-50/80 p-3 rounded-xl border border-stone-200/80">
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-stone-600">Contrast</span>
                  <span className="text-emerald-950 font-bold">{settings.adjustments.contrast}%</span>
                </div>
                <input
                  type="range"
                  min="70"
                  max="130"
                  step="1"
                  value={settings.adjustments.contrast}
                  onChange={(e) => updateAdjustment('contrast', parseInt(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
