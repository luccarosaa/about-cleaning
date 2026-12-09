import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  FACEBOOK_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  MERCADO_LIVRE_URL,
  WHATSAPP_DISPLAY,
  getCustomBriefQuoteUrl,
  getGeneralQuoteUrl,
} from '../utils/whatsapp';
import { EASE_OUT } from '../utils/motion';

const PROFILE_OPTIONS = ['Uso Comercial', 'Uso Residencial'] as const;

interface ContactSectionProps {
  prefilledSegment?: string | null;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — fail silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copiado` : `Copiar ${label}`}
      className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#0B1524]/10 bg-[#F7F6F2] hover:bg-white hover:border-[#074C8E]/30 text-[#475569] hover:text-[#042548] shrink-0 cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, filter: 'blur(2px)', transform: 'scale(0.92)' }}
            animate={{ opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }}
            exit={{ opacity: 0, filter: 'blur(2px)', transform: 'scale(0.92)' }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="text-[#128C4A]"
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, filter: 'blur(2px)', transform: 'scale(0.92)' }}
            animate={{ opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }}
            exit={{ opacity: 0, filter: 'blur(2px)', transform: 'scale(0.92)' }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function ContactSection({ prefilledSegment = null }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [profile, setProfile] = useState<string>(PROFILE_OPTIONS[0]);
  const [need, setNeed] = useState('');
  const [errors, setErrors] = useState<{ name?: string; need?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefilledSegment) return;
    if (prefilledSegment === 'Uso residencial') {
      setProfile('Uso Residencial');
    } else {
      setProfile('Uso Comercial');
    }
    setNeed((prev) => {
      if (prev.includes(prefilledSegment)) return prev;
      const prefix = `Atendimento para ${prefilledSegment}. `;
      return prev.trim() ? `${prefix}\n${prev}` : prefix;
    });
  }, [prefilledSegment]);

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
      className="bg-[#EFECE6]/55 border-t border-[#0B1524]/8 py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.85rem,3vw,2.55rem)] leading-[1.12] tracking-[-0.028em] font-semibold text-[#042548] text-balance">
            Fale diretamente com nossa equipe
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left: Institutional Location & Copyable Contact Details */}
          <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[18px] font-semibold tracking-[-0.018em] text-[#042548]">
                Onde Estamos
              </h3>

              <dl className="mt-5 divide-y divide-[#0B1524]/6">
                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[12.5px] font-medium text-[#64748B]">
                        Endereço
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-medium text-[#0B1524] leading-snug">
                        {COMPANY_ADDRESS}
                      </dd>
                    </div>
                  </div>
                  <CopyButton value={COMPANY_ADDRESS} label="endereço" />
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[12.5px] font-medium text-[#64748B]">
                      Horário
                    </dt>
                    <dd className="mt-0.5 text-[14px] font-medium text-[#0B1524] tabular-nums">
                      {COMPANY_HOURS}
                    </dd>
                  </div>
                </div>

                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[12.5px] font-medium text-[#64748B]">
                        Telefone / WhatsApp
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={getGeneralQuoteUrl('Contato')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[14.5px] font-semibold text-[#074C8E] hover:text-[#042548] transition-colors tabular-nums"
                        >
                          {WHATSAPP_DISPLAY}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <CopyButton value={WHATSAPP_DISPLAY} label="telefone" />
                </div>

                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail
                      className="w-4 h-4 text-[#074C8E] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-[12.5px] font-medium text-[#64748B]">
                        E-mail
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${COMPANY_EMAIL}`}
                          className="text-[14px] font-medium text-[#0B1524] hover:text-[#074C8E] transition-colors break-all"
                        >
                          {COMPANY_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <CopyButton value={COMPANY_EMAIL} label="e-mail" />
                </div>
              </dl>

              {/* Official Channels — centered, clean Instagram label */}
              <div className="mt-4 pt-4 border-t border-[#0B1524]/6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[12.5px] font-medium text-[#475569]">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#042548] transition-colors"
                >
                  Instagram
                </a>
                <span className="text-[#0B1524]/20" aria-hidden="true">
                  /
                </span>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#042548] transition-colors"
                >
                  Facebook
                </a>
                <span className="text-[#0B1524]/20" aria-hidden="true">
                  /
                </span>
                <a
                  href={MERCADO_LIVRE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#042548] transition-colors"
                >
                  Mercado Livre
                </a>
              </div>

              {/* Framed Google Map */}
              <div className="mt-5 rounded-xl overflow-hidden border border-[#0B1524]/10 bg-[#F7F6F2] h-48">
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
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#042548] hover:bg-[#074C8E] text-white text-[14px] font-semibold whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Abrir rota no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: 2 Separate Cards (Quote Form Card + 01/02/03 Steps Card) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Card 1: Clean Quote Form */}
            <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-9 flex-1">
              <h3 className="text-[18px] font-semibold tracking-[-0.018em] text-[#042548]">
                Solicite uma Cotação
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#475569] leading-relaxed">
                Preencha os campos abaixo para iniciar o atendimento já estruturado com
                a nossa equipe.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Clean, simple segmented selector: Uso Comercial vs Uso Residencial */}
                <div>
                  <span className="block text-[13px] font-semibold text-[#042548] mb-2">
                    Tipo de atendimento
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Tipo de atendimento"
                    className="inline-grid grid-cols-2 w-full sm:w-auto gap-1 p-1 rounded-full bg-[#EFECE6] border border-[#0B1524]/8"
                  >
                    {PROFILE_OPTIONS.map((option) => {
                      const active = profile === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setProfile(option)}
                          className={`btn-tactile px-5 py-2 rounded-full text-[13.5px] font-semibold cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#042548] text-white shadow-[0_2px_8px_-2px_rgba(4,37,72,0.35)]'
                              : 'text-[#475569] hover:text-[#042548]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-[13px] font-semibold text-[#042548] mb-2"
                  >
                    Nome ou empresa
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Seu nome ou nome do estabelecimento"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'quote-name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-[#F7F6F2]/65 focus:bg-white border text-[14.5px] text-[#0B1524] placeholder:text-[#94A3B8] focus:outline-none transition-[border-color,background-color] duration-150 ${
                      errors.name
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#0B1524]/12 focus:border-[#074C8E]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="quote-name-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-red-600"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-need"
                    className="block text-[13px] font-semibold text-[#042548] mb-2"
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
                    className={`w-full px-4 py-3 rounded-xl bg-[#F7F6F2]/65 focus:bg-white border text-[14.5px] text-[#0B1524] placeholder:text-[#94A3B8] focus:outline-none transition-[border-color,background-color] duration-150 resize-y ${
                      errors.need
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#0B1524]/12 focus:border-[#074C8E]'
                    }`}
                  />
                  {errors.need && (
                    <p
                      id="quote-need-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-red-600"
                    >
                      {errors.need}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#128C4A] hover:bg-[#0E723C] text-white text-[15px] font-semibold whitespace-nowrap cursor-pointer shadow-[0_10px_22px_-10px_rgba(18,140,74,0.6)]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Enviar solicitação</span>
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {preparedUrl && (
                  <motion.div
                    key="prepared-whatsapp-status"
                    initial={{ opacity: 0, transform: 'scale(0.96) translateY(6px)' }}
                    animate={{
                      opacity: 1,
                      transform: 'scale(1) translateY(0px)',
                      transition: { duration: 0.24, ease: EASE_OUT },
                    }}
                    exit={{
                      opacity: 0,
                      transform: 'scale(0.97)',
                      transition: { duration: 0.16, ease: EASE_OUT },
                    }}
                    role="status"
                    className="mt-6 p-4 rounded-xl bg-[#F7F6F2] border border-[#128C4A]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#128C4A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-[13.5px] text-[#334155]">
                        <p className="font-semibold text-[#042548]">Mensagem pronta</p>
                        <p className="text-[#475569]">
                          Se o WhatsApp não abriu automaticamente, clique ao lado.
                        </p>
                      </div>
                    </div>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#128C4A] hover:bg-[#0E723C] text-white text-[12.5px] font-semibold whitespace-nowrap shrink-0"
                    >
                      <span>Abrir WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Card 2: Standalone 01 · 02 · 03 Steps Card */}
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-[13px]">
                <div>
                  <p className="font-semibold text-[#042548] tabular-nums">
                    01 · Envio rápido
                  </p>
                  <p className="mt-1 text-[#64748B] leading-snug">
                    Sua solicitação já chega organizada no atendimento.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#042548] tabular-nums">
                    02 · Consultoria
                  </p>
                  <p className="mt-1 text-[#64748B] leading-snug">
                    Indicamos diluições e condições por volume.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#042548] tabular-nums">
                    03 · Entrega
                  </p>
                  <p className="mt-1 text-[#64748B] leading-snug">
                    Logística ágil na serra e envio para todo o Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
