import { FrameSettings } from '../types';

export interface CanvasDimensions {
  width: number;
  height: number;
  photoBox: {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
  };
}

export function getDimensionsForAspectRatio(aspectRatio: string): CanvasDimensions {
  switch (aspectRatio) {
    case '4:5': {
      const width = 1600;
      const height = 2000;
      const marginX = 220;
      const headerHeight = 310;
      const footerHeight = 350;
      return {
        width,
        height,
        photoBox: {
          x: marginX,
          y: headerHeight,
          width: width - marginX * 2,
          height: height - headerHeight - footerHeight,
          radius: 36,
        },
      };
    }
    case '9:16': {
      const width = 1440;
      const height = 2560;
      const marginX = 180;
      const headerHeight = 440;
      const footerHeight = 520;
      return {
        width,
        height,
        photoBox: {
          x: marginX,
          y: headerHeight,
          width: width - marginX * 2,
          height: height - headerHeight - footerHeight,
          radius: 40,
        },
      };
    }
    case '1:1':
    default: {
      const width = 2048;
      const height = 2048;
      const marginX = 310;
      const headerHeight = 360;
      const footerHeight = 390;
      return {
        width,
        height,
        photoBox: {
          x: marginX,
          y: headerHeight,
          width: width - marginX * 2,
          height: height - headerHeight - footerHeight,
          radius: 36,
        },
      };
    }
  }
}

