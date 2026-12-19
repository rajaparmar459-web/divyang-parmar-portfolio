export const ARTIST_PROFILE = {
  name: 'Divyang Parmar',
  title: '2D Game Artist',
  subtitle: 'Characters • Game UI • Environments • Store Key Art',
  location: 'Ahmedabad, India (Open to Remote)',
  email: 'parmardev423@gmail.com',
  phone: '+91 95582 90838',
  experienceYears: '3+ Years',
  cvPath: './Divyang_Parmar_CV_2026.pdf',
  summary:
    '2D Game Artist with 3+ years of production experience shipping casual, kids, hidden-object, and puzzle mobile titles on Google Play. Combines strong fundamentals in character design, clean UI/UX, and prop illustration with AI-accelerated ideation—hand-refining every asset in Photoshop and Illustrator for cohesive, store-ready game art.',
  highlights: [
    { value: '3+ Yrs', label: 'Mobile Game Art Production' },
    { value: '3+ Live', label: 'Shipped Google Play Titles' },
    { value: '200+', label: 'Levels, Scenes & Mini-Game Screens' },
    { value: 'PS + AI', label: 'Hand-Refined AI-Assisted Pipeline' },
  ],
};

export const DISCIPLINE_FILTERS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'characters', label: 'Characters & Mascots' },
  { id: 'environments', label: 'Environments & Landmarks' },
  { id: 'ui', label: 'Game UI & Icons' },
  { id: 'props', label: 'Props & Mini-Games' },
];

