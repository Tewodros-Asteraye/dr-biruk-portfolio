import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, ExternalLink, Facebook, Instagram, Linkedin, Loader2, Mail, MapPin, MessageCircle, Phone, Send, Youtube } from 'lucide-react';
import { CONTACT_EMAIL } from '@/data/content';
import { EASE } from '@/components/motion';
import { useMagnetic } from '@/hooks/usePointer';
import { usePortfolioData } from '@/context/usePortfolioData';
import { scrollToSection } from '@/hooks/useSmoothScroll';

const SUBJECTS = [
  'Academic & Research Collaboration',
  'Business & Investment Partnership',
  'Climate & Development Projects',
  'Media & Speaking Invitation',
  'Other Inquiry',
];

type FormState = {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  website: string;
};

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  subject: SUBJECTS[0],
  message: '',
  website: '',
};

export function Contact() {
  const { content: { companies: COMPANIES, profile: PROFILE } } = usePortfolioData();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sendRef = useMagnetic<HTMLButtonElement>(0.2);

  const goToContactForm = () => scrollToSection('contact-form', 'center');
  const whatsappUrl = `https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`;
  const placeholderSocials = [
    { label: 'Telegram', icon: Send },
    { label: 'Instagram', icon: Instagram },
    { label: 'Facebook', icon: Facebook },
    { label: 'YouTube', icon: Youtube },
    { label: 'LinkedIn', icon: Linkedin },
  ];

  const update = (field: keyof FormState, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setError(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          organization: form.organization.trim(),
          subject: form.subject,
          message: form.message.trim(),
          website: form.website,
        }),
      });
      let result: unknown = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }
      if (!response.ok || typeof result !== 'object' || result === null || !('success' in result) || result.success !== true) {
        const serverError =
          typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
            ? result.error.trim()
            : '';
        throw new Error(serverError || 'Sorry, your message could not be sent. Please try again later or contact us directly by email.');
      }

      setSent(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      const message = err instanceof Error && err.message.trim()
        ? err.message
        : 'Sorry, your message could not be sent. Please try again later or contact us directly by email.';
      setError(message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-[var(--site-header-height)] overflow-hidden bg-gradient-to-br from-[#FAFAF7] via-emerald-50/70 to-white py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-gold-100/55 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">
            <span className="h-px w-8 bg-gradient-to-r from-gold-500 to-emerald-600" aria-hidden="true" />
            Contact
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-[#101828] sm:text-4xl lg:text-5xl">
            Let's Connect & <span className="text-emerald-700">Collaborate</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">For academic, research, business, and international collaboration inquiries.</p>
        </motion.div>

        <div className="mt-10 grid gap-7 sm:mt-12 lg:grid-cols-5 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="space-y-4 lg:col-span-2"
          >
            <ContactInfoCard icon={Mail} label="Professional Email" value={CONTACT_EMAIL} href={`mailto:${CONTACT_EMAIL}`} />
            <ContactInfoCard icon={Phone} label="Business Contact" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, '')}`} />
            <ContactInfoCard icon={MapPin} label="Location" value={PROFILE.location} />
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white/95 p-5 shadow-[0_10px_28px_rgba(6,61,56,0.055)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-sm font-bold text-emerald-900">
                in
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-slate-400">LinkedIn</span>
                <span className="block text-sm font-semibold text-slate-900">Connect professionally</span>
              </span>
            </motion.a>

            <div className="rounded-2xl border border-emerald-100 bg-white/95 p-5 shadow-[0_10px_28px_rgba(6,61,56,0.055)]">
              <p className="text-xs uppercase tracking-wider text-slate-600">Connect on Social Media</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                WhatsApp is available now. Other social profile links are coming soon; use the contact form in the meantime.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  title="WhatsApp"
                  aria-label="Talk with Dr. Biruk on WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900 transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-emerald-900 hover:text-gold-200"
                >
                  <MessageCircle className="h-5 w-5" />
                </motion.a>
                {placeholderSocials.map(({ label, icon: Icon }) => (
                  <motion.button
                    key={label}
                    type="button"
                    onClick={goToContactForm}
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    title={`${label} — link coming soon`}
                    aria-label={`${label} link coming soon; use the contact form`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-50 hover:text-emerald-900"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/90 p-5 shadow-[0_10px_28px_rgba(6,61,56,0.055)]">
              <p className="text-xs uppercase tracking-wider text-slate-600">Company Websites & Availability</p>
              <ul className="mt-3 space-y-2">
                {COMPANIES.slice(0, 3).map((company) => (
                  <li key={company.name} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-700">{company.name}</span>
                    {company.website ? (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 transition-colors hover:text-emerald-600"
                      >
                        Visit website <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-emerald-800">Website coming soon</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-gold-200/70 bg-white/95 p-5 shadow-[0_24px_70px_rgba(6,61,56,0.12)] backdrop-blur sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-200 bg-gold-50"
                    >
                      <CheckCircle2 className="h-8 w-8 text-emerald-800" />
                    </motion.span>
                    <h3 className="mt-5 text-xl font-bold text-slate-900">Message Received</h3>
                    <p className="mt-2 max-w-sm text-sm text-slate-600">
                      Thank you for contacting Dr. Biruk Tesfaye Alemu! Your message has been successfully sent. We appreciate your interest and will get back to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 rounded-full border border-emerald-200 px-6 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    id="contact-form"
                    key="form"
                    onSubmit={submit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => update('website', e.target.value)}
                      />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full Name *">
                        <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} required placeholder="Your full name" className={inputClass} />
                      </Field>
                      <Field label="Email Address *">
                        <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required placeholder="you@example.com" className={inputClass} />
                      </Field>
                    </div>
                    <Field label="Organization / Institution">
                      <input type="text" value={form.organization} onChange={(e) => update('organization', e.target.value)} placeholder="University, company, or agency" className={inputClass} />
                    </Field>
                    <Field label="Inquiry Type">
                      <div className="relative">
                        <select value={form.subject} onChange={(e) => update('subject', e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                          {SUBJECTS.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                      </div>
                    </Field>
                    <Field label="Message *">
                      <textarea
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        required
                        rows={5}
                        placeholder="Tell me about the collaboration or opportunity you have in mind..."
                        className={`${inputClass} resize-none`}
                      />
                    </Field>

                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        {error}
                      </motion.p>
                    )}

                    <motion.button
                      ref={sendRef}
                      type="submit"
                      disabled={sending}
                      whileTap={{ scale: 0.97 }}
                      className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-gold-400/40 bg-gradient-to-r from-emerald-900 to-emerald-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 will-change-transform"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      {sending ? (
                        <span className="relative inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                        </span>
                      ) : (
                        <span className="relative inline-flex items-center gap-2">
                          <Send className="h-4 w-4" /> Send Message
                        </span>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 hover:border-gold-300 focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-700/10';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</span>
      {children}
    </label>
  );
}

function ContactInfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-200/70 bg-gold-50 text-emerald-900">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-wider text-slate-600">{label}</span>
        <span className="block text-sm font-semibold text-slate-900">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ x: 4 }}
        className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white/95 p-5 shadow-[0_10px_28px_rgba(6,61,56,0.055)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-lg"
      >
        {content}
      </motion.a>
    );
  }
  return <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white/95 p-5 shadow-[0_10px_28px_rgba(6,61,56,0.055)]">{content}</div>;
}
