export interface Room {
  id: string;
  name: string;
  category: string;
  description: string;
  priceFrom: number | null;
  capacity: number;
  bedConfig: string;
  amenities: string[];
  images: string[];
  available: boolean;
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number | null;
}

export interface Booking {
  id: string;
  roomId: string;
  room?: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
  status: 'PENDING' | 'CONFIRMED' | 'DECLINED' | 'COMPLETED';
  createdAt: string;
}

export interface Reservation {
  id: string;
  date: string;
  time: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
  status: 'PENDING' | 'CONFIRMED' | 'DECLINED';
  createdAt: string;
}

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}