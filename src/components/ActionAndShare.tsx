import React, { useState } from 'react';
import {
  Download,
  Share2,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SOCIAL_CAPTIONS, copyToClipboard, getTwitterShareUrl, getLinkedInShareUrl, shareNatively } from '../utils/sharing';
import { downloadCanvasImage, getCanvasBlob } from '../utils/canvasRenderer';
import { InstagramModal } from './InstagramModal';

interface ActionAndShareProps {
  canvasElement: HTMLCanvasElement | null;
  customName?: string;
}

export const ActionAndShare: React.FC<ActionAndShareProps> = ({
  canvasElement,
  customName,
}) => {
  const [downloadFormat, setDownloadFormat] = useState<'png' | 'jpeg'>('png');
  const [selectedCaptionId, setSelectedCaptionId] = useState<string>('default');
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [isInstagramModalOpen, setIsInstagramModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const selectedCaptionObj = SOCIAL_CAPTIONS.find((c) => c.id === selectedCaptionId) || SOCIAL_CAPTIONS[0];
  const activeCaptionText = selectedCaptionObj.text;

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#059669', '#10B981', '#F59E0B', '#F43F5E', '#064E3B'],
      });
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    const targetCanvas = canvasElement || (document.getElementById('framed-photo-canvas') as HTMLCanvasElement | null);
    if (!targetCanvas) {
      console.warn('Canvas not found for download');
      return;
    }
    setIsDownloading(true);

    const filename = `hacker-house-goa-2026-framed.${downloadFormat === 'jpeg' ? 'jpg' : 'png'}`;
    downloadCanvasImage(targetCanvas, downloadFormat, filename);

    triggerConfetti();

    setTimeout(() => {
      setIsDownloading(false);
    }, 600);
  };

  const handleCopyCaption = async () => {
    const success = await copyToClipboard(activeCaptionText);
    if (success) {
      setCopiedCaption(true);
      setShareFeedback('Caption copied to clipboard with #FramedInGoa!');
      setTimeout(() => {
        setCopiedCaption(false);
        setShareFeedback(null);
      }, 3000);
    }
  };

  const handleShareTwitter = () => {
    const url = getTwitterShareUrl(activeCaptionText);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareLinkedIn = () => {
    // Also copy the caption for immediate paste into LinkedIn
    handleCopyCaption();
    const url = getLinkedInShareUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    const targetCanvas = canvasElement || (document.getElementById('framed-photo-canvas') as HTMLCanvasElement | null);
    if (!targetCanvas) return;
    try {
      const blob = await getCanvasBlob(targetCanvas, 'png');
      if (blob) {
        const result = await shareNatively(
          'Hacker House Goa 2026 — #FramedInGoa',
          activeCaptionText,
          blob,
          'hacker-house-goa-2026-framed.png'
        );
        if (!result.success && result.message && result.message !== 'Share cancelled') {
          handleCopyCaption();
        }
      }
    } catch {
      handleCopyCaption();
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white/90 border border-emerald-900/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-xl shadow-emerald-950/5 flex flex-col gap-10">
        {/* SECTION 1: DOWNLOAD & PRIMARY ACTION */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-emerald-900/10">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 text-emerald-900 border border-emerald-300 text-xs font-mono mb-2 shadow-2xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>STEP 5 & 6: DOWNLOAD & SHARE</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-950 tracking-tight">
              Ready to claim your moment?
            </h2>
            <p className="text-sm font-mono text-emerald-800/80 mt-1">
              Download your official high-resolution photo or share directly with builders across the globe.
            </p>
          </div>

          {/* Download Controls Group */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Format Selector Pill */}
            <div className="flex items-center p-1 bg-stone-100/80 rounded-xl border border-stone-200 text-xs font-mono">
              <button
                type="button"
                onClick={() => setDownloadFormat('png')}
                className={`px-3 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  downloadFormat === 'png'
                    ? 'bg-white text-emerald-950 shadow-xs border border-emerald-200'
                    : 'text-stone-500 hover:text-emerald-950'
                }`}
              >
                PNG (Lossless)
              </button>
              <button
                type="button"
                onClick={() => setDownloadFormat('jpeg')}
                className={`px-3 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  downloadFormat === 'jpeg'
                    ? 'bg-white text-emerald-950 shadow-xs border border-emerald-200'
                    : 'text-stone-500 hover:text-emerald-950'
                }`}
              >
                JPG (Compact)
              </button>
            </div>

            {/* Big Prominent Download Button */}
            <button
              id="download-framed-photo-btn"
              type="button"
              onClick={handleDownload}
              disabled={isDownloading || !canvasElement}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-display font-black text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:shadow-emerald-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-5 h-5 stroke-[2.5]" />
              <span>{isDownloading ? 'Exporting HD Photo...' : 'Download Framed Photo'}</span>
            </button>
          </div>
        </div>

        {/* SECTION 2: ONE-CLICK SOCIAL SHARING */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-emerald-600" />
              <h3 className="font-display font-bold text-lg text-emerald-950">
                One-Click Sharing Options
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-800/80 font-medium">
              Includes mandatory <strong className="text-orange-700 font-bold">#FramedInGoa</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* 1. X / Twitter Button */}
            <button
              id="share-x-twitter-btn"
              type="button"
              onClick={handleShareTwitter}
              className="p-5 rounded-2xl bg-stone-50/70 hover:bg-emerald-50/40 border border-stone-200 hover:border-emerald-300 text-left transition-all group flex flex-col justify-between shadow-xs cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-800 group-hover:border-emerald-400 group-hover:text-emerald-700 transition-colors shadow-2xs">
                  {/* X Logo Icon */}
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-emerald-700 transition-colors" />
              </div>

              <div>
                <h4 className="font-display font-bold text-base text-emerald-950 group-hover:text-emerald-700 transition-colors">
                  Share on X
                </h4>
                <p className="text-xs text-stone-600 mt-1 font-mono">
                  Opens tweet composer with pre-filled promo text & tags.
                </p>
              </div>
            </button>

            {/* 2. LinkedIn Button */}
            <button
              id="share-linkedin-btn"
              type="button"
              onClick={handleShareLinkedIn}
              className="p-5 rounded-2xl bg-stone-50/70 hover:bg-sky-50/40 border border-stone-200 hover:border-sky-300 text-left transition-all group flex flex-col justify-between shadow-xs cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 group-hover:border-sky-400 transition-colors shadow-2xs">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
                <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-sky-700 transition-colors" />
              </div>

              <div>
                <h4 className="font-display font-bold text-base text-emerald-950 group-hover:text-sky-700 transition-colors">
                  Share on LinkedIn
                </h4>
                <p className="text-xs text-stone-600 mt-1 font-mono">
                  Copies caption and launches LinkedIn post creator.
                </p>
              </div>
            </button>

            {/* 3. Instagram Button */}
            <button
              id="share-instagram-btn"
              type="button"
              onClick={() => setIsInstagramModalOpen(true)}
              className="p-5 rounded-2xl bg-stone-50/70 hover:bg-orange-50/40 border border-stone-200 hover:border-orange-300 text-left transition-all group flex flex-col justify-between shadow-xs cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:border-orange-400 transition-colors shadow-2xs">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800 border border-orange-200">
                  GUIDED FLOW
                </span>
              </div>

              <div>
                <h4 className="font-display font-bold text-base text-emerald-950 group-hover:text-orange-700 transition-colors">
                  Share on Instagram
                </h4>
                <p className="text-xs text-stone-600 mt-1 font-mono">
                  Download photo + copy caption in 1 clean step.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* SECTION 3: SOCIAL CAPTION PICKER & COPY ENGINE */}
        <div className="flex flex-col gap-4 pt-6 border-t border-emerald-900/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <h3 className="font-display font-bold text-base text-emerald-950">
                Suggested Promotional Text
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-800 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Mandatory hashtag #FramedInGoa included
            </span>
          </div>

          {/* Caption Style Tabs */}
          <div className="flex flex-wrap gap-2">
            {SOCIAL_CAPTIONS.map((cap) => {
              const isSelected = selectedCaptionId === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedCaptionId(cap.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-100/80 text-emerald-950 border-emerald-400 shadow-2xs'
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:text-emerald-950 hover:border-emerald-300'
                  }`}
                >
                  {cap.title}
                </button>
              );
            })}
          </div>

          {/* Caption Text Box */}
          <div className="relative rounded-2xl bg-stone-50/90 border border-stone-200/90 p-4 sm:p-5 shadow-2xs">
            <p className="font-mono text-sm text-emerald-950 leading-relaxed whitespace-pre-wrap select-all">
              {activeCaptionText}
            </p>

            <div className="mt-4 pt-3 border-t border-stone-200/80 flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] font-mono text-stone-500 font-medium">
                Click copy and paste directly into your social post!
              </span>

              <button
                id="copy-promotional-caption-btn"
                type="button"
                onClick={handleCopyCaption}
                className="px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-mono text-xs font-bold border border-stone-300 hover:border-emerald-400 flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
              >
                {copiedCaption ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-emerald-600" />}
                <span>{copiedCaption ? 'Copied to Clipboard!' : 'Copy Caption'}</span>
              </button>
            </div>
          </div>

          {shareFeedback && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-mono flex items-center gap-2 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{shareFeedback}</span>
            </div>
          )}
        </div>
      </div>

      {/* Instagram Step Modal */}
      <InstagramModal
        isOpen={isInstagramModalOpen}
        onClose={() => setIsInstagramModalOpen(false)}
        onDownloadPhoto={handleDownload}
        captionText={activeCaptionText}
      />
    </section>
  );
};
