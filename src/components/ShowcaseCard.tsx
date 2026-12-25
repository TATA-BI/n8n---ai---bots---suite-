import { useCallback, useEffect, useRef, useState } from 'react';
import { Workflow, Check, Eye, EyeOff } from 'lucide-react';
import {
  ActionKey,
  BUSINESS_PRESETS,
  BusinessPreset,
  ChatBubble,
} from '../data/presets';
import { ChatTablet } from './ChatTablet';
import { ResultTablet } from './ResultTablet';

interface ShowcaseCardProps {
  preset: BusinessPreset;
  onSelectPreset: (preset: BusinessPreset) => void;
  resetSignal: number;
}

export function ShowcaseCard({
  preset,
  onSelectPreset,
  resetSignal,
}: ShowcaseCardProps) {
  const [messages, setMessages] = useState<ChatBubble[]>(preset.initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [lastAction, setLastAction] = useState<ActionKey | null>(null);
  const [activeStep, setActiveStep] = useState(3);
  const [record, setRecord] = useState(preset.initialRecord);
  const [responseTime, setResponseTime] = useState('2.4s');
  const [bgFailed, setBgFailed] = useState(false);
  const [hideTabs, setHideTabs] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    BUSINESS_PRESETS.forEach((p) => {
      const img = new Image();
      img.src = p.bgImage;
    });
  }, []);

  useEffect(() => {
    setBgFailed(false);
  }, [preset.bgImage]);

  useEffect(() => {
    clearTimers();
    setMessages(preset.initialMessages);
    setIsTyping(false);
    setLastAction(null);
    setRecord(preset.initialRecord);
    setResponseTime(preset.actions.book.responseTime);
    setActiveStep(1);

    const t1 = window.setTimeout(() => setActiveStep(2), 180);
    const t2 = window.setTimeout(() => setActiveStep(3), 420);
    timersRef.current.push(t1, t2);

    return clearTimers;
  }, [preset, resetSignal, clearTimers]);

  const handleAction = useCallback(
    (key: ActionKey) => {
      clearTimers();
      const action = preset.actions[key];
      const stamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });

      setLastAction(key);
      setIsTyping(true);
      setActiveStep(1);

      const userBubble: ChatBubble = {
        id: `${preset.id}-${key}-user-${Date.now()}`,
        sender: 'client',
        text: action.userMessage,
        time: stamp,
        isVoice: action.isVoice,
        voiceDuration: action.voiceDuration,
      };
      setMessages((prev) => [...prev, userBubble]);

      const tStep2 = window.setTimeout(() => {
        setActiveStep(2);
      }, 210);

      const tReply = window.setTimeout(() => {
        setIsTyping(false);
        const aiBubble: ChatBubble = {
          id: `${preset.id}-${key}-ai-${Date.now()}`,
          sender: 'ai',
          text: action.aiMessage,
          time: stamp,
        };
        setMessages((prev) => [...prev, aiBubble]);
        setActiveStep(3);
        setResponseTime(action.responseTime);
        setRecord({
          leadName: preset.initialRecord.leadName,
          status: action.crmStatusLabel,
          detail: action.crmDetail,
          stage: action.crmStage,
        });
      }, 520);

      timersRef.current.push(tStep2, tReply);
    },
    [preset, clearTimers]
  );

  return (
    <div
      className="relative flex h-[800px] w-[1200px] shrink-0 flex-col overflow-hidden rounded-[24px] border bg-[#FAF7F2] shadow-[0_32px_80px_rgba(44,33,20,0.16),0_4px_18px_rgba(44,33,20,0.06)] select-none"
      style={{ borderColor: preset.bezelBorder }}
      role="region"
      aria-label={`${preset.botName} interactive showcase card`}
    >
      {/* Bespoke 3:2 Feathered Silk & Pearl Ribbon Background */}
      {!bgFailed ? (
        <img
          src={preset.bgImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${preset.baseIvory} 0%, ${preset.softTint} 100%)`,
          }}
        />
      )}

      {/* Silky feathered left ivory blend — guarantees >15:1 contrast & dissolves any midline transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(90deg, ${preset.baseIvory} 0%, ${preset.baseIvory}FA 38%, ${preset.baseIvory}EB 49%, ${preset.baseIvory}75 58%, ${preset.baseIvory}00 72%)`,
        }}
      />

      {/* Subtle golden-pearl top sheen for editorial Vogue polish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,253,250,0.42) 0%, rgba(255,253,250,0) 22%, rgba(239,231,220,0) 80%, rgba(239,231,220,0.34) 100%)',
        }}
      />

      {/* Tiny subtle Hide Bottom Tabs toggle in top-right corner */}
      <button
        type="button"
        onClick={() => setHideTabs((prev) => !prev)}
        title={hideTabs ? 'Show Bottom Tabs' : 'Hide Bottom Tabs'}
        aria-label={hideTabs ? 'Show bottom tabs' : 'Hide bottom tabs'}
        aria-pressed={hideTabs}
        className={`absolute right-4 top-4 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full border bg-white/85 text-stone-600 shadow-sm transition-opacity duration-150 hover:text-[#1C1917] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] ${
          hideTabs ? 'opacity-30 hover:opacity-100' : 'opacity-70 hover:opacity-100'
        }`}
        style={{ borderColor: preset.bezelBorder }}
      >
        {hideTabs ? (
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {/* Main Stage: Left Bold Editorial Headline + Right Dual Frosted-Pearl Tablets */}
      <div
        className={`relative z-10 flex flex-1 items-center gap-[36px] px-[48px] ${
          hideTabs ? 'py-[36px]' : 'pt-[34px] pb-[22px]'
        }`}
      >
        {/* LEFT COLUMN */}
        <div className="flex w-[378px] shrink-0 flex-col justify-center">
          {/* Bright eyebrow tag shown when bottom tabs are visible */}
          {!hideTabs && (
            <p
              className="mb-3 text-[11px] font-bold tracking-[0.09em]"
              style={{ color: preset.inkAccent }}
            >
              5 LIVE INDUSTRY DEMOS • CLICK TABS BELOW
            </p>
          )}

          {/* Crisp n8n + AI Automation badge */}
          <div className="mb-5">
            <span
              className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-4 py-1.5 text-[12.5px] font-semibold tracking-wide shadow-[0_2px_8px_rgba(44,33,20,0.06)]"
              style={{
                borderColor: preset.bezelBorder,
                color: preset.inkAccent,
              }}
            >
              <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>n8n + AI Automation</span>
            </span>
          </div>

          {/* Sharp Editorial Serif Title in deep charcoal-espresso */}
          <h1
            key={preset.id}
            className="msg-enter font-serif text-[42px] font-bold leading-[1.09] tracking-[-0.015em] text-[#1C1917]"
            style={{ textWrap: 'balance' }}
          >
            {preset.botName}
          </h1>

          {/* Crisp subtitle */}
          <p className="mt-3.5 text-[15.5px] font-medium leading-[1.45] text-[#44403C]">
            {preset.benefit}
          </p>

          {/* Delicate metallic accent rule */}
          <div
            className="mt-5 h-[2.5px] w-16 rounded-full transition-colors duration-200"
            style={{
              background: `linear-gradient(90deg, ${preset.primary} 0%, ${preset.secondary} 100%)`,
            }}
            aria-hidden="true"
          />

          {/* 3 Clear Checkmark Benefits */}
          <ul
            className="mt-5 space-y-2.5"
            aria-label={`${preset.botName} key capabilities`}
          >
            {preset.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.38] text-[#292524]"
              >
                <span
                  className="mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: preset.softTint,
                    borderColor: `${preset.primary}60`,
                    color: preset.primary,
                  }}
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Quiet fashion palette metadata */}
          <div className="mt-5 flex items-center gap-2 text-[12px] font-medium text-stone-500">
            <span style={{ color: preset.inkAccent }}>{preset.category}</span>
            <span aria-hidden="true" className="text-stone-400">
              ·
            </span>
            <span>{preset.tagline}</span>
          </div>
        </div>

        {/* RIGHT COLUMN — Two Sleek Upright Frosted-Pearl Tablets */}
        <div className="flex flex-1 items-center justify-end gap-[22px]">
          <ChatTablet
            preset={preset}
            messages={messages}
            isTyping={isTyping}
            lastAction={lastAction}
            onAction={handleAction}
          />
          <ResultTablet
            preset={preset}
            activeStep={activeStep}
            record={record}
            responseTime={responseTime}
          />
        </div>
      </div>

      {/* BOTTOM SWITCHER BAR — 5 Pastel-Jewel Luxury Theme Tabs */}
      {!hideTabs && (
        <div
          className="relative z-10 flex h-[92px] shrink-0 items-center border-t bg-[#FFFDFA]/92 px-[34px]"
          style={{ borderColor: preset.bezelBorder }}
        >
          <div className="grid w-full grid-cols-5 gap-3">
            {BUSINESS_PRESETS.map((item) => {
              const isActive = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPreset(item)}
                  className="group relative flex flex-col justify-center overflow-hidden rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
                  style={
                    isActive
                      ? {
                          backgroundColor: item.primary,
                          borderColor: item.primary,
                          color: item.textOnPrimary,
                          boxShadow: `0 6px 18px ${item.primary}38`,
                        }
                      : {
                          backgroundColor: '#FFFFFF',
                          borderColor: item.bezelBorder,
                          color: '#1C1917',
                        }
                  }
                >
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        background: `linear-gradient(90deg, ${item.primary} 0%, ${item.secondary} 100%)`,
                      }}
                    />
                  )}
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate font-display text-[13px] font-bold leading-tight ${
                        isActive ? 'text-white' : 'text-[#1C1917]'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: isActive ? '#FFFFFF' : item.primary,
                      }}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className={`mt-1 truncate text-[11px] font-medium ${
                      isActive ? 'text-white/90' : 'text-stone-500'
                    }`}
                  >
                    {item.botName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
