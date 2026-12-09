import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { getGeneralQuoteUrl } from '../utils/whatsapp';

const BRAND_ICON = '/assets/aistudio/qt_q_95_81857992.webp';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Marcas', href: '#marcas' },
  { label: 'A Empresa', href: '#empresa' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = getGeneralQuoteUrl('Cabeçalho');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official icon + Cinzel brand wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND_ICON}
            alt="Ícone About Cleaning"
            className="w-9 h-9 rounded object-cover shrink-0"
          />
          <span className="font-display text-lg sm:text-xl font-medium tracking-wide text-[#074C8E]">
            About Cleaning
          </span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 hover:text-[#074C8E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cotar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0F172A] hover:bg-slate-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav
            aria-label="Navegação mobile"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col divide-y divide-slate-100"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-[#0F172A] hover:text-[#074C8E] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cotar no WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
