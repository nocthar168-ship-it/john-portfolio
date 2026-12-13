import { useEffect, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, Close, Menu, MusicNote } from './Icons';
import {
  getSoundtrackSnapshot,
  subscribeSoundtrack,
  toggleSoundtrack,
} from '../lib/soundtrackStore';
import { useLanguage } from '../i18n/LanguageContext';

const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'work', key: 'work' },
  { id: 'contact', key: 'contact' },
];

function MusicBars({ playing }) {
  return (
    <span className={`music-eq ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function LanguageSwitch() {
  const { lang, setLang, copy } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={copy.common.language}>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={lang === 'en' ? 'is-active' : ''}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('km')}
        aria-pressed={lang === 'km'}
        className={lang === 'km' ? 'is-active' : ''}
        lang="km"
      >
        ខ្មែរ
      </button>
    </div>
  );
}

export default function Header() {
  const { copy } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const music = useSyncExternalStore(
    subscribeSoundtrack,
    getSoundtrackSnapshot,
    getSoundtrackSnapshot
  );

  const musicLabel = music.playing ? copy.header.pauseMusic : copy.header.playMusic;
  const musicDisabled = music.loading || music.error;
  const needsMusicPrompt = music.blocked && !music.playing;
  const musicButtonClass = `music-toggle-btn ${needsMusicPrompt ? 'needs-interaction' : ''}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-ink/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="group flex items-center gap-3"
            onClick={() => setOpen(false)}
            aria-label={copy.header.home}
          >
            <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-gradient-to-br from-sakura via-sakura-bright to-glow-violet font-display text-[13px] font-bold text-ink shadow-[0_0_28px_-6px_rgba(255,168,200,0.65)] transition-transform duration-300 group-hover:-rotate-6">
              J
            </span>
            <span className="hidden font-display text-[15px] font-semibold tracking-tight text-white/90 sm:inline">
              john<span className="text-sakura">.</span>
            </span>
          </a>
          <LanguageSwitch />
        </div>

        <nav className="hidden items-center gap-7 md:flex" aria-label={copy.header.primary}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`group relative py-1 text-sm font-medium transition-colors ${
                active === item.id ? 'text-white' : 'text-white/55 hover:text-white'
              }`}
            >
              {copy.nav[item.key]}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-sakura to-glow-violet transition-all duration-300 ${
                  active === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          ))}

          <button
            type="button"
            onClick={toggleSoundtrack}
            disabled={musicDisabled}
            aria-label={musicLabel}
            title={`${musicLabel} — MIXTAPE III · HB Remix`}
            data-audio-control
            className={musicButtonClass}
          >
            {music.playing ? (
              <MusicBars playing />
            ) : (
              <MusicNote className="h-4 w-4 text-sakura" />
            )}
            <span className="hidden text-[11px] xl:inline">
              {music.playing
                ? copy.header.pause
                : needsMusicPrompt
                  ? copy.header.tapForMusic
                  : copy.header.music}
            </span>
          </button>

          <a href="#contact" className="btn-primary">
            {copy.common.letsTalk}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleSoundtrack}
            disabled={musicDisabled}
            aria-label={musicLabel}
            title={`${musicLabel} — MIXTAPE III · HB Remix`}
            data-audio-control
            className={`${musicButtonClass} music-toggle-btn--icon`}
          >
            {music.playing ? (
              <MusicBars playing />
            ) : (
              <MusicNote className="h-4 w-4 text-sakura" />
            )}
          </button>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white/90 backdrop-blur-md transition hover:bg-white/10"
            aria-label={open ? copy.header.closeMenu : copy.header.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed left-4 right-4 top-[84px] z-50 origin-top rounded-2xl border border-white/10 bg-[#0b0818] p-3 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.95)] transition-all duration-300 md:hidden ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
        }`}
      >
        <nav className="flex flex-col" aria-label={copy.header.primary}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] transition-colors ${
                active === item.id
                  ? 'bg-white/[0.07] text-white'
                  : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
              }`}
              onClick={() => setOpen(false)}
            >
              {copy.nav[item.key]}
              {active === item.id && <span className="h-1.5 w-1.5 rounded-full bg-sakura" />}
            </a>
          ))}
          <a href="#contact" className="btn-primary mt-2" onClick={() => setOpen(false)}>
            {copy.common.letsTalk}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
