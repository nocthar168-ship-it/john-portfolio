import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { Angkor, ArrowUpRight, Blossom, PauseSolid, PlaySolid } from './Icons';
import { setSoundtrackToggle, updateSoundtrack } from '../lib/soundtrackStore';
import { useLanguage } from '../i18n/LanguageContext';

const TRACK = {
  title: 'MIXTAPE III',
  subtitle: "Don't Cry SuperBass 2026 (HB Remix)",
  artist: 'PIRONHB',
  src: '/media/soundtrack.mp3',
  sourceUrl: 'https://youtu.be/fIhC_gdCTFg',
};

function formatTime(value) {
  if (!Number.isFinite(value) || value < 0) return '0:00';

  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function Soundtrack() {
  const { copy, lang } = useLanguage();
  const audioRef = useRef(null);
  const toggleRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || failed) return;

    if (audio.paused) {
      if (audio.ended || (audio.duration && audio.currentTime >= audio.duration - 0.25)) {
        audio.currentTime = 0;
      }

      const attempt = audio.play();
      if (attempt?.catch) {
        attempt.catch(() => {
          setBlocked(true);
          updateSoundtrack({ blocked: true, playing: false });
        });
      }
    } else {
      audio.pause();
    }
  };

  toggleRef.current = toggle;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.7;

    const handlePlay = () => {
      setPlaying(true);
      setBlocked(false);
      updateSoundtrack({ playing: true, blocked: false, loading: false, error: false });
    };

    const handlePause = () => {
      setPlaying(false);
      updateSoundtrack({ playing: false });
    };

    const handleEnded = () => {
      setPlaying(false);
      setCurrentTime(audio.duration || 0);
      updateSoundtrack({ playing: false });
    };

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);

    const handleMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      updateSoundtrack({ loading: false });
    };

    const handleError = () => {
      setFailed(true);
      updateSoundtrack({ error: true, loading: false, playing: false });
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleMetadata);
    audio.addEventListener('error', handleError);

    updateSoundtrack({ loading: false });
    if (audio.readyState >= 1) handleMetadata();

    // Try to start as soon as the page opens. Browsers are allowed to reject this.
    const attempt = audio.play();
    if (attempt?.catch) {
      attempt.catch(() => {
        setBlocked(true);
        updateSoundtrack({ blocked: true, playing: false });
      });
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleMetadata);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  // If the browser blocked autoplay, use the very first pointer interaction as
  // the gesture needed to start the mix. Audio controls are excluded so they
  // can do their own play/pause handling.
  useEffect(() => {
    if (!blocked || failed) return undefined;

    const handleFirstInteraction = (event) => {
      if (event.target.closest?.('[data-audio-control]')) return;

      const audio = audioRef.current;
      if (!audio) return;

      const attempt = audio.play();
      if (attempt?.catch) attempt.catch(() => {});
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    return () => window.removeEventListener('pointerdown', handleFirstInteraction);
  }, [blocked, failed]);

  useEffect(() => {
    setSoundtrackToggle(() => toggleRef.current?.());
    return () => setSoundtrackToggle(null);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('music-blocked', blocked && !failed);
    return () => document.body.classList.remove('music-blocked');
  }, [blocked, failed]);

  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio) return;

    const value = Number(event.target.value);
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const playLabel = playing ? copy.soundtrack.pause : copy.soundtrack.play;
  const statusKey = failed ? 'failed' : blocked ? 'blocked' : playing ? 'playing' : 'ready';
  const statusText = copy.soundtrack.status[statusKey];

  return (
    <section id="soundtrack" className="relative pb-[clamp(4rem,8vw,7rem)]">
      <audio ref={audioRef} src={TRACK.src} preload="metadata" />

      <div className="container-x">
        <Reveal>
          <div className="card-glass khmer-frame relative overflow-hidden rounded-[32px] p-6 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-glow-violet/15 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-sakura/10 blur-[90px]" />

            <div className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12">
              <div>
                <p className="eyebrow" lang={lang}>
                  {copy.soundtrack.eyebrow}
                  {lang === 'en' && (
                    <span className="eyebrow-khmer" lang="km">
                      {copy.soundtrack.eyebrowAccent}
                    </span>
                  )}
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                  {copy.soundtrack.titleLine1}
                  <br />
                  <span className="text-gradient">{copy.soundtrack.titleLine2}</span>
                </h2>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={toggle}
                    disabled={failed}
                    data-audio-control
                    className="btn-primary"
                  >
                    {playing ? (
                      <PauseSolid className="h-3.5 w-3.5" />
                    ) : (
                      <PlaySolid className="h-3.5 w-3.5" />
                    )}
                    {playing ? copy.soundtrack.pause : copy.soundtrack.play}
                  </button>

                  <a
                    href={TRACK.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[11px] text-white/45 transition-colors hover:border-white/25 hover:text-white/80"
                  >
                    {copy.soundtrack.original}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px]">
                  <span className="font-medium text-white/65">
                    {TRACK.title} — {TRACK.subtitle}
                  </span>
                  <span className="text-white/30">{TRACK.artist}</span>
                </div>
                <p className="mt-1.5 font-khmer text-[11px] leading-relaxed text-gold/45" lang="km">
                  ដល់វេលាត្រូវបែក x មិនអាចទម្លាប់ចិត្ត
                </p>

                <p
                  aria-live="polite"
                  className={`mt-3 max-w-md text-[10.5px] leading-relaxed ${
                    blocked ? 'text-sakura/70' : 'text-white/30'
                  }`}
                >
                  {statusText}
                </p>
              </div>

              <div className="player-card relative overflow-hidden rounded-[26px] border border-white/10">
                <div className="player-cover-grid pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className={`vinyl-disc absolute -right-20 -top-20 h-64 w-64 ${
                    playing ? 'is-playing' : ''
                  }`}
                />
                <Blossom
                  aria-hidden="true"
                  className="absolute right-9 top-9 h-8 w-8 rotate-12 text-sakura/30"
                />
                <Angkor className="pointer-events-none absolute -bottom-1 left-3 h-20 w-36 text-gold/[0.08]" />

                <div className="relative flex min-h-[350px] flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-white/50 backdrop-blur-md">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          playing
                            ? 'bg-emerald-300 shadow-[0_0_8px_#34d399]'
                            : 'bg-white/30'
                        }`}
                      />
                      {playing ? copy.soundtrack.nowPlaying : copy.soundtrack.soundtrack}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
                      {copy.soundtrack.localMp3}
                    </span>
                  </div>

                  <div className="relative mt-6">
                    <p className="text-[9px] uppercase tracking-[0.24em] text-white/35">
                      {duration
                        ? copy.soundtrack.minuteMix(Math.round(duration / 60))
                        : copy.soundtrack.fullMix}
                    </p>
                    <h3 className="mt-2 max-w-[14rem] font-display text-[clamp(2.6rem,5vw,4rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                      MIXTAPE
                      <br />
                      <span className="text-gradient">III.</span>
                    </h3>
                    <p className="mt-3 font-display text-sm text-white/50">
                      HB Remix · PIRONHB
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <span
                        className={`player-bars ${playing ? 'is-playing' : ''}`}
                        aria-hidden="true"
                      >
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-white/30">
                        {playing ? copy.soundtrack.streaming : copy.soundtrack.ready}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggle}
                        disabled={failed}
                        data-audio-control
                        aria-label={playLabel}
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sakura to-glow-violet text-ink shadow-[0_0_28px_-8px_rgba(255,168,200,0.85)] transition hover:scale-105 disabled:opacity-50"
                      >
                        {playing ? (
                          <PauseSolid className="h-4 w-4" />
                        ) : (
                          <PlaySolid className="ml-0.5 h-4 w-4" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <input
                          type="range"
                          min="0"
                          max={duration || 0}
                          step="0.1"
                          value={Math.min(currentTime, duration || 0)}
                          onChange={handleSeek}
                          disabled={!duration || failed}
                          data-audio-control
                          aria-label={copy.soundtrack.seek}
                          className="audio-range"
                          style={{ '--progress': `${progress}%` }}
                        />
                        <div className="mt-2 flex justify-between text-[10px] tabular-nums text-white/35">
                          <span>{formatTime(currentTime)}</span>
                          <span>{formatTime(duration)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
