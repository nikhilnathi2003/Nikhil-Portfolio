// Every project on the site lives here. Add or edit an entry and both the
// main page and the project page pick it up.
//   id     also names the files: assets/video/<id>.mp4 and assets/img/<id>.jpg
//   cat    which category it is listed under (see CATS)
//   thumb  picture used on the main page (defaults to assets/img/<id>.jpg)
//   tall   true when the recording is phone-shaped
//   chart  true when the page shows a picture instead of a recording
const GH = 'https://github.com/nikhilnathi2003/';

const CATS = [
 { id: 'ai', title: 'AI products and tools', blurb: 'Software where a language, speech or image model does the real work.' },
 { id: 'web', title: 'Platforms and APIs', blurb: 'Back-end systems with accounts, data and other people depending on them.' },
 { id: 'apps', title: 'Apps', blurb: 'Things built for a phone screen and daily use.' },
 { id: 'research', title: 'Research and coursework', blurb: 'Measured experiments and graduate work.' },
];

const PROJECTS = [
 { id: 'shorts-gen', cat: 'ai', title: 'AI Shorts Generator', who: 'Solo project · open source',
   what: 'One sentence in, a captioned vertical video out. The open prototype that grew into ShortsSmith.',
   mine: 'All of it: the script step, the voice, the pictures, caption timing and the FFmpeg edit, plus the React front end.',
   points: ['Captions are timed from the voice track itself, so no speech recognition is needed.', 'A job passes through six visible steps, from script to upload.', '34 automated tests, which render real video and check its size, sound and captions.'],
   note: 'Recorded in demo mode: the script is a fixed sample and the pictures are placeholders. The captions and the edit are the real pipeline.',
   stack: ['FastAPI', 'React', 'FFmpeg', 'Edge-TTS', 'Groq', 'Cloudflare Workers AI'], repo: 'Ai-shorts-generator' },
 { id: 'study', cat: 'ai', title: 'AI Study Companion', who: 'Solo project',
   what: 'A Chrome extension that finds practice quiz questions on a page and turns them into hints, explanations and flashcards.',
   mine: 'All of it, including reading questions out of images with on-device text recognition.',
   points: ['Hints come first. The answer appears only when you ask for it.', 'Saved flashcards, bookmarks, history and export.', 'API keys stay out of reach of web pages.', '50 automated tests.'],
   note: 'Recorded on a mock quiz with canned replies, not a live AI provider.',
   stack: ['TypeScript', 'React', 'Chrome MV3', 'Tesseract'], repo: 'ai-study-companion' },
 { id: 'mahoraga', cat: 'ai', title: 'Mahoraga', who: 'Solo project',
   what: 'A voice assistant for Windows. Say the wake word, ask out loud, and it answers in speech, searches the web and opens apps.',
   mine: 'All of it, with a second model that takes over when the first is rate-limited.',
   points: ['The wake word is recognised offline, on the computer.', 'Apps open from an approved list only, never through a shell command.', 'The control page answers only to the computer it runs on.', '76 automated tests.'],
   note: 'Recorded in demo mode with scripted answers and typed questions. No language model was connected.',
   stack: ['Python', 'FastAPI', 'Whisper on Groq', 'Vosk'], repo: 'jarvis-ai-voice-assistant' },
 { id: 'publisher', cat: 'ai', title: 'Shorts Publisher', who: 'Solo project',
   what: 'Upload a Short and it writes the title, description and hashtags from what is working in that niche, then schedules the upload to YouTube.',
   mine: 'All of it. Suggestions come from top videos fetched through the YouTube Data API.',
   points: ['Picks a posting time from when similar Shorts went up.', 'Sign-in with a YouTube channel, with single-use login checks.', '44 automated tests.'],
   note: 'Recorded in demo mode on sample data. Nothing was analysed or uploaded.',
   stack: ['Flask', 'YouTube Data API', 'Whisper on Groq'], repo: 'SHORTSMITH' },

 { id: 'aerrand', cat: 'web', title: 'Aerrand Developer API', who: 'Team of four · industry partner',
   what: 'A public API that lets a business quote, book, pay for and track a delivery from its own software, with a developer portal on top. Built for Aerrand Technologies in Windsor.',
   mine: 'Team lead. I built API keys and authentication, the developer portal and rate limiting.',
   points: ['The server works out every price. A caller can never send one.', 'Keys are stored only as a hash and can be rotated or revoked at once.', 'Delivery updates go out as signed webhooks.', '123 automated tests.'],
   note: 'Recorded in test mode with made-up data. The map is blank because it was recorded offline.',
   stack: ['Django', 'MongoDB', 'Redis'], repo: 'aerrand-developer-api' },
 { id: 'lifedrop', cat: 'web', title: 'LifeDrop', who: 'Team of five · graduate coursework',
   what: 'Connects blood donors with people nearby who need their type: urgent requests, donor profiles, messaging and donation drives.',
   mine: 'Accounts and sign-in, donor profiles and verification, the donor directory and dashboard.',
   points: ['Requests are matched by blood type and distance.', 'REST and GraphQL APIs.', 'Runs in Docker.', '95 automated tests.'],
   note: 'Recorded on the demo data that ships with the project. Coursework, not a clinical service.',
   stack: ['Django', 'Celery', 'SQLite', 'Bootstrap'], repo: 'LifeDrop' },

 { id: 'goat', cat: 'apps', title: 'GOAT', who: 'Solo project', tall: true, thumb: 'goat-wide',
   what: 'A private health tracker for water, supplements, sleep, workouts and habits. It works offline and installs to a phone home screen.',
   mine: 'All of it. Data stays on the device, and the daily score is open to read.',
   points: ['Every page loads with no connection.', 'A daily score weighted across seven areas, with the weights shown.', 'Export and import of everything you have logged.', '62 automated tests.'],
   note: 'Recorded with the app\'s own sample data.',
   stack: ['Next.js', 'React', 'TypeScript', 'PWA'], repo: 'goat', live: 'https://goat-iota-ten.vercel.app' },
 { id: 'finance', cat: 'apps', title: 'Personal Finance Manager', who: 'Solo project', tall: true, thumb: 'finance-wide',
   what: 'A phone app that reads bank balances and transactions through Plaid, then shows budgets, savings goals, spending trends and recurring charges.',
   mine: 'All of it. Read-only by design: it cannot move money.',
   points: ['Spots subscriptions from repeating charges.', 'Budgets by category and savings goals.', 'A plain-language monthly summary from totals only, never single transactions.', '42 back-end tests.'],
   note: 'Recorded with invented data, not a real bank account.',
   stack: ['React Native', 'Node.js', 'Plaid', 'Supabase'], repo: 'personal-finance-manager-plaid' },

 { id: 'vector', cat: 'research', title: 'Vector Index Benchmark', who: 'Team of four · graduate coursework', chart: true, fit: true,
   what: 'Measures how three vector-search indexes trade speed for accuracy on the same data and machine: exact search, IVF and HNSW.',
   mine: 'Experiments and charts lead. I built the config-driven runner and joined the pipeline end to end.',
   points: ['At 100,000 vectors and 95% recall, HNSW took 0.11 ms a query, IVF 0.34 ms and exact search 12.6 ms.', 'On tightly clustered data the ranking flips and IVF wins.', 'Timings move with machine load, so the speed-ups are an order of magnitude, not exact.', '24 automated tests.'],
   note: 'Recall against query time for the best settings of each index.',
   stack: ['Python', 'FAISS', 'Sentence-BERT'] },
];

const MORE = [
 ['CodeLens', 'Finds and explains errors in code across 10 languages. The team fine-tuned CodeLlama with LoRA and reported about 0.87 macro-F1.', 'Graduate research, team'],
 ['UNIX systems toolkit', 'A shell with pipes, redirection and conditionals, process-tree tools and backup scripts, written in C and Bash.', 'Graduate coursework'],
 ['Camera calibration and stereo matching', 'Estimating camera parameters from 2D and 3D points, then matching points between two views.', 'Graduate coursework'],
 ['DNS cache-poisoning study', 'A research proposal on side-channel attacks against DNS and how to defend against them.', 'Graduate research proposal'],
];
