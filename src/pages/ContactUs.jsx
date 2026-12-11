import React, { useEffect, useRef, useState } from 'react';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import { CONTACT_DETAILS } from '../components/layout/siteLinks';
import PageHero from '../components/public/PageHero';
import ContactInfoCard from '../components/public/ContactInfoCard';
import {
  CARD,
  INFO_CARD_DETAIL,
  INFO_CARD_VALUE,
  INFO_CARD_VALUE_LINK,
  NAVY_CARD,
  PILL_ON_DARK,
  PILL_PRIMARY,
  PILL_SECONDARY,
  TAP_TARGET,
  TEXT_LINK,
} from '../components/public/publicStyles';
import {
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Clock,
  LifeBuoy,
  ExternalLink
} from 'lucide-react';

const ADDRESS_TEXT = CONTACT_DETAILS.addressLines.join(' ').replace(/[,.]\s*$/, '');
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_TEXT)}`;
const EMPTY_FORM = { name: '', email: '', stream: 'Bio Science', category: 'General Inquiry', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUIRED_FIELDS = ['name', 'email', 'message'];

const faqs = [
  {
    q: 'Is Learn Steer completely free for all students?',
    a: 'Yes! Learn Steer is 100% free forever. There are no subscription fees, premium paywalls, or hidden charges. The platform is supported by volunteer educators and non-profit initiatives to help every Sri Lankan A/L student succeed.'
  },
  {
    q: 'How does the Mock Exam room work and how is my time tracked?',
    a: 'Our mock exam rooms simulate real exam conditions. You have a timed countdown matching official G.C.E. A/L duration, interactive question navigation, option selection, and flagging. Once submitted, your score is calculated with instant breakdown by topic.'
  },
  {
    q: 'How is the predicted Z-Score calculated?',
    a: 'Predicted Z-Scores are calculated using standardized statistical distribution models based on historical examination grade cutoffs, standard deviation across peer attempts, and topic weighting.'
  },
  {
    q: 'Can I retake past papers or review past attempts?',
    a: 'Yes, you can retake any past paper or mock exam at any time. You can also view comprehensive answer wiwarana (detailed explanations) with correct answers highlighted for every single question.'
  },
  {
    q: 'What should I do if I notice an error in a question or answer?',
    a: 'Please use the contact form on this page or flag the question during the exam. Our academic review board checks student reports daily and updates question wiwarana promptly.'
  }
];

/* ---------- class groups ---------- */
const SECTION = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8';
const LABEL = 'mb-2 block text-xs font-bold uppercase tracking-wider text-brand-slate';
const FIELD_BASE =
  'w-full rounded-sm border bg-white px-4 py-3 text-base text-brand-ink placeholder:text-brand-slate/60 outline-none transition-colors focus:border-sky-2 focus:ring-2 focus:ring-sky-1/25 sm:text-sm';
const FIELD_OK = 'border-[#C3C6D7] hover:border-slate-400';
const FIELD_ERROR = 'border-error focus:border-error focus:ring-error/20';
const FIELD_ERROR_TEXT = 'mt-1.5 text-xs font-semibold text-red-700';

function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Enter your full name.';
  if (!data.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Enter a valid email address, e.g. kasun@example.com.';
  if (!data.message.trim()) errors.message = 'Enter your message or question.';
  return errors;
}

/* ---------- presentational pieces ---------- */
function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={FIELD_ERROR_TEXT}>
          {error}
        </p>
      )}
    </div>
  );
}

function fieldProps(id, error) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    className: `${FIELD_BASE} ${error ? FIELD_ERROR : FIELD_OK}`,
  };
}

export default function ContactUs() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const successHeadingRef = useRef(null);
  const hasSubmittedRef = useRef(false);

  // The form unmounts on success: move focus to the success heading, and back
  // to the first field after "Send Another Inquiry" (not on first mount).
  useEffect(() => {
    if (submitted) {
      hasSubmittedRef.current = true;
      successHeadingRef.current?.focus();
    } else if (hasSubmittedRef.current) {
      document.getElementById('contact-name')?.focus();
    }
  }, [submitted]);

  const updateField = (key, value) => {
    setFormData({ ...formData, [key]: value });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    const firstInvalid = REQUIRED_FIELDS.find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    // Simulate successful form submission
    setSubmitted(true);
  };

  const hasErrors = REQUIRED_FIELDS.some((key) => errors[key]);

  return (
    <div className="ls-public min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <SiteHeader />

      <main id="main-content" className="flex flex-col">
        <PageHero
          icon={LifeBuoy}
          badge="Support & Help Desk"
          title={
            <>
              How Can We <span className="text-sky-2">Help You?</span>
            </>
          }
          lead="Have questions about taking mock exams, navigating subjects, or accessing wiwarana? Reach out to our student support team or check our frequently asked questions below."
        />

        {/* CONTACT INFO CARDS */}
        <section className={`${SECTION} pt-12 md:pt-16`}>
          {/* 1 col on phones, 2 on tablets (office spans the row), 3 at lg */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <ContactInfoCard
              icon={Phone}
              title="Student Hotline"
              footer={
                <>
                  <Clock size={13} aria-hidden="true" /> 8:00 AM - 8:00 PM (Daily)
                </>
              }
            >
              <a href={CONTACT_DETAILS.phoneHref} className={INFO_CARD_VALUE_LINK}>
                {CONTACT_DETAILS.phoneLabel}
              </a>
              <p className={INFO_CARD_DETAIL}>
                WhatsApp{' '}
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${TEXT_LINK} ${TAP_TARGET}`}
                >
                  {CONTACT_DETAILS.whatsappLabel}
                </a>
              </p>
            </ContactInfoCard>

            <ContactInfoCard
              icon={Mail}
              title="Official Email"
              footer={
                <>
                  <Clock size={13} aria-hidden="true" /> Average response: &lt; 24 Hours
                </>
              }
            >
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className={`${INFO_CARD_VALUE_LINK} break-all`}
              >
                {CONTACT_DETAILS.email}
              </a>
            </ContactInfoCard>

            <ContactInfoCard
              icon={MapPin}
              title="Head Office"
              className="sm:col-span-2 lg:col-span-1"
              footer={
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${TEXT_LINK} ${TAP_TARGET} gap-1`}
                >
                  Open in Maps <ExternalLink size={12} aria-hidden="true" />
                </a>
              }
            >
              {/* Organisation name as the value, street lines as one detail line */}
              <address className="not-italic">
                <span className={INFO_CARD_VALUE}>{CONTACT_DETAILS.addressLines[0]}</span>
                <span className={`${INFO_CARD_DETAIL} block`}>
                  {CONTACT_DETAILS.addressLines.slice(1).join(' ')}
                </span>
              </address>
            </ContactInfoCard>
          </div>
        </section>

        {/* FORM & FAQ */}
        <section className={`${SECTION} py-10 md:py-12`}>
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Inquiry form */}
            <div className={`${CARD} p-5 sm:p-6 md:p-10 lg:col-span-7`}>
              <h2 className="text-2xl font-black text-slate-900">Send Us a Message</h2>
              <p className="mb-8 mt-1 text-sm text-slate-500">
                Fill in your details and our academic coordination team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center rounded-sm border border-success-fg/20 bg-success-bg p-8 text-center" role="status">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-success-fg">
                    <CheckCircle2 size={32} aria-hidden="true" />
                  </div>
                  <h3
                    ref={successHeadingRef}
                    tabIndex={-1}
                    className="text-xl font-extrabold text-brand-ink focus:outline-none"
                  >
                    Message Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-700">
                    Thank you for reaching out, <strong>{formData.name}</strong>. Our student support coordinator has received your message and will reply via <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                      setFormData(EMPTY_FORM);
                    }}
                    className={`${PILL_SECONDARY} mt-6`}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {hasErrors && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border border-error/30 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                    >
                      <AlertCircle size={18} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>Please fill in all required fields.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="contact-name" label={<>Your Full Name <span aria-hidden="true">*</span></>} error={errors.name}>
                      <input
                        {...fieldProps('contact-name', errors.name)}
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="e.g. Kasun Bandara"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                      />
                    </Field>

                    <Field id="contact-email" label={<>Email Address <span aria-hidden="true">*</span></>} error={errors.email}>
                      <input
                        {...fieldProps('contact-email', errors.email)}
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        placeholder="e.g. kasun@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="contact-stream" label="A/L Stream">
                      <select
                        {...fieldProps('contact-stream')}
                        name="stream"
                        value={formData.stream}
                        onChange={(e) => updateField('stream', e.target.value)}
                      >
                        <option value="Bio Science">Bio Science</option>
                        <option value="Physical Science">Physical Science (Maths)</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Technology">Technology</option>
                        <option value="Arts">Arts</option>
                      </select>
                    </Field>

                    <Field id="contact-category" label="Inquiry Category">
                      <select
                        {...fieldProps('contact-category')}
                        name="category"
                        value={formData.category}
                        onChange={(e) => updateField('category', e.target.value)}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Question / Wiwarana Feedback">Question / Wiwarana Feedback</option>
                        <option value="Login / Account Help">Login / Account Help</option>
                        <option value="Mock Exam Scheduling">Mock Exam Scheduling</option>
                        <option value="Volunteer / Tutor Collaboration">Volunteer / Tutor Collaboration</option>
                      </select>
                    </Field>
                  </div>

                  <Field id="contact-message" label={<>Message / Question Details <span aria-hidden="true">*</span></>} error={errors.message}>
                    <textarea
                      {...fieldProps('contact-message', errors.message)}
                      name="message"
                      rows={5}
                      required
                      placeholder="Type your message, question ID, or inquiry here..."
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                    />
                  </Field>

                  <button type="submit" className={`${PILL_PRIMARY} w-full sm:w-auto`}>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>

            {/* FAQ accordion */}
            <div className={`${CARD} p-5 sm:p-6 md:p-8 lg:col-span-5`}>
              <div className="mb-2 flex items-start gap-2.5">
                <HelpCircle size={20} className="mt-1 flex-shrink-0 text-sky-2" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
              </div>
              <p className="mb-6 text-xs text-slate-500">
                Quick answers to common questions about Learn Steer.
              </p>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  const panelId = `contact-faq-${idx}`;
                  return (
                    <div key={faq.q} className="overflow-hidden rounded-sm border border-slate-200/80">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? panelId : undefined}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-3.5 text-left transition-colors hover:bg-slate-100/70"
                      >
                        <span className="text-[13px] font-bold leading-snug text-slate-800">{faq.q}</span>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`flex-shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180 text-sky-2' : 'text-slate-400'}`}
                        />
                      </button>
                      {isOpen && (
                        <div id={panelId} className="border-t border-slate-100 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-600">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* WHATSAPP CALLOUT (landing CTA card treatment) */}
        <section className={`${SECTION} pb-14 md:pb-20`}>
          <div className={`${NAVY_CARD} flex flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10`}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-1">Fastest Response</p>
              <h2 className="mt-1 text-xl font-extrabold text-white md:text-2xl">Need immediate assistance?</h2>
              <p className="mt-1.5 text-sm text-slate-300">Chat directly with a student support mentor on WhatsApp.</p>
            </div>
            <a
              href={CONTACT_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PILL_ON_DARK} self-start sm:self-auto flex-shrink-0`}
            >
              <span>WhatsApp</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
