import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section with animated ambient blobs, copy-email action with toast,
 * social icon tooltips, floating-label inputs with inline validation,
 * and loading -> checkmark submit states.
 */
export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent'
  const [copied, setCopied] = useState(false);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === 'name' && trimmed.length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (name === 'email' && !EMAIL_REGEX.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (name === 'message' && trimmed.length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status === 'sent') setStatus('idle');
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const msg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify?.('Could not copy email automatically.', 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      onNotify?.('Please fix the highlighted form fields.', 'error');
      return;
    }

    setStatus('submitting');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      onNotify?.('Email draft prepared in your mail client!', 'success');
    }, 450);
  };

  const socialItems = [
    {
      label: 'LinkedIn',
      href: PERSONAL_INFO.linkedin,
      icon: Linkedin,
      external: true,
      hoverColor: 'hover:text-blue-600 dark:hover:text-blue-400',
    },
    {
      label: 'GitHub',
      href: PERSONAL_INFO.github,
      icon: Github,
      external: true,
      hoverColor: 'hover:text-slate-950 dark:hover:text-white',
    },
    {
      label: 'Email',
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
      hoverColor: 'hover:text-violet-600 dark:hover:text-violet-400',
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-24">
      {/* Soft CSS-animated background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl animate-blob"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: '5s' }}
        className="pointer-events-none absolute top-16 right-1/4 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl animate-blob"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Open to internships, AI/ML & full-stack collaborations, and open-source contributions."
        />

        <div className="grid md:grid-cols-12 gap-8">
          {/* Left column: direct info, copy-email, & social links */}
          <Reveal className="md:col-span-5">
            <div className="glass-card gradient-border-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Let&apos;s connect
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Have an internship opportunity, project idea, or collaboration in mind?
                  Send a message or reach out directly via email or social channels.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 rounded-xl p-2.5 -mx-2.5 hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition-colors">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-violet-400 transition-colors min-w-0"
                    >
                      <span className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span className="break-all font-medium">{PERSONAL_INFO.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-violet-400 transition-colors"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <span className="h-10 w-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <span className="font-medium">{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              {/* Social icon buttons with hover lift & tooltips */}
              <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Social Profiles
                </p>
                <div className="flex items-center gap-3">
                  {socialItems.map((social) => {
                    const Icon = social.icon;
                    return (
                      <div key={social.label} className="relative group">
                        <a
                          href={social.href}
                          target={social.external ? '_blank' : undefined}
                          rel={social.external ? 'noopener noreferrer' : undefined}
                          aria-label={social.label}
                          className={`h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:-translate-y-1 hover:border-blue-500/50 transition-all ${social.hoverColor}`}
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity whitespace-nowrap shadow-md"
                        >
                          {social.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right column: floating-label form with inline validation & loading/success state */}
          <Reveal className="md:col-span-7" delay={80}>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-card gradient-border-hover rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <div className="relative">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder=" "
                      aria-invalid={Boolean(errors.name)}
                      className={`peer w-full rounded-xl px-4 pt-6 pb-2 text-sm bg-slate-50/90 dark:bg-slate-950/80 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-rose-500 focus:ring-rose-500/30'
                          : 'border-slate-200 dark:border-slate-800 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                    />
                    <label
                      htmlFor="name"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-blue-600 dark:peer-focus:text-violet-400"
                    >
                      Your Name
                    </label>
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder=" "
                      aria-invalid={Boolean(errors.email)}
                      className={`peer w-full rounded-xl px-4 pt-6 pb-2 text-sm bg-slate-50/90 dark:bg-slate-950/80 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-rose-500 focus:ring-rose-500/30'
                          : 'border-slate-200 dark:border-slate-800 focus:ring-blue-500/40 focus:border-blue-500'
                      }`}
                    />
                    <label
                      htmlFor="email"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-blue-600 dark:peer-focus:text-violet-400"
                    >
                      Email Address
                    </label>
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder=" "
                    aria-invalid={Boolean(errors.message)}
                    className={`peer w-full rounded-xl px-4 pt-6 pb-2.5 text-sm bg-slate-50/90 dark:bg-slate-950/80 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 resize-none transition-all ${
                      errors.message
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:ring-blue-500/40 focus:border-blue-500'
                    }`}
                  />
                  <label
                    htmlFor="message"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-blue-600 dark:peer-focus:text-violet-400"
                  >
                    Message
                  </label>
                </div>
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>
                )}
              </div>

              {status === 'sent' && (
                <div className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Email draft prepared! If your mail client didn&apos;t open, write directly to{' '}
                  {PERSONAL_INFO.email}.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white gradient-bg shadow-lg shadow-indigo-500/25 hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-75 transition-all"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Preparing...
                  </>
                ) : status === 'sent' ? (
                  <>
                    <Check className="w-4 h-4" />
                    Message Ready
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
