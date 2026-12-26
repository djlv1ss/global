import React, { useState } from 'react';
import { MapPin, Send, Star } from 'lucide-react';
import {
  DESTINATIONS,
  FLIGHTS_CARD_IMAGE,
  HERO_IMAGE,
  REVIEWS,
  STAYS_CARD_IMAGE,
} from '../data/travelData';
import { Lang, TRANSLATIONS } from '../data/i18n';
import { DestinationPoster } from './GolobeMarks';
import { SearchCard, SearchQuery } from './SearchCard';

interface HomeViewProps {
  lang: Lang;
  query: SearchQuery;
  onQueryChange: (next: SearchQuery) => void;
  onSearchSubmit: (mode: 'flights' | 'stays') => void;
  onSelectDestination: (city: string, mode?: 'flights' | 'stays') => void;
  onOpenListing: (mode: 'flights' | 'stays') => void;
}

export function HomeView({
  lang,
  query,
  onQueryChange,
  onSearchSubmit,
  onSelectDestination,
  onOpenListing,
}: HomeViewProps) {
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const tr = TRANSLATIONS[lang];
  const hero = tr.hero;
  const h = tr.home;

  return (
    <main>
      {/* Hero Section */}
      <section className="px-3 pt-3 md:px-6 md:pt-4">
        <div className="relative rounded-[20px] md:rounded-[24px] overflow-hidden min-h-[500px] md:min-h-[580px] flex flex-col items-center justify-center text-center px-6 pb-32 pt-28 bg-[#112211]">
          <img
            src={HERO_IMAGE}
            alt={hero.imgAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#112211]/65 via-[#112211]/35 to-[#112211]/65"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[780px] mx-auto text-white">
            <p className="font-display text-xl sm:text-2xl md:text-[32px] font-semibold tracking-tight text-white/95">
              {hero.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.02em] text-balance">
              {hero.title}
            </h1>
            <p className="mt-4 text-base md:text-lg font-medium text-white/90">
              {hero.subtitle}
            </p>
          </div>
        </div>

        {/* Overlapping Search Card */}
        <div className="max-w-[1232px] mx-auto -mt-28 md:-mt-24 relative z-20 px-1 md:px-0">
          <SearchCard
            lang={lang}
            query={query}
            onChange={onQueryChange}
            onSubmit={onSearchSubmit}
          />
        </div>
      </section>

      {/* Plan Your Perfect Trip */}
      <section
        id="destinations"
        className="max-w-[1232px] mx-auto px-6 md:px-0 mt-20 md:mt-24 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-[28px] md:text-[32px] font-bold tracking-tight text-[#112211]">
              {h.planTitle}
            </h2>
            <p className="mt-2 text-sm md:text-[15px] text-[#3d4f3d]">
              {h.planSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenListing('flights')}
            className="self-start sm:self-auto h-10 px-5 rounded-md border border-[#8dd3bb] text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {h.seeAll}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {DESTINATIONS.map((dest) => {
            const cityLabel = tr.cities[dest.city] ?? dest.city;
            const countryLabel = tr.countries[dest.country] ?? dest.country;

            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest.city, 'flights')}
                className="group flex items-center gap-4 p-4 rounded-[16px] bg-white golobe-card-shadow border border-[#e2e8e5]/50 hover:border-[#8dd3bb] text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8dd3bb]"
              >
                <div className="w-[88px] h-[88px] rounded-[10px] overflow-hidden shrink-0 bg-[#1a332a]">
                  {dest.image ? (
                    <img
                      src={dest.image}
                      alt={`${cityLabel}, ${countryLabel}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : dest.posterTheme ? (
                    <DestinationPoster
                      theme={dest.posterTheme}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#8dd3bb]">
                      <MapPin size={24} />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-[#112211] truncate">
                    {cityLabel}, {countryLabel}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#3d4f3d] leading-snug">
                    {h.destServices}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[#112211] tabular-nums">
                    {h.fromPrice(dest.startingPrice)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Twin Showcase: Flights & Hotels */}
      <section className="max-w-[1232px] mx-auto px-6 md:px-0 mt-20 md:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="relative rounded-[20px] overflow-hidden min-h-[420px] md:min-h-[500px] flex flex-col justify-end items-center text-center p-8 md:p-10 bg-[#112211] group">
            <img
              src={FLIGHTS_CARD_IMAGE}
              alt={h.flightsCardImgAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#112211]/85 via-[#112211]/30 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[380px]">
              <h2 className="font-display text-[34px] md:text-[40px] font-bold tracking-tight text-white">
                {h.flightsCardTitle}
              </h2>
              <p className="mt-2 text-sm md:text-base text-white/90 leading-relaxed">
                {h.flightsCardDesc}
              </p>
              <button
                type="button"
                onClick={() => onOpenListing('flights')}
                className="mt-5 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send size={15} />
                <span>{tr.search.showFlights}</span>
              </button>
            </div>
          </div>

          <div className="relative rounded-[20px] overflow-hidden min-h-[420px] md:min-h-[500px] flex flex-col justify-end items-center text-center p-8 md:p-10 bg-[#112211] group">
            <img
              src={STAYS_CARD_IMAGE}
              alt={h.staysCardImgAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#112211]/85 via-[#112211]/30 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[380px]">
              <h2 className="font-display text-[34px] md:text-[40px] font-bold tracking-tight text-white">
                {h.staysCardTitle}
              </h2>
              <p className="mt-2 text-sm md:text-base text-white/90 leading-relaxed">
                {h.staysCardDesc}
              </p>
              <button
                type="button"
                onClick={() => onOpenListing('stays')}
                className="mt-5 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#8dd3bb] hover:bg-[#7bc7ad] text-[#112211] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send size={15} />
                <span>{tr.search.showStays}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        className="max-w-[1232px] mx-auto px-6 md:px-0 mt-20 md:mt-24 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-[28px] md:text-[32px] font-bold tracking-tight text-[#112211]">
              {h.reviewsTitle}
            </h2>
            <p className="mt-2 text-sm md:text-[15px] text-[#3d4f3d]">
              {h.reviewsSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenListing('stays')}
            className="self-start sm:self-auto h-10 px-5 rounded-md border border-[#8dd3bb] text-sm font-medium text-[#112211] hover:bg-[#ebf6f2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {h.seeAll}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pr-5 pb-5">
          {REVIEWS.map((review) => {
            const isExpanded = expandedReviewId === review.id;
            const localRev = tr.reviews[review.id] ?? {
              title: review.title,
              excerpt: review.excerpt,
              fullText: review.fullText,
              location: review.location,
            };

            return (
              <article
                key={review.id}
                className="bg-white rounded-[20px] p-6 golobe-review-shadow border border-[#e2e8e5]/70 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#112211]">
                    {localRev.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#3d4f3d] leading-relaxed">
                    {isExpanded ? localRev.fullText : localRev.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReviewId(isExpanded ? null : review.id)
                    }
                    className="mt-2.5 text-sm font-semibold text-[#112211] hover:text-[#2a5c4b] transition-colors cursor-pointer"
                  >
                    {isExpanded ? h.collapse : h.viewMore}
                  </button>

                  <div className="mt-4 flex items-center gap-1" aria-label={h.starsAria(review.rating)}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={17}
                        className="fill-[#f5b041] text-[#f5b041]"
                      />
                    ))}
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-bold text-[#112211]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#667566] mt-0.5">
                      {localRev.location}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#3d4f3d]">
                      {review.platform}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-[12px] overflow-hidden h-[176px] bg-[#1a332a]">
                  <img
                    src={review.image}
                    alt={localRev.location}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
