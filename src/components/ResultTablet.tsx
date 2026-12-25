import { Check, MessageSquare, Zap, Database, ArrowRight } from 'lucide-react';
import { BusinessPreset } from '../data/presets';

interface ResultTabletProps {
  preset: BusinessPreset;
  activeStep: number;
  record: {
    leadName: string;
    status: string;
    detail: string;
    stage: string;
  };
  responseTime: string;
  widthPx?: number;
  heightPx?: number;
}

export function ResultTablet({
  preset,
  activeStep,
  record,
  responseTime,
  widthPx = 318,
  heightPx = 548,
}: ResultTabletProps) {
  const stepIcons = [MessageSquare, Zap, Database];

  return (
    <div
      className="flex shrink-0 flex-col rounded-[30px] border p-[9px] shadow-[0_24px_56px_rgba(44,33,20,0.14),0_2px_10px_rgba(44,33,20,0.06)] transition-[width,height] duration-200 ease-out"
      style={{
        width: `${widthPx}px`,
        height: `${heightPx}px`,
        background: `linear-gradient(145deg, #FFFFFF 0%, ${preset.softTint} 50%, ${preset.bezelBorder} 100%)`,
        borderColor: preset.bezelBorder,
      }}
    >
      {/* Crisp Frosted Pearl-White Screen */}
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-[22px] border bg-[#FFFDFA]/94"
        style={{ borderColor: 'rgba(180, 165, 145, 0.32)' }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-stone-200/80 bg-white px-4 py-3.5">
          <div>
            <p className="font-display text-[13px] font-semibold leading-tight text-[#1C1917]">
              Business Result
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-stone-500">
              {preset.crmName}
            </p>
          </div>
          <span
            className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums"
            style={{
              backgroundColor: preset.softTint,
              borderColor: `${preset.primary}45`,
              color: preset.inkAccent,
            }}
          >
            {responseTime}
          </span>
        </div>

        {/* 3 Animated Status Steps */}
        <div className="flex-1 bg-[#FAF7F2]/60 px-4 pt-4 pb-3">
          <div className="relative space-y-3">
            {/* Subtle vertical champagne connector */}
            <div
              className="pointer-events-none absolute bottom-[26px] left-[19px] top-[26px] w-[1.5px]"
              style={{ backgroundColor: preset.bezelBorder }}
              aria-hidden="true"
            />

            {preset.steps.map((step, index) => {
              const stepNumber = index + 1;
              const isCompleted = activeStep >= stepNumber;
              const isCurrent = activeStep === stepNumber;
              const Icon = stepIcons[index];

              return (
                <div
                  key={step.num}
                  className={`relative flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-200 ${
                    isCurrent ? 'step-enter shadow-sm' : ''
                  }`}
                  style={{
                    backgroundColor: isCompleted ? '#FFFFFF' : '#F6F2EC',
                    borderColor: isCurrent
                      ? preset.primary
                      : isCompleted
                      ? `${preset.primary}45`
                      : 'rgba(180, 165, 145, 0.30)',
                  }}
                >
                  <div
                    className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-200"
                    style={
                      isCompleted
                        ? {
                            backgroundColor:
                              stepNumber === 3 ? preset.secondary : preset.primary,
                            color: '#FFFFFF',
                          }
                        : {
                            backgroundColor: '#EAE2D7',
                            color: '#78716C',
                          }
                    }
                  >
                    {isCompleted && stepNumber < activeStep ? (
                      <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[12.5px] font-semibold leading-tight ${
                        isCompleted ? 'text-[#1C1917]' : 'text-stone-500'
                      }`}
                    >
                      {step.num}. {step.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-stone-500">
                      {step.subtitle}
                    </p>
                  </div>

                  {isCompleted && (
                    <Check
                      className="h-4 w-4 shrink-0"
                      style={{
                        color:
                          stepNumber === 3 ? preset.secondary : preset.primary,
                      }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Bold Result Numbers */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div
              className="rounded-xl border bg-white px-3 py-3 shadow-[0_2px_10px_rgba(44,33,20,0.04)]"
              style={{ borderColor: `${preset.primary}45` }}
            >
              <p
                className="font-display text-[26px] font-bold leading-none tracking-tight tabular-nums"
                style={{ color: preset.primary }}
              >
                {preset.metrics.leftValue}
              </p>
              <p className="mt-1.5 text-[11.5px] font-semibold text-[#292524]">
                {preset.metrics.leftLabel}
              </p>
            </div>

            <div
              className="rounded-xl border bg-white px-3 py-3 shadow-[0_2px_10px_rgba(44,33,20,0.04)]"
              style={{ borderColor: `${preset.secondary}45` }}
            >
              <p
                className="font-display text-[26px] font-bold leading-none tracking-tight tabular-nums"
                style={{ color: preset.secondary }}
              >
                {preset.metrics.rightValue}
              </p>
              <p className="mt-1.5 text-[11.5px] font-semibold text-[#292524]">
                {preset.metrics.rightLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Live Synced CRM Deal Summary */}
        <div className="border-t border-stone-200/80 bg-white px-4 py-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-semibold tracking-wide text-stone-500">
              Latest CRM Record
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
              style={{
                backgroundColor: preset.softTint,
                color: preset.inkAccent,
              }}
            >
              {record.status}
            </span>
          </div>
          <p className="mt-1.5 text-[13px] font-semibold text-[#1C1917]">
            {record.leadName}
          </p>
          <div className="mt-1 flex items-center justify-between gap-2 text-[11.5px] text-stone-600">
            <span className="truncate">{record.detail}</span>
            <span
              className="inline-flex shrink-0 items-center gap-1 font-semibold"
              style={{ color: preset.inkAccent }}
            >
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
              {record.stage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
