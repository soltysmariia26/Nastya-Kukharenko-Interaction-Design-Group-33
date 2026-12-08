# CollectionSection

Displays the 3-book trilogy grid (`BookCard`) and the featured Collector's Box-Set promotional card.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `books` | `Array<Book>` | `[]` | Array of trilogy novels |
| `onBookDetails` | `(book) => void` | `undefined` | Opens Book Detail modal |
| `onAddBook` | `(book) => void` | `undefined` | Adds book to cart |
| `onAddBoxSet` | `() => void` | `undefined` | Adds Collector's Box-Set to cart |

## Dependencies

- `Badge` (`design-system/atoms/Badge`)
- `Button` (`design-system/atoms/Button`)
- `Icon` (`design-system/atoms/Icon`)
- `PriceTag` (`design-system/atoms/PriceTag`)
- `BookCard` (`design-system/molecules/BookCard`)
