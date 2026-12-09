import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BadgeCheck, ExternalLink, RotateCw, ShieldCheck } from 'lucide-react';
import { BrandHighlight, FEATURED_BRANDS } from '../data/products';
import { MERCADO_LIVRE_URL, getBrandQuoteUrl } from '../utils/whatsapp';
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion';

const MERCADO_LIVRE_LOGO = './assets/mercado-livre-logo.svg';
const STAGGER_DELAYS = [0, 0.055, 0.1, 0.135, 0.165, 0.19];

function FlippableProductCard({
  product,
  delay,
}: {
  product: BrandHighlight;
  delay: number;
}) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <motion.div
      initial={{ opacity: 0, transform: 'translateY(10px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.42, delay, ease: EASE_OUT }}
      className="flip-perspective h-full"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? `${product.name} — mostrando marca ${product.brandName}. Clique para voltar.`
            : `${product.name} — clique para ver o logotipo da marca ${product.brandName}.`
        }
        onClick={toggleFlip}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleFlip();
          }
        }}
        className="flip-card-wrap h-full min-h-[296px] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#074C8E] focus-visible:outline-offset-2 select-none"
      >
        <div className={`flip-card-inner ${flipped ? 'is-flipped' : ''}`}>
          {/* Front Face: Product Info */}
          <article className="flip-card-face flip-card-front surface-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-medium text-[#4682B4]">
                  {product.category}
                </span>
                <span className="text-[12px] font-medium text-[#94A3B8] tabular-nums shrink-0">
                  {product.index}
                </span>
              </div>

              <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#042548] leading-snug">
                {product.name}
              </h3>

              <p className="mt-3 text-[14.5px] text-[#475569] leading-[1.65] min-h-[6.6em]">
                {product.summary}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#0B1524]/6 flex items-center justify-between gap-3">
              <a
                href={getBrandQuoteUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Consultar ${product.name}`}
                className="btn-tactile hover-arrow-shift inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#074C8E] hover:text-[#042548] whitespace-nowrap"
              >
                <span>Consultar produto</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 arrow-icon shrink-0"
                  aria-hidden="true"
                />
              </a>

              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#94A3B8]">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver marca</span>
              </span>
            </div>
          </article>

          {/* Back Face: Brand Logo Reveal */}
          <div className="flip-card-face flip-card-back surface-card rounded-2xl p-6 sm:p-7 absolute inset-0 flex flex-col justify-between bg-white">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[14px] font-semibold text-[#042548]">
                {product.name}
              </span>
              <span className="text-[12px] font-medium text-[#94A3B8] tabular-nums shrink-0">
                {product.index}
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center py-4 px-2">
              <img
                src={product.brandLogo}
                alt={`Logotipo oficial ${product.brandName}`}
                className="max-h-32 sm:max-h-36 max-w-[240px] w-auto object-contain"
              />
            </div>

            <div className="pt-5 border-t border-[#0B1524]/6 flex items-center justify-between gap-3">
              <a
                href={getBrandQuoteUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Consultar ${product.name}`}
                className="btn-tactile hover-arrow-shift inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#074C8E] hover:text-[#042548] whitespace-nowrap"
              >
                <span>Consultar produto</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 arrow-icon shrink-0"
                  aria-hidden="true"
                />
              </a>

              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#64748B]">
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Voltar</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductCatalog() {
  return (
    <section
      id="marcas"
      className="bg-[#EFECE6]/55 border-y border-[#0B1524]/8 py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header with Quality Seal on the left of Produtos em destaque */}
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3.5">
            <span
              aria-label="Selo de Qualidade — Linhas Profissionais"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#074C8E]/20 text-[12.5px] font-semibold text-[#042548] shadow-[0_1px_2px_rgba(11,21,36,0.04)] shrink-0"
            >
              <BadgeCheck className="w-4 h-4 text-[#074C8E] shrink-0" aria-hidden="true" />
              <span>Qualidade certificada</span>
            </span>
            <h2 className="text-[clamp(1.85rem,3vw,2.55rem)] leading-[1.12] tracking-[-0.028em] font-semibold text-[#042548] text-balance">
              Produtos em destaque
            </h2>
          </div>
          <p className="mt-3 text-[15.5px] text-[#475569] leading-[1.65] max-w-[58ch]">
            Trabalhamos com mais de 60 fornecedores parceiros. Clique em qualquer item
            para conhecer a marca oficial ou consulte condições especiais para compra.
          </p>
        </div>

        {/* Featured Products Grid with 3D Flip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {FEATURED_BRANDS.map((product, idx) => (
            <FlippableProductCard
              key={product.id}
              product={product}
              delay={STAGGER_DELAYS[idx] ?? 0.18}
            />
          ))}
        </div>

        {/* Authentic Mercado Livre Store Banner */}
        <motion.div
          initial={{ opacity: 0, transform: 'translateY(12px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.48, ease: EASE_OUT }}
          className="mt-10 rounded-2xl bg-[#FFE600] border border-[#E5CF00] p-6 sm:p-8 lg:p-9 shadow-[0_14px_34px_-18px_rgba(45,50,119,0.22)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
              <div className="shrink-0 flex flex-col items-start gap-2.5">
                <img
                  src={MERCADO_LIVRE_LOGO}
                  alt="Mercado Livre"
                  className="h-9 sm:h-10 w-auto block"
                />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#00A650] text-white text-[11.5px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>MercadoLíder</span>
                </span>
              </div>

              <div className="sm:border-l sm:border-[#2D3277]/15 sm:pl-7">
                <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#2D3277] leading-snug">
                  Compre também na nossa loja oficial
                </h3>
                <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#2D3277]/85 leading-relaxed max-w-[54ch]">
                  Além do atendimento direto em Campos do Jordão, enviamos nossos
                  produtos para todo o Brasil com a entrega e segurança do Mercado Livre.
                </p>
              </div>
            </div>

            <a
              href={MERCADO_LIVRE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#3483FA] hover:bg-[#2968C8] text-white text-[14.5px] font-semibold whitespace-nowrap shrink-0 shadow-[0_4px_12px_-2px_rgba(52,131,250,0.45)]"
            >
              <span>Visitar loja no Mercado Livre</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
