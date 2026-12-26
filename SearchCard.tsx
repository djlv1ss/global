import React, { useState } from 'react';
import {
  ArrowLeftRight,
  BedDouble,
  Calendar,
  Plane,
  Plus,
  Send,
  Users,
} from 'lucide-react';
import { AIRPORT_OPTIONS } from '../data/travelData';
import { Lang, TRANSLATIONS, translateAirport } from '../data/i18n';

export interface SearchQuery {
  mode: 'flights' | 'stays';
  from: string;
  to: string;
  tripType: 'Borib-kelish' | 'Bir tomonlama';
  departDate: string;
  returnDate: string;
  passengers: number;
  cabinClass: 'Ekonom' | 'Biznes' | 'Birinchi';
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  guests: number;
  promoCode: string;
}

interface SearchCardProps {
  lang: Lang;
  query: SearchQuery;
  onChange: (next: SearchQuery) => void;
  onSubmit: (mode: 'flights' | 'stays') => void;
}

export function SearchCard({ lang, query, onChange, onSubmit }: SearchCardProps) {
  const [showPromo, setShowPromo] = useState(false);
  const t = TRANSLATIONS[lang].search;

  const handleSwap = () => {
    onChange({ ...query, from: query.to, to: query.from });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(query.mode);
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-white rounded-[16px] px-5 pt-4 pb-6 md:px-8 md:pt-4 md:pb-8 golobe-search-shadow border border-[#e2e8e5]/60"
    >
      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-[#e2e8e5] mb-6">
        <button
          type="button"
          onClick={() => onChange({ ...query, mode: 'flights' })}
          className={`flex items-center gap-2 pb-4 text-sm font-semibold border-b-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            query.mode === 'flights'
              ? 'border-[#8dd3bb] text-[#112211]'
              : 'border-transparent text-[#667566] hover:text-[#112211]'
          }`}
        >
          <Plane size={18} />
          <span>{t.flightsTab}</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...query, mode: 'stays' })}
          className={`flex items-center gap-2 pb-4 text-sm font-semibold border-b-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            query.mode === 'stays'
              ? 'border-[#8dd3bb] text-[#112211]'
              : 'border-transparent text-[#667566] hover:text-[#112211]'
          }`}
        >
          <BedDouble size={18} />
          <span>{t.staysTab}</span>
        </button>
      </div>

      {/* Flights Fields */}
      {query.mode === 'flights' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* From - To */}
          <fieldset className="lg:col-span-4 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.fromTo}
            </legend>
            <div className="flex items-center gap-1.5 h-9">
              <select
                value={query.from}
                onChange={(e) => onChange({ ...query, from: e.target.value })}
                aria-label={t.fromAria}
                className="flex-1 min-w-0 bg-transparent text-sm font-medium text-[#112211] focus:outline-none truncate cursor-pointer"
              >
                {AIRPORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {translateAirport(opt, lang)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleSwap}
                aria-label={t.swapAria}
                className="p-1.5 rounded-md hover:bg-[#ebf6f2] text-[#112211] shrink-0 cursor-pointer transition-colors"
              >
                <ArrowLeftRight size={15} />
              </button>
              <select
                value={query.to}
                onChange={(e) => onChange({ ...query, to: e.target.value })}
                aria-label={t.toAria}
                className="flex-1 min-w-0 bg-transparent text-sm font-medium text-[#112211] focus:outline-none truncate cursor-pointer"
              >
                {AIRPORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {translateAirport(opt, lang)}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>

          {/* Trip Type */}
          <fieldset className="lg:col-span-2 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.tripType}
            </legend>
            <div className="flex items-center h-9">
              <select
                value={query.tripType}
                onChange={(e) =>
                  onChange({
                    ...query,
                    tripType: e.target.value as 'Borib-kelish' | 'Bir tomonlama',
                  })
                }
                aria-label={t.tripType}
                className="w-full bg-transparent text-sm font-medium text-[#112211] focus:outline-none cursor-pointer"
              >
                <option value="Borib-kelish">{t.roundTrip}</option>
                <option value="Bir tomonlama">{t.oneWay}</option>
              </select>
            </div>
          </fieldset>

          {/* Depart - Return */}
          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.departReturn}
            </legend>
            <div className="flex items-center gap-2 h-9">
              <input
                type="date"
                value={query.departDate}
                onChange={(e) => onChange({ ...query, departDate: e.target.value })}
                aria-label={t.departDate}
                className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              />
              {query.tripType === 'Borib-kelish' && (
                <>
                  <span className="text-[#667566]" aria-hidden="true">
                    –
                  </span>
                  <input
                    type="date"
                    value={query.returnDate}
                    onChange={(e) => onChange({ ...query, returnDate: e.target.value })}
                    aria-label={t.returnDate}
                    className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
                  />
                </>
              )}
            </div>
          </fieldset>

          {/* Passengers - Class */}
          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.passengersClass}
            </legend>
            <div className="flex items-center gap-2 h-9">
              <Users size={16} className="text-[#667566] shrink-0" />
              <select
                value={query.passengers}
                onChange={(e) =>
                  onChange({ ...query, passengers: Number(e.target.value) })
                }
                aria-label={t.passengersClass}
                className="bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {t.passenger}
                  </option>
                ))}
              </select>
              <span className="text-[#667566]" aria-hidden="true">
                ,
              </span>
              <select
                value={query.cabinClass}
                onChange={(e) =>
                  onChange({
                    ...query,
                    cabinClass: e.target.value as 'Ekonom' | 'Biznes' | 'Birinchi',
                  })
                }
                aria-label={t.passengersClass}
                className="flex-1 min-w-0 bg-transparent text-sm font-medium text-[#112211] focus:outline-none cursor-pointer"
              >
                <option value="Ekonom">{t.cabinEconomy}</option>
                <option value="Biznes">{t.cabinBusiness}</option>
                <option value="Birinchi">{t.cabinFirst}</option>
              </select>
            </div>
          </fieldset>
        </div>
      ) : (
        /* Stays Fields */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          <fieldset className="lg:col-span-5 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.enterDestination}
            </legend>
            <div className="flex items-center gap-2.5 h-9">
              <BedDouble size={18} className="text-[#667566] shrink-0" />
              <input
                type="text"
                value={query.destination}
                onChange={(e) => onChange({ ...query, destination: e.target.value })}
                placeholder={t.destinationPlaceholder}
                aria-label={t.enterDestination}
                className="w-full bg-transparent text-sm font-medium text-[#112211] placeholder:text-[#667566] focus:outline-none"
              />
            </div>
          </fieldset>

          <fieldset className="lg:col-span-2 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.checkIn}
            </legend>
            <div className="flex items-center gap-1.5 h-9">
              <Calendar size={15} className="text-[#667566] shrink-0 hidden sm:block" />
              <input
                type="date"
                value={query.checkIn}
                onChange={(e) => onChange({ ...query, checkIn: e.target.value })}
                aria-label={t.checkIn}
                className="w-full bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              />
            </div>
          </fieldset>

          <fieldset className="lg:col-span-2 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.checkOut}
            </legend>
            <div className="flex items-center gap-1.5 h-9">
              <Calendar size={15} className="text-[#667566] shrink-0 hidden sm:block" />
              <input
                type="date"
                value={query.checkOut}
                onChange={(e) => onChange({ ...query, checkOut: e.target.value })}
                aria-label={t.checkOut}
                className="w-full bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              />
            </div>
          </fieldset>

          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2.5 pt-0.5 bg-white focus-within:border-[#112211] transition-colors">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">
              {t.roomsGuests}
            </legend>
            <div className="flex items-center gap-2 h-9">
              <Users size={16} className="text-[#667566] shrink-0" />
              <select
                value={query.rooms}
                onChange={(e) => onChange({ ...query, rooms: Number(e.target.value) })}
                aria-label={t.roomsGuests}
                className="bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3].map((r) => (
                  <option key={r} value={r}>
                    {r} {t.room}
                  </option>
                ))}
              </select>
              <span className="text-[#667566]" aria-hidden="true">
                ,
              </span>
              <select
                value={query.guests}
                onChange={(e) => onChange({ ...query, guests: Number(e.target.value) })}
                aria-label={t.roomsGuests}
                className="flex-1 min-w-0 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <option key={g} value={g}>
                    {g} {t.guest}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>
        </div>
      )}

      {/* Action Bar */}
      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-4">
        {showPromo ? (
          <input
            type="text"
            value={query.promoCode}
            onChange={(e) => onChange({ ...query, promoCode: e.target.value })}
            placeholder={t.promoPlaceholder}
            aria-label={t.promoPlaceholder}
            className="h-11 px-3.5 rounded-md border border-[#79747e]/45 text-sm text-[#112211] placeholder:text-[#667566] focus:outline-none focus-visible:border-[#112211] sm:w-64"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowPromo(true)}
            className="inline-flex items-center justify-center sm:justify-start gap-1.5 h-11 px-2 text-sm font-medium text-[#112211] hover:text-[#2a5c4b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus size={16} />
            <span>{t.addPromo}</span>
          </button>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#112211]"
        >
          <Send size={16} />
          <span>{query.mode === 'flights' ? t.showFlights : t.showStays}</span>
        </button>
      </div>
    </form>
  );
}
