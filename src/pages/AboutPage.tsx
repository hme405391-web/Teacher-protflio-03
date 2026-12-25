import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { AcademicImage } from '../components/AcademicImage';
import { CvModal } from '../components/CvModal';

export function AboutPage() {
  usePageMeta(
    'About Me',
    `Academic biography, institutional affiliation, and teaching philosophy of ${FACULTY_DATA.name}.`
  );
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div>
      <PageHeader
        sectionLabel="About Me"
        title="Academic Biography & Scholarly Mission"
        lead={`${FACULTY_DATA.designation} within the ${FACULTY_DATA.department} at ${FACULTY_DATA.college}.`}
      >
        <button
          type="button"
          onClick={() => setCvOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          {FACULTY_DATA.cvPdfUrl ? 'Download CV (PDF)' : 'View CV Summary'}
        </button>
      </PageHeader>

      {/* Architectural Campus Panorama */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-14 lg:pt-16">
        <figure>
          <div className="aspect-[16/7] min-h-[240px] overflow-hidden bg-[#F5F7FA] dark:bg-[#10243A]">
            <AcademicImage
              src={FACULTY_DATA.campusPhoto}
              alt={FACULTY_DATA.campusPhotoAlt}
              fallbackLabel={FACULTY_DATA.college}
            />
          </div>
          <figcaption className="mt-3 text-xs font-serif italic text-slate-500 dark:text-[#9CB0C6]">
            {FACULTY_DATA.college}, {FACULTY_DATA.universityLocation} — illustrative campus photography for demonstration profile.
          </figcaption>
        </figure>
      </section>

      {/* Asymmetric Biography Canvas + Institutional Profile Column */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
              Profile Overview
            </h2>
            <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.8] text-slate-700 dark:text-[#D6E0EC] max-w-prose">
              {FACULTY_DATA.biography.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.88] first-letter:text-[#10243A] dark:first-letter:text-[#D4B16A]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="pt-8 border-t border-slate-200 dark:border-[#1E3550]">
              <h3 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] mb-5">
                Core Areas of Inquiry
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-700 dark:text-[#D6E0EC]">
                {FACULTY_DATA.academicFocusAreas.map((area) => (
                  <li
                    key={area}
                    className="py-2 border-b border-slate-100 dark:border-[#1E3550]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Margin Profile Rail */}
          <aside className="lg:col-span-4 space-y-8 bg-[#F5F7FA] dark:bg-[#10243A] p-7 border border-slate-200/80 dark:border-[#243D59]">
            <div className="aspect-[3/4] max-w-[260px] overflow-hidden bg-slate-200 dark:bg-[#0A1624]">
              <AcademicImage
                src={FACULTY_DATA.profilePhoto}
                alt={FACULTY_DATA.profilePhotoAlt}
                fallbackLabel={FACULTY_DATA.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <dl className="divide-y divide-slate-200 dark:divide-[#243D59] text-sm">
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                  Full Name
                </dt>
                <dd className="mt-1 font-medium text-[#10243A] dark:text-[#F5F7FA]">
                  {FACULTY_DATA.name}, {FACULTY_DATA.honorifics}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                  Department
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-[#D6E0EC]">
                  {FACULTY_DATA.department}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                  Office
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-[#D6E0EC]">
                  {FACULTY_DATA.contact.officeBuilding}, {FACULTY_DATA.contact.officeRoom}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                  Languages
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-[#D6E0EC] space-y-0.5">
                  {FACULTY_DATA.languages.map((lang) => (
                    <span key={lang} className="block">
                      {lang}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                to="/experience"
                className="inline-flex items-center justify-between text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4"
              >
                <span>Education & Experience</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-between text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4"
              >
                <span>Office Hours & Contact</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="bg-[#F5F7FA] dark:bg-[#0D1E31] py-20 border-t border-slate-200 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <div className="w-8 h-px bg-[#C5A059] mb-4" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
              Teaching Philosophy
            </h2>
            <p className="mt-3 text-slate-600 dark:text-[#B8C7D8] text-sm sm:text-base leading-relaxed">
              Three guiding commitments shape classroom instruction, laboratory mentoring, and senior capstone advising.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {FACULTY_DATA.teachingPhilosophy.map((pillar) => (
              <div key={pillar.number} className="pt-6 border-t border-slate-300 dark:border-[#2C4766]">
                <span className="font-mono text-xs text-[#8A6929] dark:text-[#D4B16A]">
                  {pillar.number}.
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
