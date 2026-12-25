import { Download, Check } from 'lucide-react';

interface HeaderProps {
  onQuickDownload: () => void;
  downloadSaved: boolean;
  onSelectMockup: () => void;
}

export function Header({ onQuickDownload, downloadSaved, onSelectMockup }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-400/15 bg-[#06090F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#preview"
          className="text-lg font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
        >
          Banner Studio
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
        >
          <a
            href="#preview"
            className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
          >
            Preview
          </a>
          <a
            href="#variations"
            className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
          >
            Variations
          </a>
          <a
            href="#preview"
            onClick={onSelectMockup}
            className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
          >
            Mockup
          </a>
          <a
            href="#export"
            className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
          >
            Export
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onQuickDownload}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#E2B45A] px-4 text-sm font-semibold text-[#06090F] transition-colors duration-150 hover:bg-[#ECC372] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06090F]"
        >
          {downloadSaved ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Saved PNG</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download Banner</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
