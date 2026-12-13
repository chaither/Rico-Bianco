import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Disc3, Mail, Send, ShieldCheck } from 'lucide-react';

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const receipt = {
      name: name.trim(),
      email: email.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('gse_concert_inquiries') || '[]');
      localStorage.setItem(
        'gse_concert_inquiries',
        JSON.stringify([{ ...receipt, message: message.trim() }, ...existing].slice(0, 5)),
      );
    } catch {
      // Ignore storage errors in restricted environments
    }

    setSubmittedReceipt(receipt);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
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
                  <Mail className="h-4 w-4 shrink-0 text-crimson-bright" />
                  <span className="break-all">inquiries@goldenstageevents.ph (Proposed Desk)</span>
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
                        Inquiry Recorded for {submittedReceipt.name}
                      </p>
                      <p className="mt-1">
                        Logged at {submittedReceipt.timestamp} for {submittedReceipt.email}. Thank
                        you for connecting with Golden Stage Events.
                      </p>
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
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-crimson px-7 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-150 hover:bg-crimson-bright sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Inquiry</span>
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
              ONE-NIGHT CONCERT EXPERIENCE · PLANNED BY NATHANIEL.
            </p>
          </div>

          <div className="max-w-md text-xs leading-relaxed text-cream-muted md:text-right">
            <p>
              Proposed Venue: SM Seaside Cebu Arena, South Road Properties, Cebu City · Proposed
              Accommodation: NUSTAR Hotel Cebu.
            </p>
            <p className="mt-1">
              All dates, venues, artist appearances, schedules, merchandise concepts, and
              illustrative ticket prices are proposed and subject to confirmation.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
