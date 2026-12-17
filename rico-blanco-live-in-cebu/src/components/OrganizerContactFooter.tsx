import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Disc3,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CONCERT_IMAGES } from '../data/concertData';

const ORGANIZER_EMAIL = 'nathanieljurolan20@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${ORGANIZER_EMAIL}`;

interface OrganizerContactFooterProps {
  prefilledSubject: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', handle: '@GoldenStageEventsPH' },
  { id: 'instagram', label: 'Instagram', handle: '@goldenstage.events' },
  { id: 'x', label: 'X (Twitter)', handle: '@GoldenStageCebu' },
  { id: 'youtube', label: 'YouTube', handle: 'Golden Stage Live' },
];

export default function OrganizerContactFooter({
  prefilledSubject,
}: OrganizerContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    name: string;
    email: string;
    timestamp: string;
  } | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!prefilledSubject) return;
    setMessage((prev) => {
      if (prev.trim().length > 0 && !prev.startsWith('Inquiry regarding ')) {
        return prev;
      }
      return `Inquiry regarding ${prefilledSubject}: Please notify me when official concert dates and authorized ticketing details are announced.`;
    });
  }, [prefilledSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Event Inquiry — Rico Blanco Live in Cebu (${trimmedName})`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Unable to send inquiry right now.');
      }

      const receipt = {
        name: trimmedName,
        email: trimmedEmail,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      try {
        const existing = JSON.parse(localStorage.getItem('gse_concert_inquiries') || '[]');
        localStorage.setItem(
          'gse_concert_inquiries',
          JSON.stringify([{ ...receipt, message: trimmedMessage }, ...existing].slice(0, 5)),
        );
      } catch {
        // Ignore storage errors in restricted environments
      }

      setSubmittedReceipt(receipt);
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      setSubmitError(
        `Could not send automatically right now. Please try again or email ${ORGANIZER_EMAIL} directly.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* ORGANIZER & CONTACT FORM */}
      <section id="contact" className="border-t border-cream/10 bg-charcoal py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Organizer Info & Social Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
                07 · Presented by Golden Stage Events
              </p>
              <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase sm:text-5xl">
                Connect With the Production Desk.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cream-muted">
                Golden Stage Events—led by Event Planner{' '}
                <span className="font-medium text-cream">Nathaniel</span>—is the proposed organizer
                focused on delivering disciplined live entertainment, acoustic excellence, and
                memorable concert experiences in Cebu.
              </p>

              {/* Organizer & Event Planner Profile Card */}
              <div className="mt-6 flex items-center gap-4 rounded-sm border border-cream/15 bg-obsidian p-4 sm:gap-5 sm:p-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-crimson/50 bg-[#181818] sm:h-24 sm:w-24">
                  <img
                    src={CONCERT_IMAGES.organizerPortrait}
                    alt="Nathaniel — Event Planner, Golden Stage Events"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-crimson-bright uppercase">
                    Event Planner · Organizer
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-cream uppercase">
                    Nathaniel
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-cream-muted">
                    Golden Stage Events · Production &amp; Event Planning
                  </p>
                </div>
              </div>

              {/* Official Event Sponsor Card */}
              <div className="mt-4 flex items-center gap-4 rounded-sm border border-crimson/40 bg-gradient-to-r from-[#180A0C] via-obsidian to-obsidian p-4 sm:gap-5 sm:p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-crimson/50 bg-crimson/15 text-crimson-bright">
                  <Award className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-crimson-bright uppercase">
                    Official Event Sponsor
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-cream uppercase">
                    Erma Tan
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-cream-muted">
                    Event Patron &amp; Official Sponsor · Rico Blanco Live in Cebu
                  </p>
                </div>
              </div>
    
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-cream/12 bg-obsidian p-5">
                  <Disc3 className="h-5 w-5 text-crimson-bright" />
                  <h3 className="font-display mt-3 text-lg font-semibold text-cream uppercase">
                    Curated Stagecraft
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-cream-muted">
                    Vintage rock lighting, wide IMAG visuals, and arena sound.
                  </p>
                </div>
                <div className="rounded-sm border border-cream/12 bg-obsidian p-5">
                  <ShieldCheck className="h-5 w-5 text-crimson-bright" />
                  <h3 className="font-display mt-3 text-lg font-semibold text-cream uppercase">
                    Organized Hosting
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-cream-muted">
                    Structured gate scheduling and transparent updates.
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-cream/10 pt-6 text-sm text-cream-muted">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-crimson-bright uppercase">
                    Event Planner:
                  </span>
                  <span className="font-medium text-cream">Nathaniel</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-crimson-bright uppercase">
                    Event Sponsor:
                  </span>
                  <span className="font-medium text-cream">Erma Tan</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-crimson-bright" />
                  <a
                    href={`mailto:${ORGANIZER_EMAIL}`}
                    className="break-all transition-colors hover:text-cream"
                  >
                    {ORGANIZER_EMAIL}
                  </a>
                </div>
                <p className="text-xs text-cream-muted/80">
                  Submitting an inquiry registers interest only and does not book tickets.
                </p>
              </div>

              <div className="mt-8 border-t border-cream/10 pt-6">
                <p className="text-xs font-semibold tracking-wider text-cream-muted uppercase">
                  Official Channels (Placeholder Links)
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SOCIAL_LINKS.map((social) => (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() =>
                        setSocialNotice(
                          `${social.label} (${social.handle}) channel links will go live upon official event confirmation.`,
                        )
                      }
                      className="flex min-h-[48px] flex-col items-start rounded-sm border border-cream/12 bg-obsidian px-4 py-3 text-left transition-colors hover:border-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      <span className="text-xs font-semibold text-cream">{social.label}</span>
                      <span className="mt-0.5 break-all text-xs text-cream-muted">{social.handle}</span>
                    </button>
                  ))}
                </div>
                {socialNotice && (
                  <p className="mt-3 text-xs text-cream" role="status">
                    {socialNotice}
                  </p>
                )}
              </div>
            </div>

            {/* Validated Event Inquiry Form */}
            <div className="lg:col-span-7">
              <div
                id="inquiry-form-card"
                className="rounded-sm border border-cream/12 bg-obsidian p-5 sm:p-10"
              >
                <h3 className="font-display text-3xl font-bold text-cream uppercase">
                  Event Inquiry Form
                </h3>
                <p className="mt-1.5 text-sm text-cream-muted">
                  Questions regarding sponsorships, media accreditation, or early event updates.
                </p>

                {submittedReceipt && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-sm border border-cream/25 bg-[#161616] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cream" />
                    <div className="text-sm text-cream-muted">
                      <p className="font-semibold text-cream">
                        Inquiry Sent for {submittedReceipt.name}
                      </p>
                      <p className="mt-1">
                        Delivered at {submittedReceipt.timestamp} from {submittedReceipt.email} to{' '}
                        <span className="text-cream">{ORGANIZER_EMAIL}</span>. Thank you for
                        connecting with Golden Stage Events.
                      </p>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-sm border border-crimson-bright/60 bg-[#180A0C] p-4"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson-bright" />
                    <div className="text-sm text-cream-muted">
                      <p className="text-cream">{submitError}</p>
                      <a
                        href={`mailto:${ORGANIZER_EMAIL}?subject=${encodeURIComponent(
                          `Event Inquiry — Rico Blanco Live in Cebu (${name.trim() || 'Guest'})`,
                        )}&body=${encodeURIComponent(
                          `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
                        )}`}
                        className="mt-2 inline-block text-xs font-semibold tracking-wider text-crimson-bright uppercase underline underline-offset-4 hover:text-cream"
                      >
                        Open in Mail App
                      </a>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold tracking-wider text-cream-muted uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-sm border border-cream/15 bg-charcoal px-4 py-3 text-base text-cream placeholder-[#6B6B6B] transition-colors focus:border-crimson-bright focus:outline-none sm:text-sm"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#EF4444]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold tracking-wider text-cream-muted uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full rounded-sm border border-cream/15 bg-charcoal px-4 py-3 text-base text-cream placeholder-[#6B6B6B] transition-colors focus:border-crimson-bright focus:outline-none sm:text-sm"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#EF4444]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold tracking-wider text-cream-muted uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your inquiry regarding sponsorship, updates, or proposed ticket categories..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 w-full rounded-sm border border-cream/15 bg-charcoal px-4 py-3 text-base text-cream placeholder-[#6B6B6B] transition-colors focus:border-crimson-bright focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#EF4444]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-crimson px-7 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-150 hover:bg-crimson-bright disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cream/12 bg-obsidian py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] sm:py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-end">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-crimson-bright uppercase">
              GOLDEN STAGE EVENTS
            </p>
            <p className="font-display mt-1 text-2xl font-bold tracking-tight text-cream uppercase">
              RICO BLANCO LIVE IN CEBU
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.18em] text-cream-muted uppercase">
              ONE-NIGHT CONCERT EXPERIENCE · PLANNED BY NATHANIEL · SPONSORED BY ERMA TAN.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
