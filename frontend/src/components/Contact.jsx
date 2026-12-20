import { motion } from 'framer-motion';
import { Check, Code2, Copy, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { LINKS } from '../data/links';
import { PROFILE } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../utils/analytics';
import { submitContactMessage } from '../utils/contact';
import { ActionLink } from './ActionLink';
import { MagneticButton } from './MagneticButton';
import { InstagramIcon, ScholarIcon, WhatsAppIcon, XTwitterIcon, YouTubeIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      const response = await submitContactMessage(form);
      trackEvent('contact_submit', { mode: response.mode });
      setStatus({
        type: 'success',
        message: response.message,
      });
      if (response.mode !== 'mailto') {
        setForm(INITIAL_FORM);
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit right now. Please try emailing directly.',
      });
    }
  };

  const socials = [
    { label: 'GitHub', href: LINKS.social.github, icon: Github },
    { label: 'LinkedIn', href: LINKS.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: LINKS.social.leetcode, icon: Code2 },
    { label: 'Google Scholar', href: LINKS.social.scholar, icon: ScholarIcon },
    { label: 'Twitter (X)', href: LINKS.social.twitter, icon: XTwitterIcon },
    { label: 'Instagram', href: LINKS.social.instagram, icon: InstagramIcon },
    { label: 'YouTube', href: LINKS.social.youtube, icon: YouTubeIcon },
    { label: 'WhatsApp', href: LINKS.social.whatsapp, icon: WhatsAppIcon },
    { label: 'Email', href: LINKS.social.email, icon: Mail },
  ];

  return (
    <section
      id="contact"
      className="overflow-hidden bg-[#FAFAFA] py-20 dark:bg-[#0B0F1A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
            Get in Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
            Let&apos;s <span className="text-[#E11D2E]">Connect</span>
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            Have an internship opportunity, engineering project, or research collaboration? Send a message directly below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-3xl bg-[#0B0F1A] p-5 text-white shadow-card-dark lg:col-span-5 sm:p-8"
          >
            <div>
              <span className="inline-block rounded-full bg-[#E11D2E]/20 px-3 py-1 text-xs font-bold text-[#FF5E6C]">
                Direct Contact
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{PROFILE.internshipAvailability}</p>

              <div className="mt-8 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <a
                    href={LINKS.social.email}
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E] text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="truncate text-sm font-semibold text-white group-hover:text-[#FF5E6C]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-[#E11D2E]"
                  >
                    {copiedField === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <a
                    href={LINKS.social.phone}
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E] text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="text-sm font-semibold text-white group-hover:text-[#FF5E6C]">
                        +91 {PROFILE.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-[#E11D2E]"
                  >
                    {copiedField === 'phone' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <ActionLink
                    href={LINKS.social.whatsapp}
                    ariaLabel="Chat on WhatsApp"
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                      <WhatsAppIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">WhatsApp</p>
                      <p className="truncate text-sm font-semibold text-white group-hover:text-emerald-400">
                        +91 {PROFILE.phone} (Chat Now)
                      </p>
                    </div>
                  </ActionLink>
                  <button
                    type="button"
                    onClick={() => handleCopy('whatsapp', PROFILE.phone)}
                    aria-label="Copy WhatsApp number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-emerald-600"
                  >
                    {copiedField === 'whatsapp' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <ActionLink
                    href={LINKS.social.linkedin}
                    ariaLabel="Connect on LinkedIn"
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      <p className="truncate text-sm font-semibold text-white group-hover:text-[#60A5FA]">
                        anurag-singh-393521245
                      </p>
                    </div>
                  </ActionLink>
                  <button
                    type="button"
                    onClick={() => handleCopy('linkedin', LINKS.social.linkedin)}
                    aria-label="Copy LinkedIn URL"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-[#0A66C2]"
                  >
                    {copiedField === 'linkedin' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E] text-white">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {socials.map(({ label, href, icon: Icon }) => (
                  <ActionLink
                    key={label}
                    href={href}
                    ariaLabel={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </ActionLink>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-white/10 dark:bg-[#13192B] dark:shadow-card-dark lg:col-span-7 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#0B0F1A] dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0B0F1A] outline-none transition focus:border-[#E11D2E] focus:ring-2 focus:ring-[#E11D2E]/20 dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#0B0F1A] dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0B0F1A] outline-none transition focus:border-[#E11D2E] focus:ring-2 focus:ring-[#E11D2E]/20 dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#0B0F1A] dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={150}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Summer 2027 Internship / Full-Stack Project"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0B0F1A] outline-none transition focus:border-[#E11D2E] focus:ring-2 focus:ring-[#E11D2E]/20 dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#0B0F1A] dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0B0F1A] outline-none transition focus:border-[#E11D2E] focus:ring-2 focus:ring-[#E11D2E]/20 dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800'
                      : status.type === 'error'
                        ? 'bg-rose-50 text-[#E11D2E] ring-1 ring-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800'
                        : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <MagneticButton>
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#E11D2E] px-7 py-3.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
