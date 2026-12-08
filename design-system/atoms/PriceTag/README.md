# PriceTag

Tabular-numeric price display atom with optional binding metadata, crossed-out original price, and delivery caption.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `price` | `string` | required | Formatted current price (e.g. `440 грн`) |
| `oldPrice` | `string` | `undefined` | Crossed-out original price |
| `meta` | `string` | `undefined` | Binding/edition metadata |
| `caption` | `string` | `undefined` | Subtext below price |
| `size` | `'md' \| 'lg'` | `'md'` | Typography scale |

## Dependencies

None.
