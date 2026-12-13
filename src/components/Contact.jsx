import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import {
  Angkor,
  ArrowUpRight,
  Blossom,
  Check,
  Copy,
  Facebook,
  Mail,
  Telegram,
  TikTok,
} from './Icons';
import { useLanguage } from '../i18n/LanguageContext';

const EMAIL = 'nocthar168@gmail.com';

const SOCIAL_META = [
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@mylifemyway.2?lang=en',
    Icon: TikTok,
    brand: '#25f4ee',
    soft: 'rgba(37, 244, 238, 0.1)',
    line: 'rgba(37, 244, 238, 0.42)',
  },
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/profile.php?id=61590257678962',
    Icon: Facebook,
    brand: '#4f8ff7',
    soft: 'rgba(79, 143, 247, 0.1)',
    line: 'rgba(79, 143, 247, 0.42)',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/idcwhouaree',
    Icon: Telegram,
    brand: '#38bdf8',
    soft: 'rgba(56, 189, 248, 0.1)',
    line: 'rgba(56, 189, 248, 0.42)',
  },
  {
    label: 'Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      EMAIL
    )}&su=${encodeURIComponent('Project inquiry')}`,
    Icon: Mail,
    brand: '#e8c37a',
    soft: 'rgba(232, 195, 122, 0.1)',
    line: 'rgba(232, 195, 122, 0.42)',
  },
];

async function writeToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  const succeeded = document.execCommand('copy');
  document.body.removeChild(textarea);

  if (!succeeded) throw new Error('Copy command failed');
}

export default function Contact() {
  const { copy, lang } = useLanguage();
  const [copyState, setCopyState] = useState('idle');
  const resetTimer = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
    },
    []
  );

  const handleCopy = async () => {
    try {
      await writeToClipboard(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2200);
  };

  const socialNotes = copy.contact.socialNotes;
  const socials = [
    { ...SOCIAL_META[0], handle: '@mylifemyway.2', note: socialNotes.tiktok },
    {
      ...SOCIAL_META[1],
      handle: socialNotes.facebookHandle,
      note: socialNotes.facebook,
    },
    { ...SOCIAL_META[2], handle: '@idcwhouaree', note: socialNotes.telegram },
    {
      ...SOCIAL_META[3],
      handle: socialNotes.gmailHandle,
      note: socialNotes.gmailNote,
    },
  ];

  return (
    <section id="contact" className="relative pb-[clamp(4.5rem,9vw,8rem)]">
      <div className="container-x">
        <Reveal>
          <div className="card-glass khmer-frame relative overflow-hidden rounded-[32px] p-7 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-sakura/15 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-glow-violet/10 blur-[100px]" />
            <Blossom className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rotate-12 text-white/[0.035]" />
            <Angkor className="pointer-events-none absolute -bottom-3 right-2 h-28 w-52 text-gold/[0.07]" />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div>
                <p className="eyebrow" lang={lang}>
                  {copy.contact.eyebrow}
                  {lang === 'en' && (
                    <span className="eyebrow-khmer" lang="km">
                      {copy.contact.eyebrowAccent}
                    </span>
                  )}
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
                  {copy.contact.titleLine1}
                  <br />
                  <span className="text-gradient">{copy.contact.titleLine2}</span>
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/55">
                  {copy.contact.intro}
                </p>

                <div className="mt-7">
                  <div className="email-pill">
                    <a href={`mailto:${EMAIL}`}>
                      <Mail className="h-[18px] w-[18px] shrink-0 text-sakura" />
                      {EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label={copy.contact.copyLabel}
                      title={copy.contact.copyLabel}
                    >
                      {copyState === 'copied' ? (
                        <Check className="h-4 w-4 text-emerald-300" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p
                    className={`mt-2.5 h-4 text-[11px] ${
                      copyState === 'copied'
                        ? 'text-emerald-300'
                        : copyState === 'error'
                          ? 'text-sakura/80'
                          : 'text-white/35'
                    }`}
                    aria-live="polite"
                  >
                    {copyState === 'copied'
                      ? copy.contact.copied
                      : copyState === 'error'
                        ? copy.contact.copyError
                        : copy.contact.copyHint}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-white/35">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#34d399]" />
                    {copy.contact.replies}
                  </span>
                  <span>{copy.contact.remote}</span>
                </div>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30">
                  {copy.contact.findMeOn}{' '}
                  {lang === 'en' && (
                    <span
                      className="font-khmer text-[11px] tracking-[0.04em] text-gold/45"
                      lang="km"
                    >
                      {copy.contact.findMeOnAccent}
                    </span>
                  )}
                </p>
                <div className="grid gap-2.5">
                  {socials.map(({ label, handle, note, href, Icon, brand, soft, line }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      style={{ '--brand': brand, '--brand-soft': soft, '--brand-line': line }}
                    >
                      <span className="social-icon">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-sm font-semibold text-white/95">
                          {label}
                        </span>
                        <span className="block truncate text-[11.5px] text-white/40">
                          {handle} · {note}
                        </span>
                      </span>
                      <ArrowUpRight className="social-arrow h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
