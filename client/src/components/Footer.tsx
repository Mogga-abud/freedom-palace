import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-navy text-warmwhite mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="font-serif text-2xl text-gold">FREEDOM PALACE</h3>
          <p className="mt-3 text-sm text-warmwhite/70 leading-relaxed">
            Comfortable accommodation, quality dining, and a welcoming bar experience — all under one roof.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-warmwhite/70">
            <li><Link to="/accommodation" className="hover:text-gold">Accommodation</Link></li>
            <li><Link to="/restaurant" className="hover:text-gold">Restaurant</Link></li>
            <li><Link to="/bar" className="hover:text-gold">Bar</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-warmwhite/70">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {siteConfig.address}
            </li>
            <li className="flex gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" /> {siteConfig.phone}
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold" /> {siteConfig.email}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Follow</h4>
          <div className="flex gap-4">
            <a href={siteConfig.social.instagram} className="text-warmwhite/70 hover:text-gold" aria-label="Instagram"><Instagram size={20} /></a>
            <a href={siteConfig.social.facebook} className="text-warmwhite/70 hover:text-gold" aria-label="Facebook"><Facebook size={20} /></a>
            <a href={siteConfig.social.twitter} className="text-warmwhite/70 hover:text-gold" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-warmwhite/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-warmwhite/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Freedom Palace. All rights reserved.</span>
          <span>Content placeholders should be replaced with verified business information.</span>
        </div>
      </div>
    </footer>
  );
}