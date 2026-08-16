import React, { useState } from 'react';
import { Instagram, Download, Copy, Check, ExternalLink, X, Sparkles } from 'lucide-react';
import { copyToClipboard } from '../utils/sharing';

interface InstagramModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPhoto: () => void;
  captionText: string;
}

export const InstagramModal: React.FC<InstagramModalProps> = ({
  isOpen,
  onClose,
  onDownloadPhoto,
  captionText,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleCopyCaption = async () => {
    const success = await copyToClipboard(captionText);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadAndCopy = () => {
    onDownloadPhoto();
    setDownloaded(true);
    handleCopyCaption();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-white border border-emerald-900/10 p-6 sm:p-7 shadow-2xl text-left">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-stone-400 hover:text-emerald-950 hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20">
            <Instagram className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-emerald-950">
              Share on Instagram
            </h3>
            <p className="text-xs font-mono text-stone-500">
              Web browsers cannot post directly to Instagram. Follow these 2 easy steps:
            </p>
          </div>
        </div>

        {/* 2-Step Flow */}
        <div className="flex flex-col gap-3.5 mb-6">
          {/* Step 1: Download framed photo */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-emerald-300">
              1
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-emerald-950 mb-1">
                Download your framed photo
              </h4>
              <p className="text-xs text-stone-600 mb-3">
                Save the high-res photo to your camera roll or downloads folder.
              </p>
              <button
                type="button"
                onClick={handleDownloadAndCopy}
                className="px-3.5 py-2 text-xs font-mono font-bold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>{downloaded ? 'Downloaded & Copied!' : 'Download & Copy Caption'}</span>
              </button>
            </div>
          </div>

          {/* Step 2: Post on Instagram */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-lg bg-orange-100 text-orange-800 font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-orange-300">
              2
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-emerald-950 mb-1">
                Post as Feed Post or Story
              </h4>
              <p className="text-xs text-stone-600 mb-3">
                Open Instagram, select your downloaded photo, and paste the pre-written caption with <strong className="text-orange-700 font-bold">#FramedInGoa</strong>.
              </p>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-bold rounded-lg bg-white hover:bg-stone-100 text-emerald-950 border border-stone-300 transition-colors"
              >
                <span>Open Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Caption preview & quick copy */}
        <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-emerald-900 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Caption ready to paste:
            </span>
            <button
              type="button"
              onClick={handleCopyCaption}
              className="text-[11px] font-mono text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-xs font-mono text-emerald-950 line-clamp-3 bg-white p-2.5 rounded-lg border border-stone-200 whitespace-pre-wrap">
            {captionText}
          </p>
        </div>

        {/* Done / Dismiss Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-emerald-950 font-mono text-xs font-bold border border-stone-300 transition-colors text-center cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
