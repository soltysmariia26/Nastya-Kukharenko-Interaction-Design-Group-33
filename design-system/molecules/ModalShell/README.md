# ModalShell

Accessible modal container supporting `dark` (Book Detail) and `light` (Sample Chapter Reader) variants from the Figma design.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Controls visibility |
| `theme` | `'dark' \| 'light'` | `'dark'` | Surface contrast theme |
| `kicker` | `string` | `undefined` | Top category label |
| `title` | `string` | `undefined` | Modal heading |
| `onClose` | `() => void` | `undefined` | Close handler |
| `footer` | `ReactNode` | `undefined` | Bottom action bar |

## Dependencies

- `Icon` (`design-system/atoms/Icon`)
