# Ruang Diskusi — Aplikasi Forum Diskusi

Aplikasi React + Redux yang memakai [Dicoding Forum API](https://forum-api.dicoding.dev/v1).

Demo: https://forum-diskusi-sigma.vercel.app

```bash
npm install
npm run dev     # jalankan aplikasi
npm run lint    # ESLint (AirBnB JavaScript Style Guide)
npm test        # unit & component test (Vitest + React Testing Library)
npm run e2e     # end-to-end test alur login (Cypress)
npm run storybook
```

Fitur: daftar & login, daftar thread, detail thread + komentar, buat thread & komentar,
loading bar, votes (optimistic update), leaderboard, dan filter kategori.

Struktur: `src/states` (Redux: action, reducer, thunk), `src/components` (UI reusable),
`src/pages` (halaman), `src/utils/api.js` (pemanggilan REST API).

CI/CD: GitHub Actions (`.github/workflows/ci.yml`) menjalankan lint, unit test, dan e2e;
Vercel men-deploy branch `master`.
