import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Car,
  Compass,
  Hotel,
  MapPin,
  Users,
} from 'lucide-react';
import { CAB_ROUTES, HERO_SLIDES, HOTEL_STAYS, PACKAGES } from '../data/travelData';

function getDefaultDate(daysAhead) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
}

export default function HeroSection({ onQuickReserve, onExploreTours }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mode, setMode] = useState('tour'); // 'tour' | 'cab' | 'hotels'
  const [destination, setDestination] = useState(PACKAGES[0].title);
  const [cabRoute, setCabRoute] = useState(CAB_ROUTES[0].route);
  const [hotelStay, setHotelStay] = useState(HOTEL_STAYS[0].name);
  const [checkIn, setCheckIn] = useState(() => getDefaultDate(14));
  const [checkOut, setCheckOut] = useState(() => getDefaultDate(18));
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const handleSubmit = (e) => {
    e.preventDefault();
    const label =
      mode === 'tour' ? destination : mode === 'cab' ? cabRoute : hotelStay;
    onQuickReserve({
      mode,
      label,
      checkIn,
      checkOut,
      guests: Number(guests),
    });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#101614] pt-28 pb-10 sm:pt-32 lg:min-h-[820px] lg:pt-36 lg:pb-12"
    >
      {/* Background Slide Images */}
      {HERO_SLIDES.map((item, idx) => (
        <img
          key={item.id}
          src={item.image}
          alt={item.eyebrow}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            idx === activeSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        />
      ))}

      {/* Cinematic Gradient Scrims matching reference contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b100e]/85 via-[#0b100e]/45 to-[#0b100e]/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b100e]/70 via-transparent to-[#0b100e]/45" />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1280px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Headline Column */}
        <div className="lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-white/90 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" />
            {slide.eyebrow}
          </p>

          <h1
            key={slide.id}
            className="animate-fade-in-up font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
          >
            {slide.headlineTop}
            <br />
            <span className="text-white/95">{slide.headlineBottom}</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/80 sm:text-base">
            {slide.subtitle}
          </p>

          {/* Reference-inspired Liquid Pill CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreTours}
              className="cta-pill-group focus:outline-none"
            >
              <span className="cta-pill-main rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141715] shadow-lg">
                Take a tour
              </span>
              <span className="cta-pill-bridge" aria-hidden="true" />
              <span className="cta-pill-circle flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-[#141715] text-white shadow-lg">
                <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
              </span>
            </button>
          </div>
        </div>

        {/* Right Floating Reservation Card */}
        <div className="lg:col-span-5 lg:pl-6">
          <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-[440px] rounded-[28px] bg-white p-5 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-6"
          >
            {/* Mode Tabs */}
            <div
              className="mb-5 grid grid-cols-3 gap-1 rounded-full bg-[#f4f5f3] p-1"
              role="tablist"
              aria-label="Booking type"
            >
              {[
                { id: 'tour', label: 'Tour', icon: Compass },
                { id: 'cab', label: 'Cabs', icon: Car },
                { id: 'hotels', label: 'Hotels', icon: Hotel },
              ].map(({ id, label, icon: Icon }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(id)}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-all sm:text-[13px] ${
                      active
                        ? 'bg-white text-[#141715] shadow-sm'
                        : 'text-[#6b7270] hover:text-[#141715]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Destination / Route / Hotel Selector */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                {mode === 'tour'
                  ? 'Destination'
                  : mode === 'cab'
                  ? 'Hill Route'
                  : 'Mountain Stay'}
              </label>
              <div className="relative flex items-center">
                <MapPin className="pointer-events-none absolute left-4 h-4 w-4 text-[#6b7270]" />
                {mode === 'tour' && (
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-3 pl-10 pr-8 text-sm font-medium text-[#141715] transition-colors focus:border-[#141715] focus:bg-white focus:outline-none"
                  >
                    {PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.title}>
                        {pkg.title}
                      </option>
                    ))}
                  </select>
                )}
                {mode === 'cab' && (
                  <select
                    value={cabRoute}
                    onChange={(e) => setCabRoute(e.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-3 pl-10 pr-8 text-sm font-medium text-[#141715] transition-colors focus:border-[#141715] focus:bg-white focus:outline-none"
                  >
                    {CAB_ROUTES.map((route) => (
                      <option key={route.id} value={route.route}>
                        {route.route} (₹{route.price.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                )}
                {mode === 'hotels' && (
                  <select
                    value={hotelStay}
                    onChange={(e) => setHotelStay(e.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-3 pl-10 pr-8 text-sm font-medium text-[#141715] transition-colors focus:border-[#141715] focus:bg-white focus:outline-none"
                  >
                    {HOTEL_STAYS.map((stay) => (
                      <option key={stay.id} value={stay.name}>
                        {stay.name} — {stay.location}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Check In / Check Out */}
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Check In
                </label>
                <div className="relative flex items-center">
                  <Calendar className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#6b7270]" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="w-full rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-2.5 pl-9 pr-2.5 text-xs font-medium text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none sm:text-[13px]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Check Out
                </label>
                <div className="relative flex items-center">
                  <Calendar className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#6b7270]" />
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="w-full rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-2.5 pl-9 pr-2.5 text-xs font-medium text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none sm:text-[13px]"
                  />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div className="mb-5">
              <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                Guest
              </label>
              <div className="relative flex items-center">
                <Users className="pointer-events-none absolute left-4 h-4 w-4 text-[#6b7270]" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-full border border-[#e3e5e3] bg-[#fafbfa] py-3 pl-10 pr-8 text-sm font-medium text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Person' : 'People'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Send Inquiry Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#141715] py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#232b26] active:scale-[0.99]"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Slide Progress Indicator */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1280px] items-center justify-center gap-2 px-5 sm:px-8 lg:px-10">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`View slide ${idx + 1}: ${s.eyebrow}`}
            className="group cursor-pointer py-2"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-500 ${
                idx === activeSlide
                  ? 'w-28 bg-white sm:w-44'
                  : 'w-14 bg-white/35 group-hover:bg-white/60 sm:w-20'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
