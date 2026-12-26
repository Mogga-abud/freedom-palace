import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../config/siteConfig';
import { api } from '../lib/api';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName.trim() || !form.message.trim()) {
      setStatus('error');
      setMsg('Please fill in your name and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus('error');
      setMsg('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    setMsg('');
    try {
      await api.post('/enquiries', form);
      setStatus('success');
      setMsg('Thank you — your message has been received. We will respond as soon as possible.');
      setForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setMsg(err?.response?.data?.error || 'Could not send message. Please try again.');
    }
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Freedom Palace — phone, WhatsApp, email, and location."
      />

      <section className="bg-navy text-warmwhite py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl text-warmwhite">Contact Us</h1>
          <p className="mt-6 text-warmwhite/80">
            We are here to help with reservations, enquiries, and anything else you need.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <SectionHeading eyebrow="Details" title="Reach Us" align="left" />

          <div className="flex gap-3">
            <MapPin size={22} className="text-gold shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase tracking-wider text-charcoal/60">Address</p>
              <p className="text-charcoal/80">{siteConfig.address}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Phone size={22} className="text-gold shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase tracking-wider text-charcoal/60">Phone</p>
              <a href={`tel:${siteConfig.phone}`} className="text-charcoal/80 hover:text-gold">{siteConfig.phone}</a>
            </div>
          </div>
          <div className="flex gap-3">
            <MessageCircle size={22} className="text-gold shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase tracking-wider text-charcoal/60">WhatsApp</p>
              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/80 hover:text-gold"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Mail size={22} className="text-gold shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase tracking-wider text-charcoal/60">Email</p>
              <a href={`mailto:${siteConfig.email}`} className="text-charcoal/80 hover:text-gold">{siteConfig.email}</a>
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-sm uppercase tracking-wider text-navy mb-3">Opening Hours</h3>
            <div className="space-y-1 text-sm text-charcoal/70">
              <p><span className="text-charcoal/60">Reception:</span> {siteConfig.openingHours.reception}</p>
              <p><span className="text-charcoal/60">Restaurant:</span> {siteConfig.openingHours.restaurant}</p>
              <p><span className="text-charcoal/60">Bar:</span> {siteConfig.openingHours.bar}</p>
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-sm uppercase tracking-wider text-navy mb-3">Follow</h3>
            <div className="flex gap-4 text-navy">
              <a href={siteConfig.social.instagram} className="hover:text-gold" aria-label="Instagram"><Instagram size={20} /></a>
              <a href={siteConfig.social.facebook} className="hover:text-gold" aria-label="Facebook"><Facebook size={20} /></a>
              <a href={siteConfig.social.twitter} className="hover:text-gold" aria-label="Twitter"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Message" title="Send an Enquiry" align="left" />

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
                className="input"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="input"
                />
              </div>
              <div>
                <label className="label">Phone (optional)</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="label">Subject</label>
              <input
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                required
                className="input"
              />
            </div>

            {status === 'error' && <p className="text-sm text-red-600">{msg}</p>}
            {status === 'success' && (
              <p className="text-sm text-green-700 bg-green-50 border border-green-200 p-3">{msg}</p>
            )}

            <button type="submit" disabled={status === 'loading'} className="btn-gold w-full disabled:opacity-60">
              {status === 'loading' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="aspect-[16/8] bg-softgrey border border-softgrey flex items-center justify-center text-center p-8">
          <div>
            <MapPin size={36} className="mx-auto text-gold" />
            <p className="mt-4 text-charcoal/70 text-sm">
              Google Maps embed goes here.
            </p>
            <p className="text-charcoal/50 text-xs mt-1">
              Replace <code>PLACEHOLDER_GOOGLE_MAPS_EMBED_URL</code> in <code>siteConfig.ts</code> with a real embed URL.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}