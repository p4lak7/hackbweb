import React, { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

export default function DestinationsSection({ onSelectDestination }) {
  const [regionFilter, setRegionFilter] = useState('All');

  const bentoPrimary = DESTINATIONS.slice(0, 5);
  const filtered =
    regionFilter === 'All'
      ? bentoPrimary
      : DESTINATIONS.filter((d) => d.region === regionFilter);

  const renderCard = (dest, className = '') => (
    <button
      key={dest.id}
      type="button"
      onClick={() => onSelectDestination(dest)}
      className={`group relative flex w-full cursor-pointer flex-col justify-end overflow-hidden rounded-[24px] bg-[#141715] text-left focus:outline-none focus:ring-2 focus:ring-[#141715] focus:ring-offset-2 ${className}`}
    >
      <img
        src={dest.image}
        alt={`${dest.name}, ${dest.state}`}
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/80" />

      {/* Hover action badge */}
      <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white/90 text-[#141715] opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      <div className="relative z-10 p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
              {dest.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/85 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{dest.state}</span>
            </p>
          </div>
          <span className="hidden shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs sm:inline-block">
            From ₹{dest.startingPrice.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section id="destinations" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.03em] text-[#141715]">
            Experience Our Destination
          </h2>
          <p className="mt-3 max-w-lg text-sm text-[#6b7270] sm:text-base">
            From snow passes in Himachal to emerald rivers and sacred peaks in Uttarakhand—tap any destination to view matching packages.
          </p>

          {/* Subtle Region Filter Pills */}
          <div className="mt-6 inline-flex items-center gap-1 rounded-full bg-[#f4f5f3] p-1">
            {['All', 'Himachal', 'Uttarakhand'].map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                  regionFilter === region
                    ? 'bg-[#141715] text-white shadow-xs'
                    : 'text-[#6b7270] hover:text-[#141715]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Reference Bento Grid for 'All' */}
        {regionFilter === 'All' ? (
          <div className="grid gap-4 sm:gap-5">
            {/* Row 1: 2 equal cards */}
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              {renderCard(filtered[0], 'aspect-[16/10] sm:aspect-[16/10]')}
              {renderCard(filtered[1], 'aspect-[16/10] sm:aspect-[16/10]')}
            </div>

            {/* Row 2: Wide cinematic panoramic card */}
            {renderCard(filtered[2], 'aspect-[16/10] md:aspect-[21/8.5]')}

            {/* Row 3: 2 equal cards */}
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              {renderCard(filtered[3], 'aspect-[16/10] sm:aspect-[16/10]')}
              {renderCard(filtered[4], 'aspect-[16/10] sm:aspect-[16/10]')}
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dest) => renderCard(dest, 'aspect-[4/3]'))}
          </div>
        )}
      </div>
    </section>
  );
}
