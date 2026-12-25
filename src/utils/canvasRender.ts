import { BannerAdjustments, BannerAsset } from '../data/banners';

interface CropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

/**
 * Deterministic PRNG so procedural neural particles stay stable across frames and exports.
 */
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Computes source crop rectangle strictly inside [safeTop, safeBottom]
 * so zero matte/letterbox edges ever appear in any aspect ratio or pan value.
 */
export function computeCropRect(
  naturalWidth: number,
  naturalHeight: number,
  targetWidth: number,
  targetHeight: number,
  asset: BannerAsset,
  adjustments: Pick<BannerAdjustments, 'zoom' | 'panX' | 'panY'>
): CropRect {
  const safeTopPx = naturalHeight * asset.safeTop;
  const safeHeightPx = naturalHeight * (asset.safeBottom - asset.safeTop);
  const targetAspect = targetWidth / targetHeight;

  // Determine the largest rectangle inside [0..naturalWidth] x [safeTopPx..safeTopPx+safeHeightPx]
  // matching targetAspect.
  let baseSw = naturalWidth;
  let baseSh = baseSw / targetAspect;

  if (baseSh > safeHeightPx) {
    baseSh = safeHeightPx;
    baseSw = baseSh * targetAspect;
  }

  const clampedZoom = Math.max(1, Math.min(2.4, adjustments.zoom));
  const sw = baseSw / clampedZoom;
  const sh = baseSh / clampedZoom;

  const maxOffsetX = Math.max(0, naturalWidth - sw);
  const maxOffsetY = Math.max(0, safeHeightPx - sh);

  const clampedPanX = Math.max(0, Math.min(1, adjustments.panX));
  const clampedPanY = Math.max(0, Math.min(1, adjustments.panY));

  const sx = maxOffsetX * clampedPanX;
  const sy = safeTopPx + maxOffsetY * clampedPanY;

  return { sx, sy, sw, sh };
}

/**
 * Draws subtle vector neural network nodes and hair-thin connecting lines
 * exclusively along the right half so the left profile photo space remains calm and clean.
 */
function drawNeuralConstellation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  const rand = createSeededRandom(4219);
  const count = 34;
  const nodes: Array<{ x: number; y: number; r: number; warm: boolean; alpha: number }> = [];

  for (let i = 0; i < count; i++) {
    // Concentrate between 44% and 97% of width
    const t = Math.pow(rand(), 0.78);
    const x = width * (0.42 + t * 0.56);
    const y = height * (0.1 + rand() * 0.8);
    const warm = rand() > 0.62;
    const r = Math.max(1.1, (width / 1584) * (1.2 + rand() * 2.1));
    const alpha = 0.25 + rand() * 0.5;
    nodes.push({ x, y, r, warm, alpha });
  }

  ctx.save();
  const maxDist = width * 0.088;

  // Fine connecting filaments
  ctx.lineWidth = Math.max(0.6, width / 1800);
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < maxDist) {
        const lineAlpha = (1 - dist / maxDist) * 0.16;
        ctx.strokeStyle =
          a.warm && b.warm
            ? `rgba(242, 198, 114, ${lineAlpha.toFixed(3)})`
            : `rgba(110, 219, 248, ${lineAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  // Luminous light nodes
  for (const node of nodes) {
    const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r * 3.8);
    if (node.warm) {
      glow.addColorStop(0, `rgba(255, 224, 155, ${node.alpha.toFixed(3)})`);
      glow.addColorStop(0.35, `rgba(226, 180, 90, ${(node.alpha * 0.4).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(226, 180, 90, 0)');
    } else {
      glow.addColorStop(0, `rgba(210, 248, 255, ${node.alpha.toFixed(3)})`);
      glow.addColorStop(0.35, `rgba(56, 189, 248, ${(node.alpha * 0.38).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    }
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r * 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = node.warm
      ? `rgba(255, 241, 204, ${Math.min(1, node.alpha + 0.25).toFixed(3)})`
      : `rgba(232, 250, 255, ${Math.min(1, node.alpha + 0.25).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Single source-of-truth renderer used identically by live canvas preview and final file export.
 */
export function renderBannerToCanvas(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  asset: BannerAsset,
  adjustments: BannerAdjustments,
  targetWidth: number,
  targetHeight: number
) {
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Base deep midnight-navy backing
  ctx.fillStyle = '#070B16';
  ctx.fillRect(0, 0, targetWidth, targetHeight);

  const crop = computeCropRect(
    image.naturalWidth,
    image.naturalHeight,
    targetWidth,
    targetHeight,
    asset,
    adjustments
  );

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const filterParts = [
    `brightness(${adjustments.brightness}%)`,
    `contrast(${adjustments.contrast}%)`,
    `saturate(${adjustments.saturation}%)`,
  ];
  if (adjustments.hueShift !== 0) {
    filterParts.push(`hue-rotate(${adjustments.hueShift}deg)`);
  }
  ctx.filter = filterParts.join(' ');

  ctx.drawImage(
    image,
    crop.sx,
    crop.sy,
    crop.sw,
    crop.sh,
    0,
    0,
    targetWidth,
    targetHeight
  );
  ctx.restore();

  // Subtle left-side midnight-navy matte fade protecting the LinkedIn profile photo safe zone
  if (adjustments.leftFade > 0.005) {
    const strength = Math.max(0, Math.min(1, adjustments.leftFade));
    const fadeGrad = ctx.createLinearGradient(0, 0, targetWidth * 0.62, 0);
    fadeGrad.addColorStop(0, `rgba(6, 10, 22, ${(strength * 0.94).toFixed(3)})`);
    fadeGrad.addColorStop(0.38, `rgba(9, 15, 30, ${(strength * 0.72).toFixed(3)})`);
    fadeGrad.addColorStop(0.7, `rgba(11, 18, 34, ${(strength * 0.25).toFixed(3)})`);
    fadeGrad.addColorStop(1, 'rgba(11, 18, 34, 0)');
    ctx.fillStyle = fadeGrad;
    ctx.fillRect(0, 0, targetWidth * 0.65, targetHeight);
  }

  // Optional subtle vector neural particles concentrated on the right ribbon area
  if (adjustments.neuralOverlay) {
    drawNeuralConstellation(ctx, targetWidth, targetHeight);
  }

  // Hairline bottom atmospheric vignette to seat cleanly above white or dark LinkedIn cards
  const edgeGrad = ctx.createLinearGradient(0, targetHeight * 0.82, 0, targetHeight);
  edgeGrad.addColorStop(0, 'rgba(6, 9, 18, 0)');
  edgeGrad.addColorStop(1, 'rgba(6, 9, 18, 0.28)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, targetHeight * 0.82, targetWidth, targetHeight * 0.18);
}

/**
 * Generates an encoded Blob at exact pixel dimensions.
 */
export async function exportBannerBlob(
  image: HTMLImageElement,
  asset: BannerAsset,
  adjustments: BannerAdjustments,
  width: number,
  height: number,
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp',
  quality: number
): Promise<Blob> {
  const offscreen = document.createElement('canvas');
  renderBannerToCanvas(offscreen, image, asset, adjustments, width, height);

  return new Promise<Blob>((resolve, reject) => {
    offscreen.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not encode image file.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      mimeType === 'image/png' ? undefined : Math.max(0.5, Math.min(1, quality))
    );
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
