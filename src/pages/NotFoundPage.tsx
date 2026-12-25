import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested page could not be located.');

  return (
    <section className="max-w-3xl mx-auto px-6 sm:px-8 py-24 lg:py-32 text-center">
      <div className="w-12 h-px bg-[#C5A059] mx-auto mb-6" aria-hidden="true" />
      <p className="font-mono text-sm text-[#8A6929] dark:text-[#D4B16A] tabular-nums">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#10243A] dark:text-[#F5F7FA]">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-slate-600 dark:text-[#B8C7D8] leading-relaxed max-w-lg mx-auto">
        The academic page or archive address you requested is unavailable. Return to the faculty
        home page or choose one of the primary sections below.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Home
        </Link>
        <Link
          to="/publications"
          className="px-5 py-3 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] transition-colors whitespace-nowrap"
        >
          Browse Publications
        </Link>
        <Link
          to="/contact"
          className="px-5 py-3 text-sm font-medium border border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] dark:border-[#3A5A7D] dark:text-[#F5F7FA] transition-colors whitespace-nowrap"
        >
          Contact Office
        </Link>
      </div>
    </section>
  );
}
