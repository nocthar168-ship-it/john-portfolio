import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import KhmerBand from './components/KhmerBand';
import Marquee from './components/Marquee';
import Petals from './components/Petals';
import Soundtrack from './components/Soundtrack';
import VideoBackground from './components/VideoBackground';
import Work from './components/Work';
import { useLanguage } from './i18n/LanguageContext';

export default function App() {
  const { copy } = useLanguage();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-sakura focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        {copy.skip}
      </a>

      <VideoBackground />
      <Petals />
      <Header />

      <main id="main" className="relative z-10">
        <Hero />
        <KhmerBand />

        <div className="relative">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,6,16,0)_0%,rgba(7,6,16,0.6)_14%,rgba(7,6,16,0.8)_45%,rgba(7,6,16,0.9)_100%)]" />
          <div className="relative">
            <Marquee />
            <About />
            <Work />
            <Soundtrack />
            <Contact />
          </div>
        </div>

        <KhmerBand />
      </main>

      <Footer />
    </div>
  );
}
