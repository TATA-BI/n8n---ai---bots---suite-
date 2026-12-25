import { useEffect, useRef } from 'react';
import { Calendar, DollarSign, Mic, Wifi, Battery, Bot } from 'lucide-react';
import { ActionKey, BusinessPreset, ChatBubble } from '../data/presets';

interface ChatTabletProps {
  preset: BusinessPreset;
  messages: ChatBubble[];
  isTyping: boolean;
  lastAction: ActionKey | null;
  onAction: (key: ActionKey) => void;
  widthPx?: number;
  heightPx?: number;
}

export function ChatTablet({
  preset,
  messages,
  isTyping,
  lastAction,
  onAction,
  widthPx = 346,
  heightPx = 548,
}: ChatTabletProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const buttons: Array<{
    key: ActionKey;
    label: string;
    bg: string;
    text: string;
    icon: typeof Calendar;
  }> = [
    {
      key: 'book',
      label: 'Book Now',
      bg: preset.primary,
      text: preset.textOnPrimary,
      icon: Calendar,
    },
    {
      key: 'price',
      label: 'Get Price',
      bg: preset.secondary,
      text: preset.textOnSecondary,
      icon: DollarSign,
    },
    {
      key: 'voice',
      label: 'Send Voice',
      bg: preset.tertiary,
      text: preset.textOnTertiary,
      icon: Mic,
    },
  ];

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
        {/* Status Bar */}
        <div className="flex h-7 items-center justify-between border-b border-stone-200/70 bg-white/95 px-4 font-mono text-[10px] font-medium tabular-nums text-stone-500">
          <span>14:03</span>
          <div className="h-[5px] w-10 rounded-full bg-stone-300/80" />
          <div className="flex items-center gap-1.5 text-stone-600">
            <Wifi className="h-3 w-3" aria-hidden="true" />
            <Battery className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>

        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-stone-200/80 bg-white px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: preset.softTint,
                borderColor: preset.bezelBorder,
                color: preset.inkAccent,
              }}
            >
              <Bot className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[13px] font-semibold leading-tight text-[#1C1917]">
                {preset.botName}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-stone-500">
                {preset.channel}
              </p>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold tracking-wider"
            style={{
              backgroundColor: preset.softTint,
              borderColor: `${preset.primary}45`,
              color: preset.inkAccent,
            }}
          >
            LIVE
          </span>
        </div>

        {/* Scrollable Message Thread */}
        <div
          ref={scrollRef}
          className="chat-scroll flex-1 space-y-2.5 overflow-y-auto bg-[#FAF7F2]/65 px-3.5 py-3.5"
        >
          {messages.map((msg) => {
            const isClient = msg.sender === 'client';
            return (
              <div
                key={msg.id}
                className={`msg-enter flex ${isClient ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-[1.44] ${
                    isClient
                      ? 'rounded-br-sm border border-stone-200/90 bg-[#1C1917] text-[#FAF7F2] shadow-sm'
                      : 'rounded-bl-sm border bg-white text-[#1C1917] shadow-[0_2px_10px_rgba(44,33,20,0.06)]'
                  }`}
                  style={
                    isClient ? undefined : { borderColor: `${preset.primary}40` }
                  }
                >
                  {msg.isVoice ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: preset.tertiary }}
                        >
                          <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="flex h-5 items-center gap-[3px]">
                          {[0.5, 0.9, 0.65, 1, 0.75, 0.55, 0.95, 0.6, 0.85, 0.5, 0.7, 0.45].map(
                            (h, idx) => (
                              <span
                                key={idx}
                                className="voice-bar w-[2.5px] rounded-full"
                                style={{
                                  height: `${Math.round(h * 16)}px`,
                                  backgroundColor: isClient ? '#E8DCC8' : preset.tertiary,
                                  animationDelay: `${idx * 65}ms`,
                                }}
                              />
                            )
                          )}
                        </div>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isClient ? 'text-stone-300' : 'text-stone-500'
                          }`}
                        >
                          {msg.voiceDuration ?? '0:08'}
                        </span>
                      </div>
                      <p
                        className={`text-[11.5px] ${
                          isClient ? 'text-stone-200' : 'text-stone-600'
                        }`}
                      >
                        “{msg.text}”
                      </p>
                    </div>
                  ) : (
                    <p>{msg.text}</p>
                  )}
                  <span
                    className={`mt-1 block text-right font-mono text-[9.5px] tabular-nums ${
                      isClient ? 'text-stone-400' : 'text-stone-400'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="msg-enter flex justify-start">
              <div
                className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border bg-white px-3.5 py-2.5 shadow-sm"
                style={{ borderColor: `${preset.primary}40` }}
              >
                <span className="text-[11px] font-medium text-stone-600">
                  AI replying
                </span>
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full"
                  style={{ backgroundColor: preset.primary, animationDelay: '0ms' }}
                />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full"
                  style={{ backgroundColor: preset.primary, animationDelay: '120ms' }}
                />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full"
                  style={{ backgroundColor: preset.primary, animationDelay: '240ms' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Dock: 3 Vibrant Tasteful Pill Buttons */}
        <div className="border-t border-stone-200/80 bg-white px-3 py-3">
          <p className="mb-2 text-center text-[10.5px] font-medium text-stone-500">
            Tap to test instant AI reply
          </p>
          <div className="grid grid-cols-3 gap-2">
            {buttons.map((btn) => {
              const Icon = btn.icon;
              const isActive = lastAction === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => onAction(btn.key)}
                  className={`flex items-center justify-center gap-1 rounded-full px-2 py-2.5 text-[10.5px] font-semibold leading-none shadow-sm transition-transform duration-150 hover:brightness-105 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] ${
                    isActive
                      ? 'ring-2 ring-[#1C1917] ring-offset-1 ring-offset-white'
                      : ''
                  }`}
                  style={{
                    backgroundColor: btn.bg,
                    color: btn.text,
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
