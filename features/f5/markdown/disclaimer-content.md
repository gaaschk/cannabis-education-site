Disclaimer Usage
----------------

Every education page must include the following disclaimer inline immediately before or after the primary content section:

> Educational only laws vary by jurisdiction. This is educational content not medical advice.

HTML requirements:
- div role note aria-live polite class disclaimer Educational only laws vary by jurisdiction. This is educational content not medical advice.
- Color contrast between disclaimer text and background must meet WCAG AA 4.5:1.
- The disclaimer must not be hidden via display none visibility hidden or ARIA hidden attributes.
- Font size must inherit or meet minimum 16px unless overridden by user styles.

[NEEDS SOURCE] Handling
--------------------

Any claim statistic or attribute not sourced from the approved strain dataset must be wrapped in a [NEEDS SOURCE] token. Example:

> Terpene X is commonly reported to produce effect Y ([NEEDS SOURCE]).

The renderer must:
- Preserve the [NEEDS SOURCE] text exactly in the HTML output.
- Apply a visual marker class (e.g source-marker) with color token.color.muted font-size smaller but never display none or visibility hidden.
- Add the marker to an invisible live region aria-live polite so assistive technologies announce it.
- The education specialist is responsible for replacing [NEEDS SOURCE] with a proper citation before page publication. Until then the marker remains as a visible reminder.