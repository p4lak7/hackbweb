import React, { useEffect, useState } from 'react';
import { Compass, Menu, X, CalendarCheck2, User } from 'lucide-react';

export default function Navbar({
  onOpenAuth,
  user,
  bookingsCount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Tour', href: '#destinations' },
    { label: 'Packages', href: '#packages' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#e6e8e6] py-3.5 text-[#141715]'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
              scrolled ? 'bg-[#141715] text-white' : 'bg-white text-[#141715]'
            }`}
          >
            <Compass className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <span className="tracking-[-0.03em]">himpath</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-opacity hover:opacity-70 ${
                scrolled ? 'text-[#2b302d]' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenAuth}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-all ${
              scrolled
                ? 'border-[#141715]/15 bg-[#141715] text-white hover:bg-[#232925]'
                : 'border-white/55 bg-white/10 text-white backdrop-blur-xs hover:bg-white hover:text-[#141715]'
            }`}
          >
            {user ? (
              <>
                <User className="h-4 w-4" />
                <span>{user.name.split(' ')[0]}</span>
                {bookingsCount > 0 && (
                  <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[11px] font-semibold text-white">
                    {bookingsCount}
                  </span>
                )}
              </>
            ) : (
              <>
                <span>Sign In</span>
                {bookingsCount > 0 && (
                  <CalendarCheck2 className="h-4 w-4 text-emerald-400" />
                )}
              </>
            )}
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className={`flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
            scrolled
              ? 'border-[#e6e8e6] bg-white text-[#141715]'
              : 'border-white/30 bg-black/20 text-white backdrop-blur-sm'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#e6e8e6] bg-white px-5 pb-6 pt-4 text-[#141715] shadow-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1c201d] hover:bg-[#f5f6f4]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[#e6e8e6] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141715] py-3 text-sm font-medium text-white"
            >
              {user ? `My Bookings (${bookingsCount})` : 'Sign In / My Bookings'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
