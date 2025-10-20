export type GolfCourse = {
  id: string;
  name: string;
  location: string;
  holes: number;
  par: number;
  yards: number;
  rating: number;
  reviews: number;
  description: string;
  facilities: { icon: string; label: string }[];
  images: string[];
  openTime: string;
  closeTime: string;
};

export const GOLF_COURSES: GolfCourse[] = [
  {
    id: 'royal-colombo',
    name: 'Royal Colombo Golf Club',
    location: 'Colombo',
    holes: 18,
    par: 71,
    yards: 6092,
    rating: 4.79,
    reviews: 78,
    description: 'The Royal Colombo Golf Club is a leading 140 year old private members club in Sri Lanka which takes pride in being the 2nd Oldest Royal Golf Club outside the United Kingdom. Surrounded by residential areas and business establishments, the Royal Colombo Golf Club is a sanctuary situated in the heart of Colombo. In contrast to its surroundings, it is an exquisite and tranquil environment to relax and unwind. The clubhouse provides an airy and relaxing atmosphere. It is a wonderful place for members and visitors to unwind after a round of golf. As you enter, you will be greeted with a warm welcome by the receptionists at the main entrance to the club, who will be a source of information and guidance to visitors. The walls to your right are filled with pictures of historical importance to the club and to the left is the newly renovated Pro Shop.',
    facilities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'golf-cart', label: 'Cart Service' },
      { icon: 'user', label: 'Caddy Service' },
    ],
    images: [
      require('../assets/images/rcgl.webp'),
      require('../assets/images/rcgl.webp'),
      require('../assets/images/rcgl.webp'),
    ],
    openTime: '06:00',
    closeTime: '18:00',
  },
  {
    id: 'victoria-kandy',
    name: 'Victoria Golf & Country Resort',
    location: 'Kandy/Digana',
    holes: 18,
    par: 73,
    yards: 6945,
    rating: 4.7,
    reviews: 52,
    description: 'Victoria Golf & Country Resort is a world-class golf course set amidst the scenic Kandyan hills, offering breathtaking views and a challenging layout for golfers of all levels.',
    facilities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'golf-cart', label: 'Cart Service' },
      { icon: 'user', label: 'Caddy Service' },
      { icon: 'bed', label: 'Resort' },
    ],
    images: [
      require('../assets/images/victoria.jpeg'),
      require('../assets/images/victoria.jpeg'),
    ],
    openTime: '06:30',
    closeTime: '18:30',
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya Golf Club',
    location: 'Nuwara Eliya',
    holes: 18,
    par: 71,
    yards: 6075,
    rating: 4.6,
    reviews: 40,
    description: 'Founded in 1889, the Nuwara Eliya Golf Club is one of the oldest golf clubs in Asia, set in the heart of Sri Lanka\'s tea country with a unique colonial charm.',
    facilities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'golf-cart', label: 'Cart Service' },
      { icon: 'user', label: 'Caddy Service' },
    ],
    images: [
      require('../assets/images/nuwaraeliya.jpg'),
    ],
    openTime: '07:00',
    closeTime: '17:00',
  },
  {
    id: 'eagles-trinco',
    name: 'Eagles\' Golf Links',
    location: 'Trincomalee',
    holes: 18,
    par: 72,
    yards: 6775,
    rating: 4.5,
    reviews: 25,
    description: 'Eagles\' Golf Links is a picturesque course on the east coast, operated by the Sri Lanka Air Force, offering a unique golfing experience by the sea.',
    facilities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'golf-cart', label: 'Cart Service' },
    ],
    images: [
      require('../assets/images/Eagles.jpg'),
    ],
    openTime: '06:00',
    closeTime: '18:00',
  },
  {
    id: 'eagles-heritage',
    name: 'Eagles\' Heritage Golf Club',
    location: 'Anuradhapura',
    holes: 9,
    par: 36,
    yards: 3200,
    rating: 4.3,
    reviews: 12,
    description: 'A 9-hole course in the ancient city of Anuradhapura, also operated by the Sri Lanka Air Force, ideal for a quick round in a historic setting.',
    facilities: [
      { icon: 'golf-cart', label: 'Cart Service' },
    ],
    images: [
      require('../assets/images/anuradapura.webp'),
    ],
    openTime: '06:30',
    closeTime: '17:30',
  },
  {
    id: 'shangri-hambantota',
    name: 'Shangri-La\'s Hambantota Golf Resort & Spa',
    location: 'Hambantota',
    holes: 18,
    par: 70,
    yards: 6070,
    rating: 4.8,
    reviews: 30,
    description: 'A luxury resort and golf course on the southern coast, offering a world-class golfing and holiday experience.',
    facilities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'bed', label: 'Resort' },
      { icon: 'golf-cart', label: 'Cart Service' },
    ],
    images: [
      require('../assets/images/Shangri.jpg'),
    ],
    openTime: '06:00',
    closeTime: '19:00',
  },
  {
    id: 'koggala',
    name: 'Koggala Golf Club',
    location: 'Koggala',
    holes: 9,
    par: 36,
    yards: 3200,
    rating: 4.1,
    reviews: 8,
    description: 'A 9-hole course near Galle, popular for its relaxed atmosphere and proximity to the southern beaches.',
    facilities: [
      { icon: 'golf-cart', label: 'Cart Service' },
    ],
    images: [
      require('../assets/images/koggala.webp'),
    ],
    openTime: '07:00',
    closeTime: '17:30',
  },
  {
    id: 'army-diyatalawa',
    name: 'Army Golf Course',
    location: 'Diyatalawa',
    holes: 9,
    par: 34,
    yards: 2800,
    rating: 4.0,
    reviews: 5,
    description: 'A 9-hole course operated by the Sri Lanka Army, located in the cool climes of Diyatalawa.',
    facilities: [
      { icon: 'golf-cart', label: 'Cart Service' },
    ],
    images: [
      require('../assets/images/diyathsalawa.jpg'),
    ],
    openTime: '07:00',
    closeTime: '16:30',
  },
];
