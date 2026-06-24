import { Movie, Cinema, Showtime, Seat, Snack, Offer, Event } from './types';

// Popular recognizable movies for demonstration purposes
export const MOVIES: Movie[] = [
  // ─── NOW SHOWING ────────────────────────────────────────────────────────────
  {
    id: 'm1',
    title: 'AVENGERS: SECRET WARS',
    description:
      'The Multiverse has fractured. As incursions collapse entire realities, the surviving Avengers must unite with unlikely allies across broken timelines to confront the architect of the Secret Wars — Kang the Conqueror — before all of existence is folded into a single, tyrannical reality.',
    rating: 'UA',
    ratingScore: 9.4,
    votes: '312K votes',
    duration: '2h 52m',
    genre: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    formats: ['IMAX 3D', '3D', '2D', '4DX'],
    releaseDate: 'May 2, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&auto=format&fit=crop&q=80',
    director: 'Joe & Anthony Russo',
    cast: [
      { name: 'Robert Downey Jr.', role: 'Iron Man / Tony Stark', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Chris Evans', role: 'Captain America', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
      { name: 'Scarlett Johansson', role: 'Black Widow', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
      { name: 'Tom Holland', role: 'Spider-Man', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    popularity: 99,
  },
  {
    id: 'm2',
    title: 'INTERSTELLAR: THE RETURN',
    description:
      `Two decades after Cooper's journey through the wormhole, Earth's final agricultural colonies are failing. His daughter Murph, now leading humanity's last hope, discovers a new anomaly in the fabric of space-time — forcing her to launch the most audacious mission in human history.`,
    rating: 'UA',
    ratingScore: 9.6,
    votes: '278K votes',
    duration: '2h 49m',
    genre: ['Sci-Fi', 'Drama', 'Adventure'],
    languages: ['English', 'Hindi'],
    formats: ['IMAX 3D', 'IMAX 2D', '2D'],
    releaseDate: 'Jun 06, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Matthew McConaughey', role: 'Cooper', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Jessica Chastain', role: 'Murph (adult)', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80' },
      { name: 'Timothée Chalamet', role: 'Tom Cooper', imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    popularity: 97,
  },
  {
    id: 'm3',
    title: 'GUARDIANS OF THE GALAXY VOL. 4',
    description:
      `Star-Lord and his ragtag family of cosmic misfits face their greatest threat yet — an interdimensional bounty hunter hired to erase the Guardians from every timeline simultaneously. Their only salvation lies in the mysterious "Infinity Echo," a relic hidden at the center of the universe.`,
    rating: 'UA',
    ratingScore: 8.9,
    votes: '198K votes',
    duration: '2h 21m',
    genre: ['Action', 'Comedy', 'Sci-Fi'],
    languages: ['English', 'Hindi', 'Tamil'],
    formats: ['IMAX 3D', '3D', '2D', '4DX'],
    releaseDate: 'May 23, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600&auto=format&fit=crop&q=80',
    director: 'James Gunn',
    cast: [
      { name: 'Chris Pratt', role: 'Star-Lord / Peter Quill', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
      { name: 'Zoe Saldana', role: 'Gamora', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
      { name: 'Dave Bautista', role: 'Drax', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    popularity: 88,
  },
  {
    id: 'm4',
    title: 'DUNE: THE GOLDEN PATH',
    description:
      'The desert of Arrakis transforms into a battlefield of prophecy and empire. Paul Atreides, now ruling the known universe, must resist the seductive power of prescience that threatens to consume his humanity — while a new shadow rises from the desert fremen who question his divinity.',
    rating: 'UA',
    ratingScore: 9.2,
    votes: '241K votes',
    duration: '2h 44m',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    languages: ['English', 'Hindi', 'Telugu'],
    formats: ['IMAX 3D', 'IMAX 2D', '3D', '2D'],
    releaseDate: 'Jun 12, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1600&auto=format&fit=crop&q=80',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides', imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80' },
      { name: 'Zendaya', role: 'Chani', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' },
      { name: 'Austin Butler', role: 'Feyd-Rautha', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    popularity: 94,
  },
  {
    id: 'm5',
    title: 'INCEPTION: LIMBO',
    description:
      `Cobb never truly came back. A new team of elite dream architects is tasked with entering the deepest levels of his fractured consciousness to retrieve what he left behind — before the unstable dream collapses, trapping them all in an infinite, shared nightmare forever.`,
    rating: 'A',
    ratingScore: 9.3,
    votes: '185K votes',
    duration: '2h 35m',
    genre: ['Thriller', 'Sci-Fi', 'Mystery'],
    languages: ['English', 'Hindi'],
    formats: ['IMAX 2D', '2D', '4DX'],
    releaseDate: 'Jun 20, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1600&auto=format&fit=crop&q=80',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Leonardo DiCaprio', role: 'Dom Cobb', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Florence Pugh', role: 'Ariadne II', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80' },
      { name: 'Cillian Murphy', role: 'Robert Fischer', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    popularity: 92,
  },
  {
    id: 'm6',
    title: 'THE LION KING: PRIDE REBORN',
    description:
      `A generation after Simba reclaimed his throne, the Pride Lands face a new crisis as a drought threatens all life. Simba's young daughter Kiara must forge an unprecedented alliance with the Outlands to discover the ancient secret of the "Eternal Rain" that can save their world.`,
    rating: 'U',
    ratingScore: 8.7,
    votes: '143K votes',
    duration: '1h 58m',
    genre: ['Animation', 'Adventure', 'Family'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    formats: ['3D', '2D'],
    releaseDate: 'Jun 05, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1504173010664-32509107de2e?w=1600&auto=format&fit=crop&q=80',
    director: 'Jon Favreau',
    cast: [
      { name: 'Donald Glover', role: 'Simba (voice)', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Beyoncé', role: 'Nala (voice)', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
      { name: 'Seth Rogen', role: 'Pumbaa (voice)', imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    popularity: 85,
  },
  {
    id: 'm7',
    title: 'MISSION: IMPOSSIBLE — DEAD RECKONING PART TWO',
    description:
      `Ethan Hunt races against the clock as the AI entity "The Entity" evolves beyond human control, actively rewriting its own existence to eliminate the IMF. Facing the greatest test of his life, Ethan must sacrifice everything — including his team — in a final, desperate mission.`,
    rating: 'UA',
    ratingScore: 9.1,
    votes: '162K votes',
    duration: '2h 38m',
    genre: ['Action', 'Thriller', 'Adventure'],
    languages: ['English', 'Hindi'],
    formats: ['IMAX 3D', '3D', '2D', '4DX'],
    releaseDate: 'Jun 18, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1519608487953-e999c086e20b?w=1600&auto=format&fit=crop&q=80',
    director: 'Christopher McQuarrie',
    cast: [
      { name: 'Tom Cruise', role: 'Ethan Hunt', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Ving Rhames', role: 'Luther Stickell', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Hayley Atwell', role: 'Grace', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    popularity: 90,
  },
  {
    id: 'm8',
    title: 'OPPENHEIMER: THE AFTERMATH',
    description:
      'The bomb has been dropped. Now Robert Oppenheimer must navigate a world forever changed by the weapon he created — facing government persecution, moral collapse, and a chilling new arms race that he alone bears the burden of having started. A gripping drama of conscience and consequence.',
    rating: 'A',
    ratingScore: 9.5,
    votes: '89K votes',
    duration: '2h 18m',
    genre: ['Drama', 'Thriller', 'Historical'],
    languages: ['English'],
    formats: ['IMAX 2D', '2D'],
    releaseDate: 'Jun 10, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Cillian Murphy', role: 'J. Robert Oppenheimer', imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80' },
      { name: 'Emily Blunt', role: 'Katherine Oppenheimer', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80' },
      { name: 'Matt Damon', role: 'Gen. Leslie Groves', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    popularity: 87,
  },

  // ─── COMING SOON ────────────────────────────────────────────────────────────
  {
    id: 'c1',
    title: 'BLACK PANTHER: MIDNIGHT SUN',
    description:
      `T'Challa's legacy lives on as Wakanda faces a new threat from an ancient vibranium cult rising in Siberia. Shuri, now Queen and Black Panther, must forge an alliance with the nations of the world in a race to prevent a new super-weapon from destabilizing global peace.`,
    rating: 'UA',
    ratingScore: 0,
    votes: 'Pending',
    duration: '2h 28m',
    genre: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English', 'Hindi', 'Tamil'],
    formats: ['IMAX 3D', '3D', '2D'],
    releaseDate: 'Jul 25, 2026',
    status: 'coming-soon',
    posterUrl: 'https://images.unsplash.com/photo-1520642413789-2bd6770d59e3?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80',
    director: 'Ryan Coogler',
    cast: [
      { name: 'Letitia Wright', role: 'Shuri / Black Panther', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' },
      { name: 'Lupita Nyong\'o', role: 'Nakia', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  },
  {
    id: 'c2',
    title: 'AVATAR: THE SEED BEARER',
    description:
      `The Na'vi have secured Pandora, but seeds from the Tree of Souls have drifted across the stars, giving rise to a new civilization on a distant moon. Jake Sully must lead an expedition to this alien world — where the line between ally and enemy has never been less clear.`,
    rating: 'UA',
    ratingScore: 0,
    votes: 'Pending',
    duration: '2h 42m',
    genre: ['Sci-Fi', 'Adventure', 'Fantasy'],
    languages: ['English', 'Hindi', 'Telugu'],
    formats: ['IMAX 3D', '3D'],
    releaseDate: 'Aug 08, 2026',
    status: 'coming-soon',
    posterUrl: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?w=1600&auto=format&fit=crop&q=80',
    director: 'James Cameron',
    cast: [
      { name: 'Sam Worthington', role: 'Jake Sully', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
      { name: 'Zoe Saldana', role: 'Neytiri', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  },
  {
    id: 'c3',
    title: 'SPIDER-MAN: ACROSS THE SPIDER-VERSE PART 2',
    description:
      `Miles Morales discovers that his existence itself is the anomaly threatening the entire Spider-Verse. Hunted by an army of Spider-heroes and faced with an impossible choice, Miles must define what it truly means to be Spider-Man — on his own terms, in his own universe.`,
    rating: 'U',
    ratingScore: 0,
    votes: 'Pending',
    duration: '2h 20m',
    genre: ['Animation', 'Action', 'Adventure'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    formats: ['3D', '2D'],
    releaseDate: 'Sep 12, 2026',
    status: 'coming-soon',
    posterUrl: 'https://images.unsplash.com/photo-1617952236317-0bd127407984?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600&auto=format&fit=crop&q=80',
    director: 'Joaquim Dos Santos & Kemp Powers',
    cast: [
      { name: 'Shameik Moore', role: 'Miles Morales (voice)', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Hailee Steinfeld', role: 'Gwen Stacy (voice)', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  },
  {
    id: 'c4',
    title: 'THE DARK KNIGHT RISES AGAIN',
    description:
      `Gotham has known peace for 15 years since Bruce Wayne's sacrifice. But a new villain emerges — the enigmatic "Phantasm" — whose master plan could erase everything Batman built. The only hope: an unlikely new hero who must decide whether to pick up the cowl.`,
    rating: 'UA',
    ratingScore: 0,
    votes: 'Pending',
    duration: '2h 55m',
    genre: ['Action', 'Thriller', 'Drama'],
    languages: ['English', 'Hindi'],
    formats: ['IMAX 2D', '2D'],
    releaseDate: 'Oct 03, 2026',
    status: 'coming-soon',
    posterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1468817814611-b7edf94b5d60?w=1600&auto=format&fit=crop&q=80',
    director: 'Matt Reeves',
    cast: [
      { name: 'Robert Pattinson', role: 'Bruce Wayne / Batman', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Zoë Kravitz', role: 'Selina Kyle', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80' },
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
  },
  {
    id: 'm9',
    title: 'SUPERMAN: LEGACY',
    description:
      `A young Superman, raised on Earth as Clark Kent, struggles to reconcile his Kryptonian heritage with his human upbringing. When a cosmic threat threatens Metropolis, he must embrace his destiny as the world's greatest protector, standing for truth, justice, and a better tomorrow.`,
    rating: 'UA',
    ratingScore: 9.3,
    votes: '142K votes',
    duration: '2h 35m',
    genre: ['Action', 'Sci-Fi', 'Adventure'],
    languages: ['English', 'Hindi', 'Tamil'],
    formats: ['IMAX 3D', '3D', '2D'],
    releaseDate: 'Jun 15, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&auto=format&fit=crop&q=80',
    director: 'James Gunn',
    cast: [
      { name: 'David Corenswet', role: 'Clark Kent / Superman', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: 'Rachel Brosnahan', role: 'Lois Lane', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80' }
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    popularity: 95,
  },
  {
    id: 'm10',
    title: 'A QUIET PLACE: DAY ONE',
    description:
      `Experience the day the world went silent. When mysterious alien creatures that hunt by sound invade New York City, a young woman named Sam must navigate the absolute silence of the metropolis with her cat, searching for a way to survive the first terrifying hours of the invasion.`,
    rating: 'A',
    ratingScore: 8.8,
    votes: '96K votes',
    duration: '1h 39m',
    genre: ['Horror', 'Sci-Fi', 'Thriller'],
    languages: ['English', 'Hindi'],
    formats: ['2D', '4DX'],
    releaseDate: 'Jun 22, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1600&auto=format&fit=crop&q=80',
    director: 'Michael Sarnoski',
    cast: [
      { name: `Lupita Nyong'o`, role: 'Sam', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' },
      { name: 'Joseph Quinn', role: 'Eric', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' }
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    popularity: 91,
  },
  {
    id: 'm11',
    title: 'MOANA 3: THE VOYAGE BEYOND',
    description:
      `Moana receives an unexpected call from her wayfinding ancestors, prompting her to journey to the far seas of Oceania and into lost, dangerous waters for an adventure unlike anything she has ever faced. Accompanied by Maui and a brave new crew, she must restore an ancient sea gate.`,
    rating: 'U',
    ratingScore: 9.1,
    votes: '118K votes',
    duration: '1h 48m',
    genre: ['Animation', 'Adventure', 'Family', 'Fantasy'],
    languages: ['English', 'Hindi', 'Tamil', 'Telugu'],
    formats: ['3D', '2D'],
    releaseDate: 'Jun 23, 2026',
    status: 'now-showing',
    posterUrl: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?w=1600&auto=format&fit=crop&q=80',
    director: 'David G. Derrick Jr.',
    cast: [
      { name: `Auli'i Cravalho`, role: 'Moana (voice)', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
      { name: 'Dwayne Johnson', role: 'Maui (voice)', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80' }
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    popularity: 93,
  },
  {
    id: 'c5',
    title: 'KNIVES OUT: WAKE UP DEAD MAN',
    description:
      `Renowned detective Benoit Blanc is called to a remote, snow-bound estate in New England after the eccentric patriarch of a wealthy publishing dynasty dies under highly suspicious circumstances. Blanc must dissect a web of lies, secrets, and family rivalries to unmask the killer.`,
    rating: 'UA',
    ratingScore: 0,
    votes: 'Pending',
    duration: '2h 15m',
    genre: ['Thriller', 'Mystery', 'Comedy'],
    languages: ['English', 'Hindi'],
    formats: ['2D'],
    releaseDate: 'Nov 20, 2026',
    status: 'coming-soon',
    posterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1468817814611-b7edf94b5d60?w=1600&auto=format&fit=crop&q=80',
    director: 'Rian Johnson',
    cast: [
      { name: 'Daniel Craig', role: 'Benoit Blanc', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { name: `Josh O'Connor`, role: 'Arthur', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' }
    ],
    trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
];

export const CITIES = [
  { id: 'mumbai', name: 'Mumbai', isPopular: true },
  { id: 'delhi', name: 'Delhi NCR', isPopular: true },
  { id: 'bengaluru', name: 'Bengaluru', isPopular: true },
  { id: 'hyderabad', name: 'Hyderabad', isPopular: true },
  { id: 'chennai', name: 'Chennai', isPopular: true },
  { id: 'kolkata', name: 'Kolkata', isPopular: false },
  { id: 'pune', name: 'Pune', isPopular: false },
  { id: 'ahmedabad', name: 'Ahmedabad', isPopular: false },
  { id: 'chandigarh', name: 'Chandigarh', isPopular: false },
  { id: 'jaipur', name: 'Jaipur', isPopular: false },
];

export const CINEMAS: Cinema[] = [
  {
    id: 'cin1',
    name: "MIRAJ LUXE DIRECTOR'S CUT, FORUM MALL",
    distance: '1.2 km away',
    formats: ['IMAX 3D', '4DX', 'GOLD CLASS', '2D'],
    amenities: ['Recliner Seats', 'Valet Parking', 'Gourmet Menu', 'Dolby Atmos'],
    rating: 4.9,
    location: 'Saraswati Road, Koramangala',
  },
  {
    id: 'cin2',
    name: 'MIRAJ LUXE IMAX & PXL, GALLERIA HEIGHTS',
    distance: '3.5 km away',
    formats: ['IMAX 3D', 'IMAX 2D', '3D', '2D'],
    amenities: ['Recliner Seats', 'Elite Lounge', 'Playhouse Kids Area', 'Laser Projection'],
    rating: 4.8,
    location: 'District Centre, Sector 15',
  },
  {
    id: 'cin3',
    name: 'MIRAJ LUXE PRESTIGE, CENTRAL PLAZA',
    distance: '5.1 km away',
    formats: ['3D', '2D', 'GOLD CLASS'],
    amenities: ['Plush Seating', 'Gourmet Kitchen', 'Personal Butler', 'Bar Lounge'],
    rating: 4.7,
    location: 'Main Ring Road, Connaught Place',
  },
  {
    id: 'cin4',
    name: 'MIRAJ GOLD CLASS, ROYAL GARDENS',
    distance: '6.8 km away',
    formats: ['GOLD CLASS', '2D'],
    amenities: ['Full Sleeper Beds', 'Heated Seats', 'Chef Kitchen', 'Exclusive Lounge'],
    rating: 4.9,
    location: 'Vandana Vihar, Palace View Mall',
  },
  {
    id: 'cin5',
    name: 'MIRAJ CINEMAS, WATERFRONT PROMENADE',
    distance: '8.4 km away',
    formats: ['3D', '2D', '4DX'],
    amenities: ['Dolby Atmos', 'Cafe Lounge', 'Parking Available'],
    rating: 4.4,
    location: 'Marina Road, Oceanfront Avenue',
  },
];

export const SNACKS: Snack[] = [
  // ─── POPCORN ───────────────────────────────────────────────────────────────
  {
    id: 's1',
    name: 'Royal Golden Caramel Popcorn',
    category: 'Popcorn',
    type: 'snacks',
    isVeg: true,
    price: 340,
    description: 'Crispy premium mushroom popcorn kernels loaded with hot salted butter and rich caramelized brown sugar syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400&auto=format&fit=crop&q=80',
    popularity: 98,
    salesCount: 450,
    isNew: false,
  },
  {
    id: 's2',
    name: 'Himalayan Salted Butter Popcorn',
    category: 'Popcorn',
    type: 'snacks',
    isVeg: true,
    price: 290,
    description: 'Classic popped kernels tossed in premium Himalayan pink salt and melted golden butter.',
    imageUrl: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400&auto=format&fit=crop&q=80',
    popularity: 92,
    salesCount: 380,
    isNew: false,
  },
  // ─── NACHOS ────────────────────────────────────────────────────────────────
  {
    id: 's3',
    name: 'Cheese Burst Loaded Nachos',
    category: 'Nachos',
    type: 'snacks',
    isVeg: true,
    price: 310,
    description: 'Stone-ground yellow corn tortilla chips served with warm gourmet melted cheddar sauce, jalapeño slices, and fresh tomato salsa.',
    imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&auto=format&fit=crop&q=80',
    popularity: 95,
    salesCount: 400,
    isNew: false,
  },
  // ─── FRENCH FRIES ──────────────────────────────────────────────────────────
  {
    id: 's4',
    name: 'Truffle Parmesan Fries',
    category: 'French Fries',
    type: 'snacks',
    isVeg: true,
    price: 240,
    description: 'Thick-cut golden French fries drizzled with aromatic white truffle oil and fresh grated parmesan cheese.',
    imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&auto=format&fit=crop&q=80',
    popularity: 88,
    salesCount: 220,
    isNew: true,
  },
  {
    id: 's5',
    name: 'Crispy Peri-Peri Fries',
    category: 'French Fries',
    type: 'snacks',
    isVeg: true,
    price: 190,
    description: 'Golden fries tossed in a spicy, tangy African bird eye chili peri-peri seasoning.',
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&auto=format&fit=crop&q=80',
    popularity: 85,
    salesCount: 310,
    isNew: false,
  },
  // ─── BURGERS ───────────────────────────────────────────────────────────────
  {
    id: 's6',
    name: 'Luxe Grilled Cheese & Veggie Burger',
    category: 'Burgers',
    type: 'meals',
    isVeg: true,
    price: 380,
    description: 'Fresh toasted brioche bun with a crispy spiced vegetable herb patty, double mozzarella, signature smoke sauce, and garden lettuce.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80',
    popularity: 91,
    salesCount: 290,
    isNew: false,
  },
  {
    id: 's7',
    name: 'Smoked Grilled Chicken Burger',
    category: 'Burgers',
    type: 'meals',
    isVeg: false,
    price: 420,
    description: 'Toasted bun holding a succulent flame-grilled chicken breast patty, smoked cheddar, BBQ sauce, and caramelized onions.',
    imageUrl: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=400&auto=format&fit=crop&q=80',
    popularity: 94,
    salesCount: 340,
    isNew: true,
  },
  // ─── PIZZA ─────────────────────────────────────────────────────────────────
  {
    id: 's8',
    name: 'Artisanal Four-Cheese Thin Pizza',
    category: 'Pizza',
    type: 'meals',
    isVeg: true,
    price: 490,
    description: 'Stone-baked flatbread pizza topped with signature marinara sauce, fresh basil, mozzarella, cheddar, parmesan, and gorgonzola.',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80',
    popularity: 90,
    salesCount: 180,
    isNew: false,
  },
  {
    id: 's9',
    name: 'Spiced Chicken Tikka Pizza',
    category: 'Pizza',
    type: 'meals',
    isVeg: false,
    price: 540,
    description: 'Stone-baked thin crust pizza topped with smoky chicken tikka chunks, bell peppers, onions, coriander, and mozzarella cheese.',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80',
    popularity: 93,
    salesCount: 210,
    isNew: true,
  },
  // ─── SANDWICHES ────────────────────────────────────────────────────────────
  {
    id: 's10',
    name: 'Pesto Mozzarella Grilled Sandwich',
    category: 'Sandwiches',
    type: 'meals',
    isVeg: true,
    price: 320,
    description: 'Sourdough bread grilled with fresh basil pesto, sliced heirloom tomatoes, and creamy buffalo mozzarella.',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80',
    popularity: 87,
    salesCount: 150,
    isNew: false,
  },
  // ─── WRAPS ─────────────────────────────────────────────────────────────────
  {
    id: 's11',
    name: 'Spicy Paneer Tikka Wrap',
    category: 'Wraps',
    type: 'meals',
    isVeg: true,
    price: 350,
    description: 'Soft tortilla wrap filled with charcoal-grilled paneer tikka, mint chutney, crunchy onions, and capsicum.',
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=400&auto=format&fit=crop&q=80',
    popularity: 89,
    salesCount: 260,
    isNew: false,
  },
  // ─── GARLIC BREAD ──────────────────────────────────────────────────────────
  {
    id: 's12',
    name: 'Cheesy Herbs Garlic Bread',
    category: 'Garlic Bread',
    type: 'snacks',
    isVeg: true,
    price: 210,
    description: 'Freshly baked baguette slices spread with garlic butter, topped with melted mozzarella and Mediterranean herbs.',
    imageUrl: 'https://images.unsplash.com/photo-1573145959956-e9fae6b6bffd?w=400&auto=format&fit=crop&q=80',
    popularity: 86,
    salesCount: 200,
    isNew: false,
  },
  // ─── PASTA ─────────────────────────────────────────────────────────────────
  {
    id: 's13',
    name: 'Creamy Wild Mushroom Penne Pasta',
    category: 'Pasta',
    type: 'meals',
    isVeg: true,
    price: 450,
    description: 'Penne pasta tossed in a rich, velvety white sauce with sautéed wild mushrooms, garlic, and fresh parsley.',
    imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&auto=format&fit=crop&q=80',
    popularity: 84,
    salesCount: 110,
    isNew: true,
  },
  // ─── HOT DOGS ──────────────────────────────────────────────────────────────
  {
    id: 's14',
    name: 'Classic New Yorker Chicken Hot Dog',
    category: 'Hot Dogs',
    type: 'snacks',
    isVeg: false,
    price: 280,
    description: 'Soft hot dog bun holding a grilled premium chicken sausage, mustard paste, tomato ketchup, and sweet relish.',
    imageUrl: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=400&auto=format&fit=crop&q=80',
    popularity: 82,
    salesCount: 175,
    isNew: false,
  },
  // ─── CHICKEN SNACKS ────────────────────────────────────────────────────────
  {
    id: 's15',
    name: 'Crispy Golden Chicken Strips',
    category: 'Chicken Snacks',
    type: 'snacks',
    isVeg: false,
    price: 360,
    description: 'Tender chicken breast fillets coated in crispy panko breadcrumbs and deep-fried to golden perfection, served with garlic aioli.',
    imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&auto=format&fit=crop&q=80',
    popularity: 96,
    salesCount: 420,
    isNew: false,
  },
  // ─── MOMOS ─────────────────────────────────────────────────────────────────
  {
    id: 's16',
    name: 'Steamed Organic Vegetable Momos',
    category: 'Momos',
    type: 'snacks',
    isVeg: true,
    price: 220,
    description: 'Handmade thin-wrapper dumplings stuffed with minced exotic vegetables and steamed, served with spicy sesame chutney.',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&auto=format&fit=crop&q=80',
    popularity: 88,
    salesCount: 230,
    isNew: true,
  },
  // ─── SAMOSAS ───────────────────────────────────────────────────────────────
  {
    id: 's17',
    name: 'Traditional Spiced Potato Samosa',
    category: 'Samosas',
    type: 'snacks',
    isVeg: true,
    price: 150,
    description: 'Pair of crispy, golden-fried pyramid pastries stuffed with spiced potatoes and green peas, served with sweet dates tamarind chutney.',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=400&auto=format&fit=crop&q=80',
    popularity: 97,
    salesCount: 510,
    isNew: false,
  },
  // ─── SOFT DRINKS ───────────────────────────────────────────────────────────
  {
    id: 's18',
    name: 'Fizzy Blue Lagoon Cooler',
    category: 'Soft Drinks',
    type: 'beverages',
    isVeg: true,
    price: 180,
    description: 'Crisp, refreshing carbonated punch infused with citrus oils, fresh lime juice, mint leaves, and sweet blue curacao.',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&auto=format&fit=crop&q=80',
    popularity: 90,
    salesCount: 300,
    isNew: false,
  },
  // ─── COFFEE ────────────────────────────────────────────────────────────────
  {
    id: 's19',
    name: 'Freshly Brewed Cold Hazelnut Latte',
    category: 'Coffee',
    type: 'beverages',
    isVeg: true,
    price: 210,
    description: 'Smooth organic cold-brew espresso blended with creamy whole milk and natural toasted hazelnut extract.',
    imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&auto=format&fit=crop&q=80',
    popularity: 89,
    salesCount: 215,
    isNew: false,
  },
  // ─── TEA ───────────────────────────────────────────────────────────────────
  {
    id: 's20',
    name: 'Spiced Masala Chai',
    category: 'Tea',
    type: 'beverages',
    isVeg: true,
    price: 130,
    description: 'Hot, aromatic milk tea brewed with crushed cardamom, ginger, cloves, cinnamon, and selected black tea leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80',
    popularity: 80,
    salesCount: 160,
    isNew: false,
  },
  // ─── MILKSHAKES ────────────────────────────────────────────────────────────
  {
    id: 's21',
    name: 'Double Chocolate Fudge Milkshake',
    category: 'Milkshakes',
    type: 'beverages',
    isVeg: true,
    price: 260,
    description: 'Thick milkshake blended with premium dark chocolate ice cream, loaded with fudge chunks and chocolate syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop&q=80',
    popularity: 91,
    salesCount: 280,
    isNew: true,
  },
  // ─── ICE CREAM ─────────────────────────────────────────────────────────────
  {
    id: 's22',
    name: 'Belgian Dark Chocolate Scoop',
    category: 'Ice Cream',
    type: 'desserts',
    isVeg: true,
    price: 180,
    description: 'Rich, creamy single scoop of traditional Belgian dark chocolate ice cream served in a waffle bowl.',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&auto=format&fit=crop&q=80',
    popularity: 86,
    salesCount: 145,
    isNew: false,
  },
  // ─── BROWNIES ──────────────────────────────────────────────────────────────
  {
    id: 's23',
    name: 'Warm Fudge Brownie with Hot Fudge',
    category: 'Brownies',
    type: 'desserts',
    isVeg: true,
    price: 240,
    description: 'Oven-fresh gooey chocolate fudge brownie drizzled with rich hot chocolate syrup and chocolate shavings.',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop&q=80',
    popularity: 93,
    salesCount: 300,
    isNew: true,
  },
  // ─── DONUTS ────────────────────────────────────────────────────────────────
  {
    id: 's24',
    name: 'Glazed Belgian Chocolate Donut',
    category: 'Donuts',
    type: 'desserts',
    isVeg: true,
    price: 160,
    description: 'Soft, raised yeast donut coated with a rich, glossy Belgian dark chocolate glaze and colored sprinkles.',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop&q=80',
    popularity: 85,
    salesCount: 190,
    isNew: false,
  },
  // ─── COMBO MEALS ───────────────────────────────────────────────────────────
  {
    id: 's25',
    name: 'Miraj Premium Cinema Combo',
    category: 'Combo Meals',
    type: 'combos',
    isVeg: true,
    price: 650,
    description: 'Includes Jumbo Caramel Popcorn + Cheese Loaded Nachos + 2 Large Soft Drinks of choice.',
    imageUrl: 'https://images.unsplash.com/photo-1618090584126-129cd1f3fbbb?w=400&auto=format&fit=crop&q=80',
    popularity: 99,
    salesCount: 650,
    isNew: false,
  },
];

export const OFFERS: Offer[] = [
  {
    id: 'of1',
    title: 'Miraj Elite Membership BOGO Offer',
    code: 'MIRAJBOGO',
    description: 'Buy 1 Ticket and Get the 2nd Ticket Free up to ₹400 for movies booked on IMAX & GOLD layouts.',
    type: 'membership',
    discountValue: 400,
    discountType: 'fixed',
    minAmount: 500,
    imageUrl: 'https://images.unsplash.com/photo-1540747737956-378724044432?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Active Elite Members. Requires booking minimum of 2 tickets.',
    expiryDate: '31 Dec 2026',
  },
  {
    id: 'of2',
    title: 'Imperial Bank Signature Credit Card',
    code: 'IMPSIG20',
    description: 'Flat 20% discount up to ₹250 on movies and 15% discount on food concessions using Signature card.',
    type: 'card',
    discountValue: 250,
    discountType: 'fixed',
    minAmount: 600,
    imageUrl: 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Paying using Imperial Bank Credit Cards. Min. transaction of ₹600.',
    expiryDate: '15 Nov 2026',
  },
  {
    id: 'of3',
    title: 'PrimePay Wallet Cashback Offer',
    code: 'PRIMECASH',
    description: 'Get assured cashback of 15% up to ₹150 directly in your PrimePay wallet on transactions above ₹500.',
    type: 'wallet',
    discountValue: 15,
    discountType: 'percentage',
    minAmount: 500,
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Paying via PrimePay Wallet. Min. transaction amount of ₹500.',
    expiryDate: '30 Sep 2026',
  },
  {
    id: 'of4',
    title: 'Weekend Cinephile Movie Treat',
    code: 'WEEKEND300',
    description: 'Save Flat ₹150 on booking 3 or more tickets. Use on Friday, Saturday, or Sunday showtimes.',
    type: 'cashback',
    discountValue: 150,
    discountType: 'fixed',
    minAmount: 800,
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Showtimes on Friday, Saturday, or Sunday. Booking minimum of 3 tickets.',
    expiryDate: '31 Aug 2026',
  },
  {
    id: 'of5',
    title: 'Aura Bank Debit Card Discount',
    code: 'AURADEBIT',
    description: 'Get flat 10% instant discount up to ₹100 on transactions using Aura Debit Cards.',
    type: 'card',
    discountValue: 10,
    discountType: 'percentage',
    minAmount: 500,
    imageUrl: 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Paying via Aura Bank Debit Cards. Min. transaction of ₹500.',
    expiryDate: '31 Oct 2026',
  },
  {
    id: 'of6',
    title: 'UPI Instant Cashback Delight',
    code: 'UPI50',
    description: 'Pay using any BHIM UPI app and get instant ₹50 cashback directly to your bank account.',
    type: 'upi',
    discountValue: 50,
    discountType: 'fixed',
    minAmount: 300,
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Applicable on verified BHIM UPI payments. Min. transaction ₹300.',
    expiryDate: '31 Dec 2026',
  },
  {
    id: 'of7',
    title: 'Luxe Gastronomy Combo Promotion',
    code: 'COMBOPROMO',
    description: 'Enjoy ₹100 off on ticket bookings when adding concessions totaling ₹500 or more to your order.',
    type: 'combo',
    discountValue: 100,
    discountType: 'fixed',
    minAmount: 700,
    imageUrl: 'https://images.unsplash.com/photo-1618090584126-129cd1f3fbbb?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Must include at least 1 ticket and 1 food concession item. Min. transaction ₹700.',
    expiryDate: '31 Dec 2026',
  },
  {
    id: 'of8',
    title: 'Aura Luxe Festival Special',
    code: 'FESTIVE15',
    description: 'Flat 15% discount up to ₹200 on all tickets during seasonal festive weekends.',
    type: 'festival',
    discountValue: 15,
    discountType: 'percentage',
    minAmount: 800,
    imageUrl: 'https://images.unsplash.com/photo-1540747737956-378724044432?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Valid on special festive holidays. Min. transaction ₹800.',
    expiryDate: '15 Nov 2026',
  },
  {
    id: 'of9',
    title: 'First-Time User Welcome Treat',
    code: 'FIRSTTICKET',
    description: 'Welcome to Miraj Cinemas! Get flat ₹100 discount on your very first booking.',
    type: 'first-time',
    discountValue: 100,
    discountType: 'fixed',
    minAmount: 300,
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80',
    eligibility: 'First-ever ticket purchase under verified account. Min. transaction ₹300.',
    expiryDate: '31 Dec 2026',
  },
  {
    id: 'of10',
    title: 'Luxe Platinum Tier Premium Deal',
    code: 'LUXEMEMBER',
    description: 'Flat ₹200 discount for verified Aura Luxe Platinum members on IMAX layouts.',
    type: 'membership',
    discountValue: 200,
    discountType: 'fixed',
    minAmount: 1000,
    imageUrl: 'https://images.unsplash.com/photo-1540747737956-378724044432?w=400&auto=format&fit=crop&q=80',
    eligibility: 'Verified Luxe Platinum tier accounts. Min. transaction ₹1000.',
    expiryDate: '31 Dec 2026',
  },
];

export const EVENTS: Event[] = [
  {
    id: 'ev1',
    title: 'Symphony of Stars: Orchestral Night',
    category: 'concert',
    date: 'Jul 10, 2026',
    venue: 'Royal Opera Symphony Arena, Delhi',
    price: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=500&auto=format&fit=crop&q=80',
    rating: '9.8 (1.2K reviews)',
  },
  {
    id: 'ev2',
    title: 'Laughter Overdrive: Standup Special',
    category: 'comedy',
    date: 'Jul 18, 2026',
    venue: 'Miraj Event Galleria Auditorium, Bengaluru',
    price: 499,
    imageUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eed262?w=500&auto=format&fit=crop&q=80',
    rating: '9.5 (3K reviews)',
  },
  {
    id: 'ev3',
    title: 'Ultimate Pitch: Live Football Screening',
    category: 'sports',
    date: 'Jul 04, 2026',
    venue: 'Waterfront Amphitheatre, Mumbai',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=80',
    rating: '9.9 (500 reviews)',
  },
  {
    id: 'ev4',
    title: 'The Phantom Odyssey: Musical Play',
    category: 'play',
    date: 'Aug 05, 2026',
    venue: 'Imperial Drama Palace Hall, Mumbai',
    price: 800,
    imageUrl: 'https://images.unsplash.com/photo-1503095391757-11176246f34f?w=500&auto=format&fit=crop&q=80',
    rating: '9.7 (750 reviews)',
  },
];

// Simple helper to generate showtimes dynamically
export function getShowtimesForMovieAndCinema(movieId: string, cinemaId: string): Showtime[] {
  const formats = ['IMAX 3D', '4DX', 'GOLD CLASS', '2D', '3D'];
  const times = ['09:45 AM', '11:30 AM', '01:15 PM', '02:45 PM', '04:30 PM', '06:15 PM', '07:45 PM', '09:30 PM', '11:00 PM'];
  const availabilities: ('available' | 'filling-fast' | 'almost-full')[] = ['available', 'filling-fast', 'almost-full'];

  const results: any[] = [];
  let seed = 0;
  for (let i = 0; i < movieId.length; i++) seed += movieId.charCodeAt(i);
  for (let i = 0; i < cinemaId.length; i++) seed += cinemaId.charCodeAt(i);

  const showtimeCount = 4 + (seed % 3);
  for (let i = 0; i < showtimeCount; i++) {
    const timeIdx = (seed + i * 2) % times.length;
    const formatIdx = (seed + i) % formats.length;
    const availIdx = (seed + i * 3) % availabilities.length;

    let price = 250;
    const format = formats[formatIdx];
    if (format === 'GOLD CLASS') price = 850;
    else if (format === 'IMAX 3D') price = 550;
    else if (format === '4DX') price = 480;
    else if (format === '3D') price = 320;

    results.push({
      id: `st-${movieId}-${cinemaId}-${i}`,
      cinemaId,
      movieId,
      time: times[timeIdx],
      format,
      price,
      availability: availabilities[availIdx],
    });
  }

  const parseTime = (t: string) => {
    const [time, modifier] = t.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (hours === 12) hours = 0;
    if (modifier === 'PM') hours += 12;
    return hours * 60 + minutes;
  };

  return results.sort((a, b) => parseTime(a.time) - parseTime(b.time));
}

// Generate Seat Grid for a Showtime
export function generateSeatsForShowtime(showtimeId: string): Seat[] {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'];
  const cols = 14;
  const seats: Seat[] = [];

  let hash = 0;
  for (let i = 0; i < showtimeId.length; i++) {
    hash = showtimeId.charCodeAt(i) + ((hash << 5) - hash);
  }

  rows.forEach((row, rowIdx) => {
    let category: 'VIP' | 'Premium' | 'Regular' = 'Regular';
    let price = 250;
    if (rowIdx < 4) {
      category = 'Regular';
      price = 250;
    } else if (rowIdx < 8) {
      category = 'Premium';
      price = 450;
    } else {
      category = 'VIP';
      price = 850;
    }

    if (showtimeId.includes('IMAX')) {
      price += 100;
    } else if (showtimeId.includes('GOLD')) {
      price += 300;
    }

    for (let col = 1; col <= cols; col++) {
      const seatId = `${row}-${col}`;
      const isBookedSeed = Math.abs(Math.sin(hash + rowIdx * col + col)) * 100;
      const status: 'available' | 'booked' = isBookedSeed < 45 ? 'booked' : 'available';

      seats.push({
        id: seatId,
        row,
        number: col,
        category,
        price,
        status,
      });
    }
  });

  return seats;
}

export function getMoviesForCinema(cinemaId: string): Movie[] {
  let seed = 0;
  for (let i = 0; i < cinemaId.length; i++) seed += cinemaId.charCodeAt(i);

  const nowShowing = MOVIES.filter((m) => m.status === 'now-showing');
  const comingSoon = MOVIES.filter((m) => m.status === 'coming-soon');

  const selectedNowShowing = nowShowing.filter((_, idx) => (seed + idx) % 2 === 0 || (seed + idx) % 3 === 0);
  const selectedComingSoon = comingSoon.filter((_, idx) => (seed + idx) % 2 === 0);

  const finalNowShowing = selectedNowShowing.length >= 3 ? selectedNowShowing : nowShowing.slice(0, 5);
  const finalComingSoon = selectedComingSoon.length >= 1 ? selectedComingSoon : comingSoon.slice(0, 2);

  return [...finalNowShowing, ...finalComingSoon];
}

export function getCinemasForLocation(city: string, locality: string): Cinema[] {
  const baseNames = [
    "MIRAJ LUXE DIRECTOR'S CUT",
    'MIRAJ LUXE IMAX & PXL',
    'MIRAJ LUXE PRESTIGE',
    'MIRAJ GOLD CLASS',
    'MIRAJ CINEMAS',
  ];
  const distanceSuffixes = ['1.2 km away', '3.5 km away', '5.1 km away', '6.8 km away', '8.4 km away'];
  const amenitiesList = [
    ['Recliner Seats', 'Valet Parking', 'Gourmet Menu', 'Dolby Atmos'],
    ['Recliner Seats', 'Elite Lounge', 'Playhouse Kids Area', 'Laser Projection'],
    ['Plush Seating', 'Gourmet Kitchen', 'Personal Butler', 'Bar Lounge'],
    ['Full Sleeper Beds', 'Heated Seats', 'Chef Kitchen', 'Exclusive Lounge'],
    ['Dolby Atmos', 'Cafe Lounge', 'Parking Available'],
  ];
  const formatsList = [
    ['IMAX 3D', '4DX', 'GOLD CLASS', '2D'],
    ['IMAX 3D', 'IMAX 2D', '3D', '2D'],
    ['3D', '2D', 'GOLD CLASS'],
    ['GOLD CLASS', '2D'],
    ['3D', '2D', '4DX'],
  ];
  const ratings = [4.9, 4.8, 4.7, 4.9, 4.4];
  const streets = ['Saraswati Road', 'District Centre', 'Main Ring Road', 'Vandana Vihar', 'Marina Road'];

  const result: Cinema[] = [];
  let hash = 0;
  const combo = `${city}-${locality}`;
  for (let i = 0; i < combo.length; i++) hash += combo.charCodeAt(i);

  const cinemaCount = 3 + (hash % 2);

  for (let idx = 0; idx < cinemaCount; idx++) {
    const nameIndex = (hash + idx) % baseNames.length;
    const distanceIndex = (hash + idx * 2) % distanceSuffixes.length;
    const amenitiesIndex = (hash + idx * 3) % amenitiesList.length;
    const formatsIndex = (hash + idx * 4) % formatsList.length;
    const ratingIndex = (hash + idx) % ratings.length;
    const streetIndex = (hash + idx) % streets.length;

    result.push({
      id: `cin-${city.toLowerCase().replace(/\s+/g, '-')}-${locality.toLowerCase().replace(/\s+/g, '-')}-${idx + 1}`,
      name: `${baseNames[nameIndex]}, ${locality.toUpperCase()}`,
      distance: distanceSuffixes[distanceIndex],
      formats: formatsList[formatsIndex],
      amenities: amenitiesList[amenitiesIndex],
      rating: ratings[ratingIndex],
      location: `${streets[streetIndex]}, Near Centroid Park, ${locality}, ${city}`,
    });
  }

  return result;
}
