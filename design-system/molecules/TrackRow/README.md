# TrackRow

Interactive playlist track button for the «Саундтрек трилогії» player.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | required | 1-based track number |
| `title` | `string` | required | Track title |
| `duration` | `string` | required | Formatted duration (`MM:SS`) |
| `active` | `boolean` | `false` | Highlights active track |
| `onSelect` | `() => void` | `undefined` | Track selection callback |

## Dependencies

None.
