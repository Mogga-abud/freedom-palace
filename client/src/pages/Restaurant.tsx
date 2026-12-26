import { useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { ReservationForm } from '../components/ReservationForm';
import { api } from '../lib/api';
import { MenuItem } from '../types';
import { menuFallback } from '../data/menuFallback';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Drinks'];

export default function Restaurant() {
  const [items, setItems] = useState<MenuItem[]>(menuFallback);
  const [source, setSource] = useState<'fallback' | 'api'>('fallback');
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('Lunch');

  const [headingRef, headingVisible] = useReveal<HTMLDivElement>();
  const [tabsRef, tabsVisible] = useReveal<HTMLDivElement>();

  useEffect(() => {
    let mounted = true;
    api.get('/menu')
      .then(({ data }) => {
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
          setSource('api');
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const visible = items.filter((i) => i.category === category);
  const tabsToShow = CATEGORIES.filter((c) => items.some((i) => i.category === c));

  return (
    <>
      <Seo
        title="Restaurant"
        description="Freedom Palace restaurant — local and international dishes, snacks, and refreshments in Adjumani."
      />

      {/* HERO */}
      <section className="relative h-[65vh] min-h-[480px] flex items-center justify-center overflow-hidden">
        <img
          src="/images/food-hero.jpg"
          alt="Grilled meat platter"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[kenburns_18s_ease-in-out_infinite_alternate]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/60 to-navy/80" />

        <div className="relative text-center px-4 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Dining at Freedom Palace</p>
          <h1 className="font-serif text-5xl md:text-6xl text-warmwhite leading-tight">
            Our Restaurant
          </h1>
          <div className="w-16 h-px bg-gold mx-auto my-6" />
          <p className="text-warmwhite/85 text-lg leading-relaxed">
            Delicious meals, a quality dining experience, and a welcoming atmosphere with professional service.
          </p>
        </div>
      </section>

      {/* MENU */}
      <section className="relative py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.06]"
          style={{ backgroundImage: "url('/images/chicken-1.jpg')" }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headingRef} className={`reveal-3d ${headingVisible ? 'show' : ''}`}>
            <SectionHeading
              eyebrow="Menu"
              title="Explore Our Menu"
              description="Prices in UGX. Menu is subject to availability."
            />
          </div>

          {tabsToShow.length > 0 && (
            <div
              ref={tabsRef}
              className="flex flex-wrap justify-center gap-2 mb-10"
            >
              {tabsToShow.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`tab-3d ${tabsVisible ? 'show' : ''} reveal-d${(i % 6) + 1} px-5 py-2 text-xs uppercase tracking-wider border transition-colors ${
                    category === c
                      ? 'bg-navy text-warmwhite border-navy'
                      : 'bg-white text-navy border-softgrey hover:border-gold'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-24 bg-softgrey animate-pulse" />
              ))}
            </div>
          )}

          {!loading && visible.length === 0 && (
            <div className="text-center py-12">
              <UtensilsCrossed size={40} className="mx-auto text-gold" />
              <p className="mt-4 text-charcoal/70">
                No items listed under {category} yet. Please check back shortly.
              </p>
            </div>
          )}

          {!loading && visible.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {visible.map((item, idx) => (
                <MenuRow key={item.id} item={item} index={idx} />
              ))}
            </div>
          )}

          {source === 'fallback' && (
            <p className="text-center text-xs text-charcoal/50 mt-8">
              Menu shown from saved data. Live menu integration is pending.
            </p>
          )}
        </div>
      </section>

      {/* RESERVATIONS */}
      <section className="bg-softgrey/60 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Reservations"
            title="Reserve a Table"
            description="Reserve by form or WhatsApp. Opening hours to be confirmed."
          />
          <div className="bg-white border border-softgrey p-8">
            <ReservationForm />
            <div className="mt-6 pt-6 border-t border-softgrey text-center">
              <p className="text-sm text-charcoal/70 mb-3">Prefer WhatsApp?</p>
              <a
                href={whatsappLink(whatsappMessages.reserveTable)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Reserve via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** One menu card that reveals itself in 3D when scrolled into view */
function MenuRow({ item, index }: { item: MenuItem; index: number }) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  const delayClass = `reveal-d${(index % 6) + 1}`;

  return (
    <div
      ref={ref}
      className={`reveal-3d ${visible ? 'show' : ''} ${delayClass} bg-white/95 backdrop-blur-sm border border-softgrey p-6 flex justify-between gap-4 shadow-sm hover:shadow-[0_18px_40px_-18px_rgba(16,28,44,0.35)] hover:-translate-y-0.5 transition-shadow`}
    >
      <div className="flex-1">
        <h3 className="font-serif text-xl text-navy">{item.name}</h3>
        <p className="mt-1 text-sm text-charcoal/70">{item.description}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="font-serif text-lg text-gold">
          {item.price != null ? `UGX ${item.price.toLocaleString()}` : '—'}
        </p>
      </div>
    </div>
  );
}