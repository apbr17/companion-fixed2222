import { Calendar, Clock, MapPin, Ticket, User, CreditCard, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Event, Companion } from '@/data/mockData';
import { useState } from 'react';

interface BookingSummaryProps {
  event: Event;
  ticketCount: number;
  selectedSeats: string[];
  companion: Companion | null;
  companionEnabled: boolean;
  totalPrice: number;
  onBack: () => void;
  onConfirm: () => void;
}

export const BookingSummary = ({
  event,
  ticketCount,
  selectedSeats,
  companion,
  companionEnabled,
  totalPrice,
  onBack,
  onConfirm,
}: BookingSummaryProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleConfirm = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      setIsConfirmed(true);
      onConfirm();
    }, 2000);
  };

  if (isConfirmed) {
    return (
      <div className="animate-scale-in text-center py-12">
        <div className="w-20 h-20 gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-primary-foreground" />
        </div>
        <h2 className="font-display text-3xl font-bold text-foreground mb-4">
          Booking Confirmed!
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Your tickets have been booked successfully. You will receive a confirmation email shortly.
        </p>
        <div className="bg-muted rounded-2xl p-6 max-w-md mx-auto mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground">Booking ID</span>
            <span className="font-mono font-semibold text-foreground">
              CPN{Math.random().toString(36).substr(2, 8).toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Seats</span>
            <span className="font-semibold text-foreground">
              {selectedSeats.join(', ')}
            </span>
          </div>
        </div>
        <Button variant="hero" size="lg" onClick={() => window.location.reload()}>
          Browse More Events
        </Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">
        Booking Summary
      </h2>

      {/* Event Details */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
        <div className="flex gap-4 p-4">
          <img
            src={event.image}
            alt={event.title}
            className="w-24 h-32 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {event.title}
            </h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                {new Date(event.date).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                {event.time}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                {event.venue}, {event.city}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Details */}
      <div className="bg-muted rounded-2xl p-4 mb-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Ticket className="w-5 h-5 text-primary" />
          Ticket Details
        </h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Number of Tickets</span>
            <span className="font-medium text-foreground">{ticketCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Selected Seats</span>
            <span className="font-medium text-foreground">
              {selectedSeats.join(', ')}
            </span>
          </div>
        </div>
      </div>

      {/* Companion Details */}
      {companionEnabled && companion && (
        <div className="bg-muted rounded-2xl p-4 mb-6">
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Your Companion
          </h4>
          <div className="flex items-center gap-4">
            <img
              src={companion.avatar}
              alt={companion.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-medium text-foreground">{companion.name}</p>
              <p className="text-sm text-muted-foreground">
                {companion.age} years • {companion.interests.slice(0, 2).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Price Breakdown */}
      <div className="bg-card border border-border rounded-2xl p-4 mb-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          Price Breakdown
        </h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Ticket Price</span>
            <span className="text-foreground">₹{totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Convenience Fee</span>
            <span className="text-foreground">₹{Math.round(totalPrice * 0.05).toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="font-semibold text-foreground">Total Amount</span>
            <span className="text-xl font-bold text-primary">
              ₹{Math.round(totalPrice * 1.05).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button variant="outline" size="lg" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button
          variant="hero"
          size="lg"
          className="flex-1"
          onClick={handleConfirm}
          disabled={isConfirming}
        >
          {isConfirming ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            'Confirm Booking'
          )}
        </Button>
      </div>
    </div>
  );
};
