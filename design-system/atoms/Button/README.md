# Button

Primary action button atom for «Місто вітрів». Supports neon magenta primary CTAs, glowing dark secondary CTAs, subtle outline buttons, and ghost buttons.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding and height scale |
| `pill` | `boolean` | `false` | Applies `--radius-full` |
| `fullWidth` | `boolean` | `false` | Stretches to 100% width |
| `disabled` | `boolean` | `false` | Disables interactions |
| `loading` | `boolean` | `false` | Shows spinner and sets `aria-busy` |
| `icon` | `ReactNode` | `null` | Leading icon element (`Icon` atom) |

## Dependencies

Optional `Icon` passed via `icon` prop.
