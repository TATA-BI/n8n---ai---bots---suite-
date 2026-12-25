import { Download, Copy, Check, RotateCcw } from 'lucide-react';
import {
  BannerAdjustments,
  EXPORT_FORMATS,
  EXPORT_SIZES,
  ExportFormatOption,
  ExportSizeOption,
  GRADE_PRESETS,
  GradePreset,
} from '../data/banners';
import { formatBytes } from '../utils/canvasRender';

interface ControlsExportPanelProps {
  adjustments: BannerAdjustments;
  onAdjustmentsChange: (patch: Partial<BannerAdjustments>) => void;
  onApplyPreset: (preset: GradePreset) => void;
  onResetAdjustments: () => void;
  isModified: boolean;
  selectedSize: ExportSizeOption;
  onSizeChange: (size: ExportSizeOption) => void;
  selectedFormat: ExportFormatOption;
  onFormatChange: (format: ExportFormatOption) => void;
  quality: number;
  onQualityChange: (q: number) => void;
  filename: string;
  onFilenameChange: (name: string) => void;
  estimatedBytes: number | null;
  onDownload: () => void;
  onCopy: () => void;
  downloadSaved: boolean;
  copyState: 'idle' | 'copied' | 'error';
  isExporting: boolean;
}

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  displayValue: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

function SliderRow({
  id,
  label,
  value,
  displayValue,
  min,
  max,
  step = 1,
  onChange,
}: SliderRowProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id} className="font-medium text-slate-300">
          {label}
        </label>
        <span className="font-mono tabular-nums text-slate-400">{displayValue}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="studio-slider"
      />
    </div>
  );
}

