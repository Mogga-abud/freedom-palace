import { Users, Bed } from 'lucide-react';
import { Room } from '../types';

const FALLBACK_IMG = '/images/room-1.jpg';

export function RoomCard({ room, onOpen }: { room: Room; onOpen: (r: Room) => void }) {
  const img = room.images[0] || FALLBACK_IMG;

  return (
    <article className="group bg-white border border-softgrey overflow-hidden hover:shadow-soft transition-shadow">
      <div className="relative h-64 overflow-hidden bg-softgrey">
        <img
          src={img}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 bg-navy/90 text-warmwhite text-[10px] uppercase tracking-wider px-3 py-1">
          {room.category}
        </span>
        {!room.available && (
          <span className="absolute top-4 right-4 bg-charcoal text-warmwhite text-[10px] uppercase tracking-wider px-3 py-1">
            Unavailable
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-serif text-2xl text-navy">{room.name}</h3>
        <p className="mt-2 text-sm text-charcoal/70 line-clamp-2">{room.description}</p>

        <div className="mt-4 flex items-center gap-5 text-xs text-charcoal/70">
          <span className="flex items-center gap-1">
            <Users size={14} /> {room.capacity} guests
          </span>
          <span className="flex items-center gap-1">
            <Bed size={14} /> {room.bedConfig}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-charcoal/60">From</p>
            <p className="font-serif text-xl text-navy">
              {room.priceFrom ? `₦${room.priceFrom.toLocaleString()}` : 'Price on request'}
            </p>
          </div>
          <button onClick={() => onOpen(room)} className="btn-primary text-xs">
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}