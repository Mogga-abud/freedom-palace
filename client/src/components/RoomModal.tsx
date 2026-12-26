import { useEffect, useState } from 'react';
import { X, Users, Bed, CheckCircle2 } from 'lucide-react';
import { Room } from '../types';
import { BookingForm } from './BookingForm';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

const FALLBACK_IMG = '/images/room-1.jpg';

export function RoomModal({ room, onClose }: { room: Room | null; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    setShowBooking(false);
  }, [room]);

  useEffect(() => {
    document.body.style.overflow = room ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [room]);

  if (!room) return null;

  const images = room.images.length ? room.images : [FALLBACK_IMG];

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-warmwhite max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-softgrey sticky top-0 bg-warmwhite z-10">
          <h3 className="font-serif text-2xl text-navy">{room.name}</h3>
          <button onClick={onClose} aria-label="Close" className="text-charcoal hover:text-gold">
            <X size={24} />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-5">
            <div className="aspect-[4/3] bg-softgrey overflow-hidden">
              <img src={images[activeImg]} alt={room.name} className="w-full h-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-16 shrink-0 overflow-hidden border-2 ${
                      i === activeImg ? 'border-gold' : 'border-transparent'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 space-y-5">
            <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
              <span className="bg-navy text-warmwhite px-3 py-1">{room.category}</span>
              <span
                className={`px-3 py-1 ${
                  room.available
                    ? 'bg-green-100 text-green-800'
                    : 'bg-charcoal text-warmwhite'
                }`}
              >
                {room.available ? 'Available' : 'Unavailable'}
              </span>
            </div>

            <p className="text-charcoal/80 leading-relaxed">{room.description}</p>

            <div className="flex items-center gap-6 text-sm text-charcoal/80">
              <span className="flex items-center gap-2">
                <Users size={16} /> Up to {room.capacity} guests
              </span>
              <span className="flex items-center gap-2">
                <Bed size={16} /> {room.bedConfig}
              </span>
            </div>

            {room.amenities.length > 0 && (
              <div>
                <h4 className="text-sm uppercase tracking-wider text-navy mb-2">Amenities</h4>
                <ul className="grid grid-cols-2 gap-2 text-sm text-charcoal/80">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-gold shrink-0" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-softgrey pt-4">
              <p className="text-[10px] uppercase tracking-wider text-charcoal/60">From</p>
              <p className="font-serif text-3xl text-navy">
                {room.priceFrom ? `₦${room.priceFrom.toLocaleString()}` : 'Price on request'}
                <span className="text-sm text-charcoal/60 font-sans"> / night</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                disabled={!room.available}
                onClick={() => setShowBooking(true)}
                className="btn-gold flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Request Booking
              </button>
              <a
                href={whatsappLink(whatsappMessages.bookRoom(room.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1"
              >
                Book via WhatsApp
              </a>
            </div>

            {showBooking && <BookingForm room={room} />}
          </div>
        </div>
      </div>
    </div>
  );
}