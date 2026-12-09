import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Star } from 'lucide-react';
import { GOOGLE_MAPS_URL } from '../utils/whatsapp';
import { EASE_OUT, VIEWPORT_ONCE } from '../utils/motion';

const EDITORIAL_IMAGE = './assets/store-showcase.jpg';

const SEGMENTS = [
  'Hotéis e pousadas',
  'Restaurantes e bares',
  'Lavanderias profissionais',
  'Condomínios',
  'Hospitais e clínicas',
  'Fábricas e construtoras',
  'Shoppings, lojas e escritórios',
  'Uso residencial',
];

interface Milestone {
  label: string;
  staticFigure?: string;
  countTarget?: number;
}

const KEY_MILESTONES: Milestone[] = [
  { staticFigure: '2016', label: 'Início das atividades em julho' },
  { countTarget: 60, label: 'Fornecedores parceiros' },
  { countTarget: 4000, label: 'Clientes em todo o Brasil' },
  { staticFigure: '2024', label: 'Prêmio Destaque Empresarial' },
];

interface DifferentialsProps {
  onSelectSegment?: (segment: string) => void;
}

function CountUpFigure({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: false, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState<number>(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setValue(target);
      return;
    }

    if (!isInView) {
      setValue(0);
      return;
    }

    let rafId = 0;
    const duration = 1700;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, shouldReduceMotion]);

  return (
    <span ref={ref}>
      +{value.toLocaleString('pt-BR')}
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.86l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.34A7.21 7.21 0 0 1 4.9 12c0-.81.14-1.6.38-2.34V6.56H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.44l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.56l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  );
}

