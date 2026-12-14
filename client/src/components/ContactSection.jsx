import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import InteractiveCard from './InteractiveCard.jsx';
import { CONTACT_EMAIL } from '../constants/profile.js';
import { submitContactForm } from '../services/api.js';

const INQUIRY_TYPES = [
  'Internship Opportunity',
  'Full-Time / Part-Time Role',
  'Project Collaboration',
  'General Inquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  companyOrRole: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
};

function validateForm(form) {
  const errors = {};
  const trimmedName = form.name.trim();
  const trimmedEmail = form.email.trim();
  const trimmedMessage = form.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 2) {
    errors.message = 'Please include a short message.';
  }

  return errors;
}

export default function ContactSection({ onOpenResume }) {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState({
    message: '',
    isServerOffline: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);

  async function handleDownloadResume() {
    setCheckingResume(true);
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Ayush_Kushwaha_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall back to ResumeModal if resume.pdf is unavailable
    } finally {
      setCheckingResume(false);
    }

    onOpenResume?.();
  }

  function updateField(field, value) {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError.message) {
      setSubmitError({ message: '', isServerOffline: false });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError({ message: '', isServerOffline: false });

    const errors = validateForm(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});

    try {
      await submitContactForm({
        name: formState.name.trim(),
        email: formState.email.trim(),
        companyOrRole: formState.companyOrRole.trim() || undefined,
        inquiryType: formState.inquiryType,
        message: formState.message.trim(),
      });
      setSubmitted(true);
      setFormState(INITIAL_FORM);
    } catch (error) {
      if (error?.details && typeof error.details === 'object') {
        setFieldErrors(error.details);
      }
      setSubmitError({
        message:
          error instanceof Error
            ? error.message
            : 'Unable to send your message right now. Please email directly below.',
        isServerOffline: Boolean(error?.isServerOffline),
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(false);
    setSubmitError({ message: '', isServerOffline: false });
    setFieldErrors({});
    setFormState(INITIAL_FORM);
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-[#242424] px-5 py-20 sm:px-8"
    >
      {/* Section Header & Action Bar */}
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-[#A3E635] uppercase">
            GET IN TOUCH
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s build something together.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Looking for a Full-Stack Developer intern or collaborator? Drop a
            message below or grab my resume.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handleDownloadResume}
            disabled={checkingResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#242424] bg-[#141414] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635] disabled:cursor-wait disabled:opacity-70"
          >
            {checkingResume ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#A3E635]" />
            ) : (
              <Download className="h-4 w-4 text-[#A3E635]" />
            )}
            <span>Download Resume</span>
          </button>
        </div>
      </div>

      {/* 2-Column Layout: InteractiveCard (5 cols) + Contact Form (7 cols) */}
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <InteractiveCard />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#242424] bg-[#141414] p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3E635] text-[#0A0A0A]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">
                    Message sent! I reply within 24 hours.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    Thank you for reaching out. Your inquiry has been recorded
                    and I&apos;ll get back to you promptly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#242424] bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Send another message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Inquiry Type Chips */}
                <div>
                  <span className="block font-mono text-xs text-[#A1A1AA] uppercase">
                    Inquiry Type
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = formState.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField('inquiryType', type)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#A3E635] text-[#0A0A0A]'
                              : 'border border-[#242424] bg-[#0A0A0A] text-[#A1A1AA] hover:border-[rgba(163,230,53,0.45)] hover:text-[#FAFAFA]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-xs text-[#A1A1AA] uppercase">
                      Your Name <span className="text-[#A3E635]">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(event) =>
                        updateField('name', event.target.value)
                      }
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`mt-2 w-full rounded-xl border bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#A3E635] ${
                        fieldErrors.name
                          ? 'border-red-500/60'
                          : 'border-[#242424]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <span className="mt-1.5 block font-mono text-[11px] text-red-400">
                        {fieldErrors.name}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="font-mono text-xs text-[#A1A1AA] uppercase">
                      Your Email <span className="text-[#A3E635]">*</span>
                    </span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(event) =>
                        updateField('email', event.target.value)
                      }
                      placeholder="you@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`mt-2 w-full rounded-xl border bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#A3E635] ${
                        fieldErrors.email
                          ? 'border-red-500/60'
                          : 'border-[#242424]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <span className="mt-1.5 block font-mono text-[11px] text-red-400">
                        {fieldErrors.email}
                      </span>
                    )}
                  </label>
                </div>

                {/* Company / Role */}
                <label className="block">
                  <span className="font-mono text-xs text-[#A1A1AA] uppercase">
                    Company / Role (optional)
                  </span>
                  <input
                    type="text"
                    value={formState.companyOrRole}
                    onChange={(event) =>
                      updateField('companyOrRole', event.target.value)
                    }
                    placeholder="Engineering Team / Founder / Recruiter"
                    className="mt-2 w-full rounded-xl border border-[#242424] bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#A3E635]"
                  />
                  {fieldErrors.companyOrRole && (
                    <span className="mt-1.5 block font-mono text-[11px] text-red-400">
                      {fieldErrors.companyOrRole}
                    </span>
                  )}
                </label>

                {/* Message */}
                <label className="block">
                  <span className="font-mono text-xs text-[#A1A1AA] uppercase">
                    Message <span className="text-[#A3E635]">*</span>
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(event) =>
                      updateField('message', event.target.value)
                    }
                    placeholder="Share details about the internship, role, or project..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder-[#A1A1AA]/50 outline-none transition-colors focus:border-[#A3E635] ${
                      fieldErrors.message
                        ? 'border-red-500/60'
                        : 'border-[#242424]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <span className="mt-1.5 block font-mono text-[11px] text-red-400">
                      {fieldErrors.message}
                    </span>
                  )}
                </label>

                {submitError.message && (
                  <div className="space-y-3 rounded-xl border border-red-500/40 bg-[#0A0A0A] px-4 py-3.5 text-xs text-red-400">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submitError.message}</span>
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[${formState.inquiryType}] Portfolio Inquiry`
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#242424] bg-[#141414] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#A3E635] transition-colors hover:border-[rgba(163,230,53,0.45)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email {CONTACT_EMAIL} →</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Message →</span>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Direct Email Fallback */}
            <div className="mt-6 border-t border-[#242424] pt-4">
              <p className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                <Mail className="h-3.5 w-3.5 text-[#A3E635]" />
                <span>Prefer email directly?</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#FAFAFA] underline decoration-[#242424] underline-offset-4 transition-colors hover:text-[#A3E635] hover:decoration-[#A3E635]"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
