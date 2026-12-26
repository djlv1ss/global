import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { FlightOffer, StayOffer } from '../data/travelData';
import { Lang, TRANSLATIONS, translateDuration } from '../data/i18n';

interface AuthModalProps {
  lang: Lang;
  isOpen: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onSuccess: (fullName: string) => void;
}

export function AuthModal({ lang, isOpen, initialMode, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const t = TRANSLATIONS[lang].modals;

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && name.trim().length < 2) {
      setError(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.errEmail);
      return;
    }
    if (password.length < 6) {
      setError(t.errPassword);
      return;
    }
    const displayName = mode === 'signup' ? name.trim() : email.split('@')[0];
    onSuccess(displayName);
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112211]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[20px] w-full max-w-[440px] p-6 md:p-8 golobe-search-shadow border border-[#e2e8e5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-2xl font-bold text-[#112211]"
            >
              {mode === 'login' ? t.loginTitle : t.signupTitle}
            </h2>
            <p className="mt-1 text-sm text-[#3d4f3d]">
              {mode === 'login' ? t.loginDesc : t.signupDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="p-2 rounded-md hover:bg-[#ebf6f2] text-[#112211] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex border-b border-[#e2e8e5]">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
              mode === 'signup'
                ? 'border-[#8dd3bb] text-[#112211]'
                : 'border-transparent text-[#667566]'
            }`}
          >
            {t.signupTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
              mode === 'login'
                ? 'border-[#8dd3bb] text-[#112211]'
                : 'border-transparent text-[#667566]'
            }`}
          >
            {t.loginTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {mode === 'signup' && (
            <fieldset className="border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
              <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.fullName}</legend>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.fullNamePlaceholder}
                className="w-full h-9 bg-transparent text-sm text-[#112211] focus:outline-none"
              />
            </fieldset>
          )}

          <fieldset className="border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.email}</legend>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="w-full h-9 bg-transparent text-sm text-[#112211] focus:outline-none"
            />
          </fieldset>

          <fieldset className="border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.password}</legend>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.passwordPlaceholder}
              className="w-full h-9 bg-transparent text-sm text-[#112211] focus:outline-none"
            />
          </fieldset>

          {error && <p className="text-xs font-medium text-[#8b2635]">{error}</p>}

          <button
            type="submit"
            className="w-full h-11 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold transition-colors cursor-pointer"
          >
            {mode === 'login' ? t.loginSubmit : t.signupSubmit}
          </button>
        </form>
      </div>
    </div>
  );
}

interface BookingModalProps {
  lang: Lang;
  flight: FlightOffer | null;
  stay: StayOffer | null;
  onClose: () => void;
}

export function BookingModal({ lang, flight, stay, onClose }: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const tr = TRANSLATIONS[lang];
  const t = tr.modals;
  const isOpen = Boolean(flight || stay);

  useEffect(() => {
    setError('');
    setConfirmed(false);
  }, [flight, stay]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = flight
    ? `${tr.cities[flight.fromCity] ?? flight.fromCity} → ${tr.cities[flight.toCity] ?? flight.toCity}`
    : stay
    ? stay.name
    : '';
  const price = flight ? flight.price : stay ? stay.pricePerNight : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError(t.errBookingName);
      return;
    }
    if (phone.trim().length < 7) {
      setError(t.errPhone);
      return;
    }
    setError('');
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112211]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[20px] w-full max-w-[480px] p-6 md:p-8 golobe-search-shadow border border-[#e2e8e5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-bold text-[#112211]"
            >
              {confirmed ? t.bookingDoneTitle : t.bookingConfirmTitle}
            </h2>
            <p className="mt-1 text-sm text-[#3d4f3d]">{title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="p-2 rounded-md hover:bg-[#ebf6f2] text-[#112211] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {confirmed ? (
          <div className="mt-6 text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#8dd3bb] flex items-center justify-center text-[#112211]">
              <Check size={28} />
            </div>
            <p className="text-sm text-[#3d4f3d] leading-relaxed">
              {t.confirmMessage(fullName, title, phone)}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 rounded-md bg-[#112211] text-white text-sm font-semibold cursor-pointer hover:bg-[#243d24]"
            >
              {t.done}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="p-4 rounded-xl bg-[#ebf6f2] flex items-center justify-between gap-4 text-sm">
              <div className="text-[#3d4f3d]">
                {flight ? (
                  <>
                    <div className="font-semibold text-[#112211]">{flight.airline}</div>
                    <div className="tabular-nums">
                      {flight.departTime} – {flight.arriveTime} · {translateDuration(flight.durationMins, lang)}
                    </div>
                  </>
                ) : stay ? (
                  <>
                    <div className="font-semibold text-[#112211]">
                      {tr.cities[stay.city] ?? stay.city}
                    </div>
                    <div>
                      {stay.stars} {tr.stays.starFullSuffix} · {tr.ratingLabels[stay.ratingLabel] ?? stay.ratingLabel}
                    </div>
                  </>
                ) : null}
              </div>
              <div className="font-display text-2xl font-bold text-[#112211] tabular-nums shrink-0">
                ${price}
              </div>
            </div>

            <fieldset className="border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
              <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.guestName}</legend>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.guestNamePlaceholder}
                className="w-full h-9 bg-transparent text-sm text-[#112211] focus:outline-none"
              />
            </fieldset>

            <fieldset className="border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
              <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.phone}</legend>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full h-9 bg-transparent text-sm text-[#112211] tabular-nums focus:outline-none"
              />
            </fieldset>

            {error && <p className="text-xs font-medium text-[#8b2635]">{error}</p>}

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-11 rounded-md border border-[#e2e8e5] text-sm font-semibold text-[#112211] hover:bg-[#fafbfc] cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="flex-1 h-11 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold cursor-pointer transition-colors"
              >
                {t.confirm}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
