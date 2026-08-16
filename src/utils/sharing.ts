import { SocialCaptionPreset } from '../types';

export const SOCIAL_CAPTIONS: SocialCaptionPreset[] = [
  {
    id: 'default',
    title: 'Official Event Vibe',
    text: `I’m getting #FramedInGoa at Hacker House Goa 2026 🚀
Building, creating and hacking my way to Goa.
#FramedInGoa #HackerHouseGoa2026 #Builders`,
  },
  {
    id: 'builder',
    title: 'Builder & Ship Mode',
    text: `Ready to ship high-impact software from the beaches of Goa! 🌴💻
Catch me at Hacker House Goa 2026.
#FramedInGoa #HackerHouseGoa #Web3 #AI #BuildInPublic`,
  },
  {
    id: 'hacker',
    title: 'Hacker Energy',
    text: `Locked in for Hacker House Goa 2026. ⚡️
Sun, sand, code, and high-velocity shipping. Let's make something legendary.
#FramedInGoa #HHGoa2026`,
  },
  {
    id: 'punchy',
    title: 'Short & Punchy',
    text: `See you in Goa! 🌴✨ Hacker House Goa 2026 here I come.
#FramedInGoa #HackerHouseGoa`,
  },
];

export function getTwitterShareUrl(text: string, currentUrl?: string): string {
  const url = currentUrl || (typeof window !== 'undefined' ? window.location.href : 'https://hackerhousegoa.com');
  const params = new URLSearchParams({
    text: text,
    url: url,
  });
  return `https://twitter.com/intent/tweet?${params.toString()}`;
}

export function getLinkedInShareUrl(currentUrl?: string): string {
  const url = currentUrl || (typeof window !== 'undefined' ? window.location.href : 'https://hackerhousegoa.com');
  const params = new URLSearchParams({
    url: url,
  });
  return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy text', err);
    return false;
  }
}

export async function shareNatively(
  title: string,
  text: string,
  imageBlob?: Blob,
  filename: string = 'HackerHouseGoa2026_FramedPhoto.png'
): Promise<{ success: boolean; message?: string }> {
  if (!navigator.share) {
    return { success: false, message: 'Web Share API not supported on this browser' };
  }

  try {
    if (imageBlob && navigator.canShare) {
      const file = new File([imageBlob], filename, { type: imageBlob.type });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title,
          text,
          files: [file],
        });
        return { success: true };
      }
    }

    await navigator.share({
      title,
      text,
      url: window.location.href,
    });
    return { success: true };
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return { success: false, message: 'Share cancelled' };
    }
    return { success: false, message: err.message || 'Share failed' };
  }
}
