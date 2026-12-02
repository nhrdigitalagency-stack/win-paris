import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

type ContactSubject =
  | 'Choisir WinWin / Inscription'
  | 'Découvrir l’application'
  | 'Partenariat / Affiliation';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: ContactSubject;
  message: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
  consent?: string;
}

const SUBJECT_OPTIONS: ContactSubject[] = [
  'Choisir WinWin / Inscription',
  'Découvrir l’application',
  'Partenariat / Affiliation',
];

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: 'Choisir WinWin / Inscription',
  message: '',
  consent: false,
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [logoError, setLogoError] = useState(false);

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet (2 caractères minimum).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide (ex. nom@domaine.fr).';
    }

    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message = 'Précisez votre demande en au moins 15 caractères.';
    }

    if (!data.consent) {
      nextErrors.consent = 'Merci de confirmer votre accord pour le traitement de cette demande.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('submitting');

    window.setTimeout(() => {
      setStatus('success');
    }, 450);
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
  }

  return (
    <section id="contact" className="bg-[#F4F6F8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Colonne contexte & réassurance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#447E06]">
              Contact direct
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Échangez avec l’équipe WinWin
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A6472]">
              Une question sur l’inscription, l’utilisation de l’application mobile ou un projet de partenariat ? Décrivez votre besoin en moins d’une minute.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E2E6EC] pt-6 text-sm">
              <div>
                <p className="font-semibold text-[#111315]">Orientation directe</p>
                <p className="mt-1 text-[#5A6472]">
                  Choisissez l’objet de votre demande pour être redirigé vers le bon interlocuteur.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#111315]">Coordonnées officielles</p>
                <p className="mt-1 text-[#5A6472]">
                  [Adresse e-mail de support et délais de réponse à renseigner]
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 rounded-xl border border-[#E2E6EC] bg-[#FFFFFF] p-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#000000] p-1.5">
                {!logoError ? (
                  <img
                    src="/assets/aistudio/images_89b2b078.jpg"
                    alt="Logo WW WinWin"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-base font-extrabold">
                    <span className="text-[#7ED321]">W</span>
                    <span className="text-[#FFFFFF]">W</span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-[#111315]">WinWin</p>
                <p className="text-xs text-[#5A6472]">
                  Formulaire de démonstration prêt à être relié à votre messagerie ou CRM.
                </p>
              </div>
            </div>
          </div>

          {/* Colonne formulaire intuitif */}
          <div className="rounded-2xl border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start py-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7ED321]/20 text-[#447E06]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#111315]">
                  Demande prête à être transmise
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6472]">
                  Merci {values.fullName}. Votre message concernant <strong className="text-[#111315]">{values.subject}</strong> a bien été validé par le formulaire.
                </p>
                <p className="mt-2 text-xs text-[#5A6472]">
                  Note d’intégration : ce prototype valide vos champs côté navigateur. Connectez le gestionnaire d’envoi à votre endpoint API ou service d’e-mailing pour une réception réelle.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#111315] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2A2F36] focus-visible:outline-2 focus-visible:outline-[#447E06]"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Sélecteur visuel d'objet */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#111315]">
                    Objet de votre message
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SUBJECT_OPTIONS.map((option) => {
                      const active = values.subject === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setValues((prev) => ({ ...prev, subject: option }))}
                          aria-pressed={active}
                          className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                            active
                              ? 'border-[#447E06] bg-[#7ED321] text-[#111315]'
                              : 'border-[#E2E6EC] bg-[#F4F6F8] text-[#111315] hover:bg-[#E2E6EC]/60'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#111315]"
                    >
                      Nom complet <span className="text-[#B42318]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        const next = e.target.value;
                        setValues((prev) => ({ ...prev, fullName: next }));
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                      placeholder="Ex. Camille Martin"
                      className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#5A6472]/70 transition-colors focus:border-[#447E06] focus:outline-none ${
                        errors.fullName ? 'border-[#B42318]' : 'border-[#E2E6EC]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#111315]"
                    >
                      Adresse e-mail <span className="text-[#B42318]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        const next = e.target.value;
                        setValues((prev) => ({ ...prev, email: next }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="camille@exemple.fr"
                      className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#5A6472]/70 transition-colors focus:border-[#447E06] focus:outline-none ${
                        errors.email ? 'border-[#B42318]' : 'border-[#E2E6EC]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-[#111315]"
                  >
                    Téléphone <span className="text-xs font-normal text-[#5A6472]">(optionnel)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="Ex. 06 00 00 00 00"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E2E6EC] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#5A6472]/70 transition-colors focus:border-[#447E06] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#111315]"
                  >
                    Votre message <span className="text-[#B42318]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      const next = e.target.value;
                      setValues((prev) => ({ ...prev, message: next }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Décrivez brièvement votre demande ou votre question..."
                    className={`mt-1.5 block w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#5A6472]/70 transition-colors focus:border-[#447E06] focus:outline-none ${
                      errors.message ? 'border-[#B42318]' : 'border-[#E2E6EC]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 text-sm text-[#5A6472] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setValues((prev) => ({ ...prev, consent: checked }));
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                      className="mt-0.5 h-4 w-4 rounded border-[#E2E6EC] accent-[#447E06]"
                    />
                    <span>
                      J’accepte que les informations saisies soient utilisées pour répondre à ma demande de contact.
                    </span>
                  </label>
                  {errors.consent && (
                    <p
                      id="contact-consent-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                {status === 'error' && Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-xs font-medium text-[#B42318]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Certains champs nécessitent votre attention avant l’envoi.</span>
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                  <p className="text-xs text-[#5A6472]">
                    Champs marqués <span className="text-[#B42318]">*</span> obligatoires
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#7ED321] px-6 py-3 text-sm font-semibold text-[#111315] transition-colors duration-150 hover:bg-[#6EC114] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#111315]"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Envoi en cours…</span>
                      </>
                    ) : (
                      <>
                        <span>Envoyer le message</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
