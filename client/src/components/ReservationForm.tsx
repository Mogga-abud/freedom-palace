import { useState } from 'react';
import { api } from '../lib/api';
import { whatsappLink } from '../lib/whatsapp';
import { siteConfig } from '../config/siteConfig';

export function ReservationForm() {
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    date: '',
    time: '',
    guests: 2,
    fullName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'whatsapp' | 'error'>('idle');
  const [message, setMessage] = useState('');

  function validate(): string | null {
    if (!form.date) return 'Please select a date.';
    if (form.date < today) return 'Date cannot be in the past.';
    if (!form.time) return 'Please select a time.';
    if (form.guests < 1 || form.guests > 20) return 'Guests must be between 1 and 20.';
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email.';
    if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) return 'Please enter a valid phone number.';
    return null;
  }

  function buildWhatsAppMessage() {
    const lines = [
      `Hello ${siteConfig.name}, I would like to reserve a table.`,
      '',
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`
    ];
    if (form.notes.trim()) lines.push(`Special requests: ${form.notes}`);
    return lines.join('\n');
  }

  function sendViaWhatsApp() {
    const link = whatsappLink(buildWhatsAppMessage());
    window.open(link, '_blank', 'noopener,noreferrer');
    setStatus('whatsapp');
    setMessage(
      'Your reservation request has been opened in WhatsApp. Please press Send in WhatsApp to confirm with our team.'
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setMessage(err);
      setStatus('error');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      // Try backend first (works when Lenient POS / API server is connected)
      const { data } = await api.post('/reservations', form);
      setStatus('success');
      setMessage(
        `Table reservation request received. Reference: ${String(data.id).slice(0, 8)}. We will confirm shortly.`
      );
    } catch {
      // Backend unavailable — fall back to WhatsApp
      sendViaWhatsApp();
    }
  }

  if (status === 'success') {
    return (
      <div className="p-6 bg-green-50 border border-green-200 text-green-800 text-sm">
        <p className="font-medium mb-1">Reservation Request Received</p>
        <p>{message}</p>
        <p className="mt-3 text-xs text-green-700">
          We will contact you on the phone number you provided to confirm your table.
        </p>
      </div>
    );
  }

  if (status === 'whatsapp') {
    return (
      <div className="p-6 bg-gold/10 border border-gold/40 text-navy text-sm space-y-3">
        <p className="font-medium">Reservation Sent via WhatsApp</p>
        <p className="text-charcoal/80">{message}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="button" onClick={sendViaWhatsApp} className="btn-gold">
            Reopen WhatsApp
          </button>
          <a
            href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`}
            className="btn-outline"
          >
            Or Call {siteConfig.phonePrimary}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Date</label>
          <input
            type="date"
            min={today}
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label">Time</label>
          <input
            type="time"
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label">Number of Guests</label>
        <input
          type="number"
          min={1}
          max={20}
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
          className="input"
        />
      </div>

      <div>
        <label className="label">Full Name</label>
        <input
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
          className="input"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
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
          <label className="label">Phone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label">Special Requests (optional)</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          rows={3}
          className="input"
        />
      </div>

      {status === 'error' && <p className="text-sm text-red-600">{message}</p>}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-gold w-full disabled:opacity-60"
      >
        {status === 'loading' ? 'Submitting…' : 'Reserve a Table'}
      </button>

      <p className="text-center text-xs text-charcoal/50">
        Your reservation will be sent to our team via WhatsApp. You can also call us directly.
      </p>
    </form>
  );
}