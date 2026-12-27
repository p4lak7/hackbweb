import React, { useMemo, useState } from 'react';
import { CheckCircle2, Calendar, Users, X, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { CAB_ROUTES, HOTEL_STAYS, PACKAGES } from '../data/travelData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const ADDONS = [
  { id: 'bonfire', label: 'Private Bonfire & Acoustic Evening', price: 1800 },
  { id: 'innova', label: 'Upgrade to Innova Crysta SUV', price: 4500 },
  { id: 'photo', label: 'Local Drone / Travel Photo Pack', price: 2999 },
];

export default function BookingModal({ bookingDraft, onClose, onConfirmBooking }) {
  const initialMode = bookingDraft?.mode || 'tour';
  const matchedPkg = useMemo(() => {
    if (bookingDraft?.pkg) return bookingDraft.pkg;
    if (initialMode === 'tour' && bookingDraft?.label) {
      return PACKAGES.find((p) => p.title === bookingDraft.label) || PACKAGES[0];
    }
    return PACKAGES[0];
  }, [bookingDraft, initialMode]);

  const [selectedTitle, setSelectedTitle] = useState(
    bookingDraft?.pkg?.title || bookingDraft?.label || matchedPkg.title
  );
  const [checkIn, setCheckIn] = useState(
    bookingDraft?.checkIn || new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
  );
  const [checkOut, setCheckOut] = useState(
    bookingDraft?.checkOut || new Date(Date.now() + 18 * 86400000).toISOString().split('T')[0]
  );
  const [guests, setGuests] = useState(bookingDraft?.guests || 2);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [traveler, setTraveler] = useState({ name: '', email: '', phone: '', city: '' });
  const [confirmation, setConfirmation] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const unitPrice = useMemo(() => {
    if (initialMode === 'cab') {
      const cab = CAB_ROUTES.find((r) => r.route === selectedTitle) || CAB_ROUTES[0];
      return cab.price;
    }
    if (initialMode === 'hotels') {
      const hotel = HOTEL_STAYS.find((h) => h.name === selectedTitle) || HOTEL_STAYS[0];
      return hotel.price;
    }
    const pkg = PACKAGES.find((p) => p.title === selectedTitle) || PACKAGES[0];
    return pkg.price;
  }, [initialMode, selectedTitle]);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / 86400000);
    return Math.max(1, diff || 1);
  }, [checkIn, checkOut]);

  const baseTotal =
    initialMode === 'cab'
      ? unitPrice
      : initialMode === 'hotels'
      ? unitPrice * nights * Math.ceil(guests / 2)
      : unitPrice * guests;

  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const gst = Math.round((baseTotal + addonsTotal) * 0.05);
  const grandTotal = baseTotal + addonsTotal + gst;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const refId = `HMP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: refId,
      mode: initialMode,
      title: selectedTitle,
      checkIn,
      checkOut,
      guests,
      total: grandTotal,
      travelerName: traveler.name.trim(),
      travelerPhone: traveler.phone.trim(),
      travelerEmail: traveler.email.trim(),
      city: traveler.city.trim() || 'India',
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('bookings').insert({
          booking_ref: refId,
          mode: initialMode,
          selection_title: selectedTitle,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          addons: selectedAddons,
          base_total: baseTotal,
          addons_total: addonsTotal,
          gst_amount: gst,
          grand_total: grandTotal,
          traveler_name: record.travelerName,
          traveler_phone: record.travelerPhone,
          traveler_email: record.travelerEmail,
          departure_city: record.city,
          status: 'Confirmed',
        });

        if (error) {
          throw error;
        }
      }

      onConfirmBooking(record);
      setConfirmation(record);
    } catch (err) {
      setSubmitError(
        err?.message || 'Could not save your reservation right now. Please check your details and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!bookingDraft) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Reserve trip"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-[28px] bg-white p-5 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f4f5f3] text-[#141715] transition-colors hover:bg-[#e7e9e6]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {confirmation ? (
          <div className="py-6 text-center">
            <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Reservation Confirmed
            </p>
            <h3 className="mt-1 font-display text-3xl font-medium tracking-[-0.02em] text-[#141715]">
              See you in the hills!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6b7270]">
              Your trip reference is <span className="font-semibold text-[#141715]">{confirmation.id}</span>. Our Manali desk will reach out on WhatsApp to finalize pickup details.
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#e6e8e6] bg-[#fafbfa] p-5 text-left text-sm">
              <div className="flex justify-between py-1.5">
                <span className="text-[#6b7270]">Selection</span>
                <span className="font-semibold text-[#141715]">{confirmation.title}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6b7270]">Travel Dates</span>
                <span className="font-medium text-[#141715]">
                  {confirmation.checkIn} → {confirmation.checkOut}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6b7270]">Travelers</span>
                <span className="font-medium text-[#141715]">{confirmation.guests} People</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-[#e3e5e3] pt-3">
                <span className="font-semibold text-[#141715]">Total Payable</span>
                <span className="font-display text-lg font-semibold text-[#141715]">
                  ₹{confirmation.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 cursor-pointer rounded-full bg-[#141715] px-8 py-3 text-sm font-semibold text-white hover:bg-[#232b26]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm}>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7270]">
              Instant Reservation · {initialMode === 'cab' ? 'Private Cab' : initialMode === 'hotels' ? 'Boutique Stay' : 'Tour Package'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium tracking-[-0.02em] text-[#141715] sm:text-3xl">
              Complete your booking
            </h3>

            {/* Selection + Dates + Guests */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Selected {initialMode === 'cab' ? 'Route' : initialMode === 'hotels' ? 'Property' : 'Package'}
                </label>
                <select
                  value={selectedTitle}
                  onChange={(e) => setSelectedTitle(e.target.value)}
                  className="w-full cursor-pointer rounded-full border border-[#dfe2df] bg-[#fafbfa] px-4 py-3 text-sm font-medium text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none"
                >
                  {initialMode === 'tour' &&
                    PACKAGES.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} — ₹{p.price.toLocaleString('en-IN')}/person
                      </option>
                    ))}
                  {initialMode === 'cab' &&
                    CAB_ROUTES.map((r) => (
                      <option key={r.id} value={r.route}>
                        {r.route} — ₹{r.price.toLocaleString('en-IN')} ({r.vehicle})
                      </option>
                    ))}
                  {initialMode === 'hotels' &&
                    HOTEL_STAYS.map((h) => (
                      <option key={h.id} value={h.name}>
                        {h.name} — ₹{h.price.toLocaleString('en-IN')}/night
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Check In
                </label>
                <div className="relative flex items-center">
                  <Calendar className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#6b7270]" />
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-full border border-[#dfe2df] bg-[#fafbfa] py-2.5 pl-9 pr-3 text-sm text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none"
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
                    required
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-full border border-[#dfe2df] bg-[#fafbfa] py-2.5 pl-9 pr-3 text-sm text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Number of Travelers
                </label>
                <div className="relative flex items-center">
                  <Users className="pointer-events-none absolute left-4 h-4 w-4 text-[#6b7270]" />
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-full border border-[#dfe2df] bg-[#fafbfa] py-2.5 pl-10 pr-4 text-sm font-medium text-[#141715] focus:border-[#141715] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Optional Add-ons */}
            {initialMode === 'tour' && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold text-[#141715]">
                  Optional Upgrades
                </p>
                <div className="space-y-2">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-2.5 text-xs transition-colors sm:text-[13px] ${
                          checked
                            ? 'border-[#141715] bg-[#f4f5f3]'
                            : 'border-[#e6e8e6] bg-white hover:border-[#cfd4d1]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 font-medium text-[#141715]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="h-4 w-4 accent-[#141715]"
                          />
                          {addon.label}
                        </span>
                        <span className="font-semibold text-[#141715]">
                          +₹{addon.price.toLocaleString('en-IN')}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Lead Traveler Info */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Lead Traveler Name *"
                value={traveler.name}
                onChange={(e) => setTraveler({ ...traveler, name: e.target.value })}
                className="w-full rounded-full border border-[#dfe2df] px-4 py-2.5 text-sm focus:border-[#141715] focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp Number *"
                value={traveler.phone}
                onChange={(e) => setTraveler({ ...traveler, phone: e.target.value })}
                className="w-full rounded-full border border-[#dfe2df] px-4 py-2.5 text-sm focus:border-[#141715] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={traveler.email}
                onChange={(e) => setTraveler({ ...traveler, email: e.target.value })}
                className="w-full rounded-full border border-[#dfe2df] px-4 py-2.5 text-sm focus:border-[#141715] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Departure City (e.g. Delhi)"
                value={traveler.city}
                onChange={(e) => setTraveler({ ...traveler, city: e.target.value })}
                className="w-full rounded-full border border-[#dfe2df] px-4 py-2.5 text-sm focus:border-[#141715] focus:outline-none"
              />
            </div>

            {/* Price Breakdown */}
            <div className="mt-6 rounded-2xl bg-[#f5f6f4] p-4 text-sm">
              <div className="flex justify-between py-1 text-[#525956]">
                <span>
                  Base fare{' '}
                  {initialMode === 'tour'
                    ? `(₹${unitPrice.toLocaleString('en-IN')} × ${guests})`
                    : initialMode === 'hotels'
                    ? `(${nights} nights)`
                    : '(private vehicle)'}
                </span>
                <span>₹{baseTotal.toLocaleString('en-IN')}</span>
              </div>
              {addonsTotal > 0 && (
                <div className="flex justify-between py-1 text-[#525956]">
                  <span>Upgrades</span>
                  <span>₹{addonsTotal.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between py-1 text-[#525956]">
                <span>GST (5%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#dfe2df] pt-2.5 font-semibold text-[#141715]">
                <span>Total Estimate</span>
                <span className="font-display text-xl">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {submitError && (
              <div className="mt-4 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141715] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#232b26] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Inquiry...
                </>
              ) : (
                'Send Inquiry'
              )}
            </button>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#6b7270]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Saved securely to our reservation desk — no advance payment required today.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
