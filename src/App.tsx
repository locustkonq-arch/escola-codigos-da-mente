import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Menu, X } from 'lucide-react';
import { MatrixBackground } from './MatrixBackground';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { EbooksSection } from './components/EbookSection';
import { MethodologySection } from './components/MethodologySection';
import { ContactSection } from './components/ContactSection'; 


interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'INÍCIO', href: '#inicio' },
  { label: 'A ESCOLA', href: '#escola' },
  { label: 'CURSOS', href: '#cursos' },
  { label: 'EBOOKS', href: '#ebooks' },
  { label: 'METODOLOGIA', href: '#metodologia' },
  { label: 'CONTATO', href: '#contato' },
];

interface NavbarProps {
  activeLink: string;
  onSelectLink: (label: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeLink, onSelectLink }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (label: string) => {
    onSelectLink(label);
    setMobileMenuOpen(false);
  };

  return (
    <header className="relative z-50 w-full">
      <nav
        aria-label="Navegação principal"
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center"
      >
        {/* Logo Area */}
        <a
          href="#inicio"
          onClick={() => handleLinkClick('INÍCIO')}
          className="flex items-center gap-2 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent rounded-md"
        >
          <img
            src="/logo.png"
            alt="Logo Escola Códigos Da Mente"
            className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="text-lg sm:text-xl font-bold tracking-[0em] text-white">
            Códigos Da Mente
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = activeLink === item.label;
            return (
              <li key={item.label} className="relative">
                <a
                  href={item.href}
                  onClick={() => handleLinkClick(item.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-block py-1 text-xs font-bold tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent rounded-sm ${isActive ? 'text-white' : 'text-cdm-ice/70 hover:text-cdm-light'
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-cdm-accent"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('CONTATO')}
            className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 border border-cdm-accent rounded-full bg-cdm-navy/50 hover:bg-cdm-accent/20 text-xs font-bold tracking-widest text-white transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cdm-dark"
          >
            <span>COMECE AGORA</span>
            <ChevronRight className="w-4 h-4 text-cdm-ice" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              aria-hidden="true"
            />

            <motion.aside
              key="mobile-drawer"
              id="mobile-navigation-drawer"
              aria-label="Navegação mobile"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 w-72 sm:w-80 bg-cdm-dark border-l border-white/10 z-50 lg:hidden flex flex-col justify-between p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="text-lg font-bold tracking-[0em] text-white">
                    Códigos Da Mente
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Fechar menu de navegação"
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                </div>

                <ul className="mt-8 flex flex-col gap-6">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeLink === item.label;
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => handleLinkClick(item.label)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`relative inline-block py-1 text-base sm:text-lg font-bold tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent   rounded-sm ${isActive ? 'text-white' : 'text-cdm-ice/70 hover:text-cdm-light'
                            }`}
                        >
                          {item.label}
                          {isActive && (
                            <span
                              className="absolute left-0 right-0 -bottom-1 h-[2px] bg-cdm-accent"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('CONTATO')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 border border-cdm-accent rounded-full bg-cdm-navy/50 hover:bg-cdm-accent/20 text-xs font-bold tracking-widest text-white transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-accent"
              >
                <span>COMECE AGORA</span>
                <ChevronRight className="w-4 h-4 text-cdm-ice" aria-hidden="true" />
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

interface HeroSectionProps {
  onExploreClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  return (
    <section
      id="inicio"
      className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 mt-[-80px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-[1100px] mx-auto flex flex-col items-center justify-center"
      >
        {/* Headline Wrapper with Negative Mask Effect */}
        <div className="relative inline-flex items-center justify-center mb-4 sm:mb-6 w-full px-2 sm:px-8">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[1.1] tracking-tight text-white select-none">
            Códigos <br className="block sm:hidden" />
            Da Mente
          </h1>

          {/* Animated Negative Mask Circle */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-1/2 w-20 h-20 sm:w-24 sm:h-24 md:w-[140px] md:h-[140px] rounded-full bg-[#ffffff] mix-blend-difference will-change-transform"
            style={{ x: '-50%', y: '-50%' }}
            initial={{ left: '20%' }}
            animate={{ left: ['20%', '80%', '20%'] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Hero Subtitle */}
        <p className="text-sm sm:text-base md:text-xl text-cdm-ice leading-relaxed max-w-[650px] mb-8 sm:mb-10">
          Aprenda a pregar com excelência e desenvolva suas
          habilidades de comunicação para impactar vidas com a mensagem de Deus.
        </p>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={onExploreClick}
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-cdm-accent hover:bg-cdm-navy text-cdm-light text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(74,127,167,0.45)] hover:shadow-[0_0_30px_rgba(74,127,167,0.7)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cdm-light focus-visible:ring-offset-2 focus-visible:ring-offset-cdm-dark"
        >
          Conheça nossos cursos
        </button>
      </motion.div>
    </section>
  );
};

export function App() {
  const [activeLink, setActiveLink] = useState<string>('INÍCIO');

  return (
    <div className="min-h-screen overflow-x-hidden bg-cdm-dark text-cdm-light font-sans">
      {/* Primeira Dobra: Matrix + Navbar + Hero */}
      <div className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <MatrixBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-cdm-dark via-cdm-dark/40 to-cdm-dark/90" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar activeLink={activeLink} onSelectLink={setActiveLink} />
          <HeroSection
            onExploreClick={() => {
              setActiveLink('CURSOS');
              document.getElementById('cursos')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </div>

      {/* Demais seções da página */}
      <main>
        <AboutSection />
        <CoursesSection />
        <EbooksSection />
        <MethodologySection />
        <ContactSection />
       </main>
        <footer className="py-8 px-4 sm:px-6 border-t border-cdm-ice/10 bg-cdm-dark">
          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cdm-ice/70">
            <p>
              © {new Date().getFullYear()} Escola Códigos da Mente. Todos os direitos reservados.
            </p>
            <a
              href="#inicio"
              onClick={() => setActiveLink('INÍCIO')}
              className="font-bold tracking-widest uppercase text-cdm-ice hover:text-cdm-light transition-colors"
            >
              Voltar ao topo ↑
            </a>
          </div>
        </footer>
      
    </div>
  );
}

export default App;
