import { ExternalLink, MessageCircle } from 'lucide-react';
import { FEATURED_BRANDS } from '../data/products';
import {
  MERCADO_LIVRE_URL,
  getBrandQuoteUrl,
  getGeneralQuoteUrl,
} from '../utils/whatsapp';

function MercadoLivreEmblem() {
  return (
    <svg
      viewBox="0 0 64 44"
      className="w-14 h-10 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <ellipse
        cx="32"
        cy="22"
        rx="29"
        ry="19"
        fill="#FFFFFF"
        stroke="#2D3277"
        strokeWidth="2.5"
      />
      <path
        d="M15 21.5L22.5 16C24.5 14.7 27 14.8 29 16L33.5 18.8C35.2 19.8 36.8 19.8 38.5 18.8L41.5 17C43.5 15.8 46 16.5 47.5 18.3L49 20.2L41.5 27.2C39.2 29.3 35.8 29.6 33.2 27.9L28.5 24.8L24.5 27.5C22.4 28.9 19.5 28.4 18 26.4L15 21.5Z"
        stroke="#2D3277"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 24.5L32.5 21.5M31 26.8L36 23.8M34.8 28.3L39.5 25.5"
        stroke="#2D3277"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProductCatalog() {
  return (
    <section
      id="marcas"
      className="bg-[#F8FAFC] border-y border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4682B4]">Produtos e Parceiros</p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#074C8E] text-balance">
              Marcas e Linhas em Destaque
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Trabalhamos com mais de 60 fornecedores parceiros. Confira as principais
              marcas em destaque e consulte nossa equipe pelo WhatsApp para cotação sob
              medida.
            </p>
          </div>

          <a
            href={getGeneralQuoteUrl('Marcas em Destaque')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#16A34A] hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            Consultar outras marcas no WhatsApp →
          </a>
        </div>

        {/* Curated Featured Brands Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_BRANDS.map((brand) => (
            <article
              key={brand.id}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-[#4682B4]">{brand.category}</span>
                  <span className="font-medium text-slate-500 whitespace-nowrap">
                    Sob consulta
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold tracking-wide text-[#074C8E]">
                  {brand.name}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {brand.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                  {brand.highlights.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="text-[#074C8E] font-semibold shrink-0" aria-hidden="true">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <a
                  href={getBrandQuoteUrl(brand)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A34A] hover:text-[#15803D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Cotar linha {brand.name}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Official Mercado Livre Store Callout with Authentic ML Identity */}
        <div className="mt-10 rounded-lg bg-[#FFE600] border border-[#E5CF00] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <MercadoLivreEmblem />
            <div>
              <p className="text-xs font-bold text-[#2D3277]">
                Mercado Líder · Loja oficial no Mercado Livre
              </p>
              <h3 className="mt-1 font-sans text-xl sm:text-2xl font-bold text-[#2D3277] leading-snug">
                Compre também pela nossa loja no Mercado Livre
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#2D3277]/85 max-w-2xl">
                Além do atendimento direto em Campos do Jordão, enviamos nossos produtos
                para todo o Brasil com a segurança e agilidade do Mercado Livre.
              </p>
            </div>
          </div>

          <a
            href={MERCADO_LIVRE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#2D3277] hover:bg-[#20245C] text-white text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Visitar loja no Mercado Livre</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
