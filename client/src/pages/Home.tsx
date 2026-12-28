import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, UtensilsCrossed, Wine, MapPin, Phone, Clock, Star, Coffee, MessageCircle } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { RoomCard } from '../components/RoomCard';
import { RoomModal } from '../components/RoomModal';
import { api } from '../lib/api';
import { Room } from '../types';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

const SERVICES = [
  { icon: BedDouble, title: 'Accommodation', blurb: 'Comfortable rooms, modern facilities, and a relaxing environment with professional guest services.', to: '/accommodation' },
  { icon: UtensilsCrossed, title: 'Restaurant', blurb: 'Delicious meals, a quality dining experience, and a welcoming atmosphere with professional service.', to: '/restaurant' },
  { icon: Wine, title: 'Bar', blurb: 'Refreshing beverages, a relaxing atmosphere, social entertainment, and excellent customer service.', to: '/bar' }
];

const WHY = [
  { icon: BedDouble, label: 'Comfortable accommodation' },
  { icon: UtensilsCrossed, label: 'Quality food and beverages' },
  { icon: Star, label: 'Welcoming hospitality' },
  { icon: Clock, label: 'Open 24 hours' },
  { icon: Coffee, label: 'Professional service' }
];

const EXPERIENCE_HIGHLIGHTS = [
  {
    title: 'Dining & Restaurant',
    text: 'Local and international dishes, fresh juices, and refreshing drinks prepared with care.',
    icon: UtensilsCrossed
  },
  {
    title: 'Bar & Lounge',
    text: 'Relaxed atmosphere, cold beers, wines, spirits, and social entertainment.',
    icon: Wine
  },
  {
    title: 'Accommodation',
    text: 'Comfortable rooms with modern facilities and 24-hour guest support.',
    icon: BedDouble
  }
];

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [active, setActive] = useState<Room | null>(null);

  useEffect(() => {
    api.get('/rooms')
      .then(({ data }) => setRooms(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch(() => setRooms([]));
  }, []);

  return (
    <>
      <Seo
        title="Premium Hotel & Hospitality"
        description="Freedom Palace - comfortable accommodation, quality dining, and a welcoming bar experience in Adjumani. Open 24 hours."
      />

      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center text-center">
        <img
          src="/images/menu-cover.jpg"
          alt="Freedom Palace"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="relative max-w-3xl px-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">Food • Drinks • Accommodation</p>
          <h1 className="font-serif text-5xl md:text-6xl text-warmwhite leading-tight">
            Experience Comfort.<br />Discover Exceptional Hospitality.
          </h1>
          <p className="mt-6 text-warmwhite/85 text-lg leading-relaxed">
            Comfortable accommodation, quality dining, and a welcoming bar — all at Freedom Palace, open 24 hours.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/accommodation" className="btn-gold">Explore Our Rooms</Link>
            <Link to="/restaurant" className="btn-outline !text-warmwhite !border-warmwhite hover:!bg-warmwhite hover:!text-navy">
              Reserve a Table
            </Link>
            <a href={whatsappLink(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="btn-outline !text-warmwhite !border-warmwhite hover:!bg-warmwhite hover:!text-navy">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-24 text-center">
        <SectionHeading
          eyebrow="Welcome"
          title="A Welcoming Hospitality Destination"
          description="Freedom Palace brings together comfortable accommodation, quality dining, and a relaxed bar atmosphere under one roof. Every detail is designed around our guests."
        />
      </section>

      <section className="bg-softgrey/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Services" title="Three Ways to Enjoy Freedom Palace" />
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-white p-8 border border-softgrey hover:shadow-soft transition-shadow">
                  <div className="w-14 h-14 flex items-center justify-center bg-navy text-gold mb-6">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-serif text-2xl text-navy">{s.title}</h3>
                  <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">{s.blurb}</p>
                  <Link to={s.to} className="inline-block mt-6 text-sm uppercase tracking-wider text-gold hover:text-navy">
                    Discover
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Stay"
            title="Featured Rooms"
            description="A glimpse of the comfort awaiting you. Book direct or via WhatsApp."
          />
          {rooms.length === 0 ? (
            <p className="text-center text-charcoal/60 text-sm">
              Room information is being prepared. Please check back shortly.
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} onOpen={setActive} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link to="/accommodation" className="btn-outline">View All Rooms</Link>
          </div>
        </div>
      </section>

      <section className="bg-navy text-warmwhite py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="/images/food-hero.jpg"
              alt="Grilled meat platter"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80';
              }}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Dining</p>
            <h2 className="font-serif text-4xl text-warmwhite">A Restaurant Worth Visiting</h2>
            <p className="mt-6 text-warmwhite/75 leading-relaxed">
              From breakfast to dinner, our kitchen serves local and international dishes crafted with care.
              Reserve a table for two or gather with friends.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/restaurant" className="btn-gold">View Menu</Link>
              <a href={whatsappLink(whatsappMessages.reserveTable)} target="_blank" rel="noopener noreferrer" className="btn-outline !text-warmwhite !border-warmwhite hover:!bg-warmwhite hover:!text-navy">
                Reserve via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Bar & Entertainment</p>
            <h2 className="font-serif text-4xl text-navy">Unwind at the Bar</h2>
            <p className="mt-6 text-charcoal/70 leading-relaxed">
              Refreshing beverages, a relaxed atmosphere, and social entertainment. Whether it is an after-work drink
              or a weekend evening, the bar is your place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/bar" className="btn-primary">Explore the Bar</Link>
              <a href={whatsappLink(whatsappMessages.bar)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Contact the Bar
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden order-1 md:order-2">
            <img
              src="/images/bar-shelves.jpg"
              alt="Bar shelves"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80';
              }}
            />
          </div>
        </div>
      </section>

      <section className="bg-softgrey/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Freedom Palace" title="What Sets Us Apart" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {WHY.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.label} className="text-center p-6 bg-white border border-softgrey">
                  <Icon size={28} className="mx-auto text-gold" />
                  <p className="mt-4 text-sm text-charcoal/80">{w.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GUEST EXPERIENCES — honest, no fake reviews */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guest Experiences"
            title="What Guests Enjoy at Freedom Palace"
            description="Real highlights of our hospitality — and we welcome your feedback."
          />
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {EXPERIENCE_HIGHLIGHTS.map((exp) => {
              const Icon = exp.icon;
              return (
                <div key={exp.title} className="bg-white p-8 border border-softgrey">
                  <Icon size={26} className="text-gold" />
                  <h3 className="mt-4 font-serif text-2xl text-navy">{exp.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{exp.text}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-softgrey p-8 text-center max-w-2xl mx-auto">
            <MessageCircle size={30} className="mx-auto text-gold" />
            <h3 className="mt-4 font-serif text-2xl text-navy">Share Your Experience</h3>
            <p className="mt-2 text-sm text-charcoal/70">
              Have you visited Freedom Palace? We would love to hear from you.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink('Hello Freedom Palace, I would like to share my experience.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Send Feedback on WhatsApp
              </a>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-warmwhite py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <MapPin size={24} className="mx-auto text-gold" />
            <p className="mt-3 text-sm text-warmwhite/70">{siteConfig.address}</p>
          </div>
          <div>
            <Phone size={24} className="mx-auto text-gold" />
            <p className="mt-3 text-sm text-warmwhite/70">{siteConfig.phone}</p>
          </div>
          <div>
            <Clock size={24} className="mx-auto text-gold" />
            <p className="mt-3 text-sm text-warmwhite/70">
              Open 24 hours
            </p>
          </div>
        </div>
      </section>

      <RoomModal room={active} onClose={() => setActive(null)} />
    </>
  );
}