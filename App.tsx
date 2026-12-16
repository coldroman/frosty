import React, { useState, useRef, useEffect } from 'react';
import { Icons } from './components/Icons';
import {
  DEFAULT_VISIBLE_COUNT,
  Language,
  PROFILE_CONFIG,
  SOCIAL_LINKS,
  SocialLink,
} from './data/profile';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lang, setLang] = useState<Language>('en');
  const [prevLang, setPrevLang] = useState<Language | null>(null);
  const [langAnimKey, setLangAnimKey] = useState(0);
  const [avatarError, setAvatarError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);
  const [handleCopied, setHandleCopied] = useState(false);
  const [channelSoonVisible, setChannelSoonVisible] = useState(false);
  const [telegramMenuOpen, setTelegramMenuOpen] = useState(false);

  const isDark = theme === 'dark';

  const animationTimeoutRef = useRef<number | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const handleCopyTimeoutRef = useRef<number | null>(null);
  const channelSoonTimeoutRef = useRef<number | null>(null);
  const langTimeoutRef = useRef<number | null>(null);
  const drawerContentRef = useRef<HTMLDivElement | null>(null);
  const [drawerHeight, setDrawerHeight] = useState(0);
  const scrollAccumulatorRef = useRef(0);
  const lastWheelTimeRef = useRef(0);

  const t = PROFILE_CONFIG.translations[lang];
  const primaryLinks = SOCIAL_LINKS.slice(0, DEFAULT_VISIBLE_COUNT);
  const extraLinks = SOCIAL_LINKS.slice(DEFAULT_VISIBLE_COUNT);
  const hiddenCount = extraLinks.length;

  useEffect(() => {
    const el = drawerContentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setDrawerHeight(el.scrollHeight);
    };

    updateHeight();

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateHeight);
      observer.observe(el);
    }

    window.addEventListener('resize', updateHeight);
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [lang, telegramMenuOpen]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 640 || isAnimating) return;

      const now = Date.now();
      if (now - lastWheelTimeRef.current > 240) {
        scrollAccumulatorRef.current = 0;
      }
      lastWheelTimeRef.current = now;
      scrollAccumulatorRef.current += e.deltaY;

      const threshold = 90;
      if (scrollAccumulatorRef.current > threshold && !isExpanded) {
        scrollAccumulatorRef.current = 0;
        setIsAnimating(true);
        setIsExpanded(true);
        if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current);
        animationTimeoutRef.current = window.setTimeout(() => {
          setIsAnimating(false);
        }, 640);
      } else if (scrollAccumulatorRef.current < -threshold && isExpanded) {
        scrollAccumulatorRef.current = 0;
        setIsAnimating(true);
        setIsExpanded(false);
        if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current);
        animationTimeoutRef.current = window.setTimeout(() => {
          setIsAnimating(false);
        }, 640);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isExpanded, isAnimating]);

  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      if (handleCopyTimeoutRef.current) clearTimeout(handleCopyTimeoutRef.current);
      if (channelSoonTimeoutRef.current) clearTimeout(channelSoonTimeoutRef.current);
      if (langTimeoutRef.current) clearTimeout(langTimeoutRef.current);
    };
  }, []);

  const copyToClipboard = async (textToCopy: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
        return;
      }
      throw new Error('Fallback clipboard required');
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = textToCopy;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  const handleTelegramChannelClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setChannelSoonVisible(true);
    if (channelSoonTimeoutRef.current) {
      clearTimeout(channelSoonTimeoutRef.current);
    }
    channelSoonTimeoutRef.current = window.setTimeout(() => {
      setChannelSoonVisible(false);
    }, 1800);
  };

  const handleLanguageChange = (nextLang: Language) => {
    if (nextLang === lang) return;

    setPrevLang(lang);
    setLang(nextLang);
    setLangAnimKey((prev) => prev + 1);

    if (langTimeoutRef.current) {
      clearTimeout(langTimeoutRef.current);
    }
    langTimeoutRef.current = window.setTimeout(() => {
      setPrevLang(null);
    }, 680);
  };

  const renderAnimatedText = (
    getText: (l: Language) => string,
    className = ''
  ) => {
    const currentText = getText(lang);
    const outgoingText = prevLang ? getText(prevLang) : null;
    const isSameText = outgoingText === currentText;

    return (
      <span className={`relative inline-grid ${className}`}>
        {outgoingText && !isSameText && (
          <span
            key={`out-${langAnimKey}`}
            aria-hidden="true"
            className="lang-text-out col-start-1 row-start-1 pointer-events-none select-none"
          >
            {outgoingText}
          </span>
        )}
        <span
          key={`in-${langAnimKey}`}
          className={`col-start-1 row-start-1 ${
            outgoingText && !isSameText ? 'lang-text-in' : ''
          }`}
        >
          {currentText}
        </span>
      </span>
    );
  };

  const handleToggleDrawer = () => {
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
    setIsAnimating(true);
    setIsExpanded((prev) => !prev);
    animationTimeoutRef.current = window.setTimeout(() => {
      setIsAnimating(false);
    }, 640);
  };

  const handleCopyDiscord = async (textToCopy?: string) => {
    if (!textToCopy) return;
    try {
      await copyToClipboard(textToCopy);
    } catch (err) {
      console.error('Failed to copy Discord tag:', err);
    }

    setDiscordCopied(true);
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setDiscordCopied(false);
    }, 1800);
  };

  const handleCopyHandle = async () => {
    try {
      await copyToClipboard(PROFILE_CONFIG.handle);
    } catch (err) {
      console.error('Failed to copy handle:', err);
    }

    setHandleCopied(true);
    if (handleCopyTimeoutRef.current) {
      clearTimeout(handleCopyTimeoutRef.current);
    }
    handleCopyTimeoutRef.current = window.setTimeout(() => {
      setHandleCopied(false);
    }, 1800);
  };

  const renderLinkItem = (social: SocialLink) => {
    const IconComponent = social.icon;

    const baseCardClasses = `frosted-link-card ${
      isDark ? 'frosted-link-card--dark' : 'frosted-link-card--light'
    } group relative flex w-full cursor-pointer select-none items-center justify-between overflow-hidden rounded-xl sm:rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3 sm:backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:hover:scale-[1.012] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 ${
      isDark
        ? 'border-white/[0.12] bg-white/[0.07] text-slate-100'
        : 'border-slate-900/[0.11] bg-white/75 sm:bg-white/58 text-slate-900'
    }`;

    const getIconWrapperClasses = (forceActive = false) =>
      `flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center transform-gpu transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        forceActive
          ? 'scale-[1.04] text-white'
          : isDark
            ? 'text-white sm:group-hover:scale-[1.04] sm:group-hover:text-white'
            : 'text-slate-900 sm:group-hover:scale-[1.04] sm:group-hover:text-white'
      }`;

    if (social.id === 'telegram') {
      return (
        <div key={social.id} className="relative flex flex-col">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={telegramMenuOpen}
            onClick={() => setTelegramMenuOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setTelegramMenuOpen((prev) => !prev);
              }
            }}
            style={{ '--brand-glow': social.glowColor } as React.CSSProperties}
            className={`${baseCardClasses} z-10 ${
              telegramMenuOpen ? 'is-brand-active scale-[1.012]' : ''
            }`}
          >
            <div
              aria-hidden="true"
              style={social.bgStyle}
              className={`pointer-events-none absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                telegramMenuOpen
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.02] group-hover:opacity-100 group-hover:scale-100'
              }`}
            />

            <div className="relative z-10 flex min-w-0 items-center gap-3 sm:gap-3.5">
              <div className={getIconWrapperClasses(telegramMenuOpen)}>
                <IconComponent className="h-6 w-6" />
              </div>

              <div className="flex min-w-0 flex-col text-left">
                <span
                  className={`truncate text-[13.5px] sm:text-[14.5px] font-semibold leading-tight tracking-wide transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    telegramMenuOpen
                      ? 'text-white'
                      : isDark
                        ? 'text-slate-100 group-hover:text-white'
                        : 'text-slate-900 group-hover:text-white'
                  }`}
                >
                  {social.name}
                </span>
                <span
                  className={`h-[14px] sm:h-[15px] overflow-hidden truncate text-[11px] sm:text-[11.5px] leading-[14px] sm:leading-[15px] transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    telegramMenuOpen
                      ? 'text-white/95'
                      : isDark
                        ? 'text-slate-300/80 group-hover:text-white/95'
                        : 'text-slate-600 group-hover:text-white/95'
                  }`}
                >
                  {renderAnimatedText((l) => social.subtitle[l])}
                </span>
              </div>
            </div>

            <div
              className={`relative z-10 ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                telegramMenuOpen
                  ? 'border-white/25 bg-black/15 text-white'
                  : isDark
                    ? 'border-white/[0.11] bg-white/[0.07] text-slate-300 group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white'
                    : 'border-slate-900/[0.11] bg-slate-900/[0.05] text-slate-700 group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white'
              }`}
            >
              <Icons.ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  telegramMenuOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </div>
          </div>

          <div
            aria-hidden={!telegramMenuOpen}
            className={`grid overflow-hidden transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              telegramMenuOpen
                ? 'mt-1.5 grid-rows-[1fr] opacity-100'
                : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden">
              <div
                className={`grid grid-cols-2 gap-1.5 rounded-xl sm:rounded-2xl border p-1.5 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  telegramMenuOpen
                    ? 'translate-y-0 scale-100'
                    : '-translate-y-2 scale-[0.97]'
                } ${
                  isDark
                    ? 'border-white/[0.12] bg-[#081526]/82 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.65)]'
                    : 'border-slate-900/[0.11] bg-white/75 shadow-[0_12px_26px_-6px_rgba(14,116,144,0.16)]'
                }`}
              >
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/opt flex items-center justify-center gap-1.5 rounded-lg sm:rounded-xl border px-2.5 py-2 text-[11.5px] sm:text-[12px] font-semibold transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                    isDark
                      ? 'border-white/[0.1] bg-white/[0.06] text-slate-100 hover:border-[#26A5E4] hover:bg-[#26A5E4] hover:text-white hover:shadow-[0_4px_14px_rgba(38,165,228,0.4)]'
                      : 'border-slate-900/[0.1] bg-white/70 text-slate-800 hover:border-[#26A5E4] hover:bg-[#26A5E4] hover:text-white hover:shadow-[0_4px_14px_rgba(38,165,228,0.35)]'
                  }`}
                >
                  <Icons.Send className="h-3.5 w-3.5 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/opt:translate-x-[0.6px] group-hover/opt:-translate-y-[0.6px]" />
                  <span className="truncate">
                    {renderAnimatedText(
                      (l) => PROFILE_CONFIG.translations[l].telegramDirect
                    )}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleTelegramChannelClick}
                  className={`group/opt relative flex w-full cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-lg sm:rounded-xl border px-2.5 py-2 text-[11.5px] sm:text-[12px] font-semibold transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                    channelSoonVisible
                      ? 'border-[#26A5E4] bg-[#26A5E4] text-white shadow-[0_4px_14px_rgba(38,165,228,0.4)]'
                      : isDark
                        ? 'border-white/[0.1] bg-white/[0.06] text-slate-100 hover:border-[#26A5E4] hover:bg-[#26A5E4] hover:text-white hover:shadow-[0_4px_14px_rgba(38,165,228,0.4)]'
                        : 'border-slate-900/[0.1] bg-white/70 text-slate-800 hover:border-[#26A5E4] hover:bg-[#26A5E4] hover:text-white hover:shadow-[0_4px_14px_rgba(38,165,228,0.35)]'
                  }`}
                >
                  <Icons.Radio
                    className={`h-3.5 w-3.5 shrink-0 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      channelSoonVisible ? 'opacity-90' : 'opacity-100'
                    }`}
                  />
                  <span className="truncate">
                    {channelSoonVisible
                      ? renderAnimatedText(
                          (l) => PROFILE_CONFIG.translations[l].soonBadge
                        )
                      : renderAnimatedText(
                          (l) => PROFILE_CONFIG.translations[l].telegramChannel
                        )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (social.id === 'discord') {
      return (
        <div
          key={social.id}
          role="button"
          tabIndex={0}
          onClick={() => handleCopyDiscord(social.copyText)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCopyDiscord(social.copyText);
            }
          }}
          style={{ '--brand-glow': social.glowColor } as React.CSSProperties}
          aria-label={`${social.name} — ${social.copyText ?? ''}`}
          className={baseCardClasses}
        >
          <div
            aria-hidden="true"
            style={social.bgStyle}
            className="pointer-events-none absolute inset-0 scale-[1.02] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100"
          />

          <div className="relative z-10 flex min-w-0 items-center gap-3 sm:gap-3.5">
            <div className={getIconWrapperClasses(false)}>
              <IconComponent className="h-6 w-6" />
            </div>

            <div className="flex min-w-0 flex-col text-left">
              <span
                className={`truncate text-[13.5px] sm:text-[14.5px] font-semibold leading-tight tracking-wide transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white ${
                  isDark ? 'text-slate-100' : 'text-slate-900'
                }`}
              >
                {social.name}
              </span>
              <span
                className={`h-[14px] sm:h-[15px] overflow-hidden truncate text-[11px] sm:text-[11.5px] leading-[14px] sm:leading-[15px] transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white/95 ${
                  isDark ? 'text-slate-300/80' : 'text-slate-600'
                }`}
              >
                {renderAnimatedText((l) => social.subtitle[l])}
              </span>
            </div>
          </div>

          <div className="relative z-10 ml-2 flex shrink-0 items-center gap-1.5">
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              title={t.discordOpenAria}
              aria-label={t.discordOpenAria}
              className={`flex h-8 w-8 items-center justify-center rounded-lg sm:rounded-xl border transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white hover:!bg-black/25 ${
                isDark
                  ? 'border-white/[0.11] bg-white/[0.07] text-slate-300'
                  : 'border-slate-900/[0.11] bg-slate-900/[0.05] text-slate-700'
              }`}
            >
              <Icons.ExternalLink className="h-3.5 w-3.5 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.6px]" />
            </a>

            <div className="relative">
              <div
                aria-live="polite"
                className={`pointer-events-none absolute -top-7 right-0 z-30 whitespace-nowrap rounded-lg border border-sky-200/25 bg-[#0a1628]/95 px-2 py-0.5 text-[10.5px] font-semibold tracking-wide text-sky-100 shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  discordCopied
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-1 opacity-0'
                }`}
              >
                {renderAnimatedText(
                  (l) => PROFILE_CONFIG.translations[l].copiedBadge
                )}
              </div>

              <div
                className={`relative flex h-8 w-8 items-center justify-center rounded-lg sm:rounded-xl border transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  discordCopied
                    ? 'border-emerald-300/50 bg-emerald-500/30 text-emerald-100'
                    : isDark
                      ? 'border-white/[0.11] bg-white/[0.07] text-slate-300 group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white'
                      : 'border-slate-900/[0.11] bg-slate-900/[0.05] text-slate-700 group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white'
                }`}
              >
                <Icons.Copy
                  className={`absolute h-3.5 w-3.5 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    discordCopied
                      ? 'opacity-0 scale-95'
                      : 'opacity-85 group-hover:opacity-100 group-hover:scale-[1.03]'
                  }`}
                />
                <Icons.Check
                  className={`absolute h-3.5 w-3.5 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    discordCopied ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <a
        key={social.id}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ '--brand-glow': social.glowColor } as React.CSSProperties}
        className={baseCardClasses}
      >
        <div
          aria-hidden="true"
          style={social.bgStyle}
          className="pointer-events-none absolute inset-0 scale-[1.02] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100"
        />

        <div className="relative z-10 flex min-w-0 items-center gap-3 sm:gap-3.5">
          <div className={getIconWrapperClasses(false)}>
            <IconComponent className="h-6 w-6" />
          </div>

          <div className="flex min-w-0 flex-col text-left">
            <span
              className={`truncate text-[13.5px] sm:text-[14.5px] font-semibold leading-tight tracking-wide transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              {social.name}
            </span>
            <span
              className={`h-[14px] sm:h-[15px] overflow-hidden truncate text-[11px] sm:text-[11.5px] leading-[14px] sm:leading-[15px] transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white/95 ${
                isDark ? 'text-slate-300/80' : 'text-slate-600'
              }`}
            >
              {renderAnimatedText((l) => social.subtitle[l])}
            </span>
          </div>
        </div>

        <div
          className={`relative z-10 ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/25 group-hover:bg-black/15 group-hover:text-white ${
            isDark
              ? 'border-white/[0.11] bg-white/[0.07] text-slate-300'
              : 'border-slate-900/[0.11] bg-slate-900/[0.05] text-slate-700'
          }`}
        >
          <Icons.ExternalLink className="h-3.5 w-3.5 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[0.6px] group-hover:-translate-y-[0.6px]" />
        </div>
      </a>
    );
  };

  return (
    <div
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-clip px-3.5 sm:px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isDark
          ? 'bg-[#020408] text-slate-100 selection:bg-sky-400/35 selection:text-white'
          : 'bg-[#e6eef7] text-slate-900 selection:bg-sky-600/20 selection:text-slate-950'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className={`bg-orb-1 absolute -top-[16%] -left-[4%] sm:left-[6%] h-[32rem] w-[38rem] sm:h-[46rem] sm:w-[54rem] rounded-full blur-xl sm:blur-2xl transition-opacity duration-900 ${
            isDark ? 'opacity-55' : 'opacity-95'
          }`}
          style={{
            background: isDark
              ? 'radial-gradient(circle at 30% 30%, #2b547e 0%, #0f2c42 42%, rgba(15, 44, 66, 0) 74%)'
              : 'radial-gradient(circle at 30% 30%, #5ca8e6 0%, #a8d4f8 46%, rgba(168, 212, 248, 0) 74%)',
          }}
        />

        <div
          className={`bg-orb-2 absolute top-[8%] -right-[12%] sm:right-[0%] h-[34rem] w-[40rem] sm:h-[48rem] sm:w-[56rem] rounded-full blur-xl sm:blur-2xl transition-opacity duration-900 ${
            isDark ? 'opacity-70' : 'opacity-90'
          }`}
          style={{
            background: isDark
              ? 'radial-gradient(circle at 60% 40%, #162c49 0%, #081220 45%, rgba(8, 18, 32, 0) 74%)'
              : 'radial-gradient(circle at 60% 40%, #769ce0 0%, #b8cff7 46%, rgba(184, 207, 247, 0) 74%)',
          }}
        />

        <div
          className={`bg-orb-3 absolute bottom-[2%] left-[2%] sm:left-[16%] h-[30rem] w-[36rem] sm:h-[42rem] sm:w-[50rem] rounded-full blur-xl sm:blur-2xl transition-opacity duration-900 ${
            isDark ? 'opacity-35' : 'opacity-90'
          }`}
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6b8ea8 0%, #1f384e 40%, rgba(31, 56, 78, 0) 72%)'
              : 'radial-gradient(circle, #64c7e3 0%, #b2e6f5 45%, rgba(178, 230, 245, 0) 72%)',
          }}
        />

        <div
          className={`bg-orb-4 absolute -bottom-[16%] -right-[2%] sm:right-[10%] h-[34rem] w-[40rem] sm:h-[50rem] sm:w-[58rem] rounded-full blur-xl sm:blur-2xl transition-opacity duration-900 ${
            isDark ? 'opacity-75' : 'opacity-90'
          }`}
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 50%, #111c42 0%, #060913 48%, rgba(6, 9, 19, 0) 75%)'
              : 'radial-gradient(circle at 50% 50%, #86aedb 0%, #c8dcf2 48%, rgba(200, 220, 242, 0) 75%)',
          }}
        />

        <div
          className={`absolute inset-0 transition-opacity duration-900 ${
            isDark ? 'opacity-100' : 'opacity-0'
          } bg-[radial-gradient(circle_at_center,rgba(2,4,8,0.32)_0%,rgba(2,4,8,0.90)_100%)]`}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-900 ${
            isDark ? 'opacity-0' : 'opacity-100'
          } bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12)_0%,rgba(198,216,236,0.58)_100%)]`}
        />
      </div>

      <main
        className={`relative z-10 w-[min(100%,400px)] sm:w-[min(100%,416px)] shrink-0 rounded-[28px] sm:rounded-[32px] border p-4 sm:p-5 backdrop-blur-md sm:backdrop-blur-xl transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? 'border-white/[0.12] bg-[#060b16]/82 sm:bg-[#060b16]/68 shadow-[0_28px_70px_-12px_rgba(0,0,0,0.88)]'
            : 'border-slate-900/[0.11] bg-white/82 sm:bg-white/62 shadow-[0_28px_70px_-12px_rgba(14,116,144,0.16)]'
        }`}
      >
        <div className="flex items-center justify-between">
          <div
            role="group"
            aria-label="Theme switcher"
            className={`relative inline-grid grid-cols-2 items-center rounded-full border p-0.5 backdrop-blur-md transition-colors duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDark
                ? 'border-white/[0.12] bg-slate-950/50'
                : 'border-slate-900/[0.11] bg-white/65 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]'
            }`}
          >
            <div
              aria-hidden="true"
              style={{
                transition: 'transform 680ms cubic-bezier(0.32, 0.72, 0, 1)',
              }}
              className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full will-change-transform transition-colors duration-450 ${
                !isDark ? 'translate-x-full' : 'translate-x-0'
              } ${
                isDark
                  ? 'bg-sky-400/25 ring-1 ring-sky-300/35 shadow-[0_2px_10px_rgba(56,189,248,0.22)]'
                  : 'bg-sky-500/20 ring-1 ring-sky-500/35 shadow-[0_2px_10px_rgba(14,165,233,0.2)]'
              }`}
            />
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={isDark}
              aria-label={t.themeDarkAria}
              title={t.themeDarkAria}
              className={`relative z-10 flex h-6 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-350 active:scale-90 ${
                isDark
                  ? 'text-sky-100'
                  : 'text-slate-600/80 hover:bg-sky-500/10 hover:text-sky-900'
              }`}
            >
              <Icons.Moon
                className={`h-3.5 w-3.5 transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDark ? 'rotate-0 scale-100' : '-rotate-45 scale-90'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={!isDark}
              aria-label={t.themeLightAria}
              title={t.themeLightAria}
              className={`relative z-10 flex h-6 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-350 active:scale-90 ${
                !isDark
                  ? 'text-sky-700'
                  : 'text-slate-300/75 hover:bg-sky-400/10 hover:text-white'
              }`}
            >
              <Icons.Sun
                className={`h-3.5 w-3.5 transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  !isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-90'
                }`}
              />
            </button>
          </div>

          <div
            role="group"
            aria-label="Language switcher"
            className={`relative inline-grid grid-cols-2 items-center rounded-full border p-0.5 backdrop-blur-md transition-colors duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDark
                ? 'border-white/[0.12] bg-slate-950/50'
                : 'border-slate-900/[0.11] bg-white/65 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]'
            }`}
          >
            <div
              aria-hidden="true"
              style={{
                transition: 'transform 680ms cubic-bezier(0.32, 0.72, 0, 1)',
              }}
              className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full will-change-transform transition-colors duration-450 ${
                lang === 'ru' ? 'translate-x-full' : 'translate-x-0'
              } ${
                isDark
                  ? 'bg-sky-400/25 ring-1 ring-sky-300/35 shadow-[0_2px_10px_rgba(56,189,248,0.22)]'
                  : 'bg-sky-500/20 ring-1 ring-sky-500/35 shadow-[0_2px_10px_rgba(14,165,233,0.2)]'
              }`}
            />
            <button
              type="button"
              onClick={() => handleLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-wider transition-colors duration-350 active:scale-95 ${
                lang === 'en'
                  ? isDark
                    ? 'text-sky-100'
                    : 'text-sky-800'
                  : isDark
                    ? 'text-slate-300/75 hover:bg-sky-400/10 hover:text-white'
                    : 'text-slate-600/80 hover:bg-sky-500/10 hover:text-sky-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange('ru')}
              aria-pressed={lang === 'ru'}
              className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-wider transition-colors duration-350 active:scale-95 ${
                lang === 'ru'
                  ? isDark
                    ? 'text-sky-100'
                    : 'text-sky-800'
                  : isDark
                    ? 'text-slate-300/75 hover:bg-sky-400/10 hover:text-white'
                    : 'text-slate-600/80 hover:bg-sky-500/10 hover:text-sky-900'
              }`}
            >
              RU
            </button>
          </div>
        </div>

        <header className="flex flex-col items-center text-center -mt-2 sm:-mt-3">
          <div className="mb-2.5 sm:mb-3">
            <div
              className={`group/avatar h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full shadow-inner sm:transition-transform sm:duration-500 sm:ease-[cubic-bezier(0.22,1,0.36,1)] sm:hover:scale-[1.045] ${
                isDark
                  ? 'bg-slate-950/70 ring-1 ring-sky-200/25'
                  : 'bg-white/80 ring-1 ring-slate-900/15 shadow-[0_8px_20px_rgba(14,116,144,0.12)]'
              }`}
            >
              {PROFILE_CONFIG.avatarUrl && !avatarError ? (
                <img
                  src={PROFILE_CONFIG.avatarUrl}
                  alt={t.name}
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover sm:transition-transform sm:duration-500 sm:ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover/avatar:scale-[1.03]"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center ${
                    isDark
                      ? 'bg-gradient-to-br from-slate-800/80 via-[#0f2544]/85 to-slate-950/90'
                      : 'bg-gradient-to-br from-sky-100 via-white to-sky-200'
                  }`}
                >
                  <span
                    className={`text-xl sm:text-2xl font-bold tracking-wider ${
                      isDark ? 'text-sky-100' : 'text-sky-900'
                    }`}
                  >
                    {PROFILE_CONFIG.initials}
                  </span>
                </div>
              )}
            </div>
          </div>

          <h1
            className={`text-lg sm:text-xl font-bold tracking-tight transition-colors duration-450 ${
              isDark ? 'text-white drop-shadow-sm' : 'text-slate-900'
            }`}
          >
            {t.name}
          </h1>

          <div className="relative mt-0.5 inline-flex items-center justify-center">
            <button
              type="button"
              onClick={handleCopyHandle}
              title={t.copiedBadge}
              className={`group/handle inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] sm:text-xs font-medium tracking-wide transition-colors duration-350 active:scale-95 ${
                isDark
                  ? 'text-sky-300/90 hover:bg-sky-400/15 hover:text-sky-200'
                  : 'text-sky-700 hover:bg-sky-500/15 hover:text-sky-950'
              }`}
            >
              <span>{PROFILE_CONFIG.handle}</span>
              <span className="relative inline-flex h-3 w-3 items-center justify-center">
                <Icons.Copy
                  className={`absolute h-3 w-3 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    handleCopied
                      ? 'opacity-0 scale-95'
                      : 'opacity-70 group-hover/handle:opacity-100 group-hover/handle:scale-[1.03]'
                  }`}
                />
                <Icons.Check
                  className={`absolute h-3 w-3 text-emerald-500 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    handleCopied ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </span>
            </button>

            <div
              aria-live="polite"
              className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap rounded-lg border border-sky-200/25 bg-[#0a1628]/95 px-2 py-0.5 text-[10.5px] font-semibold tracking-wide text-sky-100 shadow-lg transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                handleCopied
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-1 opacity-0'
              }`}
            >
              {renderAnimatedText(
                (l) => PROFILE_CONFIG.translations[l].copiedBadge
              )}
            </div>
          </div>

          <p
            className={`mt-1.5 sm:mt-2 flex w-full max-w-none min-h-[2.75rem] sm:min-h-[2.85rem] items-center justify-center px-0.5 sm:px-1 text-[12.5px] sm:text-[13px] leading-snug sm:leading-relaxed transition-colors duration-450 ${
              isDark ? 'text-slate-200/90' : 'text-slate-600'
            }`}
          >
            {renderAnimatedText((l) => PROFILE_CONFIG.translations[l].bio)}
          </p>
        </header>

        <nav aria-label="Social links" className="mt-4 sm:mt-5 flex flex-col">
          <div className="flex flex-col gap-2 sm:gap-2.5 px-0.5 sm:px-1">
            {primaryLinks.map(renderLinkItem)}
          </div>

          {hiddenCount > 0 && (
            <>
              <div
                aria-hidden={!isExpanded}
                style={{
                  height: isExpanded ? `${drawerHeight}px` : '0px',
                  opacity: isExpanded ? 1 : 0,
                  willChange: isAnimating ? 'height, opacity' : 'auto',
                  transition:
                    'height 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 540ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`${
                  isAnimating || !isExpanded ? 'overflow-hidden' : 'overflow-visible'
                } ${!isExpanded ? 'pointer-events-none' : ''} ${
                  !isExpanded && !isAnimating ? 'invisible' : 'visible'
                }`}
              >
                <div
                  ref={drawerContentRef}
                  className="flex flex-col gap-2 sm:gap-2.5 px-0.5 sm:px-1 pt-2 sm:pt-2.5 pb-0.5"
                >
                  {extraLinks.map((social, idx) => (
                    <div
                      key={social.id}
                      style={{
                        willChange: isAnimating ? 'transform, opacity' : 'auto',
                        transition: `transform 640ms cubic-bezier(0.22, 1, 0.36, 1) ${
                          isExpanded ? idx * 48 : (extraLinks.length - 1 - idx) * 28
                        }ms, opacity 500ms cubic-bezier(0.22, 1, 0.36, 1) ${
                          isExpanded ? idx * 48 : 0
                        }ms`,
                        transform: isExpanded
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(0, -8px, 0)',
                        opacity: isExpanded ? 1 : 0,
                      }}
                    >
                      {renderLinkItem(social)}
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-0.5 sm:px-1">
                <button
                  type="button"
                  onClick={handleToggleDrawer}
                  aria-expanded={isExpanded}
                  style={{ '--brand-glow': 'rgba(56, 189, 248, 0.28)' } as React.CSSProperties}
                  className={`frosted-link-card ${
                    isDark ? 'frosted-link-card--dark' : 'frosted-link-card--light'
                  } mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl sm:rounded-2xl border px-4 py-2 sm:py-2.5 text-[13px] sm:text-[13.5px] font-medium backdrop-blur-md transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.012] active:scale-[0.99] ${
                    isDark
                      ? 'border-white/[0.12] bg-white/[0.07] text-sky-50 hover:border-sky-300/30 hover:bg-sky-400/15 hover:text-white'
                      : 'border-slate-900/[0.11] bg-white/60 text-slate-800 hover:border-sky-400/40 hover:bg-sky-500/15 hover:text-sky-950'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {renderAnimatedText((l) =>
                      isExpanded
                        ? PROFILE_CONFIG.translations[l].showLess
                        : PROFILE_CONFIG.translations[l].showMore
                    )}
                    <Icons.ChevronDown
                      style={{
                        transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className={`h-4 w-4 ${
                        isExpanded ? 'rotate-180' : 'rotate-0'
                      } ${isDark ? 'text-sky-200/90' : 'text-sky-700'}`}
                    />
                  </span>
                </button>
              </div>
            </>
          )}
        </nav>

        <footer
          className={`mt-4 sm:mt-5 flex items-center justify-between px-1.5 text-[10.5px] sm:text-[11px] font-medium tracking-wide select-none transition-colors duration-450 ${
            isDark ? 'text-slate-400/55' : 'text-slate-500/75'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Icons.LinkChain className="h-3 w-3 shrink-0 opacity-85" />
            <span>Frosty</span>
          </span>

          <span>
            © 2027{' '}
            {renderAnimatedText(
              (l) => PROFILE_CONFIG.translations[l].rightsReserved
            )}
          </span>
        </footer>
      </main>
    </div>
  );
}
