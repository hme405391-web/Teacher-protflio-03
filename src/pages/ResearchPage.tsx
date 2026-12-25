import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { AcademicImage } from '../components/AcademicImage';

export function ResearchPage() {
  usePageMeta(
    'Research',
    `Active and completed research projects led by ${FACULTY_DATA.name}.`
  );

  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Completed'>('All');

  const projects = FACULTY_DATA.research.filter(
    (project) => statusFilter === 'All' || project.status === statusFilter
  );

  const photographedProjects = projects.filter((p) => Boolean(p.imageUrl));
  const monographProjects = projects.filter((p) => !p.imageUrl);

  return (
    <div>
      <PageHeader
        sectionLabel="Research"
        title="Research Program & Funded Projects"
        lead="Applied investigations combining controlled hydraulic flume experiments, winterized field telemetry, and reproducible watershed modeling."
      />

      {/* Research Pillars Band */}
      <section className="bg-white dark:bg-[#0A1624] border-b border-slate-200 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {FACULTY_DATA.researchInterests.map((interest, idx) => (
              <div key={interest.title}>
                <span className="font-mono text-xs text-[#8A6929] dark:text-[#D4B16A]">
                  0{idx + 1}.
                </span>
                <h2 className="mt-2 font-serif text-xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                  {interest.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        {/* Status Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-[#1E3550]">
          <div
            role="group"
            aria-label="Filter research projects by status"
            className="inline-flex items-center gap-1 p-1 bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] self-start"
          >
            {(['All', 'Active', 'Completed'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                aria-pressed={statusFilter === status}
                className={`px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  statusFilter === status
                    ? 'bg-[#10243A] text-white dark:bg-[#C5A059] dark:text-[#0A1624]'
                    : 'text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-[#9CB0C6] tabular-nums">
            Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Photographed Feature Studies */}
        {photographedProjects.length > 0 && (
          <div className="mt-12 space-y-16 lg:space-y-20">
            {photographedProjects.map((project, index) => (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-slate-200 dark:border-[#1E3550]"
              >
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <figure>
                    <div className="aspect-[4/3] overflow-hidden bg-[#F5F7FA] dark:bg-[#10243A]">
                      <AcademicImage
                        src={project.imageUrl || ''}
                        alt={project.imageAlt || project.title}
                        fallbackLabel={project.title}
                      />
                    </div>
                    {project.imageCaption && (
                      <figcaption className="mt-3 text-xs font-serif italic text-slate-500 dark:text-[#9CB0C6]">
                        {project.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                </div>

                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="font-medium text-[#8A6929] dark:text-[#D4B16A]">
                      {project.theme}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {project.summary}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB0C6] mb-2.5">
                      Primary Objectives
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-[#D6E0EC] list-disc pl-5">
                      {project.objectives.map((objective) => (
                        <li key={objective}>{objective}</li>
                      ))}
                    </ul>
                  </div>

                  <dl className="mt-6 pt-5 border-t border-slate-100 dark:border-[#1E3550] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-slate-500 dark:text-[#9CB0C6]">Funding & Grant ID</dt>
                      <dd className="mt-1 font-medium text-[#10243A] dark:text-[#F5F7FA]">
                        {project.fundingSource}
                        <span className="block font-mono text-slate-500 dark:text-[#9CB0C6] mt-0.5">
                          {project.grantCode}
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 dark:text-[#9CB0C6]">Role & Partners</dt>
                      <dd className="mt-1 font-medium text-[#10243A] dark:text-[#F5F7FA]">
                        {project.role}
                        <span className="block font-normal text-slate-500 dark:text-[#9CB0C6] mt-0.5">
                          {project.collaborators.join('; ')}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Secondary Monograph Cards */}
        {monographProjects.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {monographProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between bg-[#F5F7FA] dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] p-7 lg:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-[#9CB0C6]">
                    <span className="font-medium text-[#8A6929] dark:text-[#D4B16A]">
                      {project.theme}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#B8C7D8]">
                    {project.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-[#D6E0EC] list-disc pl-5">
                    {project.objectives.map((objective) => (
                      <li key={objective}>{objective}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#243D59] text-xs text-slate-500 dark:text-[#9CB0C6]">
                  {project.role} · {project.fundingSource} ({project.grantCode})
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Research Collaboration Footer Note */}
        <div className="mt-16 pt-10 border-t border-slate-200 dark:border-[#1E3550] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
              Prospective Students & Collaborators
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-[#B8C7D8]">
              Explore published outcomes or send an inquiry regarding joint watershed studies.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              View Publications
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] transition-colors whitespace-nowrap"
            >
              Discuss Collaboration
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
