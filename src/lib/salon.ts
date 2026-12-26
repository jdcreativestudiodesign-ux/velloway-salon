// Business details for the demo salon. Everything here is invented.

export const SALON = {
  name: "Velloway Hair Studio",
  shortName: "Velloway",
  // The salon's own time zone decides what "today" means for bookings.
  timeZone: "America/New_York",
  // How far ahead people can book, in days.
  bookingWindowDays: 60,
  // Invented address for the demo.
  address: ["24 Arch Lane", "Velloway"],
} as const;

import type { PHOTOS } from "./photos";

type PhotoKey = keyof typeof PHOTOS;

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
};

export const SERVICES: readonly Service[] = [
  {
    id: "cut",
    name: "Cut and finish",
    description: "Wash, cut and style, 60 minutes",
    price: "$55",
  },
  {
    id: "colour",
    name: "Colour",
    description: "Roots, full colour or highlights, from 90 minutes",
    price: "From $95",
  },
  {
    id: "blow-dry",
    name: "Blow-dry",
    description: "A smooth, long-lasting finish, 45 minutes",
    price: "$40",
  },
  {
    id: "treatment",
    name: "Treatment",
    description: "Repair mask for dry or coloured hair, 30 minutes",
    price: "$35",
  },
];

export const TIMES = [
  { id: "morning", label: "Morning (9:00 to 12:00)" },
  { id: "afternoon", label: "Afternoon (12:00 to 16:00)" },
  { id: "evening", label: "Evening (16:00 to 19:00, weekdays only)" },
] as const;

// Day numbers follow JavaScript: 0 is Sunday, 6 is Saturday.
export const OPEN_DAYS = [2, 3, 4, 5, 6] as const;

export const HOURS = [
  "Tuesday to Friday, 9:00 to 19:00",
  "Saturday, 9:00 to 16:00",
  "Sunday and Monday, closed",
] as const;

export const OPENING_HOURS = [
  { days: "Tuesday to Friday", time: "9:00 to 19:00" },
  { days: "Saturday", time: "9:00 to 16:00" },
  { days: "Sunday and Monday", time: "Closed" },
] as const;

export type Stylist = {
  name: string;
  role: string;
  about: string;
  photo: PhotoKey;
};

// Invented stylists for the demo.
export const STYLISTS: readonly Stylist[] = [
  {
    name: "Mara",
    role: "Colour",
    about: "Roots, full colour and soft highlights, matched to your skin and your routine.",
    photo: "stylist-mara",
  },
  {
    name: "Theo",
    role: "Cutting and finish",
    about: "Sharp, wearable cuts that grow out well, finished so you can style them at home.",
    photo: "stylist-theo",
  },
];

export const RESULTS: readonly { label: string; photo: PhotoKey }[] = [
  { label: "Colour", photo: "result-colour" },
  { label: "Cut and finish", photo: "result-cut" },
  { label: "Blow-dry", photo: "result-blowdry" },
];

export const BOOKING_STEPS = [
  { title: "Choose a service", detail: "Cut, colour, blow-dry or treatment, with the price shown up front." },
  {
    title: "Pick a day",
    detail: `Morning, afternoon or a weekday evening, up to ${SALON.bookingWindowDays} days ahead.`,
  },
  { title: "We confirm", detail: "We confirm by email within the hour." },
] as const;