// Utility for rounded rectangle
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// 1. Lush hanging tropical palm leaves in top-right
function drawTopRightTropicalPalms(ctx: CanvasRenderingContext2D, width: number) {
  ctx.save();

  // Primary hanging branch
  ctx.translate(width + 40, -40);
  ctx.rotate(-0.35);

  const drawBranch = (scale: number, rotation: number, stemColor: string, leafColor: string) => {
    ctx.save();
    ctx.rotate(rotation);
    ctx.scale(scale, scale);

    // Stem
    ctx.strokeStyle = stemColor;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-260, 200, -680, 340);
    ctx.stroke();

    // Palm leaflets
    const numLeaflets = 34;
    for (let i = 0; i < numLeaflets; i++) {
      const t = i / numLeaflets;
      const sx = -t * 620;
      const sy = t * t * 240 + t * 90;

      const leafLen = (Math.sin(t * Math.PI) * 220 + 70) * (0.85 + (i % 3) * 0.1);
      const angleDown = 0.95 + t * 0.4 + (i % 2) * 0.08;

      ctx.strokeStyle = leafColor;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';

      // Downward drooping leaflet
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      const ex = sx - Math.cos(angleDown) * leafLen;
      const ey = sy + Math.sin(angleDown) * leafLen;
      ctx.quadraticCurveTo(sx - leafLen * 0.4, sy + leafLen * 0.7, ex, ey);
      ctx.stroke();

      // Top leaflet
      if (i % 2 === 0 && i < numLeaflets - 6) {
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        const ex2 = sx - Math.cos(angleDown - 1.1) * (leafLen * 0.75);
        const ey2 = sy - Math.sin(angleDown - 1.1) * (leafLen * 0.75);
        ctx.quadraticCurveTo(sx - leafLen * 0.2, sy - leafLen * 0.4, ex2, ey2);
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  // Multiple layers for rich botanical depth
  drawBranch(1.0, 0, '#1E3A2F', '#2D6A4F');
  drawBranch(0.9, -0.15, '#2D6A4F', '#40916C');
  drawBranch(0.78, -0.3, '#40916C', '#52B788');
  drawBranch(0.65, 0.12, '#1B4332', '#74C69D');

  ctx.restore();
}

// 2. Dot Matrix Grid
function drawDotMatrix(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  color: string,
  radius: number = 3
) {
  ctx.save();
  ctx.fillStyle = color;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.beginPath();
      ctx.arc(startX + c * spacing, startY + r * spacing, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// 3. Tech Circuit Traces
function drawCircuitLine(
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number }[],
  color: string,
  lineWidth: number = 2.5,
  endCircles: boolean = true
) {
  if (points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();

  if (endCircles) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    // Start node
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // End node
    const last = points[points.length - 1];
    ctx.beginPath();
    ctx.arc(last.x, last.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// 4. Draw Left Side Elements (Palm Hill silhouette + Builders badge + code icons)
function drawLeftSideDecorations(
  ctx: CanvasRenderingContext2D,
  photoBox: { x: number; y: number; width: number; height: number },
  height: number
) {
  ctx.save();

  // 1. Top </> icon in orange/peach
  const topCodeX = photoBox.x - 180;
  const topCodeY = photoBox.y - 30;
  ctx.font = '900 36px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FB923C';
  ctx.textAlign = 'center';
  ctx.fillText('</>', topCodeX, topCodeY);

  // Circuit trace near top-left
  drawCircuitLine(
    ctx,
    [
      { x: photoBox.x - 140, y: photoBox.y + 40 },
      { x: photoBox.x - 80, y: photoBox.y + 40 },
      { x: photoBox.x - 40, y: photoBox.y + 80 },
    ],
    'rgba(251, 146, 60, 0.7)'
  );

  // 2. Peach/Coral curved hill silhouette on left flank
  const hillY = photoBox.y + 120;
  ctx.save();
  ctx.fillStyle = 'rgba(254, 215, 170, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, hillY);
  ctx.quadraticCurveTo(photoBox.x - 60, hillY + 60, photoBox.x - 40, hillY + 380);
  ctx.lineTo(0, hillY + 460);
  ctx.closePath();
  ctx.fill();

  // Subtle palm trees silhouette on the hill
  const drawSilPalm = (px: number, py: number, pScale: number) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(pScale, pScale);
    ctx.fillStyle = '#064E3B';
    ctx.strokeStyle = '#064E3B';
    ctx.lineWidth = 4;

    // Trunk
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -40, 14, -90);
    ctx.stroke();

    // Fronds
    const angles = [-2.4, -1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8];
    angles.forEach(ang => {
      ctx.beginPath();
      ctx.moveTo(14, -90);
      const tx = 14 + Math.cos(ang) * 38;
      const ty = -90 + Math.sin(ang) * 38;
      ctx.quadraticCurveTo(14 + Math.cos(ang) * 20, -90 + Math.sin(ang) * 15 - 10, tx, ty);
      ctx.stroke();
    });
    ctx.restore();
  };

  drawSilPalm(photoBox.x - 240, hillY + 220, 1.1);
  drawSilPalm(photoBox.x - 180, hillY + 240, 0.85);
  drawSilPalm(photoBox.x - 130, hillY + 260, 0.65);
  ctx.restore();

  // 3. White "BUILDERS / INNOVATORS / DREAMERS / DOERS" badge
  const cardX = photoBox.x - 205;
  const cardY = photoBox.y + 200;
  const cardW = 180;
  const cardH = 135;

  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(6, 78, 59, 0.08)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  roundRect(ctx, cardX, cardY, cardW, cardH, 12);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 1.8;
  roundRect(ctx, cardX, cardY, cardW, cardH, 12);
  ctx.stroke();

  // Badge text
  ctx.fillStyle = '#064E3B';
  ctx.font = '800 13px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  const badgeTexts = ['BUILDERS', 'INNOVATORS', 'DREAMERS', 'DOERS'];
  badgeTexts.forEach((txt, idx) => {
    ctx.fillText(txt, cardX + 18, cardY + 28 + idx * 26);
  });

  // 4. Dot matrix below badge
  drawDotMatrix(ctx, cardX + 18, cardY + cardH + 25, 5, 3, 16, '#93C5FD', 2.5);

  // 5. Code bracket box `</>`
  const codeBoxX = cardX + 15;
  const codeBoxY = cardY + cardH + 90;
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, codeBoxX, codeBoxY, 80, 42, 8);
  ctx.fill();
  ctx.strokeStyle = '#064E3B';
  ctx.lineWidth = 1.8;
  roundRect(ctx, codeBoxX, codeBoxY, 80, 42, 8);
  ctx.stroke();

  ctx.font = '800 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#064E3B';
  ctx.textAlign = 'center';
  ctx.fillText('</>', codeBoxX + 40, codeBoxY + 27);

  // Bottom circuit nodes
  drawCircuitLine(
    ctx,
    [
      { x: codeBoxX - 30, y: codeBoxY + 70 },
      { x: codeBoxX + 20, y: codeBoxY + 70 },
      { x: codeBoxX + 70, y: codeBoxY + 50 },
    ],
    'rgba(251, 146, 60, 0.7)'
  );

  ctx.restore();
}

// 5. Draw Right Side Elements (CODE / CREATE / CONQUER / GOA! + Stamp + Terminal >_)
function drawRightSideDecorations(
  ctx: CanvasRenderingContext2D,
  photoBox: { x: number; y: number; width: number; height: number },
  width: number
) {
  ctx.save();
  const rightX = photoBox.x + photoBox.width + 45;

  // Circuit trace at top right
  drawCircuitLine(
    ctx,
    [
      { x: rightX + 20, y: photoBox.y - 10 },
      { x: rightX + 120, y: photoBox.y - 10 },
      { x: rightX + 160, y: photoBox.y + 40 },
    ],
    'rgba(251, 146, 60, 0.7)'
  );

  // 1. Text stack: CODE. / CREATE. / CONQUER. / GOA!
  const textStartY = photoBox.y + 90;
  ctx.textAlign = 'left';

  ctx.font = '900 24px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#064E3B';
  ctx.fillText('CODE.', rightX, textStartY);

  ctx.fillStyle = '#F97316';
  ctx.fillText('CREATE.', rightX, textStartY + 38);

  ctx.fillStyle = '#064E3B';
  ctx.fillText('CONQUER.', rightX, textStartY + 76);

  ctx.fillStyle = '#064E3B';
  ctx.fillText('GOA!', rightX, textStartY + 114);

  // 2. Circular Coastal Palm Stamp
  const stampCenterX = rightX + 75;
  const stampCenterY = textStartY + 205;
  const stampRadius = 52;

  // Outer circle
  ctx.strokeStyle = '#064E3B';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(stampCenterX, stampCenterY, stampRadius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner thin ring
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(stampCenterX, stampCenterY, stampRadius - 7, 0, Math.PI * 2);
  ctx.stroke();

  // Palm tree icon inside stamp
  ctx.save();
  ctx.translate(stampCenterX, stampCenterY + 12);
  ctx.strokeStyle = '#064E3B';
  ctx.fillStyle = '#064E3B';
  ctx.lineWidth = 3.5;

  // Waves at bottom of stamp
  ctx.beginPath();
  ctx.moveTo(-28, 8);
  ctx.quadraticCurveTo(-14, 2, 0, 8);
  ctx.quadraticCurveTo(14, 14, 28, 8);
  ctx.moveTo(-24, 15);
  ctx.quadraticCurveTo(-12, 10, 0, 15);
  ctx.quadraticCurveTo(12, 20, 24, 15);
  ctx.stroke();

  // Palm trunk
  ctx.beginPath();
  ctx.moveTo(0, 5);
  ctx.quadraticCurveTo(2, -18, 0, -32);
  ctx.stroke();

  // Palm fronds
  const frondAngles = [-2.5, -1.9, -1.2, -0.6, 0, 0.6, 1.2, 1.9];
  frondAngles.forEach(ang => {
    ctx.beginPath();
    ctx.moveTo(0, -32);
    const fx = Math.cos(ang) * 20;
    const fy = -32 + Math.sin(ang) * 16;
    ctx.quadraticCurveTo(fx * 0.6, -32 + fy * 0.4 - 5, fx, fy);
    ctx.stroke();
  });
  ctx.restore();

  // 3. Mint curved wave background for terminal button
  ctx.save();
  ctx.fillStyle = 'rgba(167, 243, 208, 0.55)';
  ctx.beginPath();
  ctx.moveTo(width, stampCenterY + 80);
  ctx.quadraticCurveTo(rightX - 30, stampCenterY + 180, width, stampCenterY + 340);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 4. Terminal `>_` prompt button
  const termBtnX = rightX + 35;
  const termBtnY = stampCenterY + 140;
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(6, 78, 59, 0.08)';
  ctx.shadowBlur = 10;
  roundRect(ctx, termBtnX, termBtnY, 54, 44, 10);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  ctx.strokeStyle = '#064E3B';
  ctx.lineWidth = 2;
  roundRect(ctx, termBtnX, termBtnY, 54, 44, 10);
  ctx.stroke();

  ctx.font = '900 20px "JetBrains Mono", monospace';
  ctx.fillStyle = '#064E3B';
  ctx.textAlign = 'center';
  ctx.fillText('>_', termBtnX + 27, termBtnY + 29);

  // 5. 6x2 dot matrix near bottom right
  drawDotMatrix(ctx, rightX + 10, termBtnY + 80, 6, 2, 18, 'rgba(110, 231, 183, 0.9)', 3);

  ctx.restore();
}

// 6. Draw Bottom Left Ocean Wave + Aguada Fort & Lighthouse
function drawBottomLeftGoaWaveAndFort(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.save();

  // Rolling seafoam ocean wave
  const waveBaseX = 0;
  const waveBaseY = height - 20;

  // Main oceanic wave gradient
  const waveGrad = ctx.createLinearGradient(0, height - 320, 380, height);
  waveGrad.addColorStop(0, '#2DD4BF');
  waveGrad.addColorStop(0.4, '#0D9488');
  waveGrad.addColorStop(0.8, '#115E59');
  waveGrad.addColorStop(1, '#064E3B');

  ctx.fillStyle = waveGrad;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 190);
  // Wave curl crest
  ctx.bezierCurveTo(90, height - 340, 200, height - 240, 240, height - 130);
  ctx.bezierCurveTo(270, height - 50, 320, height - 20, 480, height);
  ctx.closePath();
  ctx.fill();

  // White foaming wave crest line & spray
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, height - 190);
  ctx.bezierCurveTo(90, height - 340, 200, height - 240, 240, height - 130);
  ctx.stroke();

  // Inner seafoam texture lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(20, height - 170);
  ctx.bezierCurveTo(100, height - 280, 180, height - 200, 220, height - 110);
  ctx.stroke();

  // Aguada Heritage Chapel / Fort & White Lighthouse perched on green cliff
  const fortX = 290;
  const fortY = height - 160;

  // Cliff hill base
  ctx.fillStyle = '#065F46';
  ctx.beginPath();
  ctx.ellipse(fortX + 90, fortY + 90, 150, 65, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Terracotta Portuguese Fort building
  ctx.fillStyle = '#EA580C';
  roundRect(ctx, fortX, fortY + 20, 110, 50, 4);
  ctx.fill();

  // Building windows & arched doors
  ctx.fillStyle = '#7C2D12';
  for (let w = 0; w < 4; w++) {
    roundRect(ctx, fortX + 12 + w * 24, fortY + 34, 12, 18, 4);
    ctx.fill();
  }

  // White Aguada Lighthouse tower
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(fortX + 115, fortY + 68);
  ctx.lineTo(fortX + 122, fortY - 25);
  ctx.lineTo(fortX + 142, fortY - 25);
  ctx.lineTo(fortX + 148, fortY + 68);
  ctx.closePath();
  ctx.fill();

  // Lighthouse red band & lantern dome
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(fortX + 124, fortY - 8, 17, 8);
  ctx.fillRect(fortX + 122, fortY - 28, 20, 6);

  // Lighthouse dome top
  ctx.beginPath();
  ctx.arc(fortX + 132, fortY - 28, 9, Math.PI, 0);
  ctx.fill();

  // Flying seagulls in sky
  const drawGull = (gx: number, gy: number, gScale: number) => {
    ctx.strokeStyle = '#064E3B';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(gx - 6 * gScale, gy, 6 * gScale, Math.PI, 0);
    ctx.arc(gx + 6 * gScale, gy, 6 * gScale, Math.PI, 0);
    ctx.stroke();
  };

  drawGull(fortX + 15, fortY - 35, 1.1);
  drawGull(fortX + 55, fortY - 50, 0.85);
  drawGull(fortX + 90, fortY - 25, 0.7);

  ctx.restore();
}

// 7. Draw Painted Mint Brushstroke Banner for #FramedInGoa
function drawMintBrushstrokeBanner(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  width: number,
  height: number
) {
  ctx.save();
  ctx.translate(centerX - width / 2, centerY - height / 2);

  // Mint painterly banner fill
  const brushGrad = ctx.createLinearGradient(0, 0, width, 0);
  brushGrad.addColorStop(0, 'rgba(167, 243, 208, 0.95)');
  brushGrad.addColorStop(0.5, 'rgba(110, 231, 183, 1)');
  brushGrad.addColorStop(1, 'rgba(167, 243, 208, 0.95)');

  ctx.fillStyle = brushGrad;

  // Main banner body
  ctx.beginPath();
  ctx.moveTo(35, 12);
  // Top brush jagged edge
  ctx.quadraticCurveTo(width * 0.25, -6, width * 0.5, 4);
  ctx.quadraticCurveTo(width * 0.75, 14, width - 40, 2);
  // Right jagged bristles
  ctx.lineTo(width - 15, height * 0.2);
  ctx.lineTo(width - 5, height * 0.45);
  ctx.lineTo(width - 25, height * 0.75);
  ctx.lineTo(width - 50, height - 6);
  // Bottom brush edge
  ctx.quadraticCurveTo(width * 0.7, height + 8, width * 0.45, height - 2);
  ctx.quadraticCurveTo(width * 0.2, height + 4, 30, height - 4);
  // Left jagged bristles
  ctx.lineTo(10, height * 0.7);
  ctx.lineTo(2, height * 0.45);
  ctx.lineTo(18, height * 0.2);
  ctx.closePath();
  ctx.fill();

  // Secondary soft outer brush texture stroke
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.restore();
}

// 8. Draw Bottom Right "HACK BUILD SHIP REPEAT" Paper Sticker
function drawHackBuildShipSticker(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.save();
  const stickerW = 160;
  const stickerH = 175;
  const stickerX = width - stickerW - 120;
  const stickerY = height - stickerH - 60;

  ctx.translate(stickerX + stickerW / 2, stickerY + stickerH / 2);
  ctx.rotate(0.04); // Slight playful tilt

  // Paper card drop shadow
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(6, 78, 59, 0.12)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, -stickerW / 2, -stickerH / 2, stickerW, stickerH, 14);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Green dashed / serrated ticket border
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 4]);
  roundRect(ctx, -stickerW / 2 + 4, -stickerH / 2 + 4, stickerW - 8, stickerH - 8, 10);
  ctx.stroke();
  ctx.setLineDash([]); // Reset dash

  // Sticker text: HACK / BUILD / SHIP / REPEAT
  ctx.fillStyle = '#064E3B';
  ctx.font = '900 21px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';

  const sX = -stickerW / 2 + 20;
  const sStartY = -stickerH / 2 + 35;

  ctx.fillText('HACK', sX, sStartY);
  ctx.fillText('BUILD', sX, sStartY + 34);
  ctx.fillText('SHIP', sX, sStartY + 68);
  ctx.fillText('REPEAT', sX, sStartY + 102);

  // Tiny sparkles / stars
  const drawSparkle = (sx: number, sy: number, col: string) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 8);
    ctx.quadraticCurveTo(sx, sy, sx + 8, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy + 8);
    ctx.quadraticCurveTo(sx, sy, sx - 8, sy);
    ctx.quadraticCurveTo(sx, sy, sx, sy - 8);
    ctx.fill();
  };

  drawSparkle(stickerW / 2 - 28, -stickerH / 2 + 55, '#F97316');
  drawSparkle(stickerW / 2 - 38, -stickerH / 2 + 105, '#10B981');
  drawSparkle(-stickerW / 2 + 12, stickerH / 2 - 18, '#F59E0B');

  ctx.restore();
}

