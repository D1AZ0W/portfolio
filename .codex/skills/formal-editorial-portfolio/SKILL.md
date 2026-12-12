---
name: formal-editorial-portfolio
description: Design, scaffold, build, restyle, or audit this project's formal developer portfolio, its sections and light/dark themes, or the navigation switcher to its existing Animated Room.
---

# Formal editorial portfolio

The Formal Portfolio owns the default route. The Animated Room already exists. Preserve its implementation and interactions. Limit integration to the route boundary and a persistent, minimal “Exit to Formal” control in the room wrapper.

## 1. Inspect the repository

Trace the active entry point, routes, framework, styling setup, fonts, room entry, and room-specific imports. Inspect the portrait candidates for transparency, project imagery, résumé, and structured content. Start with the current equivalents of `src/main.tsx`, `src/data.ts`, and `src/room/`. If the room entry is unavailable, ask for its location before wiring it. Where practical, have both views consume one structured source for projects, experience, and links. Keep that module independent of rendering code.

For an audit, compare the requested area with [the design system](references/design-system.md) and the checks below. Report observed issues with locations and distinguish verified behavior from open questions. For design or implementation, continue within the requested scope.

## 2. Collect only missing inputs

Before writing UI code, ask one short checklist covering unresolved inputs relevant to the change. Reuse confirmed choices and repository content.

- Which transparent WebP or PNG should appear in the hero, if no suitable portrait is available?
- For a new hero or an undecided hero theme, which light-mode treatment do you prefer, **A** (the portrait moves to a light studio backdrop) or **B** (the hero stays dark)?
- What accent, if any, should accompany the neutral palette?
- Which real bio, positioning, capability labels, project roles and dates, experience, or contact links are missing?

## 3. Get approval on the design plan

Read [the design system](references/design-system.md) for the exact tokens and section specifications. Present a short plan with the type pairing, theme hex values, selected hero treatment where applicable, and components affected. Identify the room boundary if routing changes. Wait for approval before building. For a design-only request, deliver the plan.

## 4. Build incrementally

Use the applicable passes for the approved scope.

1. Establish semantic theme tokens and the floating header with adjacent Theme and Room controls. Load the room through a route-level dynamic import or its existing separate entry on navigation. Keep the engine, scene assets, room styles and animation startup behind that boundary. Disable eager route prefetch if it would fetch the room on a formal visit.
2. Compose the portrait stage and its four capability pillars. Check the portrait crop, text placement, and fade in both themes before moving on.
3. Build Selected Work from the project data, then the About, Tech Stack, and Experience grid. Wire the footer to the real destinations.
4. Verify the changed views at desktop and narrow widths, in both themes, with keyboard navigation and reduced motion. Exercise the theme choice across reloads. On a cold formal-route load, inspect production bundles and network requests for room dependencies and confirm no WebGL context or room animation starts. Enter the room, use its persistent exit, and test browser Back. Confirm the room still works and that its animation stops on exit.