export function ControlsExportPanel({
  adjustments,
  onAdjustmentsChange,
  onApplyPreset,
  onResetAdjustments,
  isModified,
  selectedSize,
  onSizeChange,
  selectedFormat,
  onFormatChange,
  quality,
  onQualityChange,
  filename,
  onFilenameChange,
  estimatedBytes,
  onDownload,
  onCopy,
  downloadSaved,
  copyState,
  isExporting,
}: ControlsExportPanelProps) {
  return (
    <section
      id="export"
      className="mx-auto max-w-[1280px] border-t border-slate-400/15 px-6 py-14 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Framing & Color Grading */}
        <div className="rounded-2xl border border-slate-400/15 bg-[#0B111C] p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-100">
                Framing & Color Grading
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Fine-tune composition and contrast while keeping the left side clear for your avatar.
              </p>
            </div>
            {isModified && (
              <button
                type="button"
                onClick={onResetAdjustments}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 text-xs font-medium text-slate-300 transition-colors hover:border-slate-300/40 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* 1-click grade presets */}
          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            {GRADE_PRESETS.map((preset) => {
              const isMatch =
                adjustments.brightness === preset.values.brightness &&
                adjustments.contrast === preset.values.contrast &&
                adjustments.saturation === preset.values.saturation &&
                adjustments.hueShift === preset.values.hueShift &&
                Math.abs(adjustments.leftFade - preset.values.leftFade) < 0.01 &&
                adjustments.neuralOverlay === preset.values.neuralOverlay;

              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset)}
                  className={`h-9 rounded-lg border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isMatch
                      ? 'border-[#E2B45A]/70 bg-[#E2B45A]/15 text-[#F6E0B5]'
                      : 'border-slate-400/15 bg-[#101826] text-slate-300 hover:border-slate-400/35 hover:text-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <SliderRow
              id="ctrl-zoom"
              label="Crop Zoom"
              value={adjustments.zoom}
              displayValue={`${adjustments.zoom.toFixed(2)}×`}
              min={1}
              max={2}
              step={0.01}
              onChange={(zoom) => onAdjustmentsChange({ zoom })}
            />
            <SliderRow
              id="ctrl-left-fade"
              label="Left Avatar Fade"
              value={adjustments.leftFade}
              displayValue={`${Math.round(adjustments.leftFade * 100)}%`}
              min={0}
              max={1}
              step={0.01}
              onChange={(leftFade) => onAdjustmentsChange({ leftFade })}
            />
            <SliderRow
              id="ctrl-pan-x"
              label="Horizontal Pan"
              value={adjustments.panX}
              displayValue={`${Math.round(adjustments.panX * 100)}%`}
              min={0}
              max={1}
              step={0.01}
              onChange={(panX) => onAdjustmentsChange({ panX })}
            />
            <SliderRow
              id="ctrl-pan-y"
              label="Vertical Pan"
              value={adjustments.panY}
              displayValue={`${Math.round(adjustments.panY * 100)}%`}
              min={0}
              max={1}
              step={0.01}
              onChange={(panY) => onAdjustmentsChange({ panY })}
            />
            <SliderRow
              id="ctrl-brightness"
              label="Exposure"
              value={adjustments.brightness}
              displayValue={`${adjustments.brightness}%`}
              min={75}
              max={130}
              step={1}
              onChange={(brightness) => onAdjustmentsChange({ brightness })}
            />
            <SliderRow
              id="ctrl-contrast"
              label="Contrast"
              value={adjustments.contrast}
              displayValue={`${adjustments.contrast}%`}
              min={80}
              max={135}
              step={1}
              onChange={(contrast) => onAdjustmentsChange({ contrast })}
            />
            <SliderRow
              id="ctrl-saturation"
              label="Saturation"
              value={adjustments.saturation}
              displayValue={`${adjustments.saturation}%`}
              min={60}
              max={145}
              step={1}
              onChange={(saturation) => onAdjustmentsChange({ saturation })}
            />
            <SliderRow
              id="ctrl-hue"
              label="Cyan / Gold Shift"
              value={adjustments.hueShift}
              displayValue={`${adjustments.hueShift > 0 ? '+' : ''}${adjustments.hueShift}°`}
              min={-25}
              max={25}
              step={1}
              onChange={(hueShift) => onAdjustmentsChange({ hueShift })}
            />
          </div>

          <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-400/15 pt-6">
            <div>
              <p className="text-sm font-medium text-slate-200">
                Subtle Neural Particles Overlay
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Adds crisp light nodes and fine connecting lines strictly over the right half.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={adjustments.neuralOverlay}
              onClick={() =>
                onAdjustmentsChange({ neuralOverlay: !adjustments.neuralOverlay })
              }
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                adjustments.neuralOverlay
                  ? 'border-[#E2B45A] bg-[#E2B45A]'
                  : 'border-slate-500/40 bg-[#101826]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full transition-transform duration-150 ${
                  adjustments.neuralOverlay
                    ? 'translate-x-6 bg-[#06090F]'
                    : 'translate-x-1 bg-slate-300'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right: Exact-Resolution Export */}
        <div className="rounded-2xl border border-slate-400/15 bg-[#0B111C] p-6 sm:p-8 lg:col-span-5">
          <h2 className="text-xl font-semibold tracking-tight text-slate-100">
            Export Banner
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Rendered directly at native resolution in your browser.
          </p>

          {/* Dimensions selector */}
          <div className="mt-6 space-y-2">
            <span className="block text-xs font-medium text-slate-300">Dimensions</span>
            <div className="space-y-2">
              {EXPORT_SIZES.map((size) => {
                const active = size.id === selectedSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => onSizeChange(size)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      active
                        ? 'border-[#E2B45A]/75 bg-[#E2B45A]/10 text-slate-100'
                        : 'border-slate-400/15 bg-[#101826] text-slate-300 hover:border-slate-400/35'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium">{size.label}</p>
                      <p className="text-xs text-slate-400">{size.note}</p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-200 whitespace-nowrap shrink-0">
                      {size.width} × {size.height}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Format selector */}
          <div className="mt-6 space-y-2">
            <span className="block text-xs font-medium text-slate-300">Format</span>
            <div className="grid grid-cols-3 gap-2">
              {EXPORT_FORMATS.map((fmt) => {
                const active = fmt.id === selectedFormat.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => onFormatChange(fmt)}
                    className={`rounded-lg border px-3 py-2.5 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                      active
                        ? 'border-[#E2B45A]/75 bg-[#E2B45A]/10 text-slate-100'
                        : 'border-slate-400/15 bg-[#101826] text-slate-300 hover:border-slate-400/35'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{fmt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compression quality slider for lossy formats */}
          {selectedFormat.id !== 'image/png' && (
            <div className="mt-5">
              <SliderRow
                id="ctrl-quality"
                label="Export Quality"
                value={quality}
                displayValue={`${Math.round(quality * 100)}%`}
                min={0.6}
                max={1}
                step={0.02}
                onChange={onQualityChange}
              />
            </div>
          )}

          {/* Output Filename */}
          <label className="mt-6 block space-y-2">
            <span className="block text-xs font-medium text-slate-300">File Name</span>
            <div className="flex items-center overflow-hidden rounded-lg border border-slate-400/20 bg-[#06090F] focus-within:ring-2 focus-within:ring-[#38BDF8]">
              <input
                type="text"
                value={filename}
                onChange={(e) => onFilenameChange(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-slate-100 outline-none"
              />
              <span className="border-l border-slate-400/15 px-3 py-2.5 font-mono text-xs text-slate-400">
                .{selectedFormat.ext}
              </span>
            </div>
          </label>

          {/* File Size Estimate */}
          <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
            <span>Estimated file size</span>
            <span className="font-mono tabular-nums text-slate-200">
              {estimatedBytes !== null ? formatBytes(estimatedBytes) : 'Calculating…'}
            </span>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              disabled={isExporting}
              onClick={onDownload}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#E2B45A] px-5 text-sm font-semibold text-[#06090F] transition-colors duration-150 hover:bg-[#ECC372] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B111C]"
            >
              {downloadSaved ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Saved {selectedSize.width}×{selectedSize.height} {selectedFormat.label}
                  </span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Download {selectedSize.width} × {selectedSize.height} {selectedFormat.label}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onCopy}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-400/20 bg-[#101826] px-4 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-300/40 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="h-4 w-4 text-[#E2B45A]" aria-hidden="true" />
                  <span>Copied PNG to Clipboard</span>
                </>
              ) : copyState === 'error' ? (
                <span>Clipboard unavailable — use Download</span>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy PNG to Clipboard</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            LinkedIn recommends <span className="font-mono tabular-nums text-slate-300">1584 × 396 px</span> in PNG or JPG under 8 MB. Upload under Profile → Background photo.
          </p>
        </div>
      </div>
    </section>
  );
}
