import React from 'react';
import { CheckCircle2, Printer, MessageCircle, Home } from 'lucide-react';
import { BookingRecord } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { bookingStorage } from '../services/bookingStorage';
import { Link } from '../router';

interface ThankYouPageProps {
  bookingId: string | null;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ bookingId }) => {
  const booking: BookingRecord | undefined = bookingId
    ? bookingStorage.getById(bookingId)
    : undefined;
  const service = booking
    ? SERVICES_DATA.find((s) => s.id === booking.serviceId) || SERVICES_DATA[0]
    : undefined;

  return (
    <section className="py-16 lg:py-24 bg-[#070B12] relative">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center py-8">
        <div className="w-16 h-16 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2 block">
          Booking Received
        </span>
        <h1 className="font-apple-display text-3xl sm:text-4xl font-semibold text-white mb-4">
          Thank You{booking ? `, ${booking.fullName}` : ''}!
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-lg mx-auto">
          {booking ? (
            <>
              Your request has been received. Our coordination desk will verify helper availability and contact you on WhatsApp at{' '}
              <strong className="text-amber-400">{booking.phone}</strong>.
            </>
          ) : (
            <>Your request has been received. Our coordination desk will contact you on WhatsApp shortly.</>
          )}
        </p>

        {booking && service && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left mb-8 max-w-md mx-auto">
            <div className="flex justify-between items-center pb-3 border-b border-white/10 text-xs text-slate-400">
              <span>Booking Reference:</span>
              <span className="font-mono text-white font-bold">{booking.id}</span>
            </div>
            <div className="flex justify-between items-center py-2 text-xs">
              <span className="text-slate-400">Service:</span>
              <span className="text-white font-semibold">{service.name}</span>
            </div>
            <div className="flex justify-between items-center py-2 text-xs gap-4">
              <span className="text-slate-400 shrink-0">Date & Window:</span>
              <span className="text-white font-semibold text-right">
                {booking.preferredDate} · {booking.preferredTime}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 text-xs">
              <span className="text-slate-400">Location:</span>
              <span className="text-white font-semibold">{booking.dhaPhase}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-white/10 text-xs">
              <span className="text-slate-400">Payment:</span>
              <span className="text-amber-400 font-bold uppercase">
                {booking.paymentMethod === 'card' ? 'Debit / Credit Card' : booking.paymentMethod}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/book"
            className="px-6 py-2.5 text-xs font-semibold text-slate-950 bg-[#FEE36E] hover:bg-amber-300 rounded-full transition-all"
          >
            Book Another Service
          </Link>
          {booking && (
            <button
              type="button"
              onClick={() => window.print()}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-full transition-all flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>
          )}
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-full transition-all flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat on WhatsApp</span>
          </a>
          <Link
            to="/"
            className="px-6 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