export function Differentials({ onSelectSegment }: DifferentialsProps) {
  return (
    <section id="empresa" className="bg-[#F7F6F2] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Editorial Split: Story + Authentic Brand Linen & Tag Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(12px)' }}
            whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <h2 className="text-[clamp(1.85rem,3vw,2.55rem)] leading-[1.12] tracking-[-0.028em] font-semibold text-[#042548] text-balance">
              Mais de 9 anos sendo referência em Campos do Jordão
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] text-[#475569] leading-[1.7] max-w-[58ch]">
              <p>
                Iniciamos nossas atividades em julho de 2016 e, no decorrer dos anos,
                mediante um trabalho sério e íntegro realizado com dedicação,
                estabelecemos sólidas parcerias com bons fornecedores e conquistamos a
                confiança de milhares de clientes dos mais diversos segmentos
                empresariais — que se tornaram não apenas clientes, mas também amigos e
                notáveis parceiros.
              </p>
              <p>
                Consolidamos a About Cleaning como a maior referência do segmento na
                serra, combinando atendimento consultivo direto, condições especiais
                para volume e entregas ágeis em Campos do Jordão e para todo o Brasil.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              clipPath: 'inset(0 0 10% 0 round 16px)',
              transform: 'scale(1.03)',
            }}
            whileInView={{
              opacity: 1,
              clipPath: 'inset(0 0 0% 0 round 16px)',
              transform: 'scale(1)',
            }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.68, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="surface-card rounded-2xl p-2 sm:p-2.5 bg-white">
              <div className="rounded-[12px] overflow-hidden aspect-[3/2] bg-[#EFECE6]">
                <img
                  src={EDITORIAL_IMAGE}
                  alt="Etiqueta About Cleaning sobre linho claro"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Typographic Milestones Strip with One-Shot Count-Up on +60 & +4.000 */}
        <dl className="mt-14 lg:mt-16 pt-10 border-t border-[#0B1524]/10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {KEY_MILESTONES.map((item) => (
            <div key={item.label}>
              <dt className="text-[clamp(1.9rem,3vw,2.65rem)] font-semibold tracking-[-0.03em] text-[#042548] tabular-nums leading-none">
                {item.countTarget ? (
                  <CountUpFigure target={item.countTarget} />
                ) : (
                  item.staticFigure
                )}
              </dt>
              <dd className="mt-2.5 text-[14px] text-[#475569] leading-snug">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* Bottom Split: Highlighted Clickable Segments + Bottom-Aligned Google 5.0 Card */}
        <div className="mt-14 lg:mt-16 pt-12 border-t border-[#0B1524]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h3 className="text-[22px] sm:text-[25px] font-semibold tracking-[-0.022em] text-[#042548]">
              Segmentos atendidos
            </h3>
            <p className="mt-2.5 text-[14.5px] text-[#475569] leading-relaxed max-w-[56ch]">
              Selecione o seu segmento abaixo para preencher automaticamente sua
              solicitação de orçamento:
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SEGMENTS.map((segment) => (
                <button
                  key={segment}
                  type="button"
                  onClick={() => onSelectSegment?.(segment)}
                  className="btn-tactile hover-arrow-shift group text-left px-4 py-3.5 rounded-xl bg-white border border-[#074C8E]/20 hover:border-[#042548] hover:bg-[#042548] shadow-[0_1px_3px_rgba(7,76,142,0.06)] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-[14px] font-semibold text-[#042548] group-hover:text-white transition-colors">
                    {segment}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#074C8E]/10 group-hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#074C8E] group-hover:text-white arrow-icon shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Verified Google Rating — Interactive 3-Card Stack */}
          <div className="lg:col-span-5">
            <GoogleReviewsStack />
          </div>
        </div>
      </div>
    </section>
  );
}

const GOOGLE_REVIEW_CARDS = [
  {
    id: 'carol-nobrega',
    author: 'Carol Nóbrega',
    date: 'há 3 meses',
    quote:
      '“Atendimento impecável! Destaque especial para a Joice, muito prestativa e querida! Estamos utilizando os produtos em minha pousada, e a About Cleaning oferece qualidade com preço justo! Virei cliente fiel!”',
  },
  {
    id: 'wanessa-mello',
    author: 'Wanessa Grazinolli Mello',
    date: 'há 2 anos',
    quote:
      '“Excelente fornecedor, produtos de qualidade e com ótimos preços, funcionários super atenciosos. Vale muito a pena.”',
  },
  {
    id: 'pousada-dom-alfredo',
    author: 'Pousada Dom Alfredo José',
    date: 'há 3 anos',
    quote:
      '“Ótima empresa, com atendimento eficiente, rápido e preço bom. Nos atende sempre que precisamos com rapidez.”',
  },
  {
    id: 'luiz-sergio',
    author: 'Luiz Sérgio Lopes de Souza Sanches',
    date: 'há 3 anos',
    quote:
      '“A About Cleaning é a melhor empresa da região para produtos de limpeza. Sou comprador assíduo deles, produtos de boa qualidade e bons preços. Recomendo!”',
  },
  {
    id: 'elza-oliveira',
    author: 'Elza Oliveira',
    date: 'há 2 anos',
    quote:
      '“Excelência no atendimento, desde o pedido até a entrega. Produtos de qualidade.”',
  },
];

function GoogleReviewsStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GOOGLE_REVIEW_CARDS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GOOGLE_REVIEW_CARDS.length);
  };

  return (
    <div className="relative pb-5 pt-1">
      {/* Stacked back cards peeking underneath with physical depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-0 h-12 rounded-2xl bg-[#EFECE6] border border-[#0B1524]/8 shadow-sm"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2.5 bottom-2.5 h-12 rounded-2xl bg-white/90 border border-[#0B1524]/10 shadow-sm"
      />

      {/* Active top card — click to cycle through the 5 real Google reviews */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleNext}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNext();
          }
        }}
        aria-label={`Avaliação ${activeIndex + 1} de ${GOOGLE_REVIEW_CARDS.length} (${current.author}). Clique para ver a próxima.`}
        className="relative surface-card rounded-2xl p-6 sm:p-7 cursor-pointer hover:border-[#074C8E]/35 active:scale-[0.985] transition-[border-color,box-shadow,transform] duration-150 select-none overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <GoogleMark />
            <span className="text-[14px] font-semibold text-[#042548]">
              5,0 · Avaliações no Google
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F6F2] text-[12px] font-semibold text-[#475569] tabular-nums">
            {activeIndex + 1} / {GOOGLE_REVIEW_CARDS.length}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{
              opacity: 0,
              transform: 'translateX(20px) scale(0.97)',
            }}
            animate={{
              opacity: 1,
              transform: 'translateX(0px) scale(1)',
              transition: { duration: 0.28, ease: EASE_OUT },
            }}
            exit={{
              opacity: 0,
              transform: 'translateX(-24px) rotate(-1.2deg) scale(0.96)',
              transition: { duration: 0.18, ease: EASE_OUT },
            }}
          >
            <div className="mt-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-[#042548] leading-snug">
                  {current.author}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#D97706]"
                    aria-label="5 de 5 estrelas"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#64748B]">{current.date}</span>
                </div>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#0B1524]/6 text-[14px] text-[#334155] leading-relaxed min-h-[6.2em]">
              {current.quote}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center justify-between gap-3">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-tactile flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#042548]/18 bg-[#F7F6F2] hover:bg-[#042548] hover:border-[#042548] text-[#042548] hover:text-white text-[13.5px] font-semibold whitespace-nowrap"
          >
            <span>Ver avaliações no Google</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
