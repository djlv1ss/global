import React, { useMemo, useState } from 'react';
import { ArrowLeft, Heart, MapPin, Search, SlidersHorizontal, Star } from 'lucide-react';
import { STAYS, StayOffer } from '../data/travelData';
import { Lang, TRANSLATIONS } from '../data/i18n';
import { SearchQuery } from './SearchCard';

interface StaysViewProps {
  lang: Lang;
  query: SearchQuery;
  onQueryChange: (next: SearchQuery) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onBookStay: (stay: StayOffer) => void;
  onBackHome: () => void;
}

const FREEBIE_OPTIONS = ['Nonushta', 'Bepul Wi-Fi', 'Basseyn', 'Transfer'];

export function StaysView({
  lang,
  query,
  onQueryChange,
  favorites,
  onToggleFavorite,
  onBookStay,
  onBackHome,
}: StaysViewProps) {
  const [maxPrice, setMaxPrice] = useState(500);
  const [minStars, setMinStars] = useState(0);
  const [selectedFreebies, setSelectedFreebies] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'cheapest' | 'rating'>('recommended');

  const tr = TRANSLATIONS[lang];
  const t = tr.stays;

  const toggleFreebie = (label: string) => {
    setSelectedFreebies((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const filteredStays = useMemo(() => {
    const needle = query.destination.trim().toLowerCase();

    return STAYS.filter((stay) => {
      if (stay.pricePerNight > maxPrice) return false;
      if (stay.stars < minStars) return false;
      if (needle) {
        const localCity = (tr.cities[stay.city] ?? stay.city).toLowerCase();
        if (
          !stay.city.toLowerCase().includes(needle) &&
          !localCity.includes(needle) &&
          !stay.name.toLowerCase().includes(needle) &&
          !stay.address.toLowerCase().includes(needle)
        ) {
          return false;
        }
      }
      if (selectedFreebies.some((f) => !stay.freebies.includes(f))) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'cheapest') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount;
    });
  }, [query.destination, maxPrice, minStars, selectedFreebies, sortBy, tr.cities]);

  const resetFilters = () => {
    setMaxPrice(500);
    setMinStars(0);
    setSelectedFreebies([]);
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

      {/* Search Bar */}
      <div className="bg-white rounded-[16px] p-5 md:p-6 golobe-card-shadow border border-[#e2e8e5] mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
          <fieldset className="lg:col-span-4 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.destination}</legend>
            <input
              type="text"
              value={query.destination}
              onChange={(e) => onQueryChange({ ...query, destination: e.target.value })}
              placeholder={t.destinationPlaceholder}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] placeholder:text-[#667566] focus:outline-none"
            />
          </fieldset>

          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.checkIn}</legend>
            <input
              type="date"
              value={query.checkIn}
              onChange={(e) => onQueryChange({ ...query, checkIn: e.target.value })}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
            />
          </fieldset>

          <fieldset className="lg:col-span-3 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
            <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.checkOut}</legend>
            <input
              type="date"
              value={query.checkOut}
              onChange={(e) => onQueryChange({ ...query, checkOut: e.target.value })}
              className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
            />
          </fieldset>

          <div className="lg:col-span-2 flex items-center gap-3">
            <fieldset className="flex-1 border border-[#79747e]/45 rounded-md px-3.5 pb-2 pt-0.5">
              <legend className="px-1 text-xs font-medium text-[#3d4f3d]">{t.guests}</legend>
              <select
                value={query.guests}
                onChange={(e) => onQueryChange({ ...query, guests: Number(e.target.value) })}
                className="w-full h-8 bg-transparent text-sm font-medium text-[#112211] tabular-nums focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <option key={g} value={g}>{g} {t.person}</option>
                ))}
              </select>
            </fieldset>
            <button
              type="button"
              onClick={() => onQueryChange({ ...query, destination: query.destination.trim() })}
              className="h-12 w-12 mt-1.5 inline-flex items-center justify-center rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] shrink-0 cursor-pointer transition-colors"
              aria-label={t.searchAria}
            >
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters + Results */}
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
              <span>{t.pricePerNight}</span>
              <span className="tabular-nums">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={150}
              max={500}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#112211] cursor-pointer"
              aria-label={t.pricePerNight}
            />
            <div className="flex justify-between text-xs text-[#667566] mt-1 tabular-nums">
              <span>$150</span>
              <span>$500</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e2e8e5]">
            <h3 className="text-sm font-semibold text-[#112211] mb-3">{t.stars}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              {[0, 4, 5].map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() => setMinStars(starVal)}
                  className={`h-9 px-3 rounded-md text-xs font-semibold border cursor-pointer transition-colors whitespace-nowrap ${
                    minStars === starVal
                      ? 'border-[#112211] bg-[#112211] text-white'
                      : 'border-[#8dd3bb] text-[#112211] hover:bg-[#ebf6f2]'
                  }`}
                >
                  {starVal === 0 ? t.all : `${starVal} ${t.starSuffix}`}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#e2e8e5]">
            <h3 className="text-sm font-semibold text-[#112211] mb-3">{t.amenities}</h3>
            <div className="space-y-2.5">
              {FREEBIE_OPTIONS.map((freebie) => (
                <label
                  key={freebie}
                  className="flex items-center gap-2.5 text-sm text-[#3d4f3d] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedFreebies.includes(freebie)}
                    onChange={() => toggleFreebie(freebie)}
                    className="w-4 h-4 accent-[#112211] rounded cursor-pointer"
                  />
                  <span>{tr.freebies[freebie] ?? freebie}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#3d4f3d]">
              {t.foundPrefix}{' '}
              <strong className="text-[#112211] tabular-nums">{filteredStays.length}</strong>{' '}
              {t.foundSuffix}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#667566]">{t.sortLabel}</span>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'recommended' | 'cheapest' | 'rating')
                }
                className="h-9 px-3 rounded-md border border-[#e2e8e5] bg-white text-sm font-medium text-[#112211] focus:outline-none cursor-pointer"
              >
                <option value="recommended">{t.sortRecommended}</option>
                <option value="cheapest">{t.sortCheapest}</option>
                <option value="rating">{t.sortRating}</option>
              </select>
            </div>
          </div>

          {filteredStays.length === 0 ? (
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
            <div className="space-y-5">
              {filteredStays.map((stay) => {
                const isFav = favorites.includes(stay.id);
                const localizedFreebies = stay.freebies.map((f) => tr.freebies[f] ?? f);
                const ratingLabel = tr.ratingLabels[stay.ratingLabel] ?? stay.ratingLabel;
                const desc = tr.stayDescriptions[stay.id] ?? stay.description;

                return (
                  <article
                    key={stay.id}
                    className="bg-white rounded-[16px] overflow-hidden golobe-card-shadow border border-[#e2e8e5] flex flex-col md:flex-row"
                  >
                    <div className="md:w-[280px] h-[220px] md:h-auto shrink-0 bg-[#1a332a]">
                      <img
                        src={stay.image}
                        alt={stay.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold text-[#112211]">
                            {stay.name}
                          </h3>
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#667566]">
                            <MapPin size={14} className="shrink-0" />
                            <span className="truncate">{stay.address}</span>
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#3d4f3d]">
                            <span className="inline-flex items-center gap-1">
                              {Array.from({ length: stay.stars }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  size={13}
                                  className="fill-[#f5b041] text-[#f5b041]"
                                />
                              ))}
                              <span className="ml-0.5">{stay.stars} {t.starFullSuffix}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{stay.amenitiesCount} {t.amenitiesSuffix}</span>
                          </div>
                          <p className="mt-2.5 text-xs text-[#3d4f3d]">
                            {localizedFreebies.join(' · ')}
                          </p>
                          <p className="mt-3 text-sm text-[#3d4f3d] leading-relaxed">
                            {desc}
                          </p>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <span className="text-xs text-[#667566]">{t.startingFrom}</span>
                          <div className="font-display text-2xl font-bold text-[#ff8682] tabular-nums">
                            ${stay.pricePerNight}
                          </div>
                          <span className="text-xs text-[#667566]">{t.perNight}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#e2e8e5] flex flex-wrap items-center justify-between gap-4">
                        <div className="text-sm text-[#112211]">
                          <strong className="tabular-nums">{stay.rating}</strong>{' '}
                          <span className="font-semibold">{ratingLabel}</span>{' '}
                          <span className="text-[#667566] tabular-nums">
                            ({stay.reviewsCount} {t.reviewsSuffix})
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleFavorite(stay.id)}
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
                            onClick={() => onBookStay(stay)}
                            className="h-11 px-5 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
                          >
                            {t.book}
                          </button>
                        </div>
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
