// Sample data for now. Later this comes from Supabase (see the plan doc).

export const CITIES = ['Qatif', 'Dammam', 'Khobar'] as const;
export type City = (typeof CITIES)[number];

// Safe Cat's fees, in SR.
export const FEES = {
  booking: 5, // added to each host booking
  adoptionAd: 50, // paid by the person who posts an adoption ad
};

export type Cat = {
  id: string;
  name: string;
  ageMonths: number;
  gender: 'Female' | 'Male';
  city: City;
  furColor: string;
  bgColor: string;
  tags: string[];
  about: string;
  listedBy: string;
  listedNote: string;
};

export type Host = {
  id: string;
  name: string;
  city: City;
  pricePerNight: number;
  rating: number;
  stays: number;
  bgColor: string;
  catColor: string;
  tags: string[];
  about: string;
  details: string[];
  rules: string;
  verified: boolean;
};

// Under 1 year old = kitten. 1 year and above = adult.
export function isKitten(cat: Pick<Cat, 'ageMonths'>): boolean {
  return cat.ageMonths < 12;
}

export function ageLabel(ageMonths: number): string {
  if (ageMonths < 12) return `${ageMonths} mo`;
  const years = Math.floor(ageMonths / 12);
  return years === 1 ? '1 yr' : `${years} yrs`;
}

export const cats: Cat[] = [
  {
    id: 'mishmish', name: 'Mishmish', ageMonths: 12, gender: 'Female', city: 'Dammam',
    furColor: '#FFD9A8', bgColor: '#FFE3C7',
    tags: ['Vaccinated', 'Litter trained', 'Good with kids', 'Spayed'],
    about: 'A gentle, curious girl who loves sunny windows and chasing paper balls. She is looking for a calm family.',
    listedBy: 'Fatimah', listedNote: 'Moving abroad · replies in a day',
  },
  {
    id: 'loz', name: 'Loz', ageMonths: 4, gender: 'Male', city: 'Qatif',
    furColor: '#E9E4EC', bgColor: '#EEF0FB',
    tags: ['Vaccinated', 'Playful'],
    about: 'A tiny explorer who climbs everything and purrs loudly.',
    listedBy: 'Maryam', listedNote: 'Found him as a stray',
  },
  {
    id: 'simba', name: 'Simba', ageMonths: 24, gender: 'Male', city: 'Khobar',
    furColor: '#F5C88A', bgColor: '#E3F6E8',
    tags: ['Vaccinated', 'Neutered', 'Litter trained'],
    about: 'Calm and cuddly. Loves naps on soft blankets.',
    listedBy: 'Ali', listedNote: 'Allergies in the family',
  },
  {
    id: 'lulu', name: 'Lulu', ageMonths: 6, gender: 'Female', city: 'Qatif',
    furColor: '#FFFFFF', bgColor: '#F9D3E2',
    tags: ['Vaccinated', 'Litter trained'],
    about: 'Sweet and shy at first, then follows you everywhere.',
    listedBy: 'Zahra', listedNote: 'Has too many cats',
  },
  {
    id: 'zaitoon', name: 'Zaitoon', ageMonths: 36, gender: 'Male', city: 'Dammam',
    furColor: '#9C8F8A', bgColor: '#DCE9F8',
    tags: ['Vaccinated', 'Neutered', 'Indoor only'],
    about: 'A relaxed gentleman who enjoys quiet homes.',
    listedBy: 'Hassan', listedNote: 'Moving to a small flat',
  },
  {
    id: 'sukkar', name: 'Sukkar', ageMonths: 8, gender: 'Female', city: 'Khobar',
    furColor: '#FFE9C9', bgColor: '#FFE3C7',
    tags: ['Vaccinated', 'Good with kids'],
    about: 'Sugar by name and nature. Loves treats and attention.',
    listedBy: 'Noor', listedNote: 'Rescued from the street',
  },
];

export const hosts: Host[] = [
  {
    id: 'reem', name: "Reem's Cozy Home", city: 'Qatif', pricePerNight: 45, rating: 4.9, stays: 23,
    bgColor: '#FFE3C7', catColor: '#FFD9A8', tags: ['Up to 2 cats', 'No other pets'],
    about: "I've loved cats all my life. Your cat gets a quiet room, a sunny window and lots of play time, with photos every day.",
    details: ['Up to 2 cats', 'No other pets', 'Separate cat room', 'Daily photo updates'],
    rules: "Vaccinations up to date, bring your cat's food and litter.", verified: true,
  },
  {
    id: 'noura', name: "Noura's Garden House", city: 'Qatif', pricePerNight: 40, rating: 4.8, stays: 17,
    bgColor: '#E3F6E8', catColor: '#E9E4EC', tags: ['Cat room', 'Garden view'],
    about: 'A calm house with a big window over the garden. I work from home, so your cat is never alone.',
    details: ['Up to 2 cats', 'Cat room', 'Garden view', 'Daily photo updates'],
    rules: 'Vaccinations up to date.', verified: true,
  },
  {
    id: 'hessa', name: "Hessa's Apartment", city: 'Qatif', pricePerNight: 35, rating: 5.0, stays: 9,
    bgColor: '#DCE9F8', catColor: '#F5C88A', tags: ['Up to 3 cats', 'Has a cat'],
    about: 'I live with my friendly cat Bunduq, who loves company.',
    details: ['Up to 3 cats', 'Has a friendly cat', 'Play area', 'Daily photo updates'],
    rules: 'Cats must be friendly with other cats.', verified: true,
  },
  {
    id: 'dana', name: "Dana's Family Villa", city: 'Dammam', pricePerNight: 50, rating: 4.7, stays: 31,
    bgColor: '#F9D3E2', catColor: '#FFFFFF', tags: ['Up to 4 cats', 'Big space'],
    about: 'Our family has hosted cats for years. Lots of space and lots of love.',
    details: ['Up to 4 cats', 'Big space', 'Kids at home', 'Daily photo updates'],
    rules: 'Vaccinations up to date.', verified: true,
  },
  {
    id: 'lama', name: "Lama's Studio", city: 'Khobar', pricePerNight: 38, rating: 4.9, stays: 12,
    bgColor: '#EEF0FB', catColor: '#9C8F8A', tags: ['1 cat only', 'Quiet'],
    about: 'A quiet studio, perfect for shy cats who like one person.',
    details: ['1 cat only', 'Quiet home', 'No other pets', 'Daily photo updates'],
    rules: 'One cat at a time.', verified: false,
  },
];

export const upcomingStay = { catName: 'Luna', hostId: 'reem', dates: '12 – 15 Jan', city: 'Qatif' as City };
