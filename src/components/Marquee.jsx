import { Blossom } from './Icons';

const ITEMS = [
  'React',
  'Tailwind CSS',
  'Telegram Bots',
  'Bot Top-Up',
  'Telegram Shop',
  'UI / UX',
];

export default function Marquee() {
  return (
    <div className="marquee relative z-10 border-y border-white/10 bg-ink/30 py-5 backdrop-blur-sm">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1 ? 'true' : undefined}>
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="marquee-item">
                {item}
                <Blossom className="h-3 w-3 text-gold/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
