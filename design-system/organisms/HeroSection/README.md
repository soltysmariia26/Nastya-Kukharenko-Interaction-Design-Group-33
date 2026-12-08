# HeroSection

Primary above-the-fold hero section of «Місто вітрів» featuring BookTok badge, headline, metadata row, dual CTAs, fanned 3-book showcase, and Chicago skyline silhouette.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `books` | `Array<{ id, title, coverImage }>` | `[]` | Three books displayed in hero |
| `onReadExcerpt` | `() => void` | `undefined` | Opens Sample Chapter modal |

## Dependencies

- `Badge` (`design-system/atoms/Badge`)
- `Button` (`design-system/atoms/Button`)
- `Icon` (`design-system/atoms/Icon`)
- `SkylineGraphic` (`design-system/atoms/SkylineGraphic`)
- `BookCover` (`design-system/molecules/BookCover`)
