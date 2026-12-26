import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { AIRPORT_OPTIONS, FLIGHTS, FlightOffer } from '../data/travelData';
import {
  Lang,
  TRANSLATIONS,
  translateAirport,
  translateBaggage,
  translateDuration,
  translateStop,
} from '../data/i18n';
import { SearchQuery } from './SearchCard';

interface FlightsViewProps {
  lang: Lang;
  query: SearchQuery;
  onQueryChange: (next: SearchQuery) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBookFlight: (flight: FlightOffer) => void;
  onBackHome: () => void;
}

type SortKey = 'cheapest' | 'best' | 'quickest';

export function FlightsView({
  lang,
  query,
  onQueryChange,
  favorites,
  onToggleFavorite,
  onBookFlight,
  onBackHome,
}: FlightsViewProps) {
  const [maxPrice, setMaxPrice] = useState(900);
  const [directOnly, setDirectOnly] = useState(false);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortKey>('best');
  const [filterDestination, setFilterDestination] = useState(query.destination);

  const tr = TRANSLATIONS[lang];
  const t = tr.flights;

  useEffect(() => {
    setFilterDestination(query.destination);
  }, [query.destination]);

  const airlines = useMemo(
    () => Array.from(new Set(FLIGHTS.map((f) => f.airline))),
    []
  );

  const toggleAirline = (name: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const filteredFlights = useMemo(() => {
    const destNeedle = filterDestination.trim().toLowerCase();

    return FLIGHTS.filter((f) => {
      if (f.price > maxPrice) return false;
      if (directOnly && f.stops > 0) return false;
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(f.airline)) {
        return false;
      }
      if (destNeedle) {
        const localizedCity = (tr.cities[f.toCity] ?? f.toCity).toLowerCase();
        if (
          !f.toCity.toLowerCase().includes(destNeedle) &&
          !localizedCity.includes(destNeedle) &&
          !f.to.toLowerCase().includes(destNeedle) &&
          !f.airline.toLowerCase().includes(destNeedle)
        ) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'cheapest') return a.price - b.price;
      if (sortBy === 'quickest') return a.durationMins - b.durationMins;
      return b.rating * 100 - b.price * 0.2 - (a.rating * 100 - a.price * 0.2);
    });
  }, [maxPrice, directOnly, selectedAirlines, filterDestination, sortBy, tr.cities]);

  const resetFilters = () => {
    setMaxPrice(900);
    setDirectOnly(false);
    setSelectedAirlines([]);
    setFilterDestination('');
    onQueryChange({ ...query, destination: '' });
  };

  return (
    <main className="max-w-[1232px] mx-auto px-6 md:px-0 py-8 md:py-10">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#3d4f3d] hover:text-[#112211] mb-6 cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>{t.backHome}</span>
      </button>

      {/* Compact inline search bar */}
      <div className="bg-white rounded-[16px] p-5 md:p-6 golobe-card-shadow border border-[#e2e8e5] mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.from}</legend>
            <select
              value={query.from}
              onChange={(e) => onQueryChange({ ...query, from: e.target.value })}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] focus:outline-none cursor-pointer"
            >
              {AIRPORT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{translateAirport(opt, lang)}</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.to}</legend>
            <input
              type="text"
              value={filterDestination}
              onChange={(e) => setFilterDestination(e.target.value)}
              placeholder={t.toPlaceholder}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] placeholder:text-[#667566] focus:outline-none"
            />
          </fieldset>

          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.departDate}</legend>
            <input
              type="date"
              value={query.departDate}
              onChange={(e) => onQueryChange({ ...query, departDate: e.target.value })}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
            />
          </fieldset>

          <div className="lg:col-span-3 flex items-center gap-3">
            <fieldset className="flex-1 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
              <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.passengers}</legend>
              <select
                value={query.passengers}
                onChange={(e) =>
                  onQueryChange({ ...query, passengers: Number(e.target.value) })
                }
                className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} {t.person}</option>
                ))}
              </select>
            </fieldset>
            <button
              type="button"
              onClick={() => setFilterDestination(filterDestination.trim())}
              className="h-12 w-12 mt-1.5 inline-flex items-center justify-center rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] shrink-0 cursor-pointer transition-colors"
              aria-label={t.searchAria}
            >
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters + Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 lg:border-r lg:border-[#e2e8e5] lg:pr-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#112211] inline-flex items-center gap-2">
              <SlidersHorizontal size={17} />
              <span>{t.filters}</span>
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#3d4f3d] hover:text-[#112211] cursor-pointer"
            >
              {t.clear}
            </button>
          </div>

          <div className="pt-4 border-t border-[#e2e8e5]">
            <div className="flex items-center justify-between text-sm font-semibold text-[#112211] mb-3">
              <span>{t.maxPrice}</span>
              <span className="tabular-nums">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={250}
              max={900}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#112211] cursor-pointer"
              aria-label={t.maxPrice}
            />
            <div className="flex justify-between text-xs text-[#667566] mt-1 tabular-nums">
              <span>$250</span>
              <span>$900</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e2e8e5]">
            <h3 className="text-sm font-semibold text-[#112211] mb-3">{t.stops}</h3>
            <label className="flex items-center gap-2.5 text-sm text-[#3d4f3d] cursor-pointer">
              <input
                type="checkbox"
                checked={directOnly}
                onChange={(e) => setDirectOnly(e.target.checked)}
                className="w-4 h-4 accent-[#112211] rounded cursor-pointer"
              />
              <span>{t.directOnly}</span>
            </label>
          </div>

          <div className="pt-4 border-t border-[#e2e8e5]">
            <h3 className="text-sm font-semibold text-[#112211] mb-3">{t.airlines}</h3>
            <div className="space-y-2.5">
              {airlines.map((airline) => (
                <label
                  key={airline}
                  className="flex items-center gap-2.5 text-sm text-[#3d4f3d] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedAirlines.includes(airline)}
                    onChange={() => toggleAirline(airline)}
                    className="w-4 h-4 accent-[#112211] rounded cursor-pointer"
                  />
                  <span>{airline}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9 space-y-5">
          <div className="bg-white rounded-[12px] golobe-card-shadow border border-[#e2e8e5] grid grid-cols-3 divide-x divide-[#e2e8e5] overflow-hidden">
            {[
              { id: 'cheapest' as SortKey, label: t.sortCheapest, meta: t.sortCheapestMeta },
              { id: 'best' as SortKey, label: t.sortBest, meta: t.sortBestMeta },
              { id: 'quickest' as SortKey, label: t.sortQuickest, meta: t.sortQuickestMeta },
            ].map((tab) => {
              const active = sortBy === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSortBy(tab.id)}
                  className={`p-4 text-left transition-colors cursor-pointer border-b-[3px] ${
                    active
                      ? 'border-[#8dd3bb] bg-[#ebf6f2]/40'
                      : 'border-transparent hover:bg-[#fafbfc]'
                  }`}
                >
                  <div className="text-sm font-bold text-[#112211] whitespace-nowrap">
                    {tab.label}
                  </div>
                  <div className="text-xs text-[#667566] mt-0.5 truncate tabular-nums">
                    {tab.meta}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-sm">
            <p className="text-[#3d4f3d]">
              {t.foundPrefix}{' '}
              <strong className="text-[#112211] tabular-nums">{filteredFlights.length}</strong>{' '}
              {t.foundSuffix}
            </p>
          </div>

          {filteredFlights.length === 0 ? (
            <div className="bg-white rounded-[16px] border border-[#e2e8e5] p-12 text-center">
              <p className="font-display text-xl font-bold text-[#112211]">
                {t.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-[#3d4f3d]">{t.emptyDesc}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-10 px-5 rounded-md bg-[#8dd3bb] text-sm font-semibold text-[#112211] cursor-pointer hover:bg-[#7bc7ad]"
              >
                {t.resetBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFlights.map((flight) => {
                const isFav = favorites.includes(flight.id);
                const fromCity = tr.cities[flight.fromCity] ?? flight.fromCity;
                const toCity = tr.cities[flight.toCity] ?? flight.toCity;

                return (
                  <article
                    key={flight.id}
                    className="bg-white rounded-[16px] p-5 md:p-6 golobe-card-shadow border border-[#e2e8e5] flex flex-col md:flex-row gap-6 md:items-center justify-between"
                  >
                    <div className="flex items-center gap-4 md:w-44 shrink-0">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-display font-bold text-lg shrink-0"
                        style={{ backgroundColor: flight.airlineColor }}
                      >
                        {flight.airlineCode}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#112211] truncate">
                          {flight.airline}
                        </h3>
                        <p className="text-xs text-[#667566] mt-0.5 tabular-nums">
                          {flight.rating} · {flight.reviewsCount} {t.reviewsSuffix}
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="font-display text-lg font-bold text-[#112211] tabular-nums">
                            {flight.departTime} – {flight.arriveTime}
                          </div>
                          <div className="text-xs text-[#667566]">
                            {fromCity} ({flight.from}) → {toCity} ({flight.to})
                          </div>
                        </div>
                        <div className="text-sm text-[#3d4f3d]">
                          {translateStop(flight.stopLabel, flight.stops, lang)}
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-[#112211] tabular-nums">
                            {translateDuration(flight.durationMins, lang)}
                          </div>
                          <div className="text-xs text-[#667566]">
                            {tr.cabinMap[flight.cabinClass] ?? flight.cabinClass} · {translateBaggage(flight.baggage, lang)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-center md:items-end justify-between gap-3 md:pl-6 md:border-l md:border-[#e2e8e5] shrink-0">
                      <div className="text-left md:text-right">
                        <div className="text-xs text-[#667566]">{t.priceLabel}</div>
                        <div className="font-display text-2xl font-bold text-[#ff8682] tabular-nums">
                          ${flight.price}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(flight.id)}
                          aria-label={isFav ? t.favRemove : t.favAdd}
                          className={`w-11 h-11 rounded-md border flex items-center justify-center cursor-pointer transition-colors ${
                            isFav
                              ? 'border-[#ff8682] bg-[#ff8682]/10 text-[#ff8682]'
                              : 'border-[#8dd3bb] text-[#112211] hover:bg-[#ebf6f2]'
                          }`}
                        >
                          <Heart size={17} className={isFav ? 'fill-[#ff8682]' : ''} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookFlight(flight)}
                          className="h-11 px-5 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
                        >
                          {t.book}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
