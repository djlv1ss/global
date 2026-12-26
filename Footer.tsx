import React, { useState } from 'react';
import { Check, Download, Facebook, Instagram, Youtube, Globe } from 'lucide-react';
import { AppView } from '../data/travelData';
import { Lang, TRANSLATIONS } from '../data/i18n';
import { GolobeLogo, MailboxIllustration } from './GolobeMarks';

interface FooterProps {
  lang: Lang;
  onNavigate: (view: AppView, sectionId?: string, city?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const t = TRANSLATIONS[lang].footer;
  const cities = TRANSLATIONS[lang].cities;

  const handleDownloadZip = async () => {
    setDownloading(true);
    setDownloadError('');
    try {
      const res = await fetch('/golobe-site.zip', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP error');
      const buf = await res.arrayBuffer();
      const bytes = new Uint8Array(buf);
      // Verify standard ZIP magic header (PK\x03\x04)
      if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
        throw new Error('Invalid zip');
      }
      const blob = new Blob([buf], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'golobe-site.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setDownloadError(
        lang === 'ru'
          ? 'Не удалось скачать ZIP. Попробуйте открыть ссылку в новой вкладке.'
          : lang === 'en'
          ? 'Could not download ZIP. Try opening the link in a new tab.'
          : 'ZIP yuklab olinmadi. Saytning yuqori menyusidan GitHub orqali eksport qiling.'
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(t.subscribeError);
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative mt-24 md:mt-36">
      {/* Overlapping Newsletter Card */}
      <div className="max-w-[1232px] mx-auto px-4 md:px-0 relative z-10 -mb-36">
        <div className="bg-[#cdeae1] rounded-[20px] px-6 py-8 md:px-10 md:py-0 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden golobe-card-shadow">
          <div className="w-full md:max-w-[540px] md:py-8">
            <h2 className="font-display text-[32px] md:text-[42px] font-bold leading-[1.1] tracking-tight text-[#112211] text-balance">
              {t.subscribeTitle}
            </h2>
            <p className="mt-4 text-lg font-semibold text-[#112211]/85">
              {t.subscribeSubtitle}
            </p>
            <p className="mt-1 text-sm text-[#3d4f3d]">
              {t.subscribeDesc}
            </p>

            {subscribed ? (
              <div className="mt-6 flex items-center gap-3 bg-white rounded-lg px-4 py-3.5 text-sm font-medium text-[#112211] border border-[#8dd3bb]">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#8dd3bb] text-[#112211] shrink-0">
                  <Check size={15} />
                </span>
                <span>{t.subscribeSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6" noValidate>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t.emailPlaceholder}
                    className="flex-1 h-12 px-4 rounded-md bg-white text-sm text-[#112211] placeholder:text-[#667566] border border-transparent focus:outline-none focus-visible:border-[#112211] focus-visible:ring-1 focus-visible:ring-[#112211]"
                    aria-label={t.emailPlaceholder}
                  />
                  <button
                    type="submit"
                    className="h-12 px-6 rounded-md bg-[#112211] text-white text-sm font-semibold hover:bg-[#243d24] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t.subscribeBtn}
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-xs font-medium text-[#8b2635]">{error}</p>
                )}
              </form>
            )}
          </div>

          <div className="hidden sm:flex items-end justify-end shrink-0 md:pt-4">
            <MailboxIllustration />
          </div>
        </div>
      </div>

      {/* Iconic Mint Green Footer */}
      <div className="bg-[#8dd3bb] pt-48 pb-14 text-[#112211]">
        <div className="max-w-[1232px] mx-auto px-6 md:px-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-5">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="self-start cursor-pointer"
                aria-label={TRANSLATIONS[lang].nav.homeAria}
              >
                <GolobeLogo variant="dark" />
              </button>
              <div className="flex items-center gap-3 text-[#112211]">
                <a
                  href="#facebook"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Facebook"
                  className="p-2 rounded-md hover:bg-[#112211]/10 transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Instagram"
                  className="p-2 rounded-md hover:bg-[#112211]/10 transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  aria-label="YouTube"
                  className="p-2 rounded-md hover:bg-[#112211]/10 transition-colors"
                >
                  <Youtube size={18} />
                </a>
                <a
                  href="#website"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Website"
                  className="p-2 rounded-md hover:bg-[#112211]/10 transition-colors"
                >
                  <Globe size={18} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-base font-bold mb-4">{t.colDestinations}</h3>
              <ul className="space-y-2.5 text-sm text-[#112211]/75">
                <li><button type="button" onClick={() => onNavigate('flights', undefined, 'Istanbul')} className="hover:text-[#112211] cursor-pointer">{cities['Istanbul']}</button></li>
                <li><button type="button" onClick={() => onNavigate('flights', undefined, 'Parij')} className="hover:text-[#112211] cursor-pointer">{cities['Parij']}</button></li>
                <li><button type="button" onClick={() => onNavigate('flights', undefined, 'Maldiv orollari')} className="hover:text-[#112211] cursor-pointer">{cities['Maldiv orollari']}</button></li>
                <li><button type="button" onClick={() => onNavigate('flights', undefined, 'Dubay')} className="hover:text-[#112211] cursor-pointer">{cities['Dubay']}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold mb-4">{t.colServices}</h3>
              <ul className="space-y-2.5 text-sm text-[#112211]/75">
                <li><button type="button" onClick={() => onNavigate('flights')} className="hover:text-[#112211] cursor-pointer">{t.srvFlights}</button></li>
                <li><button type="button" onClick={() => onNavigate('stays')} className="hover:text-[#112211] cursor-pointer">{t.srvHotels}</button></li>
                <li><button type="button" onClick={() => onNavigate('stays')} className="hover:text-[#112211] cursor-pointer">{t.srvResorts}</button></li>
                <li><button type="button" onClick={() => onNavigate('home', 'destinations')} className="hover:text-[#112211] cursor-pointer">{t.srvTours}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold mb-4">{t.colGuides}</h3>
              <ul className="space-y-2.5 text-sm text-[#112211]/75">
                <li><button type="button" onClick={() => onNavigate('home', 'destinations')} className="hover:text-[#112211] cursor-pointer">{cities['Istanbul']} {t.guideSuffix}</button></li>
                <li><button type="button" onClick={() => onNavigate('home', 'destinations')} className="hover:text-[#112211] cursor-pointer">{cities['Parij']} {t.guideSuffix}</button></li>
                <li><button type="button" onClick={() => onNavigate('home', 'destinations')} className="hover:text-[#112211] cursor-pointer">{cities['Tokio']} {t.guideSuffix}</button></li>
                <li><button type="button" onClick={() => onNavigate('home', 'destinations')} className="hover:text-[#112211] cursor-pointer">{cities['Maldiv orollari']} {t.guideSuffix}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold mb-4">{t.colAbout}</h3>
              <ul className="space-y-2.5 text-sm text-[#112211]/75">
                <li><button type="button" onClick={() => onNavigate('home', 'reviews')} className="hover:text-[#112211] cursor-pointer">{t.aboutStory}</button></li>
                <li><button type="button" onClick={() => onNavigate('home', 'reviews')} className="hover:text-[#112211] cursor-pointer">{t.aboutReviews}</button></li>
                <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-[#112211] cursor-pointer">{t.aboutPartners}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold mb-4">{t.colContact}</h3>
              <ul className="space-y-2.5 text-sm text-[#112211]/75">
                <li>{t.address}</li>
                <li className="tabular-nums">+998 71 200 44 55</li>
                <li>info@golobe.uz</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#112211]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#112211]/70">
            <span>{t.copyright}</span>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <span>{t.legal}</span>
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#112211] text-white font-semibold hover:bg-[#243d24] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download size={13} />
                <span>
                  {downloading
                    ? lang === 'ru'
                      ? 'Загрузка...'
                      : lang === 'en'
                      ? 'Downloading...'
                      : 'Yuklanmoqda...'
                    : lang === 'ru'
                    ? 'Скачать ZIP'
                    : lang === 'en'
                    ? 'Download ZIP'
                    : 'ZIP yuklab olish'}
                </span>
              </button>
            </div>
          </div>
          {downloadError && (
            <p className="mt-2 text-right text-xs font-medium text-[#8b2635]">
              {downloadError}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
