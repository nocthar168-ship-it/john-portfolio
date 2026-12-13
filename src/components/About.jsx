import Reveal from './Reveal';
import { Angkor, Bot, Code, Layout, Sparkle } from './Icons';
import { useLanguage } from '../i18n/LanguageContext';

const SKILLS = [
  { name: 'React', hot: true },
  { name: 'Tailwind CSS', hot: true },
  { name: 'JavaScript' },
  { name: 'TypeScript' },
  { name: 'Next.js' },
  { name: 'Node.js' },
  { name: 'Telegram Bots', hot: true },
  { name: 'Automation' },
  { name: 'Figma' },
  { name: 'Git' },
];

const SERVICE_META = [
  {
    Icon: Layout,
    accent: 'from-sakura/25 to-sakura/5 text-sakura',
  },
  {
    Icon: Code,
    accent: 'from-glow-violet/25 to-glow-violet/5 text-glow-violet',
  },
  {
    Icon: Bot,
    accent: 'from-glow-cyan/25 to-glow-cyan/5 text-glow-cyan',
  },
];

export default function About() {
  const { copy, lang } = useLanguage();

  return (
    <section id="about" className="section-y relative">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow" lang={lang}>
                {copy.about.eyebrow}
                {lang === 'en' && (
                  <span className="eyebrow-khmer" lang="km">
                    {copy.about.eyebrowAccent}
                  </span>
                )}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {copy.about.titleLine1}
                <br />
                <span className="text-gradient">{copy.about.titleLine2}</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-6 text-[15px] leading-relaxed text-white/55">
                <p>{copy.about.intro}</p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30">
                  {copy.about.techStack}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill.name}
                      className={`chip ${skill.hot ? 'chip-hot' : ''}`}
                    >
                      <span className="chip-dot" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="card-glass relative overflow-hidden rounded-[28px] p-2">
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-sakura/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-glow-violet/10 blur-3xl" />
              <Angkor className="pointer-events-none absolute -right-2 -top-3 h-16 w-28 text-gold/[0.07]" />

              <div className="relative">
                {SERVICE_META.map(({ Icon, accent }, index) => {
                  const service = copy.about.services[index];

                  return (
                    <div
                      key={service.title}
                      className={`flex gap-4 px-4 py-6 sm:px-5 ${
                        index !== SERVICE_META.length - 1 ? 'border-b border-white/10' : ''
                      }`}
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-[13px] border border-white/10 bg-gradient-to-br ${accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-[15px] font-semibold text-white/95">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

                <div className="m-3 mt-1 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                  <Sparkle className="h-4 w-4 shrink-0 text-sunset" />
                  <p className="text-[12px] text-white/50">
                    <span className="uppercase tracking-[0.16em] text-white/30">
                      {copy.about.exploring} ·{' '}
                    </span>
                    {copy.about.exploringValue}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
