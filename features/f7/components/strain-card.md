# Strain Card Component Spec

## Purpose
Presentational-only renderer for a single strain entry: library list, filter results and compare view. No fetch, state management or filter logic lives here.

## Data contract (from strain schema)
- name (string), slug (string), excerpt (string)
- featured_image (string | null)
- type ('indica' | 'sativa' | 'hybrid')
- thc_range, cbd_range (strings, e.g. '15-22%', '0.5-2%')
- terpenes, effects, flavors (arrays of strings | null)
- aroma (string | null)

## Structure
<article class='strain-card' data-slug='{slug}' role='article' aria-label='{name} strain card'>
  <img class='card-image' src='{featured_image}' alt='{name} strain' loading='lazy' onerror='this.src="/placeholder-strain.svg"'>
  <div class='card-content'>
    <h3 class='card-name'>{name}</h3>
    <p class='card-excerpt'>{excerpt, ellipsis at 120 chars}</p>
    <p class='card-ranges'>THC {thc_range} - CBD {cbd_range}</p>
    <div class='card-footer'>
      <span class='type-badge' aria-label='{type} strain'>{type}</span>
      <div class='tags'>
        {first up to 3 terpenes as .tag .terpene}
        {effects as .tag .effect}
        {aroma as .tag .aroma}
        <span class='tag needs-source'>[NEEDS SOURCE]</span>
      </div>
    </div>
  </div>
  <footer class='card-footer-cta'><a href='/strains/{slug}' class='cta-link'>Learn more</a></footer>
</article>

[NEEDS SOURCE] is always present in the footer row beside the effect tags; it is never hidden by collapsed sidebars or transitions.

## Breakpoint behavior
- Mobile (<640px): full width, stacks vertically; footer CTA full width; name clamped (max 30 chars) via line-clamp 3; type scale clamp(14px, 2vw, 20px)
- Tablet (640-1023px): max-width 480px; two cards per row; footer CTA wraps
- Desktop (>=1024px): max-width 720px; three cards per row; footer CTA wraps

## Edge cases
- Missing image: square placeholder /placeholder-strain.svg; alt='{name} strain placeholder'
- Missing terpenes: card footer shows 'Terpene profile not available' in $text-muted grey; [NEEDS SOURCE] remains visible
- Missing effects: footer shows type badge + [NEEDS SOURCE] only; no empty tag is rendered
- Missing flavors: omitted entirely (no empty container, no placeholder tag)
- Excerpt >120 chars: truncated with ellipsis; never forces horizontal scroll
- Long name: line-clamped (max 30 chars); never forces horizontal scroll

## Accessibility
- role='article' with aria-label '{name} strain card'
- aria-label on the type badge ('{type} strain')
- :focus-visible ring on the Learn more CTA, never removed
- Interactive elements min 48px height x 44px width
- Type badge contrast >=4.5:1 against $bg-card at every breakpoint
- prefers-reduced-motion: fade-in on mount instead of scale-up; no layout jitter on resize

## Design tokens consumed
$breakpoints; max-width 360px / 480px / 720px; $text-primary, $text-muted, $bg-card, $border-input; spacing scale 4/8/16/24px; $font-family; clamp(1rem, 2vw, 1.25rem), floor 14px.

## Boundaries
Write only components/strain-card.md. Do not edit layouts/, assets/ or core/ design tokens. This file renders data; it defines no fetch, no state, no routing, no filter logic. The persistent educational disclaimer band lives in layouts/, not here.
