import { eachDayOfInterval } from 'date-fns';

export const cabins = [
  {
    id: 1,
    name: '001',
    maxCapacity: 2,
    regularPrice: 250,
    discount: 0,
    image: '/about-1.jpg',
    description:
      'A cozy private cabin for two guests with mountain views, warm interiors, and a peaceful nature setting.',
  },
  {
    id: 2,
    name: '002',
    maxCapacity: 4,
    regularPrice: 350,
    discount: 25,
    image: '/about-2.jpg',
    description:
      'A comfortable family cabin with space for four guests, a relaxing lounge area, and scenic surroundings.',
  },
  {
    id: 3,
    name: '003',
    maxCapacity: 8,
    regularPrice: 500,
    discount: 50,
    image: '/bg.png',
    description:
      'A large premium cabin made for groups, with spacious rooms and a beautiful view of the forest and mountains.',
  },
];

export const bookings = [
  {
    id: 1,
    created_at: '2026-06-01T10:30:00.000Z',
    startDate: '2026-07-10',
    endDate: '2026-07-13',
    numNights: 3,
    numGuests: 2,
    totalPrice: 750,
    guestId: 1,
    cabinId: 1,
    status: 'confirmed',
    cabins: { name: '001', image: '/about-1.jpg' },
  },
];

export const settings = {
  minBookingLength: 2,
  maxBookingLength: 14,
  maxGuestsPerBooking: 8,
  breakfastPrice: 15,
};

export async function getCabin(id) {
  return cabins.find((cabin) => cabin.id === Number(id)) ?? null;
}

export async function getCabinPrice(id) {
  const cabin = await getCabin(id);
  if (!cabin) return null;
  return { regularPrice: cabin.regularPrice, discount: cabin.discount };
}

export async function getCabins() {
  return cabins.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getGuest(email) {
  return {
    id: 1,
    fullName: 'Demo Guest',
    email,
    nationality: 'India',
    countryFlag: '🇮🇳',
    nationalID: 'DEMO12345',
  };
}

export async function getBooking(id) {
  return bookings.find((booking) => booking.id === Number(id)) ?? null;
}

export async function getBookings() {
  return bookings;
}

export async function getBookedDatesByCabinId(cabinId) {
  const cabinBookings = bookings.filter(
    (booking) => booking.cabinId === Number(cabinId)
  );

  return cabinBookings
    .map((booking) =>
      eachDayOfInterval({
        start: new Date(booking.startDate),
        end: new Date(booking.endDate),
      })
    )
    .flat();
}

export async function getSettings() {
  return settings;
}

export async function getCountries() {
  return [
    { name: 'India', flag: '🇮🇳' },
    { name: 'United States', flag: '🇺🇸' },
    { name: 'Portugal', flag: '🇵🇹' },
    { name: 'Italy', flag: '🇮🇹' },
    { name: 'Canada', flag: '🇨🇦' },
  ];
}

export async function createGuest(newGuest) {
  return { id: Date.now(), ...newGuest };
}

export async function createBooking(newBooking) {
  return { id: Date.now(), created_at: new Date().toISOString(), ...newBooking };
}

export async function updateGuest(id, updatedFields) {
  return { id, ...updatedFields };
}

export async function updateBooking(id, updatedFields) {
  const booking = await getBooking(id);
  return { ...booking, ...updatedFields };
}

export async function deleteBooking(id) {
  return { id };
}
