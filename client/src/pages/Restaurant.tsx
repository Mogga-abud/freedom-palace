import { useEffect, useMemo, useState } from 'react';
import { UtensilsCrossed, Phone, MessageCircle } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { ReservationForm } from '../components/ReservationForm';
import { api } from '../lib/api';
import { menuFallback, GroupedMenuItem } from '../data/menuFallback';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Drinks'];

export default function Restaurant() {
  const [items, setItems] = useState<GroupedMenuItem[]>(menuFallback);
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

  const visible = useMemo(
    () => items.filter((i) => i.category === category),
    [items, category]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, GroupedMenuItem[]>();
    visible.forEach((item) => {
      const g = item.group || 'Menu';
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(item);
    });
    return Array.from(map.entries());
  }, [visible]);

  const tabsToShow = CATEGORIES.filter((c) =>
    items.some((i) => i.category === c)
  );

  return (
    <>
      <Seo
        title="Restaurant"
        description="Freedom Palace restaurant — local and international dishes, snacks, and refreshments in Adjumani. Open 24 hours."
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
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-4">
            Dining at Freedom Palace
          </p>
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
          className="absolute inset-0 bg-cover bg-center opacity-[0.05]"
          style={{ backgroundImage: "url('/images/chicken-1.jpg')" }}
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headingRef} className={`reveal-3d ${headingVisible ? 'show' : ''}`}>
            <SectionHeading
              eyebrow="Our Menu"
              title="Explore Our Menu"
              description="Prices in UGX. Menu is subject to availability. Open 24 hours."
            />
          </div>

          {/* Category tabs */}
          {tabsToShow.length > 0 && (
            <div ref={tabsRef} className="flex flex-wrap justify-center gap-2 mb-14">
              {tabsToShow.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`tab-3d ${tabsVisible ? 'show' : ''} reveal-d${(i % 6) + 1} px-6 py-2.5 text-xs uppercase tracking-[0.2em] border transition-all duration-300 ${
                    category === c
                      ? 'bg-navy text-warmwhite border-navy shadow-md'
                      : 'bg-white text-navy border-softgrey hover:border-gold'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-20 bg-softgrey animate-pulse" />
              ))}
            </div>
          )}

          {!loading && visible.length === 0 && (
            <div className="text-center py-16">
              <UtensilsCrossed size={40} className="mx-auto text-gold" />
              <p className="mt-4 text-charcoal/70">
                No items listed under {category} yet. Please check back shortly.
              </p>
            </div>
          )}

          {!loading && visible.length > 0 && (
            <div className="space-y-16">
              {grouped.map(([groupName, groupItems]) => (
                <MenuGroup key={groupName} title={groupName} items={groupItems} />
              ))}
            </div>
          )}

          {source === 'fallback' && (
            <p className="text-center text-xs text-charcoal/50 mt-10">
              Menu shown from saved data. Live menu integration is pending.
            </p>
          )}

          {/* Order via WhatsApp CTA */}
          <div className="mt-16 bg-navy text-warmwhite p-8 md:p-10 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
              Hungry?
            </p>
            <h3 className="font-serif text-3xl text-warmwhite">
              Order or Reserve via WhatsApp
            </h3>
            <p className="mt-3 text-warmwhite/75 max-w-xl mx-auto">
              Send us your order or table reservation directly on WhatsApp — we are open 24 hours.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(whatsappMessages.reserveTable)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`}
                className="btn-outline !text-warmwhite !border-warmwhite hover:!bg-warmwhite hover:!text-navy"
              >
                <Phone size={16} /> Call {siteConfig.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RESERVATIONS */}
      <section className="bg-softgrey/60 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Reservations"
            title="Reserve a Table"
            description="Open 24 hours. Reserve by form — or send your reservation directly on WhatsApp."
          />
          <div className="bg-white border border-softgrey p-8">
            <ReservationForm />
            <div className="mt-6 pt-6 border-t border-softgrey text-center">
              <p className="text-sm text-charcoal/70 mb-3">Prefer WhatsApp directly?</p>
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

/* ---------- Menu group (e.g. "Main Dishes", "Beers", "Whiskeys") ---------- */
function MenuGroup({ title, items }: { title: string; items: GroupedMenuItem[] }) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-3d ${visible ? 'show' : ''}`}
    >
      <div className="flex items-center gap-4 mb-6">
        <h3 className="font-serif text-2xl md:text-3xl text-navy tracking-wide">
          {title}
        </h3>
        <div className="flex-1 h-px bg-gold/40" />
      </div>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
        {items.map((item) => (
          <MenuRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

/* ---------- One menu line with dotted price leader ---------- */
function MenuRow({ item }: { item: GroupedMenuItem }) {
  return (
    <div className="group">
      <div className="flex items-baseline gap-3">
        <h4 className="font-serif text-lg text-navy group-hover:text-gold transition-colors">
          {item.name}
        </h4>
        <span
          className="flex-1 border-b border-dotted border-charcoal/25 translate-y-[-4px]"
          aria-hidden="true"
        />
        <span className="font-serif text-lg text-gold whitespace-nowrap">
          {item.price != null ? `UGX ${item.price.toLocaleString()}` : '—'}
        </span>
      </div>
      {item.description && (
        <p className="mt-0.5 text-xs text-charcoal/60 italic">
          {item.description}
        </p>
      )}
    </div>
  );
}