import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { FACULTY_DATA } from '../data/faculty';
import { useTheme } from '../hooks/useTheme';
import { CvModal } from './CvModal';

interface NavItem {
  to: string;
  label: string;
  shortDesc: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', shortDesc: 'Overview & highlights' },
  { to: '/about', label: 'About', shortDesc: 'Biography & focus' },
  { to: '/experience', label: 'Experience', shortDesc: 'Education & career timeline' },
  { to: '/teaching', label: 'Teaching', shortDesc: 'Courses & syllabi' },
  { to: '/research', label: 'Research', shortDesc: 'Projects & lab initiatives' },
  { to: '/publications', label: 'Publications', shortDesc: 'Searchable archive' },
  { to: '/achievements', label: 'Achievements', shortDesc: 'Awards & certifications' },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#10243A] dark:bg-[#0A1624] dark:text-[#F5F7FA] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#10243A] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-16 lg:h-[72px] bg-white/95 dark:bg-[#0A1624]/95 backdrop-blur-sm border-b border-slate-200/80 dark:border-[#1E3550]">
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 lg:px-10 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#10243A] dark:text-[#F5F7FA] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
          >
            {FACULTY_DATA.name}
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#10243A] dark:text-[#F5F7FA] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C5A059]'
                      : 'text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + primary Contact action / mobile menu trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 inline-flex items-center justify-center text-slate-600 hover:text-[#10243A] dark:text-[#B8C7D8] dark:hover:text-[#D4B16A] transition-colors shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium bg-[#10243A] text-white hover:bg-[#17324F] dark:bg-[#C5A059] dark:text-[#0A1624] dark:hover:bg-[#D4B16A] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-[#10243A] dark:text-[#F5F7FA] shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden absolute left-0 right-0 top-full bg-white dark:bg-[#0D1E31] border-b border-slate-200 dark:border-[#243D59] shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-6 py-4 divide-y divide-slate-100 dark:divide-[#1E3550]">
              {[...NAV_ITEMS, { to: '/contact', label: 'Contact', shortDesc: 'Office hours & inquiry form' }].map(
                (item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 text-sm transition-colors ${
                        isActive
                          ? 'text-[#10243A] dark:text-[#D4B16A] font-semibold'
                          : 'text-slate-700 dark:text-[#D6E0EC]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-500 dark:text-[#9CB0C6]">{item.shortDesc}</span>
                  </NavLink>
                )
              )}
              <div className="pt-4 pb-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCvModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#10243A] dark:text-[#D4B16A] py-2"
                >
                  <FileText className="w-4 h-4" />
                  {FACULTY_DATA.cvPdfUrl ? 'Download CV' : 'View CV Summary'}
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>

      <footer className="bg-[#10243A] text-[#F5F7FA] border-t border-[#1D3552]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Column 1: Identity */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-10 h-px bg-[#C5A059]" aria-hidden="true" />
              <p className="font-serif text-2xl font-semibold text-white">
                {FACULTY_DATA.name}
              </p>
              <p className="text-sm text-[#C8D5E4] leading-relaxed max-w-md">
                {FACULTY_DATA.designation}
                <br />
                {FACULTY_DATA.department}
                <br />
                {FACULTY_DATA.college}
              </p>
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#D4B16A] hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4" />
                {FACULTY_DATA.cvPdfUrl ? 'Download Curriculum Vitae (PDF)' : 'View Curriculum Vitae Summary'}
              </button>
            </div>

            {/* Column 2: Explore */}
            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#D4B16A] mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm text-[#C8D5E4]">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About Me' },
                  { to: '/experience', label: 'Education & Experience' },
                  { to: '/teaching', label: 'Teaching & Subjects' },
                  { to: '/research', label: 'Research' },
                  { to: '/publications', label: 'Publications' },
                  { to: '/achievements', label: 'Achievements & Certifications' },
                  { to: '/contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & Academic Profiles */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#D4B16A] mb-4">
                  Office & Correspondence
                </h2>
                <address className="not-italic text-sm text-[#C8D5E4] space-y-1.5 leading-relaxed">
                  <p>
                    {FACULTY_DATA.contact.officeBuilding}, {FACULTY_DATA.contact.officeRoom}
                  </p>
                  {FACULTY_DATA.contact.mailingAddress.slice(0, 2).map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="pt-2 font-mono text-xs text-white">
                    {FACULTY_DATA.contact.email}
                  </p>
                </address>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#D4B16A] mb-3">
                  Academic Profiles
                </h2>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#C8D5E4]">
                  {FACULTY_DATA.socialLinks.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        {social.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#1F3A59] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9DB3CA]">
            <p>
              © {new Date().getFullYear()} {FACULTY_DATA.name}. Made by{' '}
              <span className="font-semibold text-white">{FACULTY_DATA.developedBy}</span>.
            </p>
            {FACULTY_DATA.isDemoData && (
              <p className="text-[#D4B16A]">
                Demonstration profile — fictional data used as placeholder
              </p>
            )}
          </div>
        </div>
      </footer>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
