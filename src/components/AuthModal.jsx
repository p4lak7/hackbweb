import React, { useState } from 'react';
import { CalendarCheck2, LogOut, Trash2, X } from 'lucide-react';

export default function AuthModal({
  open,
  onClose,
  user,
  onSignIn,
  onSignOut,
  bookings,
  onCancelBooking,
}) {
  const [name, setName] = useState('Karan Malhotra');
  const [email, setEmail] = useState('karan@example.in');

  if (!open) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    onSignIn({ name: name.trim() || 'Traveler', email: email.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Account and Bookings"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[88vh] w-full max-w-[460px] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f4f5f3] text-[#141715] hover:bg-[#e7e9e6]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {!user ? (
          <div>
            <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#141715]">
              Welcome to Himpath
            </h3>
            <p className="mt-1.5 text-sm text-[#6b7270]">
              Sign in to manage your saved Himalayan bookings and itineraries.
            </p>
            <form onSubmit={handleLogin} className="mt-6 space-y-3.5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-full border border-[#dfe2df] px-4 py-3 text-sm focus:border-[#141715] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-[#dfe2df] px-4 py-3 text-sm focus:border-[#141715] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#141715] py-3 text-sm font-semibold text-white hover:bg-[#232b26]"
              >
                Continue
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between pr-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#141715]">
                  {user.name}
                </h3>
                <p className="text-xs text-[#6b7270]">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#e3e5e3] px-3 py-1.5 text-xs font-medium text-[#525956] hover:border-[#141715] hover:text-[#141715]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          </div>
        )}

        {/* Saved Bookings Section (visible whether signed in or after booking) */}
        <div className="mt-7 border-t border-[#e6e8e6] pt-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#141715]">
            <CalendarCheck2 className="h-4 w-4" />
            <span>Your Reservations ({bookings.length})</span>
          </div>

          {bookings.length === 0 ? (
            <p className="rounded-2xl bg-[#f5f6f4] p-4 text-center text-xs text-[#6b7270]">
              No trips reserved yet. Pick a Himachal or Uttarakhand package to get started!
            </p>
          ) : (
            <div className="space-y-2.5">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#e6e8e6] bg-[#fafbfa] p-3.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-semibold text-[#141715]">{b.title}</span>
                      <p className="mt-0.5 text-[#6b7270]">
                        Ref: {b.id} · {b.guests} Guests
                      </p>
                      <p className="mt-0.5 text-[#6b7270]">
                        {b.checkIn} → {b.checkOut}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      aria-label={`Remove booking ${b.id}`}
                      className="cursor-pointer rounded-full p-1.5 text-[#9aa19e] hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-[#e9ece9] pt-2">
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      {b.status}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#141715]">
                      ₹{b.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