export const SHIPPED_GAMES = [
  {
    id: 'piggy',
    title: 'Baby Pig Care : Pet Games',
    studio: 'Fabulous Fun',
    genre: 'Kids Virtual Pet & Mini-Games',
    categoryBadge: 'Soft-Shaded Cartoon',
    category: 'Educational • Kids 3+',
    rating: '4.1★',
    downloads: '10K+',
    playUrl: 'https://play.google.com/store/apps/details?id=com.fabulousfun.piggypet',
    icon: './games/piggy/icon.png',
    accent: '#FF6B9D',
    accentSecondary: '#FFD166',
    disciplines: ['characters', 'ui', 'props', 'environments'],
    tagline:
      'Warm, expressive cartoon character art, multi-room daycare scenes, and tactile kids-friendly UI & dress-up systems.',
    gameplaySummary:
      '15-activity toddler and preschool virtual pet daycare game teaching daily routines, good habits, shapes, and emotions through playful pretend-play mini-games.',
    gameModes: [
      'Morning Wake-Up & Potty Training',
      'Bubble Bath & Grooming',
      'Wardrobe Dress-Up',
      'Fruit & Juice Feeding',
      'Pig Doctor Checkup',
      'Box Balance',
      'Balloon Ride',
      'Emotion Play & Bubbles',
      'Circus Fun & Trampoline',
      'Shape Builder',
      'Farm Home Cleaning',
      'Glow Farm & Pig Magician',
    ],
    deliverables: [
      'Lead mascot piglet + secondary circus elephant character with expressive emotion states (Emotion Play, bath, doctor, circus)',
      'Modular dress-up wardrobe layering (hats, starry jackets, shoes, accessories) & high-contrast selection cards',
      'Cozy painted rooms (bedroom, potty bathroom, dining table, farm home, circus stage) with warm atmospheric glow',
      'Daily-routine & mini-game props: doctor stethoscope, thermometer, syrup, bath bubbles, balance boxes, balloon pump, shapes & Play Store key art',
    ],
    palette: [
      { name: 'Piggy Pink', hex: '#F78DB4' },
      { name: 'Barn Amber', hex: '#F59E0B' },
      { name: 'Sky Aqua', hex: '#38BDF8' },
      { name: 'Circus Violet', hex: '#A855F7' },
    ],
    screenshots: [
      {
        src: './games/piggy/shot-1.jpg',
        label: 'Bedroom Wake-Up Scene',
        focus: 'Lighting & Character Mood',
        note: 'Warm morning sunbeams through circular window, soft rim-lighting on mascot, and glowing animated alarm clock prop.',
      },
      {
        src: './games/piggy/shot-2.jpg',
        label: 'Interactive Daily Routine',
        focus: 'Facial States & Onboarding UI',
        note: 'Expressive character reaction, comic speech bubble, and high-contrast white-gloved tutorial pointer.',
      },
      {
        src: './games/piggy/shot-3.jpg',
        label: 'Wardrobe & Dress-Up System',
        focus: 'Modular Outfit Layering',
        note: 'Clean top-bar item cards with glow-selected states and layered jacket, cap, and sneaker assets.',
      },
      {
        src: './games/piggy/shot-4.jpg',
        label: 'Feeding & Food Props',
        focus: 'Glossy Prop Rendering',
        note: 'Appetizing fruit illustrations (apple, grapes, pears), checkered tablecloth, and playful crumb overlays.',
      },
      {
        src: './games/piggy/shot-5.jpg',
        label: 'Circus Mini-Game Stage',
        focus: 'Secondary Character & Stage',
        note: 'Ringmaster elephant character, wooden circus stage, balancing beach ball, magic wand, and sparkle VFX.',
      },
      {
        src: './games/piggy/shot-6.jpg',
        label: 'Store Feature & Play Key Art',
        focus: 'Store Conversion Art',
        note: 'Bold outlined typography banners and saturated color-coded strips designed for Play Store readability.',
      },
    ],
  },
  {
    id: 'pigeon',
    title: 'Find The Pigeon Hidden Game',
    studio: 'Fabulous Fun',
    genre: 'Hidden Object & World Puzzle',
    categoryBadge: 'Illustrated Environments',
    category: 'Puzzle • 100+ Levels',
    rating: '3.2★',
    downloads: '10K+',
    playUrl:
      'https://play.google.com/store/apps/details?id=com.fabulousfun.findthepigeon.hiddenobject',
    icon: './games/pigeon/icon.png',
    accent: '#22D3EE',
    accentSecondary: '#FACC15',
    disciplines: ['environments', 'characters', 'ui'],
    tagline:
      '100+ hand-drawn style global landmark illustrations, disguised pigeon poses, and world-map progression UI.',
    gameplaySummary:
      'Relaxing seek-and-find hidden object puzzle spanning 100+ progressive levels across global landmark worlds with an interactive magnifying-glass hint system and unlockable regions.',
    gameModes: [
      '100+ Progressive Levels',
      'Egypt Ruins & Desert',
      'Italy & Venetian Canals',
      'France & Paris Plazas',
      'England & Japan Worlds',
      'Magnifying Glass Hints',
      'Disguised Pigeon Variants',
      'World Unlock Map',
    ],
    deliverables: [
      'Detailed architectural scenes across global landmarks (Egypt, France, Italy, England, Germany, Japan)',
      'Multi-pose pigeon variations designed to blend naturally into architectural depth & rooflines',
      'World-unlock badge medallions with locked/unlocked visual states, gold padlocks & ribbon banners',
      'Hint magnifying-glass UI, glowing cyan discovery rings, and feather particle feedback assets',
    ],
    palette: [
      { name: 'Horizon Cyan', hex: '#22D3EE' },
      { name: 'Sandstone Gold', hex: '#EAB308' },
      { name: 'Pigeon Slate', hex: '#64748B' },
      { name: 'Royal Plum', hex: '#7E22CE' },
    ],
    screenshots: [
      {
        src: './games/pigeon/shot-1.jpg',
        label: 'Egyptian Temple Scene',
        focus: 'Architectural Line & Light',
        note: 'Hand-inked sandstone columns with sunset sky gradient, multi-plane pigeon placement, and cyan discovery rings.',
      },
      {
        src: './games/pigeon/shot-2.jpg',
        label: '100+ World Landmark Collage',
        focus: 'High-Volume Scene Art',
        note: 'Consistent ink-and-wash palette across Venice canals, Leaning Tower of Pisa, Notre-Dame, and Paris plazas.',
      },
      {
        src: './games/pigeon/shot-3.jpg',
        label: 'Hint Magnifier & Feather VFX',
        focus: 'Gameplay Feedback UI',
        note: 'Stylized magnifying glass prop isolating target silhouette with floating feather particles and depth-of-field backdrop.',
      },
      {
        src: './games/pigeon/shot-4.jpg',
        label: 'European Canal Discovery',
        focus: 'Camouflage & Color Contrast',
        note: 'White & slate pigeon variants balanced against warm European facades for fair yet challenging visual scanning.',
      },
      {
        src: './games/pigeon/shot-5.jpg',
        label: 'World Progression Map UI',
        focus: 'Level Select & Lock States',
        note: 'Circular landmark medallions (Italy, England, France, Egypt, Japan) with crisp locked/unlocked hierarchy.',
      },
    ],
  },
  {
    id: 'tricky',
    title: 'Tricky Puzzle: Antistress Game',
    studio: 'Fabulous Fun',
    genre: '100+ Mini-Games & ASMR Puzzle',
    categoryBadge: 'Clean Vector & 2.5D',
    category: 'Simulation • 100+ Mini-Games',
    rating: '4.2★',
    downloads: '10K+',
    playUrl:
      'https://play.google.com/store/apps/details?id=com.fabulousfun.trickyantistresspuzzle',
    icon: './games/tricky/icon.png',
    accent: '#FB923C',
    accentSecondary: '#38BDF8',
    disciplines: ['ui', 'props'],
    tagline:
      '100+ distinct mini-game icon tiles, crisp vector props with state changes, and snappy casual HUD design.',
    gameplaySummary:
      'Mind Relax: 100+ Tricky Puzzles & Antistress ASMR — a minimalist pastel collection of oddly satisfying ASMR sensory toys, DIY repairs, logic sorting, precision challenges, and brain teasers.',
    gameModes: [
      'ASMR Bubble & Balloon Pop',
      'Drag & Drop Desk Packing',
      'Smash Party & Wooden Cutter',
      'Electric Unlock & Charger',
      'Twisty Tracks & Spinny Fun',
      'Hoop, Ball & Color Sorting',
      'DIY Repairs & Cleanup',
      'Car Parking & Arrow Puzzle',
      'Memory Cards & Riddles',
    ],
    deliverables: [
      '100+ unique mini-game thumbnail icons spanning ASMR, sorting, DIY repair, physics, Twisty Tracks & Spinny Fun',
      'Clean vector & 2.5D prop sets with intact-vs-interacted states (crushed soda cans, switches, rotary dials, tools)',
      'Tactile home-screen collage on graph-paper grid with bold orange/blue UI iconography',
      'Pop-art soda-tab app icon built for high click-through visibility on Google Play',
    ],
    palette: [
      { name: 'Action Orange', hex: '#F97316' },
      { name: 'Grid Cream', hex: '#FEF3C7' },
      { name: 'UI Cobalt', hex: '#3B82F6' },
      { name: 'Pop Cyan', hex: '#06B6D4' },
    ],
    screenshots: [
      {
        src: './games/tricky/shot-1.jpg',
        label: 'Title Screen & Casual HUD',
        focus: 'Main Menu & Prop Collage',
        note: 'Graph-paper canvas framed by playful vector props (pencil, tape, bowling ball, soda can) and clean play/settings HUD.',
      },
      {
        src: './games/tricky/shot-2.jpg',
        label: 'Top-Down Desk Sorting Level',
        focus: 'Clean Functional Readability',
        note: 'Minimalist top-down laptop, coffee cup, calculator, and packing box with crisp drag-and-drop visual cue.',
      },
      {
        src: './games/tricky/shot-3.jpg',
        label: 'Smash Party State Props',
        focus: 'Before / After Prop States',
        note: 'Intact vs. crumpled soda can vectors with glowing hammer impact and comic motion lines.',
      },
      {
        src: './games/tricky/shot-4.jpg',
        label: 'Electric Switch Puzzle',
        focus: 'Interactive Mechanism Art',
        note: 'Bolted panel plate with lightning icon, brick wall texture, and clear tap-zone finger feedback.',
      },
      {
        src: './games/tricky/shot-5.jpg',
        label: '100+ Mini-Game Icon Grid',
        focus: 'High-Volume Iconography',
        note: 'Uniform rounded-tile card system showcasing 15+ distinct mini-game themes at instant thumbnail legibility.',
      },
      {
        src: './games/tricky/shot-6.jpg',
        label: 'Additional Mini-Game Visuals',
        focus: 'Vector Style Consistency',
        note: 'Unified stroke weight, soft shadows, and vibrant palette harmony across dozens of diverse mechanics.',
      },
    ],
  },
];

