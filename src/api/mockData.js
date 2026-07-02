export const MOCK_GENRES = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 53, name: "Thriller" },
  { id: 80, name: "Crime" },
  { id: 27, name: "Horror" },
  { id: 14, name: "Fantasy" },
  { id: 16, name: "Animation" },
  { id: 878, name: "Sci-Fi" },
  { id: 10749, name: "Romance" },
  { id: 10751, name: "Family" },
  { id: 99, name: "Documentaries" },
  { id: 10000, name: "Originals" },
  { id: 10001, name: "Anime" },
  { id: 10002, name: "Kids" },
  { id: 10003, name: "Sports" }
];

export const MOCK_MOVIES = [
  {
    id: 101,
    title: "Sintel (Original)",
    tagline: "A lone warrior searches for her lost dragon companion.",
    overview: "Sintel is an epic fantasy animation. Finding a wounded baby dragon, she nurses him back to health and names him Scales. When a giant dragon snatches Scales, Sintel embarks on a dangerous quest, encountering beasts and rugged landscapes, only to discover a heartbreaking truth.",
    backdrop_path: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=500&q=80",
    genre_ids: [16, 14, 10000, 18],
    genres: ["Animation", "Fantasy", "Originals", "Drama"],
    release_date: "2020-09-27",
    runtime: 15,
    vote_average: 8.8,
    vote_count: 1420,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    budget: "$250,000",
    revenue: "$0 (Open Source)",
    language: "English",
    director: "Colin Levy",
    producer: "Ton Roosendaal",
    cast: [
      { name: "Halina Reijn", character: "Sintel (voice)", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" },
      { name: "Thom Hoffman", character: "Shaman (voice)", profile_path: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [
      { name: "Colin Levy", job: "Director" },
      { name: "Ton Roosendaal", job: "Producer" },
      { name: "David Revoy", job: "Art Director" }
    ],
    reviews: [
      { author: "CinematicFan", content: "A beautifully animated story with an ending that stays with you long after the credits. The visuals are striking.", rating: 9 },
      { author: "ArtLover", content: "Amazing open source project. The scale and artistry are outstanding.", rating: 10 }
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 102,
    title: "Tears of Steel",
    tagline: "VFX Sci-Fi in a dystopian future.",
    overview: "Set in a dystopian future where robots have seized control of Amsterdam, a group of scientists uses old technology to recreate a crucial memory from the past in an attempt to save mankind from total annihilation.",
    backdrop_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=500&q=80",
    genre_ids: [878, 28, 53, 10000],
    genres: ["Sci-Fi", "Action", "Thriller", "Originals"],
    release_date: "2018-05-12",
    runtime: 12,
    vote_average: 8.2,
    vote_count: 850,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    budget: "$300,000",
    revenue: "$0 (Crowdfunded)",
    language: "English",
    director: "Ian Hubert",
    producer: "Ton Roosendaal",
    cast: [
      { name: "Derek de Lint", character: "Old Celia", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80" },
      { name: "Sergio Hasselbaink", character: "Barroga", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [
      { name: "Ian Hubert", job: "Director" },
      { name: "Rob Wu", job: "Editor" }
    ],
    reviews: [
      { author: "SciFiGeek", content: "The visual effects are top tier for an open source project. The atmosphere is dense and intriguing.", rating: 8 }
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 103,
    title: "Big Buck Bunny",
    tagline: "A giant rabbit takes hilarious revenge on pesky forest rodents.",
    overview: "Follow a giant, friendly forest rabbit who is driven to absolute distraction by three bullying rodents. When they murder his favorite butterfly, he plans a series of comical, high-tech traps to teach them a lesson.",
    backdrop_path: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=500&q=80",
    genre_ids: [16, 35, 10751, 10002],
    genres: ["Animation", "Comedy", "Family", "Kids"],
    release_date: "2010-04-10",
    runtime: 10,
    vote_average: 7.9,
    vote_count: 2200,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    budget: "$150,000",
    revenue: "$0",
    language: "English",
    director: "Sacha Goedegebure",
    producer: "Ton Roosendaal",
    cast: [
      { name: "Bunny", character: "Self", profile_path: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Sacha Goedegebure", job: "Director" }],
    reviews: [{ author: "KidsZone", content: "My kids absolutely love the silly slapstick humor. A timeless classic!", rating: 9 }],
    screenshots: []
  },
  {
    id: 104,
    title: "The Silent Depths",
    tagline: "Explore the uncharted trenches of the Pacific Ocean.",
    overview: "A premium nature documentary charting the deepest, darkest trenches of the Pacific. Follow marine biologists as they discover glow-in-the-dark organisms, hydrothermal vents, and ancient creatures that have never been filmed before.",
    backdrop_path: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=500&q=80",
    genre_ids: [99, 10751],
    genres: ["Documentaries", "Family"],
    release_date: "2024-01-20",
    runtime: 45,
    vote_average: 8.9,
    vote_count: 530,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    budget: "$2,400,000",
    revenue: "$10,500,000",
    language: "English",
    director: "David Attenborough Jr.",
    producer: "VamStream Earth",
    cast: [
      { name: "Dr. Sarah Jenkins", character: "Oceanographer", profile_path: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Sarah Jenkins", job: "Director" }],
    reviews: [{ author: "NatureLover", content: "Stunning cinematography. The deep-sea footage is breathtaking.", rating: 10 }]
  },
  {
    id: 105,
    title: "Neon Horizon: Tokyo 2088",
    tagline: "Cybernetic warfare in the neon-lit rains.",
    overview: "In 2088, a rogue cybernetic detective uncovers a corporate conspiracy to manipulate the memories of Tokyo's citizens. He must partner with a hacker rebel to infiltrate the glowing megastructure of the Neo-Zeta Corp.",
    backdrop_path: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=500&q=80",
    genre_ids: [878, 28, 53],
    genres: ["Sci-Fi", "Action", "Thriller"],
    release_date: "2025-11-15",
    runtime: 110,
    vote_average: 8.5,
    vote_count: 1290,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    budget: "$75,000,000",
    revenue: "$140,000,000",
    language: "English",
    director: "Ryuichi Sakamoto",
    producer: "Kenji Sato",
    cast: [
      { name: "Kenjiro Takahashi", character: "Detective Takeshi", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
      { name: "Aimi Yoshikawa", character: "Rebel Rin", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Ryuichi Sakamoto", job: "Director" }]
  },
  {
    id: 106,
    title: "Apex Velocity",
    tagline: "Live on the edge. Drive for survival.",
    overview: "Professional formula racers take to the asphalt in the wet street circuits of Monaco. Behind the glamour of the podium lies a cutthroat battle of mechanics, endurance, and pure adrenaline.",
    backdrop_path: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=500&q=80",
    genre_ids: [10003, 28, 18],
    genres: ["Sports", "Action", "Drama"],
    release_date: "2024-08-30",
    runtime: 98,
    vote_average: 8.1,
    vote_count: 420,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    budget: "$35,000,000",
    revenue: "$55,000,000",
    language: "English",
    director: "Christian Bale Jr.",
    producer: "Lewis Hamilton",
    cast: [
      { name: "Max Speed", character: "Self", profile_path: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Christian Bale Jr.", job: "Director" }]
  },
  {
    id: 107,
    title: "Ryoko: Blade of Destiny",
    tagline: "The destiny of the samurai lies in her hands.",
    overview: "A premium Japanese anime series. Ryoko, the daughter of a legendary banished swordsman, takes up her father's glowing spirit-blade to fight an army of undead yokai that has overrun the imperial palace.",
    backdrop_path: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=500&q=80",
    genre_ids: [10001, 28, 14],
    genres: ["Anime", "Action", "Fantasy"],
    release_date: "2025-04-01",
    runtime: 24, // Represents episode runtime
    vote_average: 9.1,
    vote_count: 890,
    media_type: "tv",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    budget: "$2,000,000 per Ep",
    revenue: "Merchandising",
    language: "Japanese (English Subs)",
    director: "Hayao Miyazaki Jr.",
    producer: "Studio Ghibli Spark",
    cast: [
      { name: "Rina Sato", character: "Ryoko", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Hayao Miyazaki Jr.", job: "Director" }]
  },
  {
    id: 108,
    title: "Crimson Legacy",
    tagline: "Blood runs thicker than gold in the underworld.",
    overview: "The patriarch of a massive crime syndicate in Chicago falls ill. His three estranged children are forced to come together to defend the empire from rival gangs, only to find the biggest threat comes from within their own ranks.",
    backdrop_path: "https://images.unsplash.com/photo-1518173946687-a4c8a383392c?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=500&q=80",
    genre_ids: [80, 18, 53],
    genres: ["Crime", "Drama", "Thriller"],
    release_date: "2023-10-14",
    runtime: 128,
    vote_average: 8.6,
    vote_count: 1450,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    budget: "$40,000,000",
    revenue: "$95,000,000",
    language: "English",
    director: "Martin Scorsese Jr.",
    producer: "Leonardo DiCaprio",
    cast: [
      { name: "Robert De Niro II", character: "The Godfather", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Martin Scorsese Jr.", job: "Director" }]
  },
  {
    id: 109,
    title: "The Laugh Factory",
    tagline: "A comedy special that will double you over in laughter.",
    overview: "VamStream original stand-up comedy showcase. Five of the funniest comedians around the world take the stage to talk about technology, social media, dating, and the absurdity of life in the 2020s.",
    backdrop_path: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=500&q=80",
    genre_ids: [35, 10000],
    genres: ["Comedy", "Originals"],
    release_date: "2026-03-12",
    runtime: 75,
    vote_average: 7.7,
    vote_count: 320,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    budget: "$3,000,000",
    revenue: "$0 (Exclusively Streaming)",
    language: "English",
    director: "Kevin Hart Jr.",
    producer: "Dave Chappelle",
    cast: [
      { name: "Comedian Sam", character: "Standup Comic", profile_path: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Kevin Hart Jr.", job: "Director" }]
  },
  {
    id: 110,
    title: "Eldoria: Legend of the Golden Tree",
    tagline: "A magical quest for the heart of the forest.",
    overview: "When a magical plague threatens the Golden Tree of Eldoria, a brave princess and an eccentric wizard's apprentice must venture deep into the shifting whispers forest to retrieve the ancient elixir of light.",
    backdrop_path: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80",
    poster_path: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&w=500&q=80",
    genre_ids: [14, 10751, 10749],
    genres: ["Fantasy", "Family", "Romance"],
    release_date: "2024-12-18",
    runtime: 104,
    vote_average: 8.3,
    vote_count: 670,
    media_type: "movie",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    budget: "$20,000,000",
    revenue: "$48,000,000",
    language: "English",
    director: "Guillermo del Toro Jr.",
    cast: [
      { name: "Princess Aria", character: "Aria", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" }
    ],
    crew: [{ name: "Guillermo del Toro Jr.", job: "Director" }]
  }
];

// Helper database functions
export const getMockMediaById = (id) => {
  const numId = parseInt(id, 10);
  return MOCK_MOVIES.find(m => m.id === numId);
};

export const filterMockMediaByGenre = (genreId) => {
  return MOCK_MOVIES.filter(m => m.genre_ids.includes(parseInt(genreId, 10)));
};

export const searchMockMedia = (query) => {
  if (!query) return MOCK_MOVIES;
  const lower = query.toLowerCase();
  return MOCK_MOVIES.filter(m => 
    m.title.toLowerCase().includes(lower) || 
    m.tagline.toLowerCase().includes(lower) ||
    m.overview.toLowerCase().includes(lower)
  );
};
