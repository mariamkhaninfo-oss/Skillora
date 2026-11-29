---
name: Executive EdTech
colors:
  surface: '#f8f9ff'
  surface-dim: '#cfdbec'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e4efff'
  surface-container-high: '#dee9fb'
  surface-container-highest: '#d8e3f5'
  on-surface: '#111c29'
  on-surface-variant: '#44474e'
  inverse-surface: '#26313e'
  inverse-on-surface: '#e9f1ff'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#485f83'
  primary: '#001835'
  on-primary: '#ffffff'
  primary-container: '#142d4e'
  on-primary-container: '#7e95bc'
  inverse-primary: '#b0c8f1'
  secondary: '#006b55'
  on-secondary: '#ffffff'
  secondary-container: '#98f1d3'
  on-secondary-container: '#007058'
  tertiary: '#241500'
  on-tertiary: '#ffffff'
  tertiary-container: '#3f2800'
  on-tertiary-container: '#bf8a33'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#b0c8f1'
  on-primary-fixed: '#001b3b'
  on-primary-fixed-variant: '#30476a'
  secondary-fixed: '#9bf4d6'
  secondary-fixed-dim: '#7fd7ba'
  on-secondary-fixed: '#002118'
  on-secondary-fixed-variant: '#00513f'
  tertiary-fixed: '#ffddb0'
  tertiary-fixed-dim: '#f8bc5f'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#614000'
  background: '#f8f9ff'
  on-background: '#111c29'
  surface-variant: '#d8e3f5'
  surface-bg: '#F4F6F8'
  surface-white: '#FFFFFF'
  text-muted: '#6B7280'
  border-subtle: '#E2E8F0'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a high-credibility, professional SaaS environment tailored for upwardly mobile learners, corporate upskilling programs, and elite educators. Balancing authority with approachability, the visual tone avoids both juvenile gamification and sterile enterprise rigidity. It conveys confidence, clarity, and continuous career momentum.

Drawing from modern high-tier SaaS aesthetics, the design merges structural minimalism with refined tactile affordances. Crisp information density is offset by expansive whitespace, structured sectioning, and luminous focal points. Subtle tonal elevation, generous card padding, and deliberate micro-interactions establish an atmosphere of institutional excellence and modern digital velocity.

## Colors

The palette is anchored by deep Primary Navy (`#142D4E`), projecting academic authority and corporate stability. Secondary Green (`#27856C`) symbolizes upward growth, skill mastery, and positive progression, used predominantly for success indicators, active progress bars, and high-priority secondary interactions.

Accent Gold (`#F2B75B`) provides high-value warmth for milestone achievements, verified certifications, ratings, and contextual promotional callouts. The neutral hierarchy relies on an off-white background (`#F4F6F8`) to mitigate harsh contrast, paired with crisp white containers (`#FFFFFF`) for elevation. Typography sits on a disciplined two-tier scale: `#202B38` for primary headlines and data, and `#6B7280` for secondary metadata and auxiliary body copy.

## Typography

Typography is set exclusively in **Plus Jakarta Sans** across all roles. The geometric construction combined with subtly humanist terminals delivers a clean, modern aesthetic with high legibility across both course dashboards and marketing displays.

- Headings demand tight letter spacing (-0.02em to -0.01em) and strong weights (700 and 800) to anchor sections and communicate premium prestige.
- Body text utilizes standard tracking with open line-heights (1.5 to 1.6) to guarantee sustained reading endurance during long-form study modules.
- Micro-labels, badges, and uppercase category markers leverage a +0.03em tracking bonus to enhance scan speed and contrast on complex metric cards.

## Layout & Spacing

The structural layout utilizes a 12-column fluid grid system bounded by a maximum content container width of 1280px for desktop environments, reflowing to a 4-column architecture on mobile viewports.

- **Desktop (1024px+):** Outer margins of 2rem (32px), column gutters fixed at 1.5rem (24px). Dashboard sidebars hold a static 280px width, while main course workspace canvas scales fluidly.
- **Tablet (768px - 1023px):** 8-column layout with 1.25rem (20px) gutters and margins. Sidebars collapse to responsive top headers or slide-over navigation rails.
- **Mobile (<768px):** 4-column layout with 1rem (16px) margins and gutters. Multi-column cards collapse to single-column stacking with vertical gap spacing of 1.5rem (`space-lg`).
- Component spacing follows an 8px grid discipline, leveraging `space-md` (16px) and `space-lg` (24px) for card body cushioning, and `space-xl` (40px) for macro section separation.

