import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../config/siteConfig';
import { api } from '../lib/api';
import { whatsappLink, whatsappMessages } from '../lib/whatsapp';

function isRealUrl(url: string) {
  return !!url && !url.startsWith('PLACEHOLDER');
}

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const hasInstagram = isRealUrl(siteConfig.social.instagram);
  const hasFacebook = isRealUrl(siteConfig.social.facebook);
  const hasTwitter = isRealUrl(siteConfig.social.twitter);
  const hasAnySocial = hasInstagram || hasFacebook || hasTwitter;

  const hasMapEmbed = isRealUrl(siteConfig.mapEmbedUrl);

  // Google Maps search link from the verified address
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

  function sendViaWhatsApp() {
    const lines = [
      `Hello ${siteConfig.name},`,
      '',
      form.message
    ];
    if (form.fullName) lines.push('', `— ${form.fullName}`);
    if (form.phone) lines.push(`Phone: ${form.phone}`);
    if (form.email) lines.push(`Email: ${form.email}`);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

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
    } catch {
      // No backend yet — fall back to WhatsApp
      sendViaWhatsApp();
      setStatus('success');
      setMsg('Your message has been prepared in WhatsApp. Press Send there to reach our team.');
      setForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
    }
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Freedom Palace — phone, WhatsApp, email, and location in Adjumani. Open 24 hours."
      />

      <section className="bg-navy text-warmwhite py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl text-warmwhite">Contact Us</h1>
          <p className="mt-6 text-warmwhite/80">
            We are here to help with reservations, enquiries, and anything else you need. Open 24 hours.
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
              <a href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`} className="text-charcoal/80 hover:text-gold">
                {siteConfig.phone}
              </a>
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
              <p><span className="text-charcoal/60">Reception:</span> Open 24 hours</p>
              <p><span className="text-charcoal/60">Restaurant:</span> Open 24 hours</p>
              <p><span className="text-charcoal/60">Bar:</span> Open 24 hours</p>
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-sm uppercase tracking-wider text-navy mb-3">Follow</h3>
            {hasAnySocial ? (
              <div className="flex gap-4 text-navy">
                {hasInstagram && (
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold" aria-label="Instagram"><Instagram size={20} /></a>
                )}
                {hasFacebook && (
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold" aria-label="Facebook"><Facebook size={20} /></a>
                )}
                {hasTwitter && (
                  <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-gold" aria-label="Twitter"><Twitter size={20} /></a>
                )}
              </div>
            ) : (
              <p className="text-sm text-charcoal/50">Social media links coming soon.</p>
            )}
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

            <p className="text-center text-xs text-charcoal/50">
              Your message goes directly to our team — via the website or WhatsApp.
            </p>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {hasMapEmbed ? (
          <div className="aspect-[16/8] border border-softgrey overflow-hidden">
            <iframe
              src={siteConfig.mapEmbedUrl}
              title="Freedom Palace location map"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        ) : (
          <div className="bg-softgrey/50 border border-softgrey p-10 sm:p-14 text-center">
            <MapPin size={40} className="mx-auto text-gold" />
            <h3 className="mt-4 font-serif text-2xl text-navy">Find Us</h3>
            <p className="mt-2 text-charcoal/70 max-w-md mx-auto">
              {siteConfig.address}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Open in Google Maps <ExternalLink size={14} />
              </a>
              <a
                href={whatsappLink('Hello Freedom Palace, I would like directions to your location.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Ask for Directions on WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}