import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { BannerAsset, getDefaultAdjustments } from '../data/banners';
import { renderBannerToCanvas } from '../utils/canvasRender';

interface VariationGridProps {
  assets: BannerAsset[];
  selectedId: string;
  images: Record<string, HTMLImageElement | undefined>;
  onSelect: (asset: BannerAsset) => void;
  onQuickDownloadAsset: (asset: BannerAsset) => void;
}

interface ThumbnailCanvasProps {
  asset: BannerAsset;
  image: HTMLImageElement | undefined;
}

function ThumbnailCanvas({ asset, image }: ThumbnailCanvasProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current || !image) return;
    renderBannerToCanvas(
      ref.current,
      image,
      asset,
      getDefaultAdjustments(asset),
      792,
      198
    );
  }, [asset, image]);

  return (
    <div className="relative aspect-[4/1] w-full overflow-hidden rounded-t-xl bg-[#070B16]">
      {image ? (
        <canvas
          ref={ref}
          aria-label={`${asset.title} preview`}
          className="block h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-r from-[#070B16] via-[#0F182B] to-[#12263A]" />
      )}
    </div>
  );
}

export function VariationGrid({
  assets,
  selectedId,
  images,
  onSelect,
  onQuickDownloadAsset,
}: VariationGridProps) {
  return (
    <section
      id="variations"
      className="mx-auto max-w-[1280px] border-t border-slate-400/15 px-6 py-14 lg:px-10"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
            Four Rendered Variations
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            All variants keep the left side dark and clear for your profile avatar and frame seamlessly to 4:1.
          </p>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-400">
          4 × 1584 × 396 px
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {assets.map((asset) => {
          const isSelected = asset.id === selectedId;
          return (
            <article
              key={asset.id}
              className={`group overflow-hidden rounded-xl border bg-[#0B111C] transition-colors duration-150 ${
                isSelected
                  ? 'border-[#E2B45A]/80 ring-1 ring-[#E2B45A]/30'
                  : 'border-slate-400/15 hover:border-slate-400/35'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelect(asset)}
                className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
              >
                <ThumbnailCanvas asset={asset} image={images[asset.id]} />
              </button>

              <div className="flex items-start justify-between gap-4 p-5">
                <button
                  type="button"
                  onClick={() => onSelect(asset)}
                  className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="text-base font-semibold tracking-tight text-slate-100">
                      {asset.indexLabel}. {asset.title}
                    </h3>
                    {isSelected && (
                      <span className="text-xs font-medium text-[#E2B45A] whitespace-nowrap shrink-0">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
                    {asset.description}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onQuickDownloadAsset(asset)}
                  aria-label={`Download ${asset.title}`}
                  title={`Download ${asset.title} (1584×396 PNG)`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-[#101826] text-slate-300 transition-colors duration-150 hover:border-slate-300/40 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
