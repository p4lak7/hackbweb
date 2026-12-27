import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatementSection from './components/StatementSection';
import AboutStatsSection from './components/AboutStatsSection';
import DestinationsSection from './components/DestinationsSection';
import TrustPillars from './components/TrustPillars';
import PackagesSection from './components/PackagesSection';
import TestimonialsContactSection from './components/TestimonialsContactSection';
import Footer from './components/Footer';
import PackageModal from './components/PackageModal';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';

const STORAGE_BOOKINGS = 'himpath_bookings_v1';
const STORAGE_USER = 'himpath_user_v1';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookingDraft, setBookingDraft] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [activeDestinationFilter, setActiveDestinationFilter] = useState(null);

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKINGS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_USER, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_USER);
    } catch {
      // ignore
    }
  }, [user]);

  const handleExploreTours = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectDestination = (dest) => {
    setActiveDestinationFilter(dest);
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookPackage = (pkg) => {
    setSelectedPackage(null);
    setBookingDraft({ mode: 'tour', pkg, label: pkg.title, guests: 2 });
  };

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-[#141715]">
      <Navbar
        onOpenAuth={() => setAuthOpen(true)}
        user={user}
        bookingsCount={bookings.length}
      />

      <main>
        <HeroSection
          onQuickReserve={(draft) => setBookingDraft(draft)}
          onExploreTours={handleExploreTours}
        />
        <StatementSection />
        <AboutStatsSection />
        <DestinationsSection onSelectDestination={handleSelectDestination} />
        <TrustPillars />
        <PackagesSection
          onViewPackage={(pkg) => setSelectedPackage(pkg)}
          onBookPackage={handleBookPackage}
          activeDestinationFilter={activeDestinationFilter}
          onClearDestinationFilter={() => setActiveDestinationFilter(null)}
        />
        <TestimonialsContactSection />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <PackageModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onBook={handleBookPackage}
      />

      <BookingModal
        bookingDraft={bookingDraft}
        onClose={() => setBookingDraft(null)}
        onConfirmBooking={handleConfirmBooking}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        user={user}
        onSignIn={(profile) => setUser(profile)}
        onSignOut={() => setUser(null)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
