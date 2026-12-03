import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DefenceCoverage } from './components/DefenceCoverage';
import { BookingForm } from './components/BookingForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatbotWidget } from './components/ChatbotWidget';
import { MyBookingsModal } from './components/MyBookingsModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { BookingRecord, ServiceId } from './types';
import { bookingStorage } from './services/bookingStorage';
import { FAQSection } from './components/FAQSection';
import { ThankYouPage } from './pages/ThankYouPage';
import { navigate, useLocation } from './router';

const PAGE_TITLES: Record<string, string> = {
  '/': 'MaidConnect — Best Trusted HouseHelp Services in Karachi',
  '/services': 'Services — MaidConnect',
  '/how-it-works': 'How It Works — MaidConnect',
  '/why-choose-us': 'Why Choose Us — MaidConnect',
  '/coverage': 'Area Coverage — MaidConnect',
  '/faqs': 'FAQs — MaidConnect',
  '/contact': 'Contact — MaidConnect',
  '/book': 'Book a Service — MaidConnect',
  '/thank-you': 'Thank You — MaidConnect',
};

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('all-rounder');
  const [selectedPhase, setSelectedPhase] = useState<string>('DHA Phase 5');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  // Load existing bookings from local storage
  useEffect(() => {
    const list = bookingStorage.getAll();
    setBookings(list);
  }, []);

  const { pathname, search } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/'];
  }, [pathname]);

  const scrollToBooking = () => navigate('/book');

  const scrollToServices = () => navigate('/services');

  const handleSelectServiceFromCard = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  const handleBookInPhase = (phase: string) => {
    setSelectedPhase(phase);
    scrollToBooking();
  };

  const handleBookingCreated = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const renderPage = () => {
    switch (pathname) {
      case '/':
        return <Hero onBookClick={scrollToBooking} onExploreClick={scrollToServices} />;
      case '/services':
        return (
          <ServicesSection
            onSelectService={handleSelectServiceFromCard}
            onBookClick={scrollToBooking}
          />
        );
      case '/how-it-works':
        return <HowItWorks />;
      case '/why-choose-us':
        return <WhyChooseUs onBookClick={scrollToBooking} />;
      case '/coverage':
        return <DefenceCoverage onBookInPhase={handleBookInPhase} />;
      case '/faqs':
        return <FAQSection />;
      case '/contact':
        return <ContactSection />;
      case '/book':
        return (
          <BookingForm
            initialServiceId={selectedServiceId}
            initialPhase={selectedPhase}
            onBookingCreated={handleBookingCreated}
            onSubmitted={(record) =>
              navigate(`/thank-you?ref=${encodeURIComponent(record.id)}`)
            }
          />
        );
      case '/thank-you':
        return <ThankYouPage bookingId={new URLSearchParams(search).get('ref')} />;
      default:
        return (
          <section className="py-24 text-center px-4">
            <h1 className="text-3xl font-semibold text-white mb-3">Page not found</h1>
            <p className="text-sm text-slate-400 mb-6">The page you are looking for does not exist.</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-full"
            >
              Back to Home
            </button>
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#070B12] text-[#F5F5F7] flex flex-col selection:bg-amber-400 selection:text-black font-[-apple-system,BlinkMacSystemFont,'Inter','Plus_Jakarta_Sans',sans-serif] pb-16 md:pb-0">
      {/* Top Navbar */}
      <Navbar
        onBookClick={scrollToBooking}
        onViewRequestsClick={() => setIsMyBookingsOpen(true)}
        bookingCount={bookings.length}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer
        onSelectService={handleSelectServiceFromCard}
        onBookClick={scrollToBooking}
      />

      {/* Floating AI Customer Support Assistant */}
      <ChatbotWidget
        onSelectService={handleSelectServiceFromCard}
        onOpenBooking={scrollToBooking}
      />

      {/* Customer Bookings Modal Drawer */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
      />

      {/* Mobile Sticky Quick CTA Bar */}
      <MobileStickyBar onBookClick={scrollToBooking} />
    </div>
  );
}
