import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, FlaskConical } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { AcademicImage } from '../components/AcademicImage';

export function HomePage() {
  usePageMeta(
    'Home',
    `${FACULTY_DATA.name}, ${FACULTY_DATA.designation} at ${FACULTY_DATA.college}.`
  );

  const featuredSubjects = FACULTY_DATA.subjects.filter((s) => s.featured).slice(0, 3);
  const featuredResearch = FACULTY_DATA.research.filter((r) => r.featured).slice(0, 2);
  const recentAchievements = FACULTY_DATA.achievements.slice(0, 3);

  return (
    <div>
      {/* Hero Section: Split Editorial Portrait & Academic Identity */}
      <section className="relative bg-white dark:bg-[#0A1624] border-b border-slate-200 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10 sm:py-12 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            {/* Left Identity Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="w-12 h-px bg-[#C5A059] mb-5" aria-hidden="true" />

              <p className="text-xs sm:text-[13px] font-medium tracking-wider uppercase text-[#8A6929] dark:text-[#D4B16A]">
                {FACULTY_DATA.department}
              </p>

              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#10243A] dark:text-[#F5F7FA] leading-[1.08]">
                {FACULTY_DATA.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-serif text-slate-700 dark:text-[#D6E0EC]">
                {FACULTY_DATA.designation}
              </p>

              <p className="mt-1.5 text-sm text-slate-500 dark:text-[#9CB0C6]">
                {FACULTY_DATA.college} · {FACULTY_DATA.universityLocation}
              </p>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-[#B8C7D8] max-w-2xl">
                {FACULTY_DATA.heroIntro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap"
                >
                  Explore Profile
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] dark:hover:border-[#D4B16A] transition-colors whitespace-nowrap"
                >
                  Contact
                </Link>
              </div>

              {FACULTY_DATA.isDemoData && (
                <p className="mt-5 text-xs text-slate-500 dark:text-[#9CB0C6] max-w-xl">
                  Note: Fictional demonstration profile. All academic records can be updated from{' '}
                  <code className="font-mono text-[#10243A] dark:text-[#D4B16A]">
                    src/data/faculty.ts
                  </code>
                  .
                </p>
              )}
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5 flex flex-col">
              <figure className="relative flex-1 h-[400px] sm:h-[460px] lg:h-[470px] lg:flex-none bg-[#F5F7FA] dark:bg-[#10243A] overflow-hidden shadow-lg shadow-[#10243A]/8 dark:shadow-black/30">
                <AcademicImage
                  src={FACULTY_DATA.profilePhoto}
                  alt={FACULTY_DATA.profilePhotoAlt}
                  fallbackLabel={FACULTY_DATA.name}
                  priority
                  className="w-full h-full object-cover object-[center_20%]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1624]/85 via-[#0A1624]/35 to-transparent px-5 pb-4 pt-12 text-xs text-[#F5F7FA]/90">
                  {FACULTY_DATA.shortName}, {FACULTY_DATA.honorifics} · {FACULTY_DATA.college}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Academic Highlights Row (Full-Width Strip Below Split Hero) */}
          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-[#1E3550]">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {FACULTY_DATA.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6]">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#10243A] dark:text-[#F5F7FA] tabular-nums">
                    {item.value}
                  </dd>
                  <p className="mt-1 text-xs text-slate-500 dark:text-[#9CB0C6]">{item.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Featured Teaching Subjects */}
      <section className="bg-[#F5F7FA] dark:bg-[#0D1E31] py-20 lg:py-24 border-b border-slate-200 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="w-8 h-px bg-[#C5A059] mb-4" aria-hidden="true" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                Featured Teaching Subjects
              </h2>
              <p className="mt-3 text-slate-600 dark:text-[#B8C7D8] text-sm sm:text-base leading-relaxed">
                Core courses blending physical intuition, laboratory experimentation, and real-world municipal watershed design.
              </p>
            </div>
            <Link
              to="/teaching"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View all courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredSubjects.map((subject) => (
              <article
                key={subject.id}
                className="flex flex-col justify-between bg-white dark:bg-[#10243A] border border-slate-200/90 dark:border-[#243D59] p-7 transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="font-mono font-medium text-[#8A6929] dark:text-[#D4B16A]">
                      {subject.code}
                    </span>
                    <span className="tabular-nums">
                      {subject.level} · {subject.term}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                    {subject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-[#1E3550] flex items-center justify-between text-xs text-slate-500 dark:text-[#9CB0C6]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
                    {subject.credits} Credits
                  </span>
                  <Link
                    to="/teaching"
                    className="font-medium text-[#10243A] dark:text-[#F5F7FA] hover:text-[#8A6929] dark:hover:text-[#D4B16A] transition-colors inline-flex items-center gap-1"
                  >
                    Syllabus details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Research */}
      <section className="bg-white dark:bg-[#0A1624] py-20 lg:py-24 border-b border-slate-200 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <div className="w-8 h-px bg-[#C5A059] mb-4" aria-hidden="true" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                Featured Research
              </h2>
              <p className="mt-3 text-slate-600 dark:text-[#B8C7D8] text-sm sm:text-base leading-relaxed">
                Selected laboratory investigations and field-monitoring programs supporting resilient urban water systems.
              </p>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Explore research program
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-16 lg:space-y-20">
            {featuredResearch.map((project, index) => (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F5F7FA] dark:bg-[#10243A]">
                    <AcademicImage
                      src={project.imageUrl || ''}
                      alt={project.imageAlt || project.title}
                      fallbackLabel={project.title}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="inline-flex items-center gap-1.5 text-[#8A6929] dark:text-[#D4B16A] font-medium">
                      <FlaskConical className="w-3.5 h-3.5" />
                      {project.theme}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {project.summary}
                  </p>

                  <p className="mt-5 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    {project.role} · {project.fundingSource}
                  </p>

                  <Link
                    to="/research"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4"
                  >
                    Read project overview
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Achievements */}
      <section className="bg-[#F5F7FA] dark:bg-[#0D1E31] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="w-8 h-px bg-[#C5A059] mb-4" aria-hidden="true" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                Recent Achievements
              </h2>
              <p className="mt-3 text-slate-600 dark:text-[#B8C7D8] text-sm sm:text-base leading-relaxed">
                Selected honors, invited lectures, and academic fellowships.
              </p>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#10243A] dark:text-[#D4B16A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View all achievements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-[#243D59] border-t border-b border-slate-200 dark:border-[#243D59]">
            {recentAchievements.map((item) => (
              <div
                key={item.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-2 flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                  <span className="font-mono text-sm font-medium text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
                    {item.year}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-[#9CB0C6]">
                    {item.category}
                  </span>
                </div>
                <div className="md:col-span-7">
                  <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-[#B8C7D8] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <p className="text-xs font-medium text-slate-500 dark:text-[#9CB0C6]">
                    {item.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Scholarly CTA */}
          <div className="mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                Interested in publications, advising, or collaboration?
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-[#B8C7D8]">
                Browse the searchable bibliography or reach out regarding office hours and research inquiries.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] dark:hover:border-[#D4B16A] transition-colors whitespace-nowrap"
              >
                Browse Publications
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
