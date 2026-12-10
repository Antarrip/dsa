# DSA Practice Portal

A portal where students learn Data Structures & Algorithms from curated YouTube lessons and practice problems in the browser with instant test results.

Built with **Vite + React 19 + Tailwind CSS v4 + React Router**.

## Getting started

```bash 
npm install
npm run dev
```


Demo login (frontend-only until the backend is added):

| Email | Password |
| --- | --- |
| abcd@gmail.com | Abcd1234 |

## Features

- Public landing page (`/`) → login (`/login`) → protected app pages
- Dashboard with progress stats, an "up next" list and bookmarks
- 12 topics laid out as a learning roadmap, each with embedded YouTube lessons
- 23 practice problems: write JavaScript, run it against test cases (in a Web Worker, with a 3s time limit), see console output, hints, a video explanation and a reference solution
- Search and filter problems by topic, difficulty and status
- Progress (solved, bookmarks, watched videos, saved code) is stored per user in localStorage

## Folder structure

```
src/
├── config/          # app config (demo credentials)
├── context/         # AuthContext, ProgressContext
├── services/        # authService (mock → swap for the API), storage
├── data/            # topics, problems, videos (move to the backend later)
├── routes/          # ProtectedRoute
├── layouts/         # AppLayout (sidebar + mobile drawer)
├── components/
│   ├── landing/     # LandingNavbar, Hero, Features, HowItWorks, Roadmap, VideoPreview, CallToAction, Footer
│   ├── common/      # Logo, PageHeader, StatCard, ProgressBar, DifficultyBadge
│   ├── problems/    # ProblemRow, CodeEditor, TestResults
│   └── videos/      # VideoCard, VideoModal, VideoPlayer
├── pages/           # Landing, Login, Dashboard, Topics, TopicDetail, Problems, ProblemDetail, Videos, NotFound
├── workers/         # codeRunner.worker.js
└── utils/           # testHarness (runs tests), runCode, helpers
```

## Adding the backend later

1. Replace the body of `src/services/authService.js` with `fetch` calls to your API. Its functions already return Promises, so nothing else has to change. Then delete `src/config/auth.js`.
2. Serve `src/data/*` from the API and load it with a service like `problemService.js`.
3. Move progress persistence in `ProgressContext.jsx` from localStorage to API calls.

## Adding a problem

Add an object to `src/data/problems.js` with `functionName`, `starterCode`, `solution` and `tests` (`{ args: [...], expected }`). Use `adapter: 'list' | 'tree'` for linked-list or tree inputs, and `compare: 'unordered'` when the answer's order doesn't matter.
