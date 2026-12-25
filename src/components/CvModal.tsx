import { useEffect } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const hasPdf = Boolean(FACULTY_DATA.cvPdfUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1624]/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-white dark:bg-[#10243A] border border-slate-200 dark:border-[#243D59] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-slate-200 dark:border-[#243D59]">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6929] dark:text-[#D4B16A]">
              Curriculum Vitae · {FACULTY_DATA.cvLastUpdated}
            </p>
            <h2
              id="cv-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#10243A] dark:text-[#F5F7FA]"
            >
              {FACULTY_DATA.name}, {FACULTY_DATA.honorifics}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close curriculum vitae dialog"
            className="p-2 text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-[#D6E0EC]">
          {!hasPdf && (
            <div className="p-4 bg-[#F5F7FA] dark:bg-[#0A1624] border border-slate-200 dark:border-[#243D59] flex items-start gap-3">
              <FileText className="w-5 h-5 text-[#8A6929] dark:text-[#D4B16A] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                  Official PDF Not Yet Attached
                </p>
                <p className="mt-1 text-slate-600 dark:text-[#B8C7D8]">
                  This demonstration profile does not link to a downloadable PDF yet. Add a real
                  PDF path to <code className="font-mono text-xs">cvPdfUrl</code> in{' '}
                  <code className="font-mono text-xs">src/data/faculty.ts</code> to enable direct
                  download. Below is a printable academic summary generated from the same file.
                </p>
              </div>
            </div>
          )}

          <section>
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white border-b border-slate-200 dark:border-[#243D59] pb-2 mb-3">
              Appointment & Affiliation
            </h3>
            <p className="font-medium text-[#10243A] dark:text-[#F5F7FA]">
              {FACULTY_DATA.designation}
            </p>
            <p className="text-slate-600 dark:text-[#B8C7D8]">
              {FACULTY_DATA.department} · {FACULTY_DATA.college}
            </p>
            <p className="text-slate-600 dark:text-[#B8C7D8] mt-1 font-mono text-xs">
              {FACULTY_DATA.contact.email} · {FACULTY_DATA.contact.officeBuilding},{' '}
              {FACULTY_DATA.contact.officeRoom}
            </p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white border-b border-slate-200 dark:border-[#243D59] pb-2 mb-3">
              Education
            </h3>
            <ul className="space-y-3">
              {FACULTY_DATA.education.map((edu) => (
                <li key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>
                    <p className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">
                      {edu.degree} in {edu.field}
                    </p>
                    <p className="text-slate-600 dark:text-[#B8C7D8]">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-[#B8C7D8] tabular-nums whitespace-nowrap">
                    {edu.startYear}–{edu.endYear}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white border-b border-slate-200 dark:border-[#243D59] pb-2 mb-3">
              Academic Appointments
            </h3>
            <ul className="space-y-3">
              {FACULTY_DATA.experience.map((exp) => (
                <li key={exp.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>
                    <p className="font-semibold text-[#10243A] dark:text-[#F5F7FA]">{exp.role}</p>
                    <p className="text-slate-600 dark:text-[#B8C7D8]">{exp.institution}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-[#B8C7D8] tabular-nums whitespace-nowrap">
                    {exp.startYear}–{exp.endYear}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-serif text-lg font-semibold text-[#10243A] dark:text-white border-b border-slate-200 dark:border-[#243D59] pb-2 mb-3">
              Selected Recent Publications
            </h3>
            <ul className="space-y-2.5">
              {FACULTY_DATA.publications.slice(0, 4).map((pub) => (
                <li key={pub.id}>
                  <span className="font-medium text-[#10243A] dark:text-[#F5F7FA]">
                    {pub.title}
                  </span>{' '}
                  <span className="text-slate-600 dark:text-[#B8C7D8]">
                    ({pub.year}). {pub.venue}.
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-slate-200 dark:border-[#243D59] bg-[#F5F7FA] dark:bg-[#0A1624]">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-300 dark:border-[#2D4A6A] text-[#10243A] dark:text-[#F5F7FA] hover:border-[#10243A] dark:hover:border-[#D4B16A] transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print Summary
          </button>

          <div className="flex items-center gap-3">
            {hasPdf ? (
              <a
                href={FACULTY_DATA.cvPdfUrl!}
                download
                className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-[#B8C7D8]">
                PDF download activates once <code className="font-mono">cvPdfUrl</code> is set
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
