const originalFilms = [
  {
    "id": "smile",
    "title": [
      "The",
      "smile",
      "story"
    ],
    "category": [
      "Dental &",
      "orthodontics"
    ],
    "slug": "the-smile-story",
    "description": "The smile story — dental and orthodontic animated film",
    "duration": "01:18",
    "note": [
      "A little encouragement.",
      "A new reason to smile."
    ]
  },
  {
    "id": "comfort",
    "title": [
      "Comfort",
      "at home"
    ],
    "category": [
      "HVAC &",
      "home services"
    ],
    "slug": "comfort-at-home",
    "description": "Comfort at home — HVAC and home services animated film",
    "duration": "01:00",
    "note": [
      "For the businesses that",
      "make a house feel like home."
    ]
  },
  {
    id: "balance",
    title: ["Find", "your", "balance"],
    category: ["Pilates studios"],
    slug: "find-your-balance",
    description: "Find your balance — Pilates studio animated film",
    duration: "01:13",
    aspectRatio: "9 / 16"
  },
  {
    id: "rocky",
    title: ["Rocky’s", "next", "chapter"],
    category: ["Dog training"],
    slug: "rockys-next-chapter",
    description: "Rocky’s next chapter — dog training animated film",
    duration: "01:09"
  }
];

export const libraryFilms = [
  {
    id: 'radiant',
    slug: 'the-mark-that-moved-in',
    title: ['The mark that moved in'],
    category: ['Medical spa'],
    description: 'Breakout gone, but the dark mark is still there? Let’s work on fading it. Book a skin consultation at Radiant Medical Spa to talk about your post-acne pigmentation.',
    duration: '00:55',
    scene: 'post-acne-mark-scene.webp'
  },
  {
    id: 'journey',
    slug: 'pilates-journey-six-hours',
    title: ['A change of plans'],
    category: ['Pilates Journey Studio'],
    description: 'An unexpected meeting clashes with Pilates. Two coworkers bring the studio’s six-hour cancellation policy to life.',
    duration: '01:19',
    scene: 'pilates-journey-office.webp'
  },
  ...originalFilms
];

export const homeFilms = ['radiant', 'journey', 'smile', 'comfort'].map(id =>
  libraryFilms.find(film => film.id === id)
);
