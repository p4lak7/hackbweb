import React, { useState } from 'react';
import {
  Check,
  Clock,
  MapPin,
  Star,
  X,
  ArrowUpRight,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';

export default function PackageModal({ pkg, onClose, onBook }) {
  const [openDay, setOpenDay] = useState(0);

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={pkg.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
      >
        {/* Header Image */}
        <div className="relative h-52 shrink-0 overflow-hidden bg-[#141715] sm:h-64">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141715] shadow-md transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/90">
              <span className="rounded-full bg-white/20 px-3 py-1 font-semibold backdrop-blur-xs">
                {pkg.badge}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-xs">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
              {pkg.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-white/85 sm:text-sm">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {pkg.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {pkg.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {/* Quick Highlights */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f5f6f4] p-4 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-medium text-[#6b7270]">Pickup Hub</p>
              <p className="mt-0.5 text-sm font-semibold text-[#141715]">{pkg.pickup}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#6b7270]">Ideal For</p>
              <p className="mt-0.5 text-sm font-semibold text-[#141715]">{pkg.bestFor}</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-medium text-[#6b7270]">Category</p>
              <p className="mt-0.5 text-sm font-semibold text-[#141715]">{pkg.category}</p>
            </div>
          </div>

          {/* Day-by-day Itinerary */}
          <div className="mt-7">
            <h4 className="font-display text-lg font-semibold text-[#141715]">
              Day-by-Day Itinerary
            </h4>
            <div className="mt-3 divide-y divide-[#e6e8e6] rounded-2xl border border-[#e6e8e6]">
              {pkg.itinerary.map((item, idx) => {
                const isOpen = openDay === idx;
                return (
                  <div key={item.day}>
                    <button
                      type="button"
                      onClick={() => setOpenDay(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#fafbfa]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="shrink-0 rounded-full bg-[#141715] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {item.day}
                        </span>
                        <span className="text-sm font-semibold text-[#141715]">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6b7270] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="px-4 pb-4 pl-[4.5rem] text-sm leading-relaxed text-[#525956]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="mb-2.5 text-sm font-semibold text-[#141715]">
                What’s Included
              </h4>
              <ul className="space-y-2">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2 text-xs text-[#3f4643] sm:text-[13px]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2.5 text-sm font-semibold text-[#141715]">
                Not Included
              </h4>
              <ul className="space-y-2">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2 text-xs text-[#5d6461] sm:text-[13px]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9aa19e]" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#e6e8e6] bg-white px-5 py-4 sm:px-7">
          <div>
            <span className="text-xs text-[#6b7270] line-through">
              ₹{pkg.originalPrice.toLocaleString('en-IN')}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-2xl font-semibold text-[#141715]">
                ₹{pkg.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#6b7270]">/person + GST</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onBook(pkg)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141715] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#232b26]"
          >
            Send Inquiry
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
