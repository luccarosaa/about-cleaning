import { ExternalLink, Star } from 'lucide-react';
import { GOOGLE_MAPS_URL } from '../utils/whatsapp';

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

const KEY_MILESTONES = [
  { figure: '2016', label: 'Início das atividades em julho' },
  { figure: '+ 60', label: 'Fornecedores parceiros' },
  { figure: '+ 4.000', label: 'Clientes em todo o Brasil' },
  { figure: '2024', label: 'Prêmio Destaque Empresarial' },
];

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

export function Differentials() {
  return (
    <section id="empresa" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#4682B4]">A Empresa</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#074C8E] text-balance">
            About Cleaning
          </h2>

          <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed">
            <p>
              Iniciamos nossas atividades em julho de 2016 e, no decorrer dos anos, mediante
              um trabalho sério e íntegro realizado com dedicação, estabelecemos sólidas
              parcerias com bons fornecedores e conquistamos a confiança de milhares de
              clientes dos mais diversos segmentos empresariais — que se tornaram não apenas
              clientes, mas também amigos e notáveis parceiros.
            </p>
            <p>
              Atuamos há mais de 9 anos no mercado, consolidando a About Cleaning como a
              maior referência do segmento em Campos do Jordão, com atendimento consultivo
              direto, condições especiais para volume e entregas rápidas na serra e para
              todo o Brasil.
            </p>
          </div>
        </div>

        {/* Single, clean horizontal milestone row (no repetition across the rest of the site) */}
        <dl className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KEY_MILESTONES.map((item) => (
            <div key={item.label}>
              <dt className="font-display text-2xl sm:text-3xl font-semibold text-[#074C8E] tabular-nums">
                {item.figure}
              </dt>
              <dd className="mt-1 text-sm text-slate-600">{item.label}</dd>
            </div>
          ))}
        </dl>

        {/* Bottom split: Segments served + Verified Google Reviews Link Card */}
        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-semibold tracking-wide text-[#074C8E]">
              Segmentos atendidos
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
              Fornecimento regular e sob demanda para empresas de todos os portes e clientes
              residenciais em Campos do Jordão.
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 text-sm text-slate-700">
              {SEGMENTS.map((segment) => (
                <li key={segment} className="flex items-baseline gap-2">
                  <span className="text-[#074C8E] font-semibold shrink-0" aria-hidden="true">
                    –
                  </span>
                  <span>{segment}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Google Rating & Direct Reviews Link */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-lg p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2">
                <GoogleMark />
                <span className="text-sm font-semibold text-[#0F172A]">
                  Avaliações no Google
                </span>
              </div>
              <span className="text-xs font-medium text-slate-500">Perfil oficial</span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-bold text-[#0F172A] tabular-nums">5,0</span>
              <div>
                <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="Nota 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  100% das avaliações recebidas com 5 estrelas
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Veja os comentários mais recentes e as avaliações reais dos nossos clientes
              diretamente na página da About Cleaning no Google.
            </p>

            <div className="mt-5">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#074C8E] text-[#074C8E] hover:bg-[#074C8E] hover:text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
              >
                <span>Ver avaliações no Google</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
