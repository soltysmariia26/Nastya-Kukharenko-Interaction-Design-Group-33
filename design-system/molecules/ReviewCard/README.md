# ReviewCard

Reader testimonial card for «Що кажуть ті, хто вже побував у Чикаго».

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `quote` | `string` | required | Reader review text |
| `author` | `string` | required | Reader full name |
| `initial` | `string` | required | Avatar initial letter |
| `avatarTone` | `'1' \| '2' \| '3'` | `'1'` | Avatar gradient preset |
| `rating` | `number` | `5` | Star rating |

## Dependencies

- `RatingStar` (`design-system/atoms/RatingStar`)
- `Divider` (`design-system/atoms/Divider`)
