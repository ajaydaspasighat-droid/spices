# Design Brief

## Tone
Bold minimalism with premium dark-mode motion. Gesture-responsive, content-first immersive feed. Spare, clean controls.

## Differentiation
Fullscreen video focus with floating interactions. Spring-physics heart animation. Gradient overlays for text legibility over video. Minimal chrome tucked in corners.

## Color Palette

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| Primary | `0.5 0.2 330` (Magenta) | `0.75 0.22 315` (Bright Magenta) | Like/active states, CTAs |
| Background | `0.98 0 0` (Off-white) | `0.08 0 0` (Deep Black) | Video container, page bg |
| Foreground | `0.12 0 0` (Almost Black) | `0.95 0 0` (Near-white) | Text on light/dark |
| Accent | `0.65 0.25 315` (Vivid Magenta) | `0.65 0.25 315` (Same) | Interactive highlights |
| Muted | `0.88 0.02 0` (Light Grey) | `0.18 0.02 0` (Dark Grey) | Secondary text, borders |
| Border | `0.92 0 0` (Barely Grey) | `0.2 0.01 0` (Very Dark) | Dividers, subtle edges |

## Typography
- **Display**: General Sans 700, 28–32px, 1.2 line-height
- **Body**: General Sans 400, 14–16px, 1.4 line-height
- **Mono**: Geist Mono 400, 12–14px (timestamps, metadata)

## Elevation & Depth
- Video container: No shadow, full bleed (depth: -1)
- Overlay cards: `shadow-overlay-sm` (0 4px 16px rgba(0,0,0,0.3))
- Controls: Semi-transparent with `bg-black/30` backdrop
- Avatar: `shadow-xs`, full circle (no radius constraint)

## Structural Zones
| Zone | Treatment | Purpose |
| --- | --- | --- |
| Video Container | `bg-black`, full viewport, no margins | Primary focus, immersive |
| Bottom Overlay | `video-overlay` gradient (transparent→black) | Creator info, metadata |
| Top-Right Corner | `bg-black/30`, minimal chrome | Volume toggle |
| Bottom-Right Corner | `bg-black/30`, minimal chrome | Like counter + heart |
| Bottom-Left Corner | Creator avatar + name | Creator attribution |
| Center Screen | Transparent, tap zone | Play/pause target |

## Spacing & Rhythm
- Safe area insets: 16px (portrait mobile)
- Control padding: 8px–12px
- Text-to-edge: 12px minimum
- Density: Sparse (breathing room around video)

## Component Patterns
- **Heart/Like Button**: Spring physics, animated pop on tap, `animate-like-pop`
- **Overlay Text**: Gradient mask, 1.2x line-height for legibility
- **Tap Targets**: `.tap-target` (min 44×44px)
- **Transition**: `.transition-smooth` (0.3s cubic-bezier)

## Motion
- **Scroll**: Snap-scroll vertical (momentum preserved)
- **Like Heart**: Spring pop (0.6s, cubic-bezier(0.34, 1.56, 0.64, 1))
- **Overlay Fade**: 0.3s ease-out on appear
- **Control Opacity**: 0.3s smooth on hover

## Constraints
- No rounded cards in main player (radius: 0)
- Avatar only rounded element (full circle)
- Dark mode only (light mode available but not primary)
- No gradients in background (depth via layers only)
- Safe area respect for notches/home indicators

## Signature Detail
Floating heart spring animation with 1.56 tension — overshoots slightly, feels playful yet premium.
