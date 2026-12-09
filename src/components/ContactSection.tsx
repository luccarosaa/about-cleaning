import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  FACEBOOK_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MERCADO_LIVRE_URL,
  WHATSAPP_DISPLAY,
  getCustomBriefQuoteUrl,
  getGeneralQuoteUrl,
} from '../utils/whatsapp';

const PROFILE_OPTIONS = [
  'Empresa / Condomínio / Hotel',
  'Uso Residencial',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [profile, setProfile] = useState(PROFILE_OPTIONS[0]);
  const [need, setNeed] = useState('');
  const [errors, setErrors] = useState<{ name?: string; need?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { name?: string; need?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome ou o nome da empresa.';
    }
    if (need.trim().length < 5) {
      nextErrors.need = 'Escreva brevemente o que você precisa.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedUrl(null);
      return;
    }

    setErrors({});
    const url = getCustomBriefQuoteUrl({ name, profile, need });
    setPreparedUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contato"
      className="bg-[#F8FAFC] border-t border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#4682B4]">Contato e Localização</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#074C8E] text-balance">
            Fale Conosco
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Institutional Contact & Location Card + Real Map */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold tracking-wide text-[#074C8E]">
                Onde Estamos
              </h3>

              <dl className="mt-5 divide-y divide-slate-100">
                <div className="py-3.5 flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Endereço</dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#0F172A] leading-snug">
                      {COMPANY_ADDRESS}
                    </dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Horário</dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#0F172A] tabular-nums">
                      {COMPANY_HOURS}
                    </dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Telefone / WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={getGeneralQuoteUrl('Contato')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#074C8E] hover:text-[#053A6E] transition-colors tabular-nums"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">E-mail</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${COMPANY_EMAIL}`}
                        className="text-sm font-medium text-[#0F172A] hover:text-[#074C8E] transition-colors break-all"
                      >
                        {COMPANY_EMAIL}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Official Channels */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#074C8E] transition-colors"
                >
                  Instagram ({INSTAGRAM_HANDLE})
                </a>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#074C8E] transition-colors"
                >
                  Facebook
                </a>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <a
                  href={MERCADO_LIVRE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#074C8E] transition-colors"
                >
                  Mercado Livre
                </a>
              </div>

              {/* Embedded Map */}
              <div className="mt-5 rounded-md overflow-hidden border border-slate-200 bg-[#F8FAFC] h-44">
                <iframe
                  title="Localização da About Cleaning — Alameda Jonas Talaysis, 300 - Atalaia, Campos do Jordão - SP"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>

            <div className="mt-5">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#074C8E] hover:bg-[#053A6E] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Abrir rota no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Simplified WhatsApp Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold tracking-wide text-[#074C8E]">
                Envie uma Mensagem
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Preencha os campos abaixo para iniciar o atendimento direto no nosso WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Nome
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Seu nome ou nome da empresa"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'quote-name-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-white border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#074C8E]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="quote-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-profile"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Tipo de atendimento
                  </label>
                  <select
                    id="quote-profile"
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-[#0F172A] focus:border-[#074C8E] focus:outline-none transition-colors"
                  >
                    {PROFILE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-need"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    O que você precisa?
                  </label>
                  <textarea
                    id="quote-need"
                    rows={5}
                    value={need}
                    onChange={(e) => {
                      setNeed(e.target.value);
                      if (errors.need) setErrors((prev) => ({ ...prev, need: undefined }));
                    }}
                    placeholder="Informe os produtos, marcas ou volumes que gostaria de cotar..."
                    aria-invalid={Boolean(errors.need)}
                    aria-describedby={errors.need ? 'quote-need-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-white border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors resize-y ${
                      errors.need
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#074C8E]'
                    }`}
                  />
                  {errors.need && (
                    <p
                      id="quote-need-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.need}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Enviar pelo WhatsApp</span>
                  </button>

                  <p className="text-xs text-slate-500 tabular-nums">
                    WhatsApp: {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </form>

              {preparedUrl && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-md bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm text-slate-700">
                      <p className="font-semibold text-[#0F172A]">Mensagem pronta</p>
                      <p className="text-slate-600">
                        Se o WhatsApp não abriu automaticamente, clique ao lado.
                      </p>
                    </div>
                  </div>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
