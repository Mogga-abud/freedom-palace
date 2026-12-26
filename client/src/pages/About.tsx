import { Compass, Eye, Heart, ShieldCheck } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Freedom Palace — our story, mission, values, and commitment to guest satisfaction."
      />

      <section className="bg-navy text-warmwhite py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Our Story</p>
          <h1 className="font-serif text-4xl md:text-5xl text-warmwhite">About Freedom Palace</h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="prose prose-neutral max-w-none">
          <p className="text-charcoal/80 leading-relaxed text-lg">
            Freedom Palace is a hospitality destination offering accommodation, a restaurant, and a bar —
            all under one roof. Our focus is on comfortable stays, quality food and beverages, and warm,
            professional service for every guest.
          </p>
          <p className="mt-6 text-charcoal/70 leading-relaxed">
            <em>
              PLACEHOLDER — The detailed story of Freedom Palace (founding year, milestones, key people) has not
              yet been provided. Replace this paragraph with verified information.
            </em>
          </p>
        </div>
      </section>

      <section className="bg-softgrey/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What Guides Us" title="Mission, Vision, and Values" />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 border border-softgrey">
              <Compass size={28} className="text-gold" />
              <h3 className="mt-4 font-serif text-2xl text-navy">Our Mission</h3>
              <p className="mt-3 text-charcoal/70 leading-relaxed">
                To provide guests with comfortable accommodation, quality food and beverages, and a welcoming
                experience they will want to return to.
              </p>
            </div>
            <div className="bg-white p-8 border border-softgrey">
              <Eye size={28} className="text-gold" />
              <h3 className="mt-4 font-serif text-2xl text-navy">Our Vision</h3>
              <p className="mt-3 text-charcoal/70 leading-relaxed">
                To be a trusted hospitality destination known for comfort, quality, and genuine service.
              </p>
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: 'Hospitality', text: 'We treat every guest with warmth and attention.' },
              { icon: ShieldCheck, title: 'Integrity', text: 'We are honest and transparent in everything we do.' },
              { icon: Compass, title: 'Excellence', text: 'We take pride in the quality of our service.' }
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white p-6 border border-softgrey">
                <Icon size={22} className="text-gold" />
                <h4 className="mt-3 font-serif text-xl text-navy">{title}</h4>
                <p className="mt-2 text-sm text-charcoal/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <SectionHeading
          eyebrow="Our Commitment"
          title="Customer Satisfaction"
          description="Every part of Freedom Palace — the rooms, the kitchen, the bar — is oriented around one goal: to make guests feel welcome and looked after. If anything falls short, we want to hear about it so we can do better."
        />
      </section>
    </>
  );
}