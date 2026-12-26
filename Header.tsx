import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AppView } from '../data/travelData';
import { LANG_OPTIONS, Lang, TRANSLATIONS } from '../data/i18n';
import { GolobeLogo } from './GolobeMarks';

interface HeaderProps {
  currentView: AppView;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  userName: string | null;
}

export function Header({
  currentView,
  lang,
  onLangChange,
  onNavigate,
  onOpenAuth,
  userName,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const isHeroOverlay = currentView === 'home';
  const t = TRANSLATIONS[lang].nav;
  const activeLang = LANG_OPTIONS.find((item) => item.code === lang) ?? LANG_OPTIONS[0];

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [langMenuOpen]);

  const handleLink = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      className={
        isHeroOverlay
          ? 'absolute top-0 left-0 right-0 z-30'
          : 'sticky top-0 z-30 bg-white border-b border-[#e2e8e5]'
      }
    >
      <div className="max-w-[1232px] mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8dd3bb] rounded-md whitespace-nowrap shrink-0"
          aria-label={t.homeAria}
        >
          <GolobeLogo variant={isHeroOverlay ? 'light' : 'dark'} />
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Asosiy menyu"
          className={`hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium ${
            isHeroOverlay ? 'text-white/95' : 'text-[#112211]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLink('flights')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 ${
              currentView === 'flights'
                ? 'border-[#8dd3bb] text-[#112211]'
                : 'border-transparent hover:border-[#8dd3bb]'
            }`}
          >
            {t.flights}
          </button>
          <button
            type="button"
            onClick={() => handleLink('stays')}
            className={`cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 ${
              currentView === 'stays'
                ? 'border-[#8dd3bb] text-[#112211]'
                : 'border-transparent hover:border-[#8dd3bb]'
            }`}
          >
            {t.stays}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'destinations')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#8dd3bb] transition-colors duration-200"
          >
            {t.destinations}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'reviews')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#8dd3bb] transition-colors duration-200"
          >
            {t.reviews}
          </button>
        </nav>

        {/* Zone 3: Language switcher + Primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop Language Dropdown */}
          <div ref={langRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label={t.languageAria}
              aria-expanded={langMenuOpen}
              className={`inline-flex items-center gap-1.5 h-11 px-3.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8dd3bb] ${
                isHeroOverlay
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#112211] hover:bg-[#ebf6f2]'
              }`}
            >
              <Globe size={16} />
              <span>{activeLang.short}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${langMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label={t.languageAria}
                className="absolute right-0 mt-2 w-36 bg-white rounded-xl border border-[#e2e8e5] golobe-card-shadow py-1.5 z-50"
              >
                {LANG_OPTIONS.map((opt) => {
                  const isActive = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onLangChange(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between cursor-pointer transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#ebf6f2] font-semibold text-[#112211]'
                          : 'text-[#3d4f3d] hover:bg-[#fafbfc] hover:text-[#112211]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-xs text-[#667566]">{opt.short}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenAuth(userName ? 'login' : 'signup')}
            className={`hidden md:inline-flex items-center justify-center h-11 px-5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8dd3bb] ${
              isHeroOverlay
                ? 'bg-white text-[#112211] hover:bg-[#cdeae1]'
                : 'bg-[#112211] text-white hover:bg-[#234023]'
            }`}
          >
            {userName ? userName : t.signUp}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg cursor-pointer ${
              isHeroOverlay ? 'text-white bg-black/25' : 'text-[#112211] bg-[#ebf6f2]'
            }`}
            aria-label={t.openMenu}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-1 rounded-2xl bg-white border border-[#e2e8e5] golobe-card-shadow p-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleLink('flights')}
            className="text-left px-4 py-3 rounded-lg text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] whitespace-nowrap"
          >
            {t.flights}
          </button>
          <button
            type="button"
            onClick={() => handleLink('stays')}
            className="text-left px-4 py-3 rounded-lg text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] whitespace-nowrap"
          >
            {t.stays}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'destinations')}
            className="text-left px-4 py-3 rounded-lg text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] whitespace-nowrap"
          >
            {t.destinations}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'reviews')}
            className="text-left px-4 py-3 rounded-lg text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] whitespace-nowrap"
          >
            {t.reviews}
          </button>

          {/* Mobile Language Switcher */}
          <div className="mt-1 pt-3 border-t border-[#e2e8e5]">
            <div className="grid grid-cols-3 gap-1.5 bg-[#f2f6f4] p-1 rounded-lg">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLangChange(opt.code)}
                  className={`h-9 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    lang === opt.code
                      ? 'bg-white text-[#112211] shadow-xs'
                      : 'text-[#667566] hover:text-[#112211]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAuth('signup');
            }}
            className="mt-2 h-11 px-4 rounded-lg text-sm font-semibold bg-[#112211] text-white whitespace-nowrap"
          >
            {userName ? userName : t.signUp}
          </button>
        </div>
      )}
    </header>
  );
}
