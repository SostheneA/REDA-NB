import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../mock/data';

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top blue bar */}
      <div className="bg-[#1453c4] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-3 flex items-center justify-end gap-4">
          <Link
            to="/membership"
            className="hidden md:inline-flex px-5 py-2 rounded-full border border-white/80 hover:bg-white hover:text-[#1453c4] transition-colors text-sm font-medium"
          >
            Rejoindre l’AITNB
          </Link>
          <a
            href="https://app.joinit.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex px-5 py-2 rounded-full border border-white/80 hover:bg-white hover:text-[#1453c4] transition-colors text-sm font-medium"
          >
            Portail des membres
          </a>
          <button className="flex items-center gap-2 text-sm hover:text-white/80">
            <Globe className="w-4 h-4" />
            <span className="font-medium">English</span>
          </button>
        </div>
      </div>

      {/* Purple navigation */}
      <div className="bg-[#7e23a7]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-baseline gap-2 text-white">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-bold tracking-tight">tianb</span>
                <span className="text-2xl font-bold tracking-tight">aitnb</span>
              </div>
              <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2 L18 13 L29 16 L18 19 L16 30 L14 19 L3 16 L14 13 Z" fill="white" />
              </svg>
              <span className="text-[10px] uppercase tracking-wider hidden lg:block max-w-[180px] leading-tight ml-1">
                Tourism Industry Association of New Brunswick / Association de l’industrie touristique du Nouveau-Brunswick
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`flex items-center gap-1 text-white text-[15px] font-medium hover:text-white/70 transition-colors ${
                    location.pathname === link.path ? 'underline underline-offset-8' : ''
                  }`}
                >
                  {link.label}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
                {link.dropdown && openDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-3 z-50">
                    <div className="bg-white rounded-xl shadow-xl py-2 min-w-[260px] border border-purple-100">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          className="block px-5 py-2.5 text-sm text-gray-800 hover:bg-purple-50 hover:text-[#7e23a7] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <button
            className="lg:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#7e23a7] border-t border-white/20">
            <nav className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-white text-base font-medium py-3 border-b border-white/10"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/membership"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-5 py-3 rounded-full bg-white text-[#7e23a7] font-semibold text-center"
              >
                Rejoindre l’AITNB
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
