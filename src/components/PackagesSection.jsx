import React, { useMemo, useState } from 'react';
import { Clock, MapPin, Star, ArrowUpRight } from 'lucide-react';
import { PACKAGES } from '../data/travelData';

const FILTERS = ['All', 'Himachal', 'Uttarakhand', 'Honeymoon', 'Adventure', 'Family', 'Spiritual'];

export default function PackagesSection({
  onViewPackage,
  onBookPackage,
  activeDestinationFilter,
  onClearDestinationFilter,
}) {
  const [filter, setFilter] = useState('All');

  const filteredPackages = useMemo(() => {
    let list = PACKAGES;
    if (activeDestinationFilter) {
      list = list.filter((p) => p.destinationId === activeDestinationFilter.id);
      if (list.length > 0) return list;
    }
    if (filter === 'All') return PACKAGES;
    if (filter === 'Himachal' || filter === 'Uttarakhand') {
      return PACKAGES.filter((p) => p.region === filter);
    }
    return PACKAGES.filter((p) => p.category === filter);
  }, [filter, activeDestinationFilter]);

  return (
    <section id="packages" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.03em] text-[#141715]">
            Get a good travel experience
          </h2>
          <p className="mt-3 text-sm text-[#6b7270] sm:text-base">
            Curated tour packages with private cabs, handpicked mountain stays, and local meals—priced transparently in ₹ INR for Indian travelers.
          </p>
        </div>

        {/* Active destination chip OR filter pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {activeDestinationFilter ? (
            <div className="inline-flex items-center gap-3 rounded-full border border-[#141715]/15 bg-[#f4f5f3] py-2 pl-4 pr-2 text-sm">
              <span className="font-medium text-[#141715]">
                Showing tours for <span className="font-semibold">{activeDestinationFilter.name}</span>
              </span>
              <button
                type="button"
                onClick={onClearDestinationFilter}
                className="cursor-pointer rounded-full bg-[#141715] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[#2a312d]"
              >
                Show All
              </button>
            </div>
          ) : (
            <div className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:text-[13px] ${
                    filter === item
                      ? 'border-[#141715] bg-[#141715] text-white'
                      : 'border-[#e6e8e6] bg-white text-[#535a57] hover:border-[#141715]/40 hover:text-[#141715]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Package Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#e6e8e6] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(20,23,21,0.08)]"
            >
              {/* Image */}
              <div
                onClick={() => onViewPackage(pkg)}
                className="relative aspect-[16/10.5] cursor-pointer overflow-hidden bg-[#f0f2ef]"
              >
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#141715] shadow-xs">
                  {pkg.badge}
                </span>
                <span className="absolute bottom-3 left-3.5 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {pkg.rating} ({pkg.reviews})
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#6b7270]">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {pkg.location}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {pkg.duration}
                  </span>
                </div>

                <h3
                  onClick={() => onViewPackage(pkg)}
                  className="mt-2.5 cursor-pointer font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-[#141715] transition-colors group-hover:text-[#1f4236]"
                >
                  {pkg.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#6b7270]">
                  Pickup: <span className="font-medium text-[#2c312e]">{pkg.pickup}</span> · {pkg.bestFor}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-end justify-between border-t border-[#eef0ee] pt-4">
                    <div>
                      <span className="block text-[11px] text-[#6b7270] line-through">
                        ₹{pkg.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#141715]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[#6b7270]">/person</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewPackage(pkg)}
                        className="cursor-pointer rounded-full border border-[#dfe2df] px-3.5 py-2 text-xs font-semibold text-[#141715] transition-colors hover:border-[#141715]"
                      >
                        Itinerary
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookPackage(pkg)}
                        className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-[#141715] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#232b26]"
                      >
                        Send Inquiry
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
