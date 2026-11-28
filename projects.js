// Portfolio data. To add a project, add an object here; main.js renders it.
// media.type: "video" (local mp4), "image" (local image), "youtube" (video id), or "none".
// Order matters: the featured card and the next 6 use the big tiles, the rest go to the smaller portrait grid.
// tags: "mobile", "ai", "tools", "web" (kept as data; the filter bar was removed).
// reel (optional): portrait media for the Reels view. { type: "video", src, poster } or { type: "images", srcs: [...] }.
//   Without it, Reels falls back to media (cropped to fill the screen).

// short / yearShort (optional): compact text for grid tiles; the full tagline and year stay for the featured card and Reels.
// media.type "clip": local video shown as a poster first, played on click. portrait: true for 9:16 clips.
// shots (optional): screenshot paths shown as a strip under the card text.
const shots = (slug, n) => Array.from({ length: n }, (_, i) => `assets/${slug}/shot${i + 1}.webp`);

window.PROJECTS = [
  {
    id: "taptapdash",
    title: "Tap & Dash",
    year: "2026",
    featured: true,
    short: "One-button tower descent: tap to jump, tap again to dash down through 30 worlds and 6 bosses.",
    tagline: "One-button tower descent game. Tap to jump, tap again to dash down, and keep falling through 30 worlds, 23 kinds of enemies and 6 bosses.",
    tags: ["mobile", "ai", "tools", "web"],
    media: { type: "clip", src: "assets/taptapdash/kit/trailer_en.mp4", poster: "assets/taptapdash/kit/cover.webp", portrait: true },
    shots: ["assets/taptapdash/kit/shot_worlds.webp", "assets/taptapdash/kit/shot_powers.webp", "assets/taptapdash/kit/shot_creatures.webp",
            "assets/taptapdash/kit/shot_bosses.webp", "assets/taptapdash/kit/shot_mechanics.webp", "assets/taptapdash/kit/worlds_poster.webp"],
    stack: ["Unity 6", "C#", "URP", "Python + Skia", "Poki SDK", "Google Play Games", "Unity IAP", "Unity MCP"],
    facts: [
      "Web (Poki) and Android (Play Games, IAP); Turkish and English"
    ],
    links: []
  },
  {
    id: "sidewreck",
    title: "SIDEWRECK",
    year: "2026",
    tagline: "Side-view 1v1 car brawler in a night-time scrapyard. Build your car, bolt on spikes, sponges and rockets, and hit the other car's roof.",
    short: "1v1 car brawler in a scrapyard: build your car, hit the other car's roof.",
    tags: ["mobile", "ai"],
    media: { type: "clip", src: "assets/sidewreck/gameplay.mp4", poster: "assets/sidewreck/cover.webp", portrait: false },
    shots: shots("sidewreck", 6),
    stack: ["Unity 6", "C#", "Photon Fusion 2", "Blender scripts", "skia-python"],
    facts: [
      "Online play: host-authoritative damage, client-side prediction, about 9 kB/s of traffic",
      "Prediction error measured on simulated 50-150 ms links with packet loss",
      "3 cars, 3 arenas, 10 parts, bots and a training mode; 73 tests"
    ],
    links: []
  },
  {
    id: "hex-strategy",
    title: "Hex Strategy",
    year: "2026",
    tagline: "Turn-based fantasy strategy on a hex map. Explore with your hero, take mines, grow your town, then fight tactical battles and sieges with five factions.",
    short: "Turn-based fantasy strategy: explore, build towns, fight hex battles.",
    tags: ["ai", "tools"],
    media: { type: "clip", src: "assets/hex-strategy/gameplay.mp4", poster: "assets/hex-strategy/cover.webp", portrait: false },
    shots: shots("hex-strategy", 7),
    stack: ["Godot 4", "GDScript"],
    facts: [
      "Five factions loaded from data, 16 units each; head-to-head win rates stay within 43-56% at equal gold",
      "Hero skills, a 16-spell mage guild, unit abilities and walled sieges with towers",
      "Map and campaign editors, a touch layout for phones; 444 tests"
    ],
    links: []
  },
  {
    id: "skip-and-dive",
    title: "Skip & Dive",
    year: "2026",
    tagline: "One-touch rhythm runner. Skip, skip again, then dive: through logs, under water, across ice. Each of the five levels is synced to its own track.",
    short: "One-touch rhythm runner: five levels, each synced to its own track.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/skip-and-dive/gameplay.mp4", poster: "assets/skip-and-dive/cover.webp", portrait: false },
    shots: shots("skip-and-dive", 7),
    stack: ["Unity 6", "C#", "Fixed-step sim", "skia-python", "numpy audio"],
    facts: [
      "The music is the clock; the same taps give the same run at 30, 60 and 120 FPS",
      "A bot finishes every level and measures how early or late each tap can be (tightest window 99 ms)",
      "The whole world is drawn in 6-10 draw calls with one shader"
    ],
    links: []
  },
  {
    id: "color-path",
    title: "Color Path",
    year: "2025",
    tagline: "Slide colored cubes along fixed paths to their own finish tiles. Every step peels a layer and stepping on the wrong color loses the level, so the order of moves is the puzzle. 197 levels in a 2D and a 3D mode.",
    short: "Slide colored cubes to their finish tiles; the order of moves is the puzzle.",
    tags: ["mobile", "tools"],
    media: { type: "clip", src: "assets/color-path/promo.mp4", poster: "assets/color-path/cover.webp", portrait: false },
    shots: shots("color-path", 7),
    stack: ["Unity 6", "C#", "URP", "DOTween", "Editor tooling"],
    facts: [
      "Rules live in a plain C# simulation with a solver; a bot plays every level with it to prove each one can be solved",
      "Level authoring tool inside the Unity Editor; the same levels drive both the 2D and the 3D view",
      "Undo, hints, star ratings, a daily puzzle and level select; Turkish and English"
    ],
    links: []
  },
  {
    id: "snake-color",
    title: "Snake Color",
    year: "2025",
    tagline: "One-thumb arcade snake: tap left or right to steer, eat colored dots, and three of the same color in your tail pop. Keep the tail short or the run ends.",
    short: "One-thumb snake: three of the same color in your tail pop.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/snake-color/gameplay.mp4", poster: "assets/snake-color/cover.webp", portrait: false },
    shots: shots("snake-color", 6),
    stack: ["Unity 6", "C#", "Input System"],
    facts: [
      "Dots spawn with Poisson disc sampling so colors never clump",
      "Tail segments sit on the head's path by arc length (ring buffer), so spacing stays even at any speed",
      "Core rules in plain C# with 35 EditMode tests; the Android build is about 21 MB"
    ],
    links: []
  },
  {
    id: "siege-defender",
    title: "Siege Defender",
    year: "2026",
    tagline: "Lane-based tower defense with a squad-collecting meta. Place units on the grid, hold the line against waves, then recruit, train and build squads between stages.",
    short: "Tower defense on a grid: place units, hold the line, build squads.",
    tags: ["ai", "tools"],
    media: { type: "clip", src: "assets/siege-defender/gameplay.mp4", poster: "assets/siege-defender/cover.webp", portrait: false },
    shots: shots("siege-defender", 7),
    stack: ["Unity 6", "C#", "GitHub Actions"],
    facts: [
      "Deterministic battle simulation with command recording and replay",
      "Recruitment banners with rate tables, 10-pulls and history; squads, daily tasks, shop and story scenes",
      "Stage, unit, enemy and story editors; 674 EditMode and 40 PlayMode tests"
    ],
    links: []
  },
  {
    id: "unblock-road",
    title: "Unblock Road 3D – Car Slider",
    year: "2023–2024 · 2KeK Games · published on Google Play, now removed",
    tagline: "Timing puzzle on looping tracks: tap the red, yellow and blue buttons to move lifts, rotate corners and open bridges before your car gets there. 50+ levels, 30+ cars, 50K+ downloads.",
    short: "Timing puzzle on looping tracks: move lifts and bridges before your car arrives.",
    yearShort: "2023–24 · 2KeK Games · was on Google Play",
    tags: ["mobile"],
    team: true,
    media: { type: "clip", src: "assets/unblock-road/gameplay.mp4", poster: "assets/unblock-road/cover.webp", portrait: true },
    shots: shots("unblock-road", 8),
    // proof (optional): a highlighted result with a screenshot and its source.
    proof: {
      stat: "50K+", label: "downloads on Google Play",
      img: "assets/unblock-road/playstore_50k.webp",
      url: "https://web.archive.org/web/20240416075853/https://play.google.com/store/apps/details?id=com.carslider3D",
      source: "Store page, archived April 2024"
    },
    stack: ["Unity", "C#", "PlayFab", "AdMob", "Singular", "Unity Mediation"],
    facts: [
      "Integrated PlayFab, AdMob, Singular and Unity Mediation, built new features and fixed bugs in the live game",
      "Resolved Android build problems caused by the third-party SDKs"
    ],
    links: [{ label: "Full gameplay (YouTube)", url: "https://www.youtube.com/watch?v=JQGjoKK6S9E" }]
  },
  {
    id: "cube-crunch",
    title: "Cube Crunch",
    year: "2026",
    tagline: "3D tap-away puzzle against the clock: tap arrow cubes to slide them off a big block, keep combos going and clear it before time runs out.",
    short: "3D tap-away puzzle: slide arrow cubes off the block before time runs out.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/cube-crunch/gameplay.mp4", poster: "assets/cube-crunch/cover.webp", portrait: true },
    shots: shots("cube-crunch", 6),
    stack: ["Unity 6", "C#", "URP", "WebGL"],
    facts: [
      "Procedural level generation with seamless off-camera level loading",
      "Seed-based level generation, so competing players get the same levels in sync",
      "Turkish/English UI"
    ],
    links: []
  },
  {
    id: "word-trio",
    title: "Word Trio",
    year: "2026",
    tagline: "Timed word puzzle: fill the missing letters of three words from a shared tray, then solve a bonus word built from the starred letters in 11 seconds.",
    short: "Fill three half-hidden words, then crack the bonus word.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/word-trio/gameplay.mp4", poster: "assets/word-trio/cover.webp", portrait: true },
    shots: shots("word-trio", 6),
    stack: ["Unity 6", "C#", "URP", "TextMeshPro"],
    facts: [
      "Game rules live in a Unity-free C# core with tests",
      "Cleaned Turkish and English word lists (4–6 letters, no duplicates, offensive words filtered)",
      "Touch, mouse or full keyboard play"
    ],
    links: []
  },
  {
    id: "brain-test",
    title: "Brain Test-style puzzle",
    year: "2023 · L8 Studios",
    tagline: "Trick-question puzzles where the answer is hidden in the scene: drag the sun out from behind the clouds, move a car, fix a broken bridge.",
    short: "Trick-question puzzles where the answer hides in the scene.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/brain-test/gameplay.mp4", poster: "assets/brain-test/cover.webp", portrait: true },
    shots: shots("brain-test", 4),
    stack: ["Unity", "C#"],
    facts: ["Each level has its own touch-driven logic (drag, tap, combine objects)"],
    links: []
  },
  {
    id: "sosyo-balikesir",
    title: "Sosyo Balıkesir",
    year: "2022 · DijitalAdam (internship) · built for Balıkesir Metropolitan Municipality, was on Google Play and the App Store",
    tagline: "Location-based social app for a city: walk around Balıkesir on a 3D map, collect tokens at real places, answer quiz questions and trade tokens for rewards.",
    short: "Location-based city app: collect tokens on a 3D map, answer quizzes, win rewards.",
    yearShort: "2022 · DijitalAdam · was on Google Play / the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/sosyo-balikesir/cover.webp" },
    reel: { type: "images", srcs: ["assets/sosyo-balikesir/cover.webp", "assets/sosyo-balikesir/shot1.webp", "assets/sosyo-balikesir/shot2.webp"] },
    shots: shots("sosyo-balikesir", 5),
    stack: ["Unity", "C# / .NET", "Photon", "GoMap", "Laravel (backend)", "UnityWebRequest"],
    facts: [
      "Built the real-time multiplayer part with Photon and the 3D city map with GoMap",
      "Connected the Unity client to the Laravel REST API with UnityWebRequest and tested the endpoints with Postman"
    ],
    links: [{ label: "Archived website", url: "https://web.archive.org/web/20240621064553/https://www.sosyobalikesir.com/nasil-kullanilir" }]
  },
  {
    id: "bingo",
    title: "Bingo 75",
    year: "2026",
    tagline: "Two-minute 75-ball bingo: a new ball every few seconds, tap your number while it is fresh for more points, and hit BINGO when a line is full.",
    short: "Two-minute 75-ball bingo: the faster you mark, the more you score.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/bingo/gameplay.mp4", poster: "assets/bingo/cover.webp", portrait: true },
    shots: shots("bingo", 6),
    stack: ["Unity 6", "C#", "URP", "DOTween"],
    facts: [
      "Score per mark falls with the ball's age, wrong taps cost points",
      "Power-ups: +10 seconds, free mark, pick the next ball, double points",
      "Turkish/English UI that fits portrait and wide windows, covered by EditMode and PlayMode tests"
    ],
    links: []
  },
  {
    id: "marble-run-off",
    title: "Marble Run-Off",
    year: "2026",
    tagline: "Endless runner with a glass marble on a wooden toy track in a carpenter's workshop.",
    short: "Endless runner: a glass marble on a wooden toy track.",
    tags: ["mobile", "ai"],
    media: { type: "clip", src: "assets/marble-run-off/gameplay.mp4", poster: "assets/marble-run-off/cover.webp", portrait: true },
    shots: shots("marble-run-off", 6),
    stack: ["Unity 6", "C#", "Ray-marched glass shader", "Blender scripts", "skia-python"],
    facts: [
      "No physics engine; the rules run headless so a bot and tests can play the game",
      "12 marbles drawn with a small ray-marching glass shader, 48 low-poly models on one texture"
    ],
    links: []
  },
  {
    id: "speedball",
    title: "SpeedBall",
    year: "2026",
    tagline: "One-finger endless ball runner: steer around walls and windmills, collect gems, and jump from platform to platform, a little faster each time.",
    short: "One-finger ball runner that speeds up with every jump.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/speedball/gameplay.mp4", poster: "assets/speedball/cover.webp", portrait: true },
    shots: shots("speedball", 6),
    stack: ["Unity 6", "C#", "URP", "Blender"],
    facts: [
      "19 platforms built in code from JSON track data",
      "Magnet, shield, extra life and a wing that flies the ball over long gaps",
      "Touch, mouse and keyboard input; light URP setup for phones and browsers"
    ],
    links: []
  },
  {
    id: "tombala-express",
    title: "Tombala Express",
    year: "2026",
    tagline: "Timed tombala on a night train. Numbers flip on a split-flap board and you punch real holes in a long train ticket.",
    short: "Timed tombala on a night train with a split-flap board.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/tombala-express/gameplay.mp4", poster: "assets/tombala-express/cover.webp", portrait: true },
    shots: shots("tombala-express", 6),
    stack: ["Unity 6", "C#", "skia-python", "numpy audio"],
    facts: [
      "40 stations across five regions, plus a daily route and an endless night run",
      "A console tool plays each station hundreds of times with a bot to set the star scores"
    ],
    links: []
  },
  {
    id: "jam-jar",
    title: "Jam Jar",
    year: "2026",
    tagline: "Fruit shooter in a paper-cut kitchen. Match three to pop them, drop whole clusters to fill the jars on the shelf.",
    short: "Fruit shooter in a paper-cut kitchen: match three, fill the jars.",
    tags: ["mobile", "ai"],
    media: { type: "clip", src: "assets/jam-jar/gameplay.mp4", poster: "assets/jam-jar/cover.webp", portrait: true },
    shots: shots("jam-jar", 7),
    stack: ["Unity 6", "C#", "uGUI", "skia-python", "numpy audio"],
    facts: [
      "40 levels and a 90-second rush mode; shot counts per level are balanced by a bot",
      "3 batches during play, everything pooled from one atlas"
    ],
    links: []
  },
  {
    id: "bubble-shooter",
    title: "Bubble Shooter",
    year: "2023 · L8 Studios",
    tagline: "Classic hex-grid bubble shooter against the clock: aim with the guide line, bounce off the walls, and drop whole clusters by popping what holds them.",
    short: "Hex-grid bubble shooter against the clock.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/bubble-shooter/gameplay.mp4", poster: "assets/bubble-shooter/cover.webp", portrait: true },
    shots: shots("bubble-shooter", 4),
    stack: ["Unity", "C#"],
    facts: [
      "Hex grid with flood-fill matching and a second pass that drops bubbles no longer connected to the top",
      "Aim line with wall bounces, swap ball, timer and score multipliers"
    ],
    links: []
  },
  {
    id: "letterpress-three",
    title: "Letterpress Three",
    year: "2026",
    tagline: "Calm word game set in a print shop. Fill in three words from the type case, pull the lever, and the page you set really gets printed, mistakes included.",
    short: "Word game in a print shop: set three words, then print the page.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/letterpress-three/gameplay.mp4", poster: "assets/letterpress-three/cover.webp", portrait: true },
    shots: shots("letterpress-three", 6),
    stack: ["Unity 6", "C#", "Custom ink shader", "skia-python", "numpy audio"],
    facts: [
      "96 pages per language in Turkish and English, from hand-written word lists of about 1,400 words each",
      "A generator keeps only pages with exactly one solution; 49 tests check every page and 366 daily pages"
    ],
    links: []
  },
  {
    id: "bingo-l8",
    title: "Bingo",
    year: "2023 · L8 Studios",
    tagline: "Timed 75-ball bingo: balls roll in from the machine, you tap the matching numbers before they go, and fill a line to call Bingo.",
    short: "Timed 75-ball bingo: tap the numbers before they roll away.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/bingo-l8/gameplay.mp4", poster: "assets/bingo-l8/cover.webp", portrait: true },
    shots: shots("bingo-l8", 4),
    stack: ["Unity", "C#"],
    facts: [
      "Power-ups such as extra time and pick-a-number, plus combo callouts for fast taps"
    ],
    links: []
  },
  {
    id: "crate-yard",
    title: "Crate Yard",
    year: "2026",
    tagline: "3D tap-away puzzle on a foggy harbour. Each crate has an arrow; tap the ones with a clear path and they slide off onto the belt.",
    short: "3D tap-away puzzle: tap crates with a clear path to slide them off.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/crate-yard/gameplay.mp4", poster: "assets/crate-yard/cover.webp", portrait: true },
    shots: shots("crate-yard", 6),
    stack: ["Unity 6", "C#", "Blender scripts", "GPU instancing", "skia-python", "numpy audio"],
    facts: [
      "Levels are built backwards, so every one of the 60 is solvable in any order; tests solve all of them plus two years of daily puzzles",
      "130-crate level in 32 draw calls, zero allocations per frame"
    ],
    links: []
  },
  {
    id: "pocketmoji",
    title: "PocketMoji",
    year: "2026",
    tagline: "Word puzzle where an emoji is the clue. Spell the word, use hints when stuck, and fill a dictionary of everything you solved across food, animals and plants.",
    short: "Emoji word puzzle: guess the word, fill your dictionary.",
    tags: ["ai", "web"],
    media: { type: "clip", src: "assets/pocketmoji/gameplay.mp4", poster: "assets/pocketmoji/cover.webp", portrait: true },
    shots: shots("pocketmoji", 6),
    stack: ["React Native", "Expo", "TypeScript"],
    facts: [
      "472 questions with hints and difficulty levels; a daily question and streaks",
      "Shop with 5 themes and 6 backgrounds, badges and a profile page",
      "One codebase for Android and the web; 108 tests"
    ],
    links: []
  },
  {
    id: "puzzlearn",
    title: "Puzzlearn",
    year: "2026",
    tagline: "Jigsaw puzzles for kids where every piece is earned with a question: numbers, Turkish, English, nature, colors and shapes.",
    short: "Kids' jigsaw puzzles: answer a question, earn a piece.",
    tags: ["ai", "web"],
    media: { type: "clip", src: "assets/puzzlearn/gameplay.mp4", poster: "assets/puzzlearn/cover.webp", portrait: false },
    shots: shots("puzzlearn", 6),
    stack: ["Unity 6", "C#", "Addressables", "Poki SDK"],
    facts: [
      "Six age bands, from picture-only questions for toddlers to order of operations for 11-14",
      "87 levels from 53 question generators; Turkish and English",
      "Builds for Windows, WebGL and Android; 3,030 EditMode tests"
    ],
    links: []
  },
  {
    id: "sweet-fruit",
    title: "Sweet Fruit Tasty Match Puzzle",
    year: "2023–2024 · 2KeK Games · published on the App Store, now removed",
    tagline: "Fruit match-3 puzzle with a level map: match fruits within the move limit, collect the target counts and climb through 500+ levels.",
    short: "Fruit match-3 with a level map and 500+ levels.",
    yearShort: "2023–24 · 2KeK Games · was on the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/sweet-fruit/cover.webp" },
    shots: shots("sweet-fruit", 2),
    stack: ["Unity", "C#", "PlayFab", "IronSource", "Unity Mediation", "Singular"],
    facts: [
      "Added 500+ new levels and built new features in the live game",
      "Integrated PlayFab cloud save, IronSource and Unity Mediation ads and Singular attribution"
    ],
    links: []
  },
  {
    id: "idle-restaurant",
    title: "Idle Restaurant Food Manager",
    year: "2023–2024 · 2KeK Games · published on the App Store, now removed",
    tagline: "Idle management game: run and upgrade the floors of a restaurant tower, hire staff, and keep earning while you are away.",
    short: "Idle game: run and upgrade a restaurant tower.",
    yearShort: "2023–24 · 2KeK Games · was on the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/idle-restaurant/cover.webp" },
    shots: shots("idle-restaurant", 3),
    stack: ["Unity", "C#", "PlayFab", "IronSource", "Unity Mediation", "Singular"],
    facts: [
      "Integrated PlayFab cloud save, IronSource and Unity Mediation ads and Singular attribution",
      "Fixed third-party SDK build issues and debugged on iOS and Android devices"
    ],
    links: []
  }
];
