import Reveal from './Reveal';
import { ArrowUpRight, Bag, Bot, Globe, Wallet } from './Icons';
import { useLanguage } from '../i18n/LanguageContext';

const PROJECT_META = [
  { theme: 'theme-dusk', Icon: Globe },
  { theme: 'theme-sakura', Icon: Bot },
  { theme: 'theme-forest', Icon: Wallet },
  { theme: 'theme-dawn', Icon: Bag },
];

export default function Work() {
  const { copy, lang } = useLanguage();

  const handleTilt = (event) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(
      2
    )}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-5px)`;
  };

  const resetTilt = (event) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <section id="work" className="section-y relative">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow" lang={lang}>
              {copy.work.eyebrow}
              {lang === 'en' && (
                <span className="eyebrow-khmer" lang="km">
                  {copy.work.eyebrowAccent}
                </span>
              )}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
              {copy.work.titleLine1}
              <br />
              <span className="text-gradient">{copy.work.titleLine2}</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/50">
              {copy.work.intro}
            </p>
          </Reveal>

          <Reveal delay={100} className="sm:pb-2">
            <a href="#contact" className="btn-ghost">
              {copy.work.startProject}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {copy.work.projects.map((project, index) => {
            const { theme, Icon } = PROJECT_META[index];
            const tags = {
              en: [
                ['React', 'Tailwind CSS', 'UI / UX'],
                ['Node.js', 'Telegram API', 'Automation'],
                ['Telegram', 'Payments', 'Node.js'],
                ['Telegram', 'E-commerce', 'React'],
              ],
              km: [
                ['React', 'Tailwind CSS', 'UI / UX'],
                ['Node.js', 'Telegram API', 'Automation'],
                ['Telegram', 'Payments', 'Node.js'],
                ['Telegram', 'E-commerce', 'React'],
              ],
            }[lang][index];

            return (
              <Reveal key={project.title} delay={index * 80} className="h-full">
                <article
                  className="project-card card-glass group flex h-full flex-col overflow-hidden rounded-[24px]"
                  onPointerMove={handleTilt}
                  onPointerLeave={resetTilt}
                >
                  <div className={`project-thumb ${theme}`}>
                    <span className="thumb-sun" />
                    <span className="thumb-hill thumb-hill--back" />
                    <span className="thumb-hill thumb-hill--front" />
                    <span className="absolute left-5 top-5 z-10 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/60 backdrop-blur-md">
                      0{index + 1}
                    </span>
                    <span className="thumb-icon">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span
                      className="absolute bottom-4 right-5 z-10 font-khmer text-[10px] tracking-[0.08em] text-gold/45"
                      lang="km"
                    >
                      សេវាកម្ម
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-gold/20 px-2.5 py-0.5 text-[10px] text-gold/60">
                        {project.category}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/50">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-white/45"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-[12.5px] font-semibold text-white/80 transition-colors hover:text-sakura"
                    >
                      {copy.work.startProject}
                      <ArrowUpRight className="h-3.5 w-3.5 text-glow-cyan transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
