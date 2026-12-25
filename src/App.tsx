import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { BUSINESS_PRESETS, BusinessPreset } from './data/presets';
import { ShowcaseCard } from './components/ShowcaseCard';

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 800;

export default function App() {
  const [activePreset, setActivePreset] = useState<BusinessPreset>(BUSINESS_PRESETS[0]);
  const [resetSignal, setResetSignal] = useState(0);
  const [cleanView, setCleanView] = useState(false);
  const [scale, setScale] = useState(1);

  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateScale = () => {
      const paddingX = cleanView ? 24 : 48;
      const paddingY = cleanView ? 24 : 112;
      const availW = Math.max(320, window.innerWidth - paddingX);
      const availH = Math.max(240, window.innerHeight - paddingY);
      const nextScale = Math.min(1, availW / CARD_WIDTH, availH / CARD_HEIGHT);
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [cleanView]);

  useEffect(() => {
    if (!cleanView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCleanView(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cleanView]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#EDE7DD] text-[#1C1917]">
      {/* Minimal quiet warm-ivory utility strip outside the 1200x800 frame */}
      {!cleanView && (
        <header className="w-full max-w-[1200px] px-4 pt-5 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-sm font-semibold tracking-tight text-[#1C1917]">
                Contra Showcase Preview
              </span>
              <span className="font-mono text-xs tabular-nums text-stone-500">
                1200 × 800 px · 3:2
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] px-4 text-xs font-medium text-[#292524] shadow-sm transition-colors hover:border-[#B88424] hover:text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Chat</span>
              </button>

              <button
                type="button"
                onClick={() => setCleanView(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] px-4 text-xs font-medium text-[#292524] shadow-sm transition-colors hover:border-[#B88424] hover:text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clean Frame</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Centered exact 3:2 Scaled Showcase Container */}
      <main
        ref={stageRef}
        className="flex w-full flex-1 items-center justify-center px-3 pt-2 pb-5"
      >
        <div
          className="relative flex items-center justify-center"
          style={{
            width: `${Math.round(CARD_WIDTH * scale)}px`,
            height: `${Math.round(CARD_HEIGHT * scale)}px`,
          }}
        >
          <div
            style={{
              width: `${CARD_WIDTH}px`,
              height: `${CARD_HEIGHT}px`,
              transform: scale < 1 ? `scale(${scale})` : undefined,
              transformOrigin: 'center center',
            }}
          >
            <ShowcaseCard
              preset={activePreset}
              onSelectPreset={setActivePreset}
              resetSignal={resetSignal}
            />
          </div>
        </div>
      </main>

      {cleanView && (
        <button
          type="button"
          onClick={() => setCleanView(false)}
          className="fixed right-4 top-4 z-50 inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] px-4 text-xs font-medium text-[#292524] opacity-60 shadow-sm transition-opacity hover:opacity-100 cursor-pointer"
        >
          <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Exit Clean Frame</span>
        </button>
      )}
    </div>
  );
}