## Elevation & Depth

Visual depth is achieved through ambient, cool-toned shadows paired with low-contrast structural borders rather than aggressive dark elevation. Surfaces float naturally against the `#F4F6F8` canvas.

- **Level 0 (Flat/Base):** Main page background (`#F4F6F8`) with zero elevation.
- **Level 1 (Cards & Modules):** Pure white fill (`#FFFFFF`), bounded by a 1px continuous border of `#E2E8F0` and layered with an ambient shadow: `0 1px 3px rgba(20, 45, 78, 0.04), 0 4px 12px rgba(20, 45, 78, 0.03)`.
- **Level 2 (Hover States & Dropdowns):** Subtle upward translation (`translateY(-2px)`) coupled with an expanded soft shadow: `0 8px 24px rgba(20, 45, 78, 0.08), 0 2px 6px rgba(20, 45, 78, 0.04)`.
- **Level 3 (Modals & Overlays):** Deep ambient diffusion: `0 16px 40px rgba(20, 45, 78, 0.14)`. Backdrop layers utilize a 4px blur (`backdrop-blur-sm`) tinted with `rgba(20, 45, 78, 0.4)`.

## Shapes

The interface embraces a modern, friendly, yet rigorous shape geometry using `roundedness: 2`. 

- Standard inputs, buttons, and alert modules employ a continuous corner radius of 0.5rem (8px).
- Premium course cards, dashboard panels, and modals expand to `rounded-lg` (1rem / 16px) and `rounded-xl` (1.5rem / 24px) to soften large UI blocks.
- Tags, badges, progress track bars, and user avatar indicators use pill styling (`rounded-full`) to clearly demarcate dynamic status items from static structural containers.

## Components

### Buttons
- **Primary CTA:** Background `#142D4E`, text `#FFFFFF`, rounded 8px (`rounded-md`), padding `12px 24px`, font `label-md`. Hover state deepens slightly with `box-shadow: 0 4px 14px rgba(20, 45, 78, 0.25)`.
- **Secondary CTA:** Background `#27856C`, text `#FFFFFF`. Applied to direct learning actions ("Enroll Now", "Resume Lesson").
- **Ghost/Outline:** 1.5px solid border in `#142D4E`, transparent background, text `#142D4E`. Hover state triggers a subtle background shift to `rgba(20, 45, 78, 0.04)`.

### Course Cards
- Constructed with `#FFFFFF` background, `rounded-xl` (16px), 1px border `#E2E8F0`, and Level 1 elevation.
- Includes a 16:9 thumbnail ratio at the head, with absolute-positioned floating category pills in the top-left corner.
- Internal card padding is locked at `space-lg` (24px). Course titles use `headline-sm`, instructor attribution uses `body-sm` (`#6B7280`), and rating badges combine a filled star in `#F2B75B` with bold score metadata.
- Bottom card edge integrates a slim 4px full-width progress bar tracking completion percentage in `#27856C`.

### Badges & Chips
- **Category Chips:** Pill-shaped (`rounded-full`), padded `4px 12px`, typography `label-sm`. Filled with tinted pastels (e.g., `#27856C` at 10% opacity with solid `#27856C` text).
- **Premium / Accreditation Badges:** Accent Gold background (`rgba(242, 183, 91, 0.15)`), border `1px solid rgba(242, 183, 91, 0.4)`, text `#B37D22`, paired with a certificate SVG icon.

### Form Inputs & Selects
- 44px minimum touch height, background `#FFFFFF`, border `1px solid #E2E8F0`, radius 8px (`rounded-md`).
- Focus state eliminates standard OS glow, implementing a crisp `1px solid #142D4E` border combined with an outer ring of `0 0 0 3px rgba(20, 45, 78, 0.1)`.
- Placeholder text utilizes `#6B7280` at 60% opacity.

### Progress & Metrics
- Linear progress tracks feature an unobtrusive `#E2E8F0` track background with an animated `#27856C` fill and fully rounded caps.
- Numeric counters and key performance metrics use `display-hero` or `headline-xl` paired with uppercase, tracked captions (`caption`).