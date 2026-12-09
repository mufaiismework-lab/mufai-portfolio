import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { copy } = useLanguage();
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: '/work', label: copy.nav.work },
    { to: '/about', label: copy.nav.about },
    { to: '/expertise', label: copy.nav.expertise },
    { to: '/experience', label: copy.nav.experience },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F2EFE8]/95 backdrop-blur-sm border-b border-[#202020]/10">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-6 lg:gap-8">
        {/* Zone 1: Brand logo mark */}
        <Link
          to="/"
          aria-label={copy.nav.homeAria}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
        >
          <img
            src="/assets/aistudio/Mufaiisme_PSK_3e416576.webp"
            srcSet="/assets/aistudio/Mufaiisme_PSK_3e416576-500w.webp 500w, /assets/aistudio/Mufaiisme_PSK_3e416576.webp 1000w"
            sizes="(max-width: 1023px) 150px, 190px"
            alt="MUFAIISME — Pekerja Seni Komersial"
            width={1000}
            height={239}
            loading="eager"
            decoding="async"
            className="h-9 lg:h-11 w-auto object-contain block"
          />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={copy.nav.primaryNavAria}
          className="hidden md:flex items-center gap-6 lg:gap-9 xl:gap-10 text-[13px] font-medium tracking-[0.01em] text-[#202020]/75"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:transition-transform after:duration-200 after:origin-left ${
                  isActive
                    ? 'text-[#202020] after:bg-[#4656C8] after:scale-x-100'
                    : 'after:bg-[#202020] after:scale-x-0 hover:text-[#202020] hover:after:scale-x-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
          >
            {copy.nav.contact}
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? copy.nav.closeMenuAria : copy.nav.openMenuAria}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#202020] border border-[#202020]/15 bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#202020]/12 bg-[#F2EFE8] px-6 py-6 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <nav aria-label={copy.nav.mobileNavAria} className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-3 text-base font-medium border-b border-[#202020]/10 ${
                  isActive ? 'text-[#4656C8]' : 'text-[#202020]'
                }`
              }
            >
              {copy.nav.home}
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3 text-base font-medium border-b border-[#202020]/10 ${
                    isActive ? 'text-[#4656C8]' : 'text-[#202020]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium ${
                  isActive
                    ? 'bg-[#4656C8] text-white'
                    : 'bg-[#202020] text-white'
                }`
              }
            >
              {copy.nav.contact}
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
