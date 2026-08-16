export type FrameTheme = 'goa-sunset-pastel' | 'mint-palm-breeze' | 'coastal-cream' | 'tropical-code';

export type AspectRatio = '1:1' | '4:5' | '9:16';

export type BuilderRole = 'BUILDER' | 'HACKER' | 'FOUNDER' | 'FELLOW' | 'DESIGNER' | 'AI ENGINEER' | 'CREATOR';

export interface ImageAdjustments {
  zoom: number; // 0.5 to 3.0
  panX: number; // -500 to 500
  panY: number; // -500 to 500
  rotation: number; // 0, 90, 180, 270 or fine degrees
  brightness: number; // 80 to 120 %
  contrast: number; // 80 to 120 %
  saturation: number; // 80 to 140 %
  warmth: number; // -20 to 30 %
}

export interface FrameSettings {
  theme: FrameTheme;
  aspectRatio: AspectRatio;
  role: BuilderRole;
  customName: string;
  adjustments: ImageAdjustments;
  showCoordinates: boolean;
  showTerminalBadge: boolean;
}

export interface SocialCaptionPreset {
  id: string;
  title: string;
  text: string;
}

