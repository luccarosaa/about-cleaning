import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MERCADO_LIVRE_URL,
  WHATSAPP_DISPLAY,
  getGeneralQuoteUrl,
} from '../utils/whatsapp';

const BRAND_ICON = './assets/aistudio/qt_q_95_81857992.webp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#042548] text-white/85 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg overflow-hidden ring-1 ring-white/20 shrink-0">
                <img
                  src={BRAND_ICON}
                  alt="Ícone About Cleaning"
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="font-[var(--font-wordmark)] text-[19px] font-medium tracking-[0.06em] text-white">
                About Cleaning
              </span>
            </a>

            <p className="text-[14.5px] text-white/70 leading-relaxed max-w-[38ch]">
              Produtos e equipamentos de limpeza profissional e residencial em Campos
              do Jordão - SP. Referência na serra desde 2016.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12.5px] text-white/75">
              <a
                href={MERCADO_LIVRE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFE600] hover:underline font-semibold"
              >
                Mercado Livre
              </a>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram ({INSTAGRAM_HANDLE})
              </a>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-[13.5px] font-semibold text-white">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#marcas" className="hover:text-white transition-colors">
                  Marcas e Linhas
                </a>
              </li>
              <li>
                <a href="#empresa" className="hover:text-white transition-colors">
                  A Empresa
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Essential contact details */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-[13.5px] font-semibold text-white">
              Atendimento
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li className="leading-snug">{COMPANY_ADDRESS}</li>
              <li className="tabular-nums text-white/70">{COMPANY_HOURS}</li>
              <li>
                <a
                  href={getGeneralQuoteUrl('Rodapé')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline font-semibold tabular-nums"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 pb-10 sm:pb-6 sm:pr-44 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-white/55">
          <p>Copyright © {currentYear} About Cleaning. Todos os direitos reservados.</p>
          <p>Alameda Jonas Talaysis, 300 - Atalaia · Campos do Jordão - SP</p>
        </div>
      </div>
    </footer>
  );
}
