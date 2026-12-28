import { useEffect, useState } from 'react';
import { BedDouble } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { RoomCard } from '../components/RoomCard';
import { RoomModal } from '../components/RoomModal';
import { api } from '../lib/api';
import { Room } from '../types';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

export default function Accommodation() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Room | null>(null);

  useEffect(() => {
    let mounted = true;
    api.get('/rooms')
      .then(({ data }) => {
        if (mounted) setRooms(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (mounted) setRooms([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  return (
    <>
      <Seo
        title="Accommodation"
        description="Browse Freedom Palace rooms — comfort, quality, and professional guest service in Adjumani."
      />

      {/* HERO with bedroom background */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <img
          src="/images/room-1.jpg"
          alt="Freedom Palace bedroom"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[kenburns_18s_ease-in-out_infinite_alternate]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/60 to-navy/80" />

        <div className="relative text-center px-4 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Stay With Us</p>
          <h1 className="font-serif text-5xl md:text-6xl text-warmwhite leading-tight">
            Accommodation
          </h1>
          <div className="w-16 h-px bg-gold mx-auto my-6" />
          <p className="text-warmwhite/85 text-lg leading-relaxed">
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

        {!loading && rooms.length === 0 && (
          <div className="text-center py-12 bg-white border border-softgrey">
            <BedDouble size={40} className="mx-auto text-gold" />
            <h3 className="mt-4 font-serif text-2xl text-navy">Rooms Coming Soon</h3>
            <p className="mt-3 text-charcoal/70 max-w-md mx-auto">
              Our room listings are being finalized. In the meantime, contact us directly to check availability and book a room.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(whatsappMessages.bookRoom())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Book via WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`}
                className="btn-outline"
              >
                Call {siteConfig.phonePrimary}
              </a>
            </div>
          </div>
        )}

        {!loading && rooms.length > 0 && (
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