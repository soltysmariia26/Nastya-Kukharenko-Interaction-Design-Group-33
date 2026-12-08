# BookCover

Renders a physical-edition book cover with realistic spine highlight, protective scrim, and crisp Ukrainian script typography over the generated artwork.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Book title in Ukrainian |
| `author` | `string` | `'Ліз Томфорд'` | Author credit |
| `image` | `string` | required | Cover artwork asset path |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Physical card scale |
| `tilt` | `'none' \| 'left' \| 'center' \| 'right'` | `'none'` | Hero showcase perspective |

## Dependencies

None (uses CSS typography & shadow tokens).
