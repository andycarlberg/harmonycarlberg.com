---
name: Executive Interior Narrative
colors:
  surface: '#fdf8f7'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#454844'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#757873'
  outline-variant: '#c5c7c2'
  surface-tint: '#5f5e5d'
  primary: '#171817'
  on-primary: '#ffffff'
  primary-container: '#2c2c2b'
  on-primary-container: '#949391'
  inverse-primary: '#c8c6c4'
  secondary: '#6c5e06'
  on-secondary: '#ffffff'
  secondary-container: '#f7e382'
  on-secondary-container: '#73640e'
  tertiary: '#191717'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e2b2b'
  on-tertiary-container: '#979291'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4e2e0'
  primary-fixed-dim: '#c8c6c4'
  on-primary-fixed: '#1b1c1b'
  on-primary-fixed-variant: '#474745'
  secondary-fixed: '#f7e382'
  secondary-fixed-dim: '#dac769'
  on-secondary-fixed: '#211b00'
  on-secondary-fixed-variant: '#524700'
  tertiary-fixed: '#e8e1e0'
  tertiary-fixed-dim: '#cbc5c5'
  on-tertiary-fixed: '#1e1b1b'
  on-tertiary-fixed-variant: '#494646'
  background: '#fdf8f7'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  warm-grey: '#F4F1EE'
  muted-sage: '#7A8478'
  charcoal-deep: '#1A1A19'
  taupe-accent: '#A39382'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.7'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.15em
  nav-link:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
spacing:
  margin-page: 5vw
  gutter-grid: 2rem
  section-gap: 8rem
  element-gap: 1.5rem
  stack-sm: 0.5rem
  stack-md: 1rem
---

## Brand & Style

The design system is engineered for a high-level interior design executive, where the digital presence must mirror the sophistication of the physical spaces they curate. The brand personality is **authoritative, strategic, and refined**, positioning the portfolio not just as a gallery of images, but as a testament to executive-level project leadership and design thinking.

The aesthetic follows a **Minimalist-Luxury** movement. It prioritizes clarity and whitespace, allowing high-resolution architectural photography to act as the primary visual driver. The style avoids trendy UI "noise," opting instead for a structured, editorial layout that feels permanent and prestigious. The emotional response should be one of quiet confidence—calm, professional, and undeniably high-end.

## Colors

The palette is a curated selection of "architectural neutrals" designed to meet WCAG 2.2 AAA compliance for legibility while maintaining a luxurious tone. 

- **Primary (Deep Charcoal):** Used for all body text and primary navigation to ensure maximum contrast (at least 7:1) against light backgrounds.
- **Secondary (Muted Gold):** Reserved for delicate accents, specific callouts, or decorative hairline strokes. This color should be used sparingly to maintain its perceived value.
- **Background (Warm Grey):** A soft, sophisticated off-white that reduces eye strain compared to pure white, providing a gallery-like backdrop for project imagery.
- **Named Colors:** **Muted Sage** and **Taupe** are provided for secondary UI elements like tags, status indicators, or subtle background shifts in section transitions.

## Typography

This system utilizes a high-contrast pairings to balance heritage with modernity. 

- **Headlines:** *Bodoni Moda* provides the "luxury editorial" feel. It is used for names, project titles, and major section headers. Its vertical stress and fine hairlines signify seniority and attention to detail.
- **Body & UI:** *Hanken Grotesk* offers a sharp, contemporary counterpoint. It is a highly legible sans-serif that ensures project descriptions and strategic insights are easily digestible.
- **Hierarchy:** Large display sizes are reserved for desktop "hero" moments. For mobile, headline sizes scale down to maintain readability while preserving the high-contrast character.
- **Labeling:** Small-scale uppercase labels with increased tracking (letter-spacing) are used for metadata, categories, and NCIDQ credentials to create a "technical blueprint" aesthetic.

## Layout & Spacing

The layout philosophy is based on a **Fixed Grid with Fluid Margins**. A 12-column system is used for desktop to allow for complex, asymmetrical arrangements of photography and text, mimicking a high-end interior design lookbook.

- **Whitespace:** Use generous vertical margins (`section-gap`) to separate different projects and case study phases. This prevents visual clutter and allows the viewer to focus on one narrative at a time.
- **Mobile Adaptation:** On mobile devices, the 12-column grid collapses to a 2-column or 1-column stack. Page margins remain generous (5vw) to ensure the content feels "framed" rather than cramped.
- **Photography:** Images should often break the grid or span full-width to create a sense of scale, while text content remains strictly aligned to the 8-column center or 4-column sidebars.

## Elevation & Depth

This design system uses **Tonal Layers** and **Low-Contrast Outlines** rather than traditional shadows. Depth is conveyed through structural hierarchy and the stacking of surfaces.

- **Surfaces:** Use subtle shifts between `warm-grey` and `white` to define different content zones (e.g., a header pinned to the top might have a very subtle backdrop blur or a single 1px hairline border at the bottom).
- **Outlines:** Use 1px borders in `taupe-accent` or a very light charcoal for input fields and image frames. This maintains a flat, architectural drafting aesthetic.
- **Interaction:** Depth is signaled through "lift" only on interactive elements like cards, where a subtle, high-diffusion shadow may appear on hover to indicate clickability without breaking the minimalist plane.

## Shapes

The shape language is strictly **Sharp (0px)**. In the context of executive interior design, sharp corners reflect architectural precision, structural integrity, and a modern edge. 

- **Images:** All project photography should be square or rectangular with no corner rounding.
- **Buttons & Inputs:** Rectilinear forms reinforce the professional and authoritative tone.
- **Dividers:** Use horizontal and vertical hairlines (1px) to separate metadata from body text, referencing the clean lines of floor plans and technical drawings.

## Components

### Buttons
Primary buttons are solid `charcoal-deep` with white text, utilizing `label-caps` typography. They have 0px border-radius and generous horizontal padding (min 32px). Secondary buttons use a 1px charcoal border with no fill.

### Input Fields
Fields are represented by a single 1px bottom border (minimalist underline style) or a full rectangular outline. Labels use `label-caps` and sit above the field. Error states should use a deep crimson that complements the muted palette without being jarring.

### Cards
Portfolio cards are minimalist. The image is primary, with the project title in `headline-md` and the category in `label-caps` appearing either directly below or as a clean overlay on hover. 

### Navigation
The header is persistent and transparent, transitioning to a `warm-grey` background on scroll. Navigation links use `nav-link` typography with a subtle underline animation on hover.

### Project Metadata Lists
When listing project details (Year, Location, Services), use a two-column definition list format. The key (e.g., "Location") should be in `label-caps` using the `taupe-accent` color, while the value is in `body-md` in `charcoal-deep`.