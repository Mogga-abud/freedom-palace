import { useEffect, useState } from 'react';
import { BedDouble } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { RoomCard } from '../components/RoomCard';
import { RoomModal } from '../components/RoomModal';
import { api } from '../lib/api';
import { Room } from '../types';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

export default function Accommodation() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<Room | null>(null);

  useEffect(() => {
    let mounted = true;
    api.get('/rooms')
      .then(({ data }) => { if (mounted) setRooms(data); })
      .catch(() => { if (mounted) setError('Unable to load rooms right now. Please try again shortly.'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  return (
    <>
      <Seo
        title="Accommodation"
        description="Browse Freedom Palace rooms — comfort, quality, and professional guest service."
      />

      <section className="bg-navy text-warmwhite py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Stay With Us</p>
          <h1 className="font-serif text-4xl md:text-5xl text-warmwhite">Accommodation</h1>
          <p className="mt-6 text-warmwhite/80 leading-relaxed">
            Comfortable rooms, modern facilities, and a relaxing environment — with professional guest service from
            check-in to check-out.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Rooms"
          title="Find Your Room"
          description="Browse room categories and request a booking. Availability is confirmed by our team before finalization."
        />

        {loading && (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white border border-softgrey h-96 animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-charcoal/70">{error}</p>
            <a
              href={whatsappLink(whatsappMessages.bookRoom())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-6 inline-flex"
            >
              Enquire via WhatsApp
            </a>
          </div>
        )}

        {!loading && !error && rooms.length === 0 && (
          <div className="text-center py-12">
            <BedDouble size={40} className="mx-auto text-gold" />
            <p className="mt-4 text-charcoal/70">
              Room details are being updated. Please check back shortly or contact us directly.
            </p>
            <a
              href={whatsappLink(whatsappMessages.bookRoom())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-6 inline-flex"
            >
              Book via WhatsApp
            </a>
          </div>
        )}

        {!loading && !error && rooms.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} onOpen={setActive} />
            ))}
          </div>
        )}

        <div className="text-center mt-16 p-8 bg-softgrey/50 border border-softgrey">
          <p className="text-charcoal/70">Prefer to book through WhatsApp?</p>
          <a
            href={whatsappLink(whatsappMessages.bookRoom())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-4 inline-flex"
          >
            Book a Room on WhatsApp
          </a>
        </div>
      </section>

      <RoomModal room={active} onClose={() => setActive(null)} />
    </>
  );
}