export const ONGOING_PROJECTS = [
  {
    id: 'apex',
    isOngoing: true,
    mediaWide: true,
    title: 'APEX STADIUM X — Action Racing',
    studio: 'In Development',
    genre: '2D Physics Stunt & Hill-Climb Racing',
    categoryBadge: 'Anime-Arcade Vector',
    category: 'Ongoing Project • Playable Web Build',
    downloads: 'Live Prototype',
    ctaLabel: 'Play Live Build',
    playUrl: 'https://apex-stadium-x-racing.airy-swift-9020.chatgpt.site/',
    icon: './games/apex/intro_machines.webp',
    accent: '#00E5FF',
    accentSecondary: '#FFC400',
    disciplines: ['characters', 'environments', 'ui', 'props'],
    tagline:
      'High-energy 2D side-scrolling physics stunt & action racer featuring anime-arcade rider art, 10 custom bikes & cars, 3 scenic biomes, and skewed motorsport UI.',
    gameplaySummary:
      'Ongoing interactive 2D physics racing build spanning 30 levels across 3 unlockable biomes with nitro boost, fuel & grip management, speed-gate braking challenges, 4 vehicle upgrade tracks, and rider skin customization.',
    gameModes: [
      'Ongoing In-Development Build',
      '3 Biomes · 30 Progressive Levels',
      'Vex & Kuro Riders + 6 Gear Skins',
      '5 Bikes & 5 Cars Garage',
      'Nitro Boost & Fuel Physics',
      'Speed Gates & Stunt Flips',
      'Engine / Suspension / Tires / Fuel Upgrades',
      'Desktop & Mobile Landscape Controls',
    ],
    deliverables: [
      'Anime-arcade character illustrations & modular helmet/suit gear sheets for Vex and Kuro (6 unlockable colorways)',
      '10 side-profile vehicle asset sheets across Dirt/Superbikes (Glacier MX, Razor RR) and Cars (Coast Roadster, Summit 4x4, Ion Speedster)',
      'Full-bleed sunrise stadium key art, chrome logo lockup, and 3 parallax track biomes (Sunlit Pine Valley, Amber Canyon, Twilight Peaks)',
      'Skewed motorsport HUD & UI: live fuel/nitro bars, REV tachometer, speedometer, level elevation sparklines & touch pedals',
    ],
    palette: [
      { name: 'Midnight Pit', hex: '#0B1829' },
      { name: 'Racing Gold', hex: '#FFC400' },
      { name: 'Nitro Cyan', hex: '#00E5FF' },
      { name: 'Crimson X', hex: '#E62E2D' },
    ],
    screenshots: [
      {
        src: './games/apex/intro_stadium.webp',
        label: 'Sunrise Stadium Track Key Art',
        focus: 'Title Backdrop & Lighting',
        note: 'Full-bleed racing stadium illustration with floodlights, packed grandstands, checkered flags, and alpine sunrise.',
        isCover: true,
      },
      {
        src: './games/apex/tracks.webp',
        label: '3 Track Biome Environments',
        focus: 'Biome Environment Art',
        note: 'Triptych environment showcase across Sunlit Pine Valley, Amber Canyon desert arches, and Twilight Peaks aurora tracks.',
        isCover: true,
      },
      {
        src: './games/apex/lineup.webp',
        label: 'Vex & Kuro — Rival Rider Lineup',
        focus: 'Anime-Arcade Character Art',
        note: 'Full-body hero racer illustrations in armored red and magenta racing suits built for title intros and rider select.',
      },
      {
        src: './games/apex/cars.png',
        label: 'Custom Cars Fleet (5+ Vehicles)',
        focus: 'Side-Profile Vehicle Assets',
        note: 'Clean side-scrolling vehicle art including Coast Roadster, Baja Firefly, Scarlet Six, Summit 4x4, and Ion Speedster.',
      },
      {
        src: './games/apex/bikes.png',
        label: 'Motorbikes & Cruisers Sheet',
        focus: 'Vehicle & Suspension Detail',
        note: 'Detailed 2D motorbike fleet spanning Glacier MX dirt bikes, Copper V-Twin, Mango scooter, Violet Street, and Razor RR.',
      },
      {
        src: './games/apex/people.png',
        label: 'Modular Rider Heads & Suit Skins',
        focus: 'Character Customization Assets',
        note: 'Modular side-profile rider portraits and swappable racing vests engineered for in-game helmet and suit skin selection.',
      },
      {
        src: './games/apex/intro_title.webp',
        label: 'APEX STADIUM X Logo & Key Art',
        focus: 'Title Typography & Branding',
        note: 'Chrome metallic bevel lettering with racing gold accents, checkered flags, and crimson X emblem.',
      },
    ],
  },
];

