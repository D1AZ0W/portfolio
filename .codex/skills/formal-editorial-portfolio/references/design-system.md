# Formal portfolio design system

## Theme contract

Use these semantic CSS properties throughout the formal view. If the project uses Tailwind, map its color utilities to the same properties. Apply the saved choice before first paint and use the system preference when no choice has been saved. Give the toggle an accessible name and expose its state.

```css
:root,
[data-theme="dark"] {
  color-scheme: dark;
  --canvas: #09090B;
  --surface: #111113;
  --border: #222225;
  --text: #F4F4F5;
  --muted: #8E8E93;
}

[data-theme="light"] {
  color-scheme: light;
  --canvas: #F8F8F6;
  --surface: #FFFFFF;
  --border: #E4E4E2;
  --text: #09090B;
  --muted: #636366;
}
```

Keep large fields off-black or warm off-white. Reserve pure white for the specified elevated light surface. Check muted text, links, focus indicators, and control states against their actual backgrounds, including the portrait fade.

## Hero treatment

**A · Adaptive Studio Backdrop.** Keep the same cutout across themes. In dark mode use deep charcoal with a restrained rim glow. In light mode use a soft radial studio spotlight from `#E8E8E4` to `#F7F7F5`, dark ink type, and a fade matched to the light stage.

**B · Persistent Dark Editorial Hero Card.** Scope dark surface, text, border, fade, and control colors to the rounded hero in both themes. Let surrounding sections follow the page theme. Keep the toggle state tied to the page even inside the dark card.

## Portrait stage and header

Build a full-width rounded stage with a local stacking context. Use a bold, tight-tracked grotesque display face with a legible body sans, preferring existing fonts. Align the header, hero copy, and section gutters to the same grid.

| Layer | Composition |
| --- | --- |
| z-0 | Paint the atmospheric radial backdrop in CSS. Keep the strongest illumination behind the head and shoulders. |
| z-10 | Anchor the background-removed portrait at bottom center with its proportions intact. Keep the silhouette free of a circular crop or rectangular avatar card. |
| z-20 | Fade the lower torso smoothly into the stage surface. Keep this decorative layer transparent to pointer events. |
| z-30 | Float the transparent header at the top. Place a small muted intro and bold headline on the left with slight silhouette overlap, and a concise two-line positioning statement in the right negative space. Anchor four numbered capability pillars (#01–#04) along the bottom fade. |

Keep minimal navigation on the left or center. At the top right, place the theme toggle beside a high-contrast Animated Room pill such as “3D Room ↗”. Preserve space around the face. On narrow screens, reflow the flanking copy into readable rows and wrap the pillars into two columns as needed. Keep both controls reachable.

## Sections

- **Selected Work.** Use an editorial index with aligned columns for number, project title, stack and role, and year. Separate rows with crisp 1px rules. Choose a subtle hover/focus preview or an expandable case-study row. Make details reachable with touch and keyboard. Retain role and year when columns stack.
- **About, Tech Stack, and Experience.** Use compact modular cards with 1px hairlines, consistent inner gutters, common text baselines, and space proportionate to the content. Collapse to a logical reading order on mobile.
- **Contact and footer.** Lead with a direct email action and provide GitHub, LinkedIn, and résumé links. Omit elaborate contact forms.

## Editorial limits

Write in a quiet, formal software developer register. Use real work and responsibilities for specificity. Exclude generic SaaS layouts, flashy agency effects, purple/cyan neon glows, floating decorative blobs, stock illustrations, cheesy taglines, and fabricated metrics. Avoid scroll-jacking, ubiquitous micro-animations, and low-contrast muted copy. Resolve missing content with the owner before shipping any component containing filler or Lorem Ipsum.
