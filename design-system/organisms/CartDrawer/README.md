# CartDrawer

Slide-over shopping cart drawer organism for managing individual novels and the Collector's Box-Set.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Controls drawer visibility |
| `items` | `Array<{ id, title, price, qty }>` | `[]` | Line items |
| `onClose` | `() => void` | `undefined` | Close callback |
| `onChangeQty` | `(id, delta) => void` | `undefined` | Quantity update callback |
| `onCheckout` | `() => void` | `undefined` | Checkout submit handler |

## Dependencies

- `Button` (`design-system/atoms/Button`)
- `Divider` (`design-system/atoms/Divider`)
- `Icon` (`design-system/atoms/Icon`)