export const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Concept & AI-Accelerated Exploration',
    tools: ['Antigravity', 'Copilot', 'Gemini / ChatGPT'],
    description:
      'Rapidly explore silhouettes, color scripts, and level themes using targeted prompt engineering and reference boards—cutting early ideation time while locking style direction.',
  },
  {
    step: '02',
    title: 'Hand-Crafted Vector & Painted Polish',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    description:
      'Refine, overpaint, or rebuild every asset by hand—fixing anatomy, lighting, clean silhouettes, and organizing crisp layered PSDs/vectors ready for Unity/2D slicing.',
  },
  {
    step: '03',
    title: 'Game UI, Store Key Art & Polish',
    tools: ['Game UI / HUD', 'Store Screenshots', 'Basic After Effects'],
    description:
      'Design readable mobile HUDs, 100+ icon systems, Play Store icons/screenshots, and clean visual polish engineered for player clarity and conversion.',
  },
];

export const TOOL_STACK = [
  {
    category: 'Core 2D & Vector',
    items: ['Adobe Photoshop', 'Adobe Illustrator', 'Character & Prop Design', 'Game UI / HUD', 'Iconography & Typography'],
  },
  {
    category: 'Store Art & Support',
    items: ['Store Icons & Screenshots', 'Play Store Feature Banners', 'Basic After Effects', 'UI Polish & Slicing'],
  },
  {
    category: 'AI Production Workflow',
    items: ['Antigravity', 'Copilot', 'ChatGPT & Gemini', 'Generative Fill & Upscaling'],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    role: 'Game Artist',
    company: 'Mfinity Infotech',
    period: '19 Nov 2024 – Present',
    points: [
      'Create 2D characters, props, backgrounds, icons, and UI screens for live mobile games.',
      'Use AI-assisted workflows to speed up art production and explore variations rapidly.',
      'Maintain strict visual style consistency across multi-level titles and collaborate with dev teams on implementation.',
    ],
  },
  {
    role: '2D Artist (Fresher)',
    company: 'Virtual Filaments Pvt. Ltd., Ahmedabad',
    period: '2023 – 2024',
    points: [
      'Created 2D artwork and visual assets for games.',
      'Designed high-engagement social media posts and promotional creatives.',
      'Assisted with UI polish and basic motion assets (After Effects).',
    ],
  },
  {
    role: 'Diploma in IT – Graphics Design',
    company: 'Indian Institute of Design, Ahmedabad',
    period: 'Education',
    points: [
      'Foundation in visual communication, typography, colour theory, composition, and digital illustration.',
      'Languages: English, Hindi, Gujarati.',
    ],
  },
];
