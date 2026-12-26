import { useState } from 'react';
import { api } from '../lib/api';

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

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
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
      const { data } = await api.post('/reservations', form);
      setStatus('success');
      setMessage(
        `Table reservation request received. Reference: ${String(data.id).slice(0, 8)}. ` +
          `We will confirm shortly.`
      );
    } catch (err: any) {
      setStatus('error');
      setMessage(
        err?.response?.data?.error ||
          'Could not submit reservation. Please check your details and try again.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-sm">
        {message}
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
    </form>
  );
}