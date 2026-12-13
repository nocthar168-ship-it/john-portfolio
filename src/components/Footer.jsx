import { Angkor, ArrowUpRight, Facebook, Telegram, TikTok } from './Icons';
import { useLanguage } from '../i18n/LanguageContext';

const SOCIALS = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@mylifemyway.2?lang=en', Icon: TikTok },
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/profile.php?id=61590257678962',
    Icon: Facebook,
  },
  { label: 'Telegram', href: 'https://t.me/idcwhouaree', Icon: Telegram },
];

export default function Footer() {
  const { copy } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink/85">
      <div className="container-x flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="flex w-fit items-center gap-3" aria-label={copy.common.backToTop}>
          <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-sakura to-glow-violet font-display text-[11px] font-bold text-ink">
            J
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white/85">
            john<span className="text-sakura">.</span>
          </span>
        </a>

        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11.5px] text-white/30">
          <span>{copy.footer.copyright(year)}</span>
          <span className="inline-flex items-center gap-1.5 text-gold/50">
            <Angkor className="h-3.5 w-5" />
            <span
              className="font-khmer-display text-[10px] tracking-[0.04em]"
              lang="km"
            >
              {copy.footer.khmerThanks}
            </span>
          </span>
        </p>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/45 transition duration-300 hover:-translate-y-0.5 hover:border-sakura/40 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[11.5px] text-white/40 transition-colors hover:text-sakura"
          >
            {copy.common.backToTop}
            <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>
      </div>

      <div className="container-x flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] py-4 text-[10.5px] text-white/25">
        <span>{copy.footer.builtWith}</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
          {copy.footer.liveBackdrop}
        </span>
      </div>
    </footer>
  );
}