export async function renderFramedPhotoToCanvas(
  canvas: HTMLCanvasElement,
  imageElement: HTMLImageElement,
  settings: FrameSettings
): Promise<void> {
  const { theme, aspectRatio, role, customName, adjustments, showCoordinates } = settings;
  const dims = getDimensionsForAspectRatio(aspectRatio);
  const { width, height, photoBox } = dims;

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Master Canvas Pastel Canvas Base
  ctx.save();
  ctx.fillStyle = '#FAF7F0'; // Warm ivory cream base
  ctx.fillRect(0, 0, width, height);

  // Soft organic background curves (Top-left mint & Bottom peach)
  // Top-left organic mint curve
  ctx.fillStyle = 'rgba(209, 250, 229, 0.7)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width * 0.48, 0);
  ctx.bezierCurveTo(width * 0.38, 260, 220, 360, 0, 360);
  ctx.closePath();
  ctx.fill();

  // Bottom-right soft peach curve
  ctx.fillStyle = 'rgba(254, 215, 170, 0.4)';
  ctx.beginPath();
  ctx.moveTo(width, height);
  ctx.lineTo(width * 0.55, height);
  ctx.bezierCurveTo(width * 0.65, height - 180, width - 120, height - 240, width, height - 320);
  ctx.closePath();
  ctx.fill();

  // 2. Hanging Palm Fronds in Top Right Corner
  drawTopRightTropicalPalms(ctx, width);

  // 3. TOP HEADER: Hacker House Goa 2026 + Coordinates + 2026 Badge
  const headerX = 90;
  const headerY = 105;

  // HACKER HOUSE
  ctx.font = '900 52px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#064E3B';
  ctx.textAlign = 'left';
  ctx.fillText('HACKER HOUSE', headerX, headerY);

  // GOA 2026 (GOA in mint green, 2026 in vibrant coral/peach)
  const goaY = headerY + 62;
  ctx.font = '900 68px "Outfit", "Plus Jakarta Sans", sans-serif';

  // "GOA"
  ctx.fillStyle = '#059669';
  ctx.fillText('GOA', headerX, goaY);
  const goaMetrics = ctx.measureText('GOA ');

  // "2026"
  ctx.fillStyle = '#EA580C';
  ctx.fillText('2026', headerX + goaMetrics.width, goaY);

  // Subtitle: B U I L D  •  C R E A T E  •  S H I P
  ctx.font = '800 17px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#064E3B';
  ctx.fillText('B U I L D   •   C R E A T E   •   S H I P', headerX + 4, goaY + 34);

  // Top Center Dot Matrix (6x2)
  drawDotMatrix(ctx, width * 0.52, 105, 6, 2, 22, '#6EE7B7', 3.5);

  // Top Right Location & 2026 Pill
  const rightLocX = width - 420;
  const rightLocY = 115;

  // 📍 GOA, INDIA
  ctx.font = '700 19px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#064E3B';
  ctx.textAlign = 'left';
  ctx.fillText('📍 GOA, INDIA', rightLocX, rightLocY);

  // Dark 2026 Pill Badge
  ctx.fillStyle = '#064E3B';
  roundRect(ctx, rightLocX + 40, rightLocY + 20, 110, 42, 21);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 19px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2026', rightLocX + 95, rightLocY + 47);

  // 4. PHOTO CONTAINER FRAME (Center photo area)
  // Draw outer double green border around the photo
  ctx.save();
  const borderOffset = 18;
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.5;
  roundRect(
    ctx,
    photoBox.x - borderOffset,
    photoBox.y - borderOffset,
    photoBox.width + borderOffset * 2,
    photoBox.height + borderOffset * 2,
    photoBox.radius + 12
  );
  ctx.stroke();

  // White photo background pedestal with soft shadow
  ctx.shadowColor = 'rgba(6, 78, 59, 0.09)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.restore();

  // 5. DRAW THE UPLOADED PHOTO
  ctx.save();
  roundRect(ctx, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
  ctx.clip();

  // Clean background behind image
  ctx.fillStyle = '#F3FAF6';
  ctx.fillRect(photoBox.x, photoBox.y, photoBox.width, photoBox.height);

  // Apply photo adjustments
  const b = (adjustments.brightness || 100) / 100;
  const c = (adjustments.contrast || 100) / 100;
  const s = (adjustments.saturation || 100) / 100;
  try {
    ctx.filter = `brightness(${b}) contrast(${c}) saturate(${s})`;
  } catch {
    // fallback
  }

  const imgWidth = imageElement.naturalWidth || imageElement.width || 800;
  const imgHeight = imageElement.naturalHeight || imageElement.height || 800;
  const imgAspect = imgWidth / imgHeight;
  const boxAspect = photoBox.width / photoBox.height;

  let baseScale = 1;
  if (imgAspect > boxAspect) {
    baseScale = photoBox.height / imgHeight;
  } else {
    baseScale = photoBox.width / imgWidth;
  }

  const finalScale = baseScale * (adjustments.zoom || 1.0);
  const drawnWidth = imgWidth * finalScale;
  const drawnHeight = imgHeight * finalScale;

  const boxCenterX = photoBox.x + photoBox.width / 2;
  const boxCenterY = photoBox.y + photoBox.height / 2;

  ctx.translate(boxCenterX + (adjustments.panX || 0), boxCenterY + (adjustments.panY || 0));
  if (adjustments.rotation) {
    ctx.rotate((adjustments.rotation * Math.PI) / 180);
  }

  ctx.drawImage(imageElement, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);
  ctx.restore();

  // Warmth filter overlay
  if (adjustments.warmth && adjustments.warmth !== 0) {
    ctx.save();
    roundRect(ctx, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
    ctx.clip();
    if (adjustments.warmth > 0) {
      ctx.fillStyle = `rgba(249, 115, 22, ${adjustments.warmth * 0.005})`;
    } else {
      ctx.fillStyle = `rgba(14, 165, 233, ${Math.abs(adjustments.warmth) * 0.005})`;
    }
    ctx.fillRect(photoBox.x, photoBox.y, photoBox.width, photoBox.height);
    ctx.restore();
  }

  // Inner crisp border for the photo
  ctx.save();
  ctx.strokeStyle = 'rgba(6, 78, 59, 0.15)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
  ctx.stroke();
  ctx.restore();

  // 6. DRAW LEFT & RIGHT SIDE FLANK DECORATIONS
  drawLeftSideDecorations(ctx, photoBox, height);
  drawRightSideDecorations(ctx, photoBox, width);

  // 7. DRAW BOTTOM AREA: Wave, Aguada Lighthouse, Brushstroke #FramedInGoa, and Hack Build Ship Ticket
  drawBottomLeftGoaWaveAndFort(ctx, width, height);

  // Center Painted Mint Brushstroke Banner
  const bannerCenterX = width * 0.53;
  const bannerCenterY = photoBox.y + photoBox.height + 105;
  const bannerWidth = 640;
  const bannerHeight = 84;
  drawMintBrushstrokeBanner(ctx, bannerCenterX, bannerCenterY, bannerWidth, bannerHeight);

  // #FramedInGoa Headline on the Mint Banner
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = '900 58px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#064E3B';
  ctx.fillText('#FramedInGoa', bannerCenterX, bannerCenterY + 16);

  // Subtitle line: — HACKER HOUSE GOA 2026 — or custom name / role
  ctx.font = '800 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#064E3B';
  const displaySubtitle = customName && customName.trim().length > 0 
    ? `— ${customName.trim().toUpperCase()} • ${role} —`
    : '— HACKER HOUSE GOA 2026 —';
  ctx.fillText(displaySubtitle, bannerCenterX, bannerCenterY + 54);
  ctx.restore();

  // Bottom Right Ticket Sticker: HACK BUILD SHIP REPEAT
  drawHackBuildShipSticker(ctx, width, height);

  ctx.restore();
}

export function downloadCanvasImage(canvas: HTMLCanvasElement, format: 'png' | 'jpeg' = 'png', filename?: string) {
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const name = filename || `hacker-house-goa-2026-framed.${ext}`;

  const dataUrl = canvas.toDataURL(mimeType, format === 'jpeg' ? 0.95 : 1.0);
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export function getCanvasBlob(canvas: HTMLCanvasElement, format: 'png' | 'jpeg' = 'png'): Promise<Blob | null> {
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), mimeType, format === 'jpeg' ? 0.95 : 1.0);
  });
}
