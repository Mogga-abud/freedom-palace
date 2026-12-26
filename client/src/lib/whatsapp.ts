import { siteConfig } from '../config/siteConfig';

export function whatsappLink(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: `Hello ${siteConfig.name}, I would like to make an enquiry.`,
  bookRoom: (room?: string) =>
    room
      ? `Hello ${siteConfig.name}, I would like to book the ${room}.`
      : `Hello ${siteConfig.name}, I would like to book a room.`,
  reserveTable: `Hello ${siteConfig.name}, I would like to reserve a table at the restaurant.`,
  bar: `Hello ${siteConfig.name}, I would like to enquire about the bar.`
};