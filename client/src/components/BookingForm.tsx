import { useState } from 'react';
import { api } from '../lib/api';
import { Room } from '../types';

export function BookingForm({ room }: { room: Room }) {
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    fullName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  function validate(): string | null {
    if (!form.checkIn || !form.checkOut) return 'Please select check-in and check-out dates.';
    if (form.checkIn < today) return 'Check-in date cannot be in the past.';
    if (form.checkOut <= form.checkIn) return 'Check-out must be after check-in.';
    if (form.guests < 1 || form.guests > room.capacity)
      return `Guests must be between 1 and ${room.capacity}.`;
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email.';
    if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) return 'Please enter a valid phone number.';
    return null;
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
      const { data } = await api.post('/bookings', { ...form, roomId: room.id });
      setStatus('success');
      setMessage(
        `Booking request received. Reference: ${String(data.id).slice(0, 8)}. ` +
          `We will contact you to confirm availability.`
      );
    } catch (err: any) {
      setStatus('error');
      setMessage(
        err?.response?.data?.error ||
          'Could not submit booking. Please check your details and try again.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div className="mt-4 p-4 bg-green-50 border border-green-200 text-green-800 text-sm">
        {message}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 border-t border-softgrey pt-4">
      <p className="text-xs text-charcoal/60">
        Submit a request — availability is verified by our team before confirmation.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Check-in</label>
          <input
            type="date"
            min={today}
            required
            value={form.checkIn}
            onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label">Check-out</label>
          <input
            type="date"
            min={form.checkIn || today}
            required
            value={form.checkOut}
            onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label">Guests</label>
        <input
          type="number"
          min={1}
          max={room.capacity}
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

      <div className="grid grid-cols-2 gap-3">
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
        <label className="label">Notes (optional)</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          rows={2}
          className="input"
        />
      </div>

      {status === 'error' && <p className="text-sm text-red-600">{message}</p>}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === 'loading' ? 'Submitting…' : 'Submit Booking Request'}
      </button>
    </form>
  );
}