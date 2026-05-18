import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_KEYS } from '../mock/data';
import { useT } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const LOGO_URL = 'https://customer-assets.emergentagent.com/job_tianb-preview/artifacts/9q0s5n3s_Picture1.png';

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const t = useT();
  const { toggle } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top dark bar */}
      <div className="bg-[#0a3a82] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-3 flex items-center justify-end gap-4">
          <Link
            to="/membership"
            className="hidden md:inline-flex px-5 py-2 rounded-full bg-[#D4A017] text-[#1A1A1A] hover:bg-[#B8860B] hover:text-white transition-colors text-sm font-semibold"
          >
            {t('joinReda')}
          </Link>
          <Link
            to="/contact"
            className="hidden md:inline-flex px-5 py-2 rounded-full border border-white/80 hover:bg-white hover:text-[#0a3a82] transition-colors text-sm font-medium"
          >
            {t('memberSpace')}
          </Link>
          <button onClick={toggle} className="flex items-center gap-2 text-sm hover:text-white/80">
            <Globe className="w-4 h-4" />
            <span className="font-medium">{t('langSwitch')}</span>
          </button>
        </div>
      </div>

      {/* Main blue navigation */}
      <div className="bg-white border-b-4 border-[#1565C0] shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-3 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={LOGO_URL} alt="REDA-NB" className="h-16 lg:h-20 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_KEYS.map((link) => (
              <div
                key={link.labelKey}
                className="relative"
                onMouseEnter={() => link.dropdown && setOpenDropdown(link.labelKey)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`flex items-center gap-1 text-[15px] font-semibold transition-colors py-2 ${
                    location.pathname === link.path
                      ? 'text-[#1565C0] border-b-2 border-[#D4A017]'
                      : 'text-[#1A1A1A] hover:text-[#1565C0]'
                  }`}
                >
                  {t(link.labelKey)}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
                {link.dropdown && openDropdown === link.labelKey && (
                  <div className="absolute top-full left-0 pt-3 z-50">
                    <div className="bg-white rounded-xl shadow-xl py-2 min-w-[260px] border border-blue-100">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.labelKey}
                          to={item.path}
                          className="block px-5 py-2.5 text-sm text-gray-800 hover:bg-blue-50 hover:text-[#1565C0] transition-colors"
                        >
                          {t(item.labelKey)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <button
            className="lg:hidden text-[#1565C0]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <nav className="px-6 py-4 flex flex-col gap-1">
              {NAV_KEYS.map((link) => (
                <Link
                  key={link.labelKey}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#1A1A1A] hover:text-[#1565C0] text-base font-semibold py-3 border-b border-gray-100"
                >
                  {t(link.labelKey)}
                </Link>
              ))}
              <button onClick={() => { toggle(); setMobileOpen(false); }} className="text-[#1565C0] text-base font-semibold py-3 border-b border-gray-100 flex items-center gap-2">
                <Globe className="w-4 h-4" /> {t('langSwitch')}
              </button>
              <Link
                to="/membership"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-5 py-3 rounded-full bg-[#D4A017] text-[#1A1A1A] font-semibold text-center hover:bg-[#B8860B]"
              >
                {t('joinReda')}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
