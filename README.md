# Ansh Shrestha’s bedroom portfolio

An interactive React and TypeScript portfolio built around Ansh’s procedural Three.js bedroom. Scroll to move through the room, open **Room map** to jump between objects, or choose **Read portfolio** from the map for the linear layout. Reduced-motion preferences and WebGL initialization failures open the reading layout automatically.

## Local development

Use Node 22.12 or later and npm. Run these commands from the project root.

- `npm ci` installs the locked dependencies.
- `npm run dev` serves the site at the local URL printed by Vite, normally http://localhost:5173. The tour opens at Ansh’s closed bedroom door.
- `npm run check` type-checks the React application.
- `npm run build` checks types and produces the static site in `dist/`.
- `npm run preview` serves the production build locally.

## Editing

The application starts in `src/main.tsx`. Edit project summaries, skills, links, and work history in `src/data.ts`. The root CV PDF is bundled as the downloadable résumé. Room furniture and procedural materials live in `src/room/geometry.js`. Camera poses, lighting interactions, and hit testing live in `src/room/scene.js`.

Scroll at the PC to move through each project, or use the project arrows. Click the monitor to expand its gallery and zoom into an image, or tap **Copy email** on the laptop display. The clipboard presents one work-history page per role.

Project images live in `public/work/`. The introduction uses the original `me.jpeg` photograph. Captured room stills live in `public/art/`. The supplied room HTML and portrait photograph are the source references.

## Verification

Check the door and closet in both scroll directions, open and dismiss a project using the keyboard, and visit `/#projects/billdiv` directly. Test the CV download, narrow touch layout, reading mode, and reduced motion before publishing. Deploy the contents of `dist/` at the site root.
