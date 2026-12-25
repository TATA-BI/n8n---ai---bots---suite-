import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { BUSINESS_PRESETS, BusinessPreset } from './data/presets';
import {
  ShowcaseCard,
  SHOWCASE_FORMATS,
  ShowcaseFormatConfig,
} from './components/ShowcaseCard';

export default function App() {
  const [activePreset, setActivePreset] = useState<BusinessPreset>(BUSINESS_PRESETS[0]);
  const [activeFormat, setActiveFormat] = useState<ShowcaseFormatConfig>(
    SHOWCASE_FORMATS[0]
  );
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
      const nextScale = Math.min(
        1,
        availW / activeFormat.width,
        availH / activeFormat.height
      );
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [cleanView, activeFormat.width, activeFormat.height]);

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
      {/* Quiet top bar with Format / Aspect Ratio Switcher beside Reset Chat */}
      {!cleanView && (
        <header className="w-full max-w-[1248px] px-4 pt-5 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-sm font-semibold tracking-tight text-[#1C1917]">
                Portfolio Showcase Preview
              </span>
              <span className="font-mono text-xs tabular-nums text-stone-500">
                {activeFormat.width} × {activeFormat.height} px · {activeFormat.ratio}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Format / Aspect Ratio Switcher */}
              <div
                role="tablist"
                aria-label="Card format and aspect ratio"
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] p-1 shadow-sm"
              >
                {SHOWCASE_FORMATS.map((fmt) => {
                  const isActive = fmt.id === activeFormat.id;
                  return (
                    <button
                      key={fmt.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveFormat(fmt)}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] ${
                        isActive
                          ? 'bg-[#1C1917] text-[#FAF7F2]'
                          : 'text-[#44403C] hover:bg-[#F5EFE6] hover:text-[#1C1917]'
                      }`}
                    >
                      <span>{fmt.label}</span>
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          isActive ? 'text-stone-300' : 'text-stone-400'
                        }`}
                      >
                        {fmt.width}×{fmt.height}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] px-4 text-xs font-medium text-[#292524] shadow-sm transition-colors hover:border-[#B88424] hover:text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Chat</span>
              </button>

              <button
                type="button"
                onClick={() => setCleanView(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#D4C7B4] bg-[#FFFDFA] px-4 text-xs font-medium text-[#292524] shadow-sm transition-colors hover:border-[#B88424] hover:text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clean Frame</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Centered exact scaled Showcase Container */}
      <main
        ref={stageRef}
        className="flex w-full flex-1 items-center justify-center px-3 pt-2 pb-5"
      >
        <div
          className="relative flex items-center justify-center transition-[width,height] duration-200 ease-out"
          style={{
            width: `${Math.round(activeFormat.width * scale)}px`,
            height: `${Math.round(activeFormat.height * scale)}px`,
          }}
        >
          <div
            style={{
              width: `${activeFormat.width}px`,
              height: `${activeFormat.height}px`,
              transform: scale < 1 ? `scale(${scale})` : undefined,
              transformOrigin: 'center center',
            }}
          >
            <ShowcaseCard
              preset={activePreset}
              format={activeFormat}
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
