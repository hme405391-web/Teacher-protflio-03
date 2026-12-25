import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  lead: string;
  children?: ReactNode;
}

export function PageHeader({ sectionLabel, title, lead, children }: PageHeaderProps) {
  return (
    <section className="bg-[#F5F7FA] dark:bg-[#0D1E31] border-b border-slate-200 dark:border-[#1E3550]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#9CB0C6]">
            <li>
              <Link
                to="/"
                className="hover:text-[#10243A] dark:hover:text-white transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="text-[#10243A] dark:text-[#F5F7FA] font-medium">
              {sectionLabel}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <div className="w-10 h-px bg-[#C5A059] mb-5" aria-hidden="true" />
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#10243A] dark:text-[#F5F7FA] leading-[1.12]">
              {title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-[#B8C7D8] leading-relaxed max-w-2xl">
              {lead}
            </p>
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </section>
  );
}
