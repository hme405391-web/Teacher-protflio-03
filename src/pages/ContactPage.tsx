import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Info, Mail, MapPin, Phone } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/facultyFilters';
import { PageHeader } from '../components/PageHeader';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  affiliation: '',
  subject: '',
  message: '',
};

const INQUIRY_SUBJECTS = [
  'Student Advising / Course Inquiry',
  'Research Collaboration',
  'Graduate Supervision',
  'Speaking / Keynote Invitation',
  'Media or Institutional Request',
  'General Correspondence',
];

export function ContactPage() {
  usePageMeta(
    'Contact',
    `Office hours, academic mailing address, and inquiry form for ${FACULTY_DATA.name}.`
  );

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRecord({ ...values });
    setValues(INITIAL_VALUES);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FACULTY_DATA.contact.email);
    } catch {
      const area = document.createElement('textarea');
      area.value = FACULTY_DATA.contact.email;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(area);
      }
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Contact"
        title="Office Hours & Correspondence"
        lead="Information for students, academic collaborators, and institutional invitations. The inquiry form below operates in clearly labeled demo mode."
      />

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Correspondence & Office Hours */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-5">
                Direct Contact
              </h2>
              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                      Email (Demo Placeholder)
                    </dt>
                    <dd className="mt-1 flex items-center gap-2.5">
                      <span className="font-mono text-sm text-[#10243A] dark:text-[#F5F7FA]">
                        {FACULTY_DATA.contact.email}
                      </span>
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6929] dark:text-[#D4B16A] hover:underline underline-offset-4"
                      >
                        {emailCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {emailCopied ? 'Copied' : 'Copy'}
                      </button>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                      Office Telephone
                    </dt>
                    <dd className="mt-1 font-mono text-sm text-[#10243A] dark:text-[#F5F7FA]">
                      {FACULTY_DATA.contact.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                      Office & Mailing Address
                    </dt>
                    <dd className="mt-1 text-slate-700 dark:text-[#D6E0EC] leading-relaxed">
                      <p className="font-medium text-[#10243A] dark:text-[#F5F7FA]">
                        {FACULTY_DATA.contact.officeBuilding}, {FACULTY_DATA.contact.officeRoom}
                      </p>
                      {FACULTY_DATA.contact.mailingAddress.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="pt-8 border-t border-slate-200 dark:border-[#1E3550]">
              <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-5">
                Weekly Office Hours
              </h2>
              <ul className="divide-y divide-slate-200 dark:divide-[#1E3550] border-t border-b border-slate-200 dark:border-[#1E3550] text-sm">
                {FACULTY_DATA.contact.officeHours.map((slot) => (
                  <li key={slot.day} className="py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                        {slot.day}
                      </span>
                      <span className="font-mono text-xs text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
                        {slot.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-[#9CB0C6]">
                      {slot.location} · {slot.note}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-[#9CB0C6]">
                {FACULTY_DATA.contact.advisingNote}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-[#1E3550]">
              <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-3">
                Academic Profiles
              </h2>
              <ul className="space-y-2 text-sm">
                {FACULTY_DATA.socialLinks.map((social) => (
                  <li key={social.id} className="flex items-center justify-between gap-3">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-xs text-slate-500 dark:text-[#9CB0C6]">
                      {social.handle}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Demo Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] p-7 sm:p-10">
            <div className="flex items-start gap-3 p-4 mb-8 bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#243D59] text-xs leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
              <Info className="w-4 h-4 text-[#8A6929] dark:text-[#D4B16A] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#10243A] dark:text-[#F5F7FA]">Demo Mode Notice:</strong>{' '}
                No backend mail server is connected to this preview. Submitting this form validates
                your entries locally and displays a preview confirmation without sending an email.
              </p>
            </div>

            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#243D59] p-7 space-y-5"
              >
                <div className="w-10 h-10 bg-[#10243A] dark:bg-[#C5A059] text-white dark:text-[#0A1624] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8A6929] dark:text-[#D4B16A]">
                    Demo Mode Validation Complete
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                    Inquiry preview prepared — no email was sent
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-[#B8C7D8] leading-relaxed">
                    Thank you, {submittedRecord.name}. Your message passed client-side validation.
                    Once a real email endpoint (such as Formspree, Resend, or a university API) is
                    connected, messages will be delivered to {FACULTY_DATA.contact.email}.
                  </p>
                </div>

                <dl className="pt-4 border-t border-slate-100 dark:border-[#1E3550] text-xs space-y-2 text-slate-600 dark:text-[#B8C7D8]">
                  <div>
                    <dt className="inline font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                      Sender:{' '}
                    </dt>
                    <dd className="inline">
                      {submittedRecord.name} ({submittedRecord.email})
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                      Subject:{' '}
                    </dt>
                    <dd className="inline">{submittedRecord.subject}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                      Message:{' '}
                    </dt>
                    <dd className="inline">{submittedRecord.message}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-5 py-2.5 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] transition-colors"
                >
                  Compose Another Demo Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                  Send an Inquiry
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-[#D6E0EC] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="e.g., Jordan Patel"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A1624] border text-[#10243A] dark:text-[#F5F7FA] placeholder:text-slate-400 ${
                        errors.name
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-slate-200 dark:border-[#2D4A6A]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-[#D6E0EC] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="name@university.edu"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A1624] border text-[#10243A] dark:text-[#F5F7FA] placeholder:text-slate-400 ${
                        errors.email
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-slate-200 dark:border-[#2D4A6A]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-affiliation"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-[#D6E0EC] mb-2"
                    >
                      Institution or Affiliation
                    </label>
                    <input
                      id="contact-affiliation"
                      name="affiliation"
                      type="text"
                      value={values.affiliation}
                      onChange={(e) => handleChange('affiliation', e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A1624] border border-slate-200 dark:border-[#2D4A6A] text-[#10243A] dark:text-[#F5F7FA] placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-[#D6E0EC] mb-2"
                    >
                      Subject *
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A1624] border text-[#10243A] dark:text-[#F5F7FA] ${
                        errors.subject
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-slate-200 dark:border-[#2D4A6A]'
                      }`}
                    >
                      <option value="">Select an inquiry topic</option>
                      {INQUIRY_SUBJECTS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-[#D6E0EC] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Please share context regarding your coursework, research, or speaking inquiry…"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A1624] border text-[#10243A] dark:text-[#F5F7FA] placeholder:text-slate-400 resize-y ${
                      errors.message
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-slate-200 dark:border-[#2D4A6A]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500 dark:text-[#9CB0C6]">
                    * Required fields. Demo submission stays local in your browser.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap"
                  >
                    Preview Submission (Demo)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
