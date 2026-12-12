# Ansh Shrestha’s portfolio

The formal developer portfolio opens at `/`. Its **3D Room ↗** link opens the existing interactive bedroom at `/room/`. Each view has its own Vite HTML entry. The formal page loads independently of the room’s styles, artwork, Three.js scene, and animation. **Exit to Formal** returns to the homepage.

## Local development

Use Node 22.12 or later and npm. Run the following commands from the repository root.

- `npm ci` installs the locked dependencies.
- `npm run dev` serves the formal homepage at the address printed by Vite, normally http://localhost:5173. Open `/room/` on the same server to start at the bedroom door.
- `npm run check` type-checks the React application.
- `npm run build` checks types and builds both HTML entries into `dist/`.
- `npm run preview` serves the production build locally at the address printed by Vite, normally http://localhost:4173.

## Deployment

Use Node 22.12 or later. Install with `npm ci`, build with `npm run build`, and publish `dist/` at the domain root.

Serve `dist/index.html` at `/` and `dist/room/index.html` at `/room/`. A static host with directory indexes can serve both routes without an SPA fallback. After publishing, open both URLs directly and check that the legacy bookmark `/#projects/billdiv` opens the BillDiv gallery in the room.

## Editing

- **Formal portfolio:** `index.html` initializes the theme before first paint. Edit the layout in `src/formal/main.tsx` and the responsive styles and color tokens in `src/formal/formal.css`. The local Geist and IBM Plex Mono fonts come from Fontsource. The photographic cutout is `public/art/formal-portrait.webp`, cut directly from `me.jpg`.
- **Shared content:** edit projects, contributions, confirmed years, experience, skills, and profile links in `src/data.ts`. Put project screenshots in `public/work/`. The résumé links to the bundled root CV PDF.
- **Animated room:** `room/index.html` loads `src/main.tsx`. Scene code lives in `src/room/`, with room styles in `src/style.css` and `src/game.css`. Open **Room map** to jump between objects or choose **Read portfolio** for the linear layout. Reduced motion and WebGL failures open that reading layout automatically.

## Verification

Check the formal portrait, project rows, contact links, and keyboard focus on desktop and mobile in both themes. Toggle the theme, reload, and enter and exit the room. On a cold formal visit, inspect the network panel for room-only downloads. Test the room door, chapter navigation, project gallery, reading fallback, and an existing project bookmark before publishing.
