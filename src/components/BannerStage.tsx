import React, { useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Upload,
  Moon,
  Sun,
  User,
  Briefcase,
  MapPin,
  Pencil,
  Check,
  Maximize2,
  X,
} from 'lucide-react';
import { BannerAdjustments, BannerAsset } from '../data/banners';
import { renderBannerToCanvas } from '../utils/canvasRender';

export type StageViewMode = 'clean' | 'safe-zones' | 'linkedin-desktop' | 'linkedin-mobile';

interface ProfileMockupData {
  name: string;
  headline: string;
  location: string;
  company: string;
  avatarUrl: string | null;
}

interface BannerStageProps {
  asset: BannerAsset;
  adjustments: BannerAdjustments;
  loadedImage: HTMLImageElement | null;
  imageError: boolean;
  viewMode: StageViewMode;
  onViewModeChange: (mode: StageViewMode) => void;
  onAdjustmentsChange: (patch: Partial<BannerAdjustments>) => void;
  onResetAdjustments: () => void;
  isModified: boolean;
  targetAspectRatio: number;
}

export function BannerStage({
  asset,
  adjustments,
  loadedImage,
  imageError,
  viewMode,
  onViewModeChange,
  onAdjustmentsChange,
  onResetAdjustments,
  isModified,
  targetAspectRatio,
}: BannerStageProps) {
  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lightboxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originPanX: number;
    originPanY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    originPanX: 0.5,
    originPanY: 0.5,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [mockupTheme, setMockupTheme] = useState<'dark' | 'light'>('dark');
  const [editingProfile, setEditingProfile] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [profile, setProfile] = useState<ProfileMockupData>({
    name: 'Elena Vance',
    headline: 'VP of Product Architecture · Building Intelligent Design Systems',
    location: 'London, United Kingdom',
    company: 'Northstar Systems',
    avatarUrl: null,
  });

  const renderWidth = 1584;
  const renderHeight = Math.round(renderWidth / targetAspectRatio);

  // Render live canvas preview identically to final export
  useEffect(() => {
    if (!mainCanvasRef.current || !loadedImage) return;
    renderBannerToCanvas(
      mainCanvasRef.current,
      loadedImage,
      asset,
      adjustments,
      renderWidth,
      renderHeight
    );
  }, [loadedImage, asset, adjustments, renderWidth, renderHeight, viewMode]);

  // Render fullscreen lightbox canvas if opened
  useEffect(() => {
    if (!lightboxOpen || !lightboxCanvasRef.current || !loadedImage) return;
    renderBannerToCanvas(
      lightboxCanvasRef.current,
      loadedImage,
      asset,
      adjustments,
      renderWidth,
      renderHeight
    );
  }, [lightboxOpen, loadedImage, asset, adjustments, renderWidth, renderHeight]);

  // Escape closes lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'clean' && viewMode !== 'safe-zones') return;
    if (e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originPanX: adjustments.panX,
      originPanY: adjustments.panY,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const sensitivity = Math.max(0.45, 1.35 / adjustments.zoom);
    const nextPanX = Math.max(
      0,
      Math.min(1, dragStateRef.current.originPanX - (dx / rect.width) * sensitivity)
    );
    const nextPanY = Math.max(
      0,
      Math.min(1, dragStateRef.current.originPanY - (dy / rect.height) * sensitivity)
    );
    onAdjustmentsChange({ panX: nextPanX, panY: nextPanY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfile((prev) => ({ ...prev, avatarUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const viewTabs: Array<{ id: StageViewMode; label: string }> = [
    { id: 'clean', label: 'Banner' },
    { id: 'safe-zones', label: 'Safe Zones' },
    { id: 'linkedin-desktop', label: 'LinkedIn Desktop' },
    { id: 'linkedin-mobile', label: 'LinkedIn Mobile' },
  ];

  const isMockupLight = mockupTheme === 'light';
  const cardBg = isMockupLight ? 'bg-white text-[#191919]' : 'bg-[#1B1F23] text-[#FFFFFFE6]';
  const cardSubText = isMockupLight ? 'text-[#666666]' : 'text-[#FFFFFF99]';
  const cardBorder = isMockupLight ? 'border-slate-300/80' : 'border-slate-700/80';
  const avatarRing = isMockupLight ? 'border-white' : 'border-[#1B1F23]';

  const renderCanvasBox = (roundedClass: string, allowDrag: boolean) => (
    <div
      className={`relative w-full overflow-hidden bg-[#070B16] ${roundedClass} ${
        allowDrag ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
      }`}
      style={{ aspectRatio: `${targetAspectRatio} / 1` }}
      onPointerDown={allowDrag ? handlePointerDown : undefined}
      onPointerMove={allowDrag ? handlePointerMove : undefined}
      onPointerUp={allowDrag ? handlePointerUp : undefined}
      onPointerCancel={allowDrag ? handlePointerUp : undefined}
    >
      {imageError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-r from-[#070B16] via-[#0E1729] to-[#12263A] px-6 text-center">
          <p className="text-sm font-medium text-slate-200">{asset.title}</p>
          <p className="mt-1 text-xs text-slate-400">Preview asset could not load.</p>
        </div>
      ) : (
        <canvas
          ref={mainCanvasRef}
          aria-label={`${asset.title} LinkedIn banner preview`}
          className="block h-full w-full select-none"
        />
      )}

      {/* Subtle loading veil before first image resolves */}
      {!loadedImage && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#070B16]">
          <div className="h-full w-full bg-gradient-to-r from-[#070B16] via-[#0F1A2E] to-[#102033]" />
        </div>
      )}

      {/* Precision Safe-Zone SVG Guide Overlay */}
      {viewMode === 'safe-zones' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1584 396"
          preserveAspectRatio="xMinYMax slice"
          aria-hidden="true"
        >
          {/* Left clean avatar corridor boundary */}
          <rect
            x="0"
            y="0"
            width="430"
            height="396"
            fill="rgba(56, 189, 248, 0.05)"
          />
          <line
            x1="430"
            y1="0"
            x2="430"
            y2="396"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Mobile cropped edges indicator (narrower horizontal focus) */}
          <rect
            x="24"
            y="24"
            width="1536"
            height="348"
            fill="none"
            stroke="rgba(226, 180, 90, 0.35)"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />

          {/* LinkedIn Desktop profile photo circle overlap (bottom-left) */}
          <circle
            cx="210"
            cy="392"
            r="158"
            fill="rgba(6, 10, 22, 0.58)"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeDasharray="7 5"
          />
          <text
            x="210"
            y="328"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="18"
            fontFamily="DM Sans, sans-serif"
            fontWeight="500"
          >
            Desktop Avatar Zone
          </text>
          <text
            x="210"
            y="354"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="14"
            fontFamily="JetBrains Mono, monospace"
          >
            Keep clear & dark
          </text>

          {/* LinkedIn Mobile profile photo overlap hint */}
          <circle
            cx="154"
            cy="396"
            r="102"
            fill="none"
            stroke="#E2B45A"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <text
            x="456"
            y="52"
            fill="#E2B45A"
            fontSize="16"
            fontFamily="DM Sans, sans-serif"
            fontWeight="500"
          >
            Primary Visual Corridor (visible on desktop & mobile)
          </text>
          <text
            x="48"
            y="52"
            fill="#7DD3FC"
            fontSize="15"
            fontFamily="DM Sans, sans-serif"
            fontWeight="500"
          >
            Quiet Left Margin
          </text>
        </svg>
      )}

      {/* Subtle fullscreen inspect trigger on banner view */}
      {(viewMode === 'clean' || viewMode === 'safe-zones') && loadedImage && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
          aria-label="Inspect full-width banner preview"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#06090F]/70 text-slate-200 border border-slate-400/20 backdrop-blur-sm transition-colors duration-150 hover:bg-[#06090F]/90 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );

  return (
    <section id="preview" className="mx-auto max-w-[1280px] px-6 pt-10 pb-14 lg:px-10 lg:pt-14">
      {/* Quiet Editorial Header */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1
            className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Futuristic LinkedIn Banner
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
            Deep midnight-navy gradient on the left for an unobstructed profile photo, flowing into holographic cyan-blue and warm gold 3D glass ribbons.
          </p>
        </div>

        {/* Unboxed tabular metadata line */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-mono tabular-nums text-slate-200">
            {renderWidth} × {renderHeight} px
          </span>
          <span aria-hidden="true">·</span>
          <span>{asset.paletteLabel}</span>
          <span aria-hidden="true">·</span>
          <span>No text</span>
        </div>
      </div>

      {/* Main Focal Stage */}
      {viewMode === 'linkedin-desktop' ? (
        <div className={`mx-auto w-full overflow-hidden rounded-2xl border shadow-2xl shadow-black/40 ${cardBg} ${cardBorder}`}>
          <div className="relative">
            {renderCanvasBox('rounded-none', false)}
            {/* Overlapping LinkedIn Desktop circular profile photo */}
            <div className="absolute -bottom-16 left-6 sm:-bottom-20 sm:left-8">
              <div
                className={`relative flex h-28 w-28 sm:h-36 sm:w-36 items-center justify-center overflow-hidden rounded-full border-4 bg-gradient-to-br from-slate-700 to-slate-900 shadow-lg ${avatarRing}`}
              >
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-12 w-12 sm:h-14 sm:w-14 text-slate-300" aria-hidden="true" />
                )}
              </div>
            </div>
          </div>

          <div className="px-6 pt-20 pb-7 sm:px-8 sm:pt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-tight">{profile.name}</h2>
                <p className={`mt-1 text-sm sm:text-[15px] leading-snug ${cardSubText}`}>
                  {profile.headline}
                </p>
                <div className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${cardSubText}`}>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {profile.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {profile.company}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 items-center rounded-full px-4 text-xs font-semibold ${
                      isMockupLight
                        ? 'bg-[#0A66C2] text-white'
                        : 'bg-[#70B5F9] text-[#06090F]'
                    }`}
                  >
                    Connect
                  </span>
                  <span
                    className={`inline-flex h-8 items-center rounded-full border px-4 text-xs font-semibold ${
                      isMockupLight
                        ? 'border-[#0A66C2] text-[#0A66C2]'
                        : 'border-[#70B5F9] text-[#70B5F9]'
                    }`}
                  >
                    Message
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMockupTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isMockupLight
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      : 'border-slate-600/80 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {isMockupLight ? (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isMockupLight ? 'Dark Card' : 'Light Card'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile((v) => !v)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isMockupLight
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      : 'border-slate-600/80 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {editingProfile ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{editingProfile ? 'Done' : 'Edit Profile'}</span>
                </button>
              </div>
            </div>

            {editingProfile && (
              <div
                className={`mt-6 grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-2 lg:grid-cols-4 ${
                  isMockupLight ? 'border-slate-200' : 'border-slate-700/70'
                }`}
              >
                <label className="block text-xs">
                  <span className={`mb-1 block font-medium ${cardSubText}`}>Name</span>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                      isMockupLight
                        ? 'border-slate-300 bg-slate-50 text-slate-900'
                        : 'border-slate-700 bg-[#0B111C] text-slate-100'
                    }`}
                  />
                </label>
                <label className="block text-xs">
                  <span className={`mb-1 block font-medium ${cardSubText}`}>Headline</span>
                  <input
                    type="text"
                    value={profile.headline}
                    onChange={(e) => setProfile((p) => ({ ...p, headline: e.target.value }))}
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                      isMockupLight
                        ? 'border-slate-300 bg-slate-50 text-slate-900'
                        : 'border-slate-700 bg-[#0B111C] text-slate-100'
                    }`}
                  />
                </label>
                <label className="block text-xs">
                  <span className={`mb-1 block font-medium ${cardSubText}`}>Location</span>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))}
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                      isMockupLight
                        ? 'border-slate-300 bg-slate-50 text-slate-900'
                        : 'border-slate-700 bg-[#0B111C] text-slate-100'
                    }`}
                  />
                </label>
                <div className="block text-xs">
                  <span className={`mb-1 block font-medium ${cardSubText}`}>Local Photo</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`inline-flex h-[38px] w-full items-center justify-center gap-2 rounded-lg border px-3 text-xs font-medium cursor-pointer transition-colors ${
                      isMockupLight
                        ? 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                        : 'border-slate-700 bg-[#0B111C] text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.avatarUrl ? 'Replace Photo' : 'Upload Preview'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : viewMode === 'linkedin-mobile' ? (
        <div className="flex justify-center">
          <div className={`w-full max-w-[420px] overflow-hidden rounded-2xl border shadow-2xl shadow-black/40 ${cardBg} ${cardBorder}`}>
            <div className="relative">
              {renderCanvasBox('rounded-none', false)}
              <div className="absolute -bottom-11 left-4">
                <div
                  className={`flex h-22 w-22 items-center justify-center overflow-hidden rounded-full border-4 bg-gradient-to-br from-slate-700 to-slate-900 shadow-lg ${avatarRing}`}
                >
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-10 w-10 text-slate-300" aria-hidden="true" />
                  )}
                </div>
              </div>
            </div>
            <div className="px-5 pt-14 pb-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">{profile.name}</h2>
                  <p className={`mt-1 text-xs leading-relaxed ${cardSubText}`}>{profile.headline}</p>
                  <p className={`mt-2 text-xs ${cardSubText}`}>
                    {profile.location} · {profile.company}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMockupTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  aria-label="Toggle mockup card theme"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border cursor-pointer ${
                    isMockupLight
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      : 'border-slate-600/80 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {isMockupLight ? (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <span
                  className={`inline-flex h-8 items-center justify-center rounded-full text-xs font-semibold ${
                    isMockupLight ? 'bg-[#0A66C2] text-white' : 'bg-[#70B5F9] text-[#06090F]'
                  }`}
                >
                  Connect
                </span>
                <span
                  className={`inline-flex h-8 items-center justify-center rounded-full border text-xs font-semibold ${
                    isMockupLight
                      ? 'border-[#0A66C2] text-[#0A66C2]'
                      : 'border-[#70B5F9] text-[#70B5F9]'
                  }`}
                >
                  Message
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-400/15 bg-[#0B111C] shadow-2xl shadow-black/45">
          {renderCanvasBox('rounded-none', true)}
        </div>
      )}

      {/* Clean Single-Row Toolbar Below Stage */}
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Preview modes"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-400/15 bg-[#0B111C] p-1"
        >
          {viewTabs.map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onViewModeChange(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  active
                    ? 'bg-[#172236] text-[#F8FAFC]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-400">
          {(viewMode === 'clean' || viewMode === 'safe-zones') && (
            <span className="hidden sm:inline">Drag banner to reposition within safe crop</span>
          )}
          {isModified && (
            <button
              type="button"
              onClick={onResetAdjustments}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2B45A] transition-colors hover:text-[#ECC372] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Adjustments</span>
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Inspection Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${asset.title} full preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060B]/95 p-6 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full preview"
            className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-[#0B111C] text-slate-200 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1440px] overflow-hidden rounded-xl border border-slate-400/20 shadow-2xl"
          >
            <canvas
              ref={lightboxCanvasRef}
              className="block w-full"
              style={{ aspectRatio: `${targetAspectRatio} / 1` }}
            />
          </div>
          <p className="mt-4 text-xs text-slate-400">
            {asset.title} · <span className="font-mono tabular-nums">{renderWidth} × {renderHeight} px</span> · Press Esc to close
          </p>
        </div>
      )}
    </section>
  );
}
