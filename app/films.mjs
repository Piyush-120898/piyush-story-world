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
    "description": "At 34, Emma wonders if she’s too old to straighten her teeth. A digital scan and a look at clear aligners help her see what’s possible.",
    "scene": "the-smile-story-scene.webp",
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
    "description": "It’s 70 degrees downstairs and 82 in Jake’s upstairs office. A Comfort HVAC technician heads to the attic to find out where the cool air went.",
    "scene": "comfort-at-home-scene.webp",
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
    description: "From his desk to the reformer, an office worker discovers what a first Pilates session feels like with an instructor by his side.",
    scene: "find-your-balance-scene.webp",
    duration: "01:13",
    aspectRatio: "9 / 16"
  },
  {
    id: "rocky",
    title: ["Rocky’s", "next", "chapter"],
    category: ["Dog training"],
    slug: "rockys-next-chapter",
    description: "Rocky and his owner meet a trainer in the park. Their next walk through the neighborhood gives them a chance to put the lesson into practice.",
    scene: "rockys-next-chapter-scene.webp",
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
