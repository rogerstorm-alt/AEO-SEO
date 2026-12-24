import { useState, type FormEvent } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { PILLARS, type PillarId } from '../data/pillars';

interface ContactSectionProps {
  selectedGaps: PillarId[];
  onToggleGap: (id: PillarId) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  website?: string;
}

export function ContactSection({
  selectedGaps,
  onToggleGap,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [company, setCompany] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please share your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email.';
    }
    if (
      website.trim() &&
      !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/i.test(website.trim())
    ) {
      next.website = 'Enter a valid domain, like yourcompany.com.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || sending) return;
    setSending(true);
    setSendError(false);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, website, notes, gaps: selectedGaps, company }),
      });
      if (!res.ok) throw new Error('send failed');
      setSubmitted(true);
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setWebsite('');
    setNotes('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="bg-[#FFFFFF] border-t border-slate-900/10 py-20 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1D4ED8] mb-3 tracking-wide">
              Next step
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1117] leading-[1.14]">
              See how your business shows up right now
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Send over your website and I will share a short, plain-English walkthrough covering how Google ranks you, what AI answers cite today, and how ChatGPT describes your business.
            </p>

            <ul className="mt-8 space-y-4 border-t border-slate-900/10 pt-8 text-sm text-[#1E293B]">
              <li className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs text-[#1D4ED8] mt-0.5">
                  01
                </span>
                <span>A quick snapshot of where buyers currently find—or miss—your site.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs text-[#1D4ED8] mt-0.5">
                  02
                </span>
                <span>Actual examples of how AI tools summarize your services and who you serve.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs text-[#1D4ED8] mt-0.5">
                  03
                </span>
                <span>One clear priority to tackle first—no jargon and no pressure.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-[#F6F7F9] border border-slate-900/10 rounded-xl p-8 sm:p-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] mb-5">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0D1117] mb-2">
                  Request received, {name.trim().split(' ')[0]}
                </h3>
                <p className="text-base text-[#475569] leading-relaxed">
                  We will follow up at{' '}
                  <span className="font-medium text-[#0D1117]">{email.trim()}</span>
                  {website.trim() ? (
                    <>
                      {' '}
                      for <span className="font-medium text-[#0D1117]">{website.trim()}</span>
                    </>
                  ) : null}
                  .
                </p>

                {selectedGaps.length > 0 && (
                  <p className="mt-4 text-sm text-[#334155]">
                    Priority focus:{' '}
                    <span className="font-mono text-xs font-medium text-[#1D4ED8]">
                      {selectedGaps.map((id) => id.toUpperCase()).join(' · ')}
                    </span>
                  </p>
                )}

                <p className="mt-4 text-sm text-[#64748B]">
                  Prefer to talk now? Call (941) 545-9772.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#0D1117] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Send another request</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F6F7F9] border border-slate-900/10 rounded-xl p-7 sm:p-9 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Jordan Ellis"
                      className="w-full rounded-md bg-white border border-slate-900/15 px-3.5 py-2.5 text-sm text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="jordan@company.com"
                      className="w-full rounded-md bg-white border border-slate-900/15 px-3.5 py-2.5 text-sm text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-website"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Website URL
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    value={website}
                    onChange={(e) => {
                      setWebsite(e.target.value);
                      if (errors.website) setErrors((prev) => ({ ...prev, website: undefined }));
                    }}
                    placeholder="yourcompany.com"
                    className="w-full rounded-md bg-white border border-slate-900/15 px-3.5 py-2.5 text-sm text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                  />
                  {errors.website && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.website}</p>
                  )}
                </div>

                <fieldset>
                  <legend className="block text-xs font-medium text-[#334155] mb-2">
                    Focus areas (optional)
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PILLARS.map((pillar) => {
                      const active = selectedGaps.includes(pillar.id);
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => onToggleGap(pillar.id)}
                          aria-pressed={active}
                          className={`px-3 py-2 rounded-md border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                            active
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                              : 'bg-white border-slate-900/15 text-[#334155] hover:border-[#1D4ED8] hover:text-[#0D1117]'
                          }`}
                        >
                          {pillar.acronym}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Anything specific you noticed? (optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="For example: ChatGPT describes our services incorrectly, or we want better visibility on pricing questions."
                    className="w-full rounded-md bg-white border border-slate-900/15 px-3.5 py-2.5 text-sm text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 resize-none"
                  />
                </div>

                <input
                  type="text"
                  name="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {sendError && (
                  <p role="alert" className="text-sm text-red-700">
                    Your request did not send. Call (941) 545-9772 or email rogerstorm@aibystorm.com.
                  </p>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    {sending ? 'Sending…' : 'Request My Visibility Review'}
                  </button>
                  <span className="text-xs text-[#64748B]">
                    Or call (941) 545-9772.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
