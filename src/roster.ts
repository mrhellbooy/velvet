const base = import.meta.env.BASE_URL

export type RosterCreator = {
  name: string
  role: string
  city: string
  handle: string
  credential: string
  bio: string
  image: string
  films?: string
  tags: string[]
}

/**
 * The Velvet collective — a fictional, world-class roster.
 * Portraits are AI-generated illustrations; names, credentials and bios are
 * invented for this design prototype and do not identify real people.
 */
export const roster: RosterCreator[] = [
  {
    name: 'Sienna Rose',
    role: 'Film Director',
    city: 'London',
    handle: '@sienna.rose',
    credential: 'Festival-selected storyteller',
    bio: 'Sienna builds worlds that feel like secrets worth sharing — smoky rooms, held glances, endings you think about for days. Her short films have travelled from London basements to festival main screens.',
    image: `${base}creators/p01.jpg`,
    films: '3 films',
    tags: ['Slow burn', 'Night exteriors', 'Dialogue-led'],
  },
  {
    name: 'Aria Vale',
    role: 'Composer',
    city: 'Milan',
    handle: '@aria.vale',
    credential: 'Sound architect of the after-hours',
    bio: 'Aria scores desire like weather — slow fronts of strings, sudden warm rain. Trained at the conservatory and raised on club floors, she writes music that lives between the classical and the 3 a.m.',
    image: `${base}creators/p03.jpg`,
    films: '3 films',
    tags: ['Original scores', 'Analog synths', 'Silence as instrument'],
  },
  {
    name: 'Nia Bloom',
    role: 'Dance Artist',
    city: 'New York',
    handle: '@nia.bloom',
    credential: 'Movement as a second language',
    bio: 'Nia choreographs the pause before the touch. A company dancer turned screen artist, she treats the camera as a partner — never leading, always listening.',
    image: `${base}creators/p05.jpg`,
    films: '2 films',
    tags: ['Choreography', 'Long takes', 'Intimacy direction'],
  },
  {
    name: 'Zara Moon',
    role: 'Photographer',
    city: 'Paris',
    handle: '@zara.moon',
    credential: 'Light, collected',
    bio: 'Zara photographs the hour when rooms turn golden and strangers turn honest. Her portrait series on night workers hangs in three European galleries.',
    image: `${base}creators/p06.jpg`,
    films: '2 films',
    tags: ['Portraiture', 'Golden hour', 'Editorial'],
  },
  {
    name: 'Kenji Watanabe',
    role: 'Cinematographer',
    city: 'Tokyo',
    handle: '@kenji.w',
    credential: 'Two-time Aperture Prize laureate',
    bio: 'Kenji is a magician with a single source. Whether it is a kitchen bulb or a Tokyo skyline, he finds the frame where light becomes character — and he waits, patiently, for the moment the room agrees with him.',
    image: `${base}creators/p02.jpg`,
    tags: ['Natural light', 'Anamorphic', 'City symphonies'],
  },
  {
    name: 'Rafael Moreno',
    role: 'Photographer',
    city: 'Mexico City',
    handle: '@rafael.m',
    credential: 'Master of available light',
    bio: 'Rafael chases the unrepeatable — a laugh caught mid-turn, sunlight crossing a wall for four seconds. His street-to-studio practice has made him one of the most sought-after image-makers of his generation.',
    image: `${base}creators/p04.jpg`,
    tags: ['Documentary eye', 'Warm tones', 'Candid'],
  },
  {
    name: 'Priya Raman',
    role: 'Music Producer',
    city: 'Mumbai → Los Angeles',
    handle: '@priya.produces',
    credential: 'Chart-topping genre-breaker',
    bio: 'Priya packs a stadium into a bedroom demo. She produces records that refuse to sit still — tabla under trap, carnatic runs over deep house — and is the call for artists who want courage in their arrangements.',
    image: `${base}creators/p07.jpg`,
    tags: ['Production', 'Fusion', 'Vocal design'],
  },
  {
    name: 'Theo Lindqvist',
    role: 'Film Director',
    city: 'Stockholm',
    handle: '@theo.l',
    credential: 'Scandinavia’s quiet auteur',
    bio: 'Theo makes films at the volume of a held breath. His winter-lit dramas have swept Nordic festivals, and his trademark — the cut that arrives one beat later than you expect — has a generation of directors copying it.',
    image: `${base}creators/p08.jpg`,
    tags: ['Slow cinema', 'Winter light', 'Ensemble casts'],
  },
  {
    name: 'Iris Chen',
    role: 'Digital Artist',
    city: 'Shanghai → New York',
    handle: '@iris.builds',
    credential: 'Biennale-featured visual architect',
    bio: 'Iris builds images that could not exist before computers — architecture folding into fabric, faces dissolving into data-weather. Her installations have anchored two biennales and one very memorable fashion week.',
    image: `${base}creators/p09.jpg`,
    tags: ['Generative art', 'Motion', 'Installation'],
  },
  {
    name: 'Marcus Bell',
    role: 'Poet & Essayist',
    city: 'New York',
    handle: '@marcus.bell',
    credential: 'Bestselling voice of his generation',
    bio: 'Marcus writes the sentences people underline. His essay collections on city life, tenderness and ambition have sold half a million copies, and his voiceovers give velvet films their literary spine.',
    image: `${base}creators/p10.jpg`,
    tags: ['Voiceover', 'Essays', 'Lyric nonfiction'],
  },
]
