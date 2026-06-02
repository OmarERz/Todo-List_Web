# Design System — Todo (Web)
> Direction B (Soft / Friendly) · High-Contrast Refinement
> Ported verbatim from `todo-expo/design-system/MASTER.md`. Tokens live in `src/app/globals.css` (`@theme`).
> **Authoritative. Read before building any screen or component.**

On web the per-weight font families become Tailwind `font-*` weight classes over a single
Plus Jakarta Sans family (loaded via `next/font`), and inline RN `style` becomes Tailwind classes.

---

## Color palette (CSS vars: `--color-brand-*` in globals.css)

| Token | Hex | Tailwind class | Role |
|---|---|---|---|
| `brand-bg` | `#F5F3FF` | `bg-brand-bg` | Screen background |
| `brand-primary` | `#5B21B6` | `*-brand-primary` | Primary actions, accents |
| `brand-primary-light` | `#7C3AED` | `*-brand-primary-light` | Card accent bar, icons |
| `brand-accent` | `#DB2777` | `*-brand-accent` | CTAs, FAB |
| `brand-surface` | `#FFFFFF` | `bg-brand-surface` | Card backgrounds |
| `brand-surface-muted` | `#F3F0FF` | `bg-brand-surface-muted` | Completed rows |
| `brand-text` | `#1E1B4B` | `text-brand-text` | Primary text |
| `brand-text-secondary` | `#4B5563` | `text-brand-text-secondary` | Secondary text |
| `brand-border` | `#DDD6FE` | `border-brand-border` | Borders |
| `brand-danger` | `#DC2626` | `*-brand-danger` | Errors, delete |
| `brand-success` | `#059669` | `*-brand-success` | Completed checkbox fill |

## Typography (Plus Jakarta Sans)
- display 28px `font-extrabold` · title 22px `font-bold` · heading 18px `font-bold`
- body 16px · body-semibold 16px `font-semibold` · caption 13px `font-medium`
- label 11px `font-bold uppercase tracking-[0.8px]`

## Shape & spacing
- radius: sm `rounded-lg` (8) · md `rounded-2xl` (16) · lg `rounded-3xl` (24) · `rounded-full`
- screen padding 20px (`px-5`) · card padding 18px · gap 12px
- shadow: `shadow-[var(--shadow-card)]` (tinted #5B21B6 @0.08); FAB `shadow-[var(--shadow-fab)]`

## Constants (never change)
- Light mode only · min touch target 44×44 · min body 16px · contrast ≥4.5:1
- SVG icons only (lucide-react, no emoji) · transitions 150–300ms
- App is a centered `max-w-[480px]` column (mobile-style layout on desktop)
