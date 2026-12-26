import { Music, Clock, Wine } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

const BEVERAGE_CATEGORIES = [
  { title: 'Cocktails', blurb: 'Signature and classic cocktails prepared at the bar.' },
  { title: 'Beers', blurb: 'A selection of local and international beers.' },
  { title: 'Wines', blurb: 'Red, white, and sparkling wines by the glass or bottle.' },
  { title: 'Spirits', blurb: 'A curated shelf of spirits, served neat or mixed.' },
  { title: 'Soft Drinks', blurb: 'Juices, sodas, and non-alcoholic options.' },
  { title: 'Hot Drinks', blurb: 'Coffee, tea, and warm after-dinner classics.' }
];

const GALLERY = [
  { src: '/images/bar-shelves.jpg', alt: 'Bar shelves', fallback: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80' },
  { src: '/images/cocktail-1.jpg', alt: 'Cocktail', fallback: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80' },
  { src: '/images/beer-1.jpg', alt: 'Beer glass', fallback: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80' },
  { src: '/images/cocktail-2.jpg', alt: 'Berry cocktail', fallback: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80' }
];

export default function Bar() {
  return (
    <>
      <Seo
        title="Bar"
        description="Freedom Palace bar - refreshing beverages, a relaxing atmosphere, and social entertainment in Adjumani."
      />

      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center">
        <img
          src="/images/bar-shelves.jpg"
          alt="Bar"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative text-center px-4">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Bar & Entertainment</p>
          <h1 className="font-serif text-4xl md:text-5xl text-warmwhite">The Bar</h1>
          <p className="mt-6 max-w-2xl mx-auto text-warmwhite/85">
            Refreshing beverages, a relaxing atmosphere, social entertainment, and excellent customer service.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading eyebrow="Beverages" title="Something for Everyone" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BEVERAGE_CATEGORIES.map((b) => (
            <div key={b.title} className="bg-white p-6 border border-softgrey">
              <Wine size={22} className="text-gold" />
              <h3 className="mt-4 font-serif text-xl text-navy">{b.title}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{b.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-softgrey/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Gallery" title="Bar Atmosphere" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY.map((g, i) => (
              <div key={i} className="aspect-square overflow-hidden bg-softgrey">
                <img
                  src={g.src}
                  alt={g.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = g.fallback;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <Music size={28} className="text-gold" />
          <h2 className="mt-4 font-serif text-3xl text-navy">Entertainment</h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            Entertainment details are being updated. For scheduled events, live music, or private bookings,
            please contact us directly.
          </p>
        </div>
        <div>
          <Clock size={28} className="text-gold" />
          <h2 className="mt-4 font-serif text-3xl text-navy">Operating Hours</h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            Bar hours: {siteConfig.openingHours.bar !== 'PLACEHOLDER_BAR_HOURS' ? siteConfig.openingHours.bar : 'To be confirmed'}
          </p>
          <p className="mt-2 text-charcoal/60 text-sm">
            Hours are subject to change - please confirm when making enquiries.
          </p>
        </div>
      </section>

      <section className="bg-navy text-warmwhite py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl text-warmwhite">Reserve or Enquire</h2>
          <p className="mt-4 text-warmwhite/75">
            Contact the bar directly for table bookings, group events, or general enquiries.
          </p>
          <a
            href={whatsappLink(whatsappMessages.bar)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-6 inline-flex"
          >
            Contact the Bar on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}