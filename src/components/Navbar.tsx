import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EASE_DRAWER, EASE_OUT } from '../utils/motion';

const BRAND_ICON = './assets/aistudio/qt_q_95_81857992.webp';

const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'marcas', label: 'Marcas', href: '#marcas' },
  { id: 'empresa', label: 'A Empresa', href: '#empresa' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'bg-[#F7F6F2]/88 backdrop-blur-md border-b border-[#0B1524]/8 shadow-[0_1px_2px_rgba(11,21,36,0.04)]'
          : 'bg-[#F7F6F2]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Official icon + refined wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <span className="relative flex items-center justify-center w-11 h-11 rounded-xl overflow-hidden bg-[#074C8E] ring-1 ring-[#0B1524]/12 shrink-0 shadow-[0_2px_6px_rgba(7,76,142,0.22)]">
            <img
              src={BRAND_ICON}
              alt="Ícone About Cleaning"
              className="w-full h-full object-cover scale-[1.28]"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-[var(--font-wordmark)] text-[18px] sm:text-[19px] font-medium tracking-[0.06em] text-[#042548] leading-none">
              About Cleaning
            </span>
            <span className="text-[11px] font-medium tracking-[0.04em] text-[#64748B] mt-1 leading-none">
              Campos do Jordão
            </span>
          </span>
        </a>

        {/* Zone 2: Clean navigation with active indicator */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-1 text-[14px] font-medium text-[#475569]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#042548]'
                    : 'text-[#475569] hover:text-[#042548]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1 h-[1.5px] rounded-full bg-[#074C8E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Calm primary CTA + mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contato"
            className="btn-tactile hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#042548] hover:bg-[#074C8E] text-white text-[13.5px] font-semibold whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(4,37,72,0.2)]"
          >
            <span>Solicitar orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="btn-tactile md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0B1524]/12 bg-white/80 text-[#042548] hover:bg-white"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — One entrance for the container, no staggered child queue */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, transform: 'translateY(-8px)' }}
            animate={{
              opacity: 1,
              transform: 'translateY(0px)',
              transition: { duration: 0.24, ease: EASE_DRAWER },
            }}
            exit={{
              opacity: 0,
              transform: 'translateY(-6px)',
              transition: { duration: 0.16, ease: EASE_OUT },
            }}
            className="md:hidden border-t border-[#0B1524]/8 bg-[#F7F6F2]/98 backdrop-blur-md shadow-[0_14px_30px_-14px_rgba(11,21,36,0.16)]"
          >
            <nav
              aria-label="Navegação mobile"
              className="max-w-7xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#0B1524]/6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3.5 text-[15px] font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[#074C8E] font-semibold'
                        : 'text-[#0B1524] hover:text-[#074C8E]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#074C8E]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="pt-4 mt-1">
                <a
                  href="#contato"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#042548] hover:bg-[#074C8E] text-white text-sm font-semibold whitespace-nowrap"
                >
                  <span>Solicitar orçamento</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
