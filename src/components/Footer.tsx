import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE_META } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <footer className="bg-[#202020] text-[#F2EFE8] border-t border-[#202020]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F2EFE8]/15">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              aria-label={copy.nav.homeAria}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
            >
              <img
                src="/assets/aistudio/Mufaiisme_PSK_White_716e9ca7.webp"
                srcSet="/assets/aistudio/Mufaiisme_PSK_White_716e9ca7-500w.webp 500w, /assets/aistudio/Mufaiisme_PSK_White_716e9ca7.webp 1000w"
                sizes="210px"
                alt="MUFAIISME — Pekerja Seni Komersial"
                width={1000}
                height={239}
                decoding="async"
                className="h-11 md:h-12 w-auto object-contain block"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#F2EFE8]/80 max-w-md">
              {copy.footer.positioning}
            </p>
            <p className="text-xs text-[#A3A3A3]">{copy.footer.location}</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-medium text-[#A3A3A3]">
              {copy.footer.navigationHeading}
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link to="/work" className="inline-block py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors">
                  {copy.nav.work}
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors">
                  {copy.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="inline-block py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors">
                  {copy.nav.expertise}
                </Link>
              </li>
              <li>
                <Link to="/experience" className="inline-block py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors">
                  {copy.nav.experience}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors">
                  {copy.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-medium text-[#A3A3A3]">
              {copy.footer.connectHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="inline-flex items-center gap-1.5 py-1 text-[#F2EFE8] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
                >
                  <span>{PROFILE_META.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_META.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-[#F2EFE8]/85 hover:text-[#FFFFFF] transition-colors"
                >
                  <span>Instagram (@mufaiisme)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={PROFILE_META.cvPdfPath}
                  download="MUFAI-CV-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#F2EFE8]/30 text-[#F2EFE8] hover:bg-[#FFFFFF] hover:text-[#202020] transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.about.downloadCv}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>{copy.footer.rights}</p>

          <div className="flex items-center gap-2" role="group" aria-label={copy.footer.languageGroupAria}>
            <span className="text-[#A3A3A3] mr-1">{copy.footer.languageLabel}</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] min-w-[40px] px-3 py-1.5 border text-xs font-medium transition-colors ${
                language === 'en'
                  ? 'border-[#F2EFE8] text-[#202020] bg-[#F2EFE8]'
                  : 'border-[#F2EFE8]/30 text-[#F2EFE8]/85 hover:text-[#FFFFFF]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
              className={`min-h-[36px] min-w-[40px] px-3 py-1.5 border text-xs font-medium transition-colors ${
                language === 'id'
                  ? 'border-[#F2EFE8] text-[#202020] bg-[#F2EFE8]'
                  : 'border-[#F2EFE8]/30 text-[#F2EFE8]/85 hover:text-[#FFFFFF]'
              }`}
            >
              ID
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
