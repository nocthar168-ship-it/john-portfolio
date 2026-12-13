import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { ArrowUpRight, Facebook, Mail, Sparkle, Telegram, TikTok } from './Icons';
import { useLanguage } from '../i18n/LanguageContext';

function useTypewriter(roles) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    setText(roles[0]);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let active = true;
    let timer = 0;
    let wordIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;

    const tick = () => {
      if (!active) return;
      const word = roles[wordIndex];

      if (deleting) {
        charIndex = Math.max(0, charIndex - 1);
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % roles.length;
          timer = window.setTimeout(tick, 340);
        } else {
          timer = window.setTimeout(tick, 36);
        }
      } else {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1700);
        } else {
          timer = window.setTimeout(tick, 72);
        }
      }
    };

    timer = window.setTimeout(tick, 1900);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [roles]);

  return text;
}

export default function Hero() {
  const { copy, lang } = useLanguage();
  const typed = useTypewriter(copy.hero.roles);

  const socials = [
    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@mylifemyway.2?lang=en',
      Icon: TikTok,
    },
    {
      label: 'Facebook',
      href: 'https://web.facebook.com/profile.php?id=61590257678962',
      Icon: Facebook,
    },
    {
      label: 'Telegram',
      href: 'https://t.me/idcwhouaree',
      Icon: Telegram,
    },
    {
      label: copy.hero.email,
      href: 'mailto:nocthar168@gmail.com',
      Icon: Mail,
    },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center pb-16 pt-32 md:pt-36"
    >
      <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="vertical-khmer pointer-events-none absolute right-6 top-[30%] z-10 hidden xl:flex"
        lang="km"
      >
        <span>ស្រមៃ</span>
        <span>បង្កើត</span>
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300/25 bg-emerald-300/[0.07] px-3.5 py-2 text-[11.5px] font-medium text-emerald-50/90 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                {copy.hero.badge}
              </span>
            </Reveal>

            <Reveal delay={70}>
              <p
                className={`mt-8 text-[13px] tracking-[0.02em] text-gold/80 ${
                  lang === 'km' ? 'font-khmer' : 'font-sans'
                }`}
                lang={lang}
              >
                {copy.hero.greeting}
              </p>
              <p className="eyebrow mt-3" lang={lang}>
                {copy.hero.eyebrow}
                {lang === 'en' && (
                  <span className="eyebrow-khmer" lang="km">
                    {copy.hero.eyebrowAccent}
                  </span>
                )}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="mt-4 font-display text-[clamp(4rem,12vw,8rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
                <span className="text-gradient">John</span>
                <span className="text-sakura">.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-5 font-display text-base font-medium text-white/70 sm:text-lg">
                <span className="sr-only">{copy.hero.srRole}</span>
                <span aria-hidden="true">
                  {copy.hero.rolePrefix}{' '}
                  <span className="text-sakura">{typed}</span>
                  <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] animate-pulse rounded-full bg-glow-cyan align-middle" />
                </span>
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/60">
                {copy.hero.lead}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#work" className="btn-primary">
                  {copy.hero.viewWork}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#contact" className="btn-ghost">
                  {copy.hero.letsTalk}
                  <Sparkle className="h-3.5 w-3.5 text-sakura" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-10 flex max-w-md flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
                  {copy.hero.findMe}
                </span>
                <div className="flex items-center gap-2.5">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      title={label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/55 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-sakura/50 hover:bg-sakura/10 hover:text-white"
                    >
                      <Icon className="h-[17px] w-[17px]" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={380}>
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4 md:mt-16">
            {copy.hero.stats.map((stat) => (
              <div key={stat.label}>
                <span className="block font-display text-[2rem] font-semibold tracking-tight text-white sm:text-[2.1rem]">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-[9.5px] uppercase tracking-[0.16em] text-white/35">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={460}>
          <a
            href="#about"
            className="mt-9 hidden w-fit items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-white/30 transition-colors hover:text-white/70 sm:flex"
          >
            <span className="grid h-9 w-[22px] place-items-start justify-center rounded-full border border-white/20 p-1.5">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-sakura" />
            </span>
            {copy.hero.scroll}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
