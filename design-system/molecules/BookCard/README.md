# BookCard

Product card molecule for each novel in the «Місто вітрів» collection. Composes `Badge`, `BookCover`, `PriceTag`, `Button`, and `Icon`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge` | `string` | `undefined` | Top-left showcase badge label |
| `badgeVariant` | `'hit' \| 'edition'` | `'edition'` | Badge styling |
| `coverImage` | `string` | required | Cover image URL |
| `title` | `string` | required | Ukrainian book title |
| `originalTitle` | `string` | `''` | Original English subtitle |
| `heroes` | `string` | `''` | Main characters line |
| `tags` | `string[]` | `[]` | Trope tags |
| `description` | `string` | `''` | Short synopsis |
| `price` | `string` | required | Formatted price |
| `binding` | `string` | `'• Тверда палітурка'` | Binding label |
| `inStock` | `boolean` | `true` | Stock status |
| `onDetails` | `() => void` | `undefined` | Opens Book Detail modal |
| `onAddToCart` | `() => void` | `undefined` | Adds book to cart |

## Dependencies

- `Badge` (`design-system/atoms/Badge`)
- `BookCover` (`design-system/molecules/BookCover`)
- `PriceTag` (`design-system/atoms/PriceTag`)
- `Button` (`design-system/atoms/Button`)
- `Icon` (`design-system/atoms/Icon`)
