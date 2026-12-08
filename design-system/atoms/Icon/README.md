# Icon

Reusable vector icon atom for «Місто вітрів». Every SVG pictogram lives here as a centralized constant (`ICON_PATHS`) to prevent inline SVG duplication across molecules and organisms.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `'sparkles'` | Icon key from `ICON_NAMES` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Maps to `--space-4`, `--space-5`, `--space-6` |
| `filled` | `boolean` | `false` | Fills SVG shape with `currentColor` |
| `label` | `string` | `undefined` | Accessible `aria-label`; sets `aria-hidden="true"` when omitted |

## Dependencies

None.
