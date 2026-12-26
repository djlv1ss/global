/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AppView, FlightOffer, StayOffer } from './data/travelData';
import { Lang, TRANSLATIONS } from './data/i18n';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { FlightsView } from './components/FlightsView';
import { StaysView } from './components/StaysView';
import { SearchQuery } from './components/SearchCard';
import { AuthModal, BookingModal } from './components/Modals';

const INITIAL_QUERY: SearchQuery = {
  mode: 'flights',
  from: 'Toshkent (TAS)',
  to: 'Istanbul (IST)',
  tripType: 'Borib-kelish',
  departDate: '2026-01-14',
  returnDate: '2026-01-21',
  passengers: 1,
  cabinClass: 'Ekonom',
  destination: '',
  checkIn: '2026-01-14',
  checkOut: '2026-01-19',
  rooms: 1,
  guests: 2,
  promoCode: '',
};

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('golobe_lang');
    if (saved === 'uz' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'uz';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [query, setQuery] = useState<SearchQuery>(INITIAL_QUERY);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [userName, setUserName] = useState<string | null>(null);
  const [bookingFlight, setBookingFlight] = useState<FlightOffer | null>(null);
  const [bookingStay, setBookingStay] = useState<StayOffer | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
    try {
      localStorage.setItem('golobe_lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const handleNavigate = (view: AppView, sectionId?: string, city?: string) => {
    if (city) {
      setQuery((prev) => ({ ...prev, destination: city }));
    }
    setCurrentView(view);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectDestination = (city: string, mode: 'flights' | 'stays' = 'flights') => {
    setQuery((prev) => ({ ...prev, destination: city, mode }));
    setCurrentView(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc] text-[#112211] relative overflow-x-clip">
      <Header
        currentView={currentView}
        lang={lang}
        onLangChange={setLang}
        onNavigate={handleNavigate}
        onOpenAuth={handleOpenAuth}
        userName={userName}
      />

      <div className="flex-1">
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            query={query}
            onQueryChange={setQuery}
            onSearchSubmit={(mode) => {
              setCurrentView(mode);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectDestination={handleSelectDestination}
            onOpenListing={(mode) => {
              setQuery((prev) => ({ ...prev, destination: '', mode }));
              setCurrentView(mode);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'flights' && (
          <FlightsView
            lang={lang}
            query={query}
            onQueryChange={setQuery}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBookFlight={(flight) => setBookingFlight(flight)}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {currentView === 'stays' && (
          <StaysView
            lang={lang}
            query={query}
            onQueryChange={setQuery}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBookStay={(stay) => setBookingStay(stay)}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </div>

      <Footer lang={lang} onNavigate={handleNavigate} />

      <AuthModal
        lang={lang}
        isOpen={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onSuccess={(name) => setUserName(name)}
      />

      <BookingModal
        lang={lang}
        flight={bookingFlight}
        stay={bookingStay}
        onClose={() => {
          setBookingFlight(null);
          setBookingStay(null);
        }}
      />
    </div>
  );
}
