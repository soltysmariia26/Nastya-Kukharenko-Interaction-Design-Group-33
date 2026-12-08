# Components Registry: «Місто вітрів» (Windy City Trilogy)

## Atoms

| Name | Level | Variants | States | Used in | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Icon` | Atom | `plane`, `feather`, `book`, `sparkles`, `flame`, `building`, `gem`, `heart`, `cart`, `check`, `star`, `play`, `pause`, `coffee`, `route`, `gift`, `close`, `menu`, `plus`, `minus`, `trash` | `default`, `filled` | Скрізь у системі | None |
| `Button` | Atom | `primary`, `secondary`, `outline`, `ghost` | `default`, `hover`, `active`, `disabled`, `loading` | Hero, BookCard, BoxSet, Modals, CartDrawer | `Icon` |
| `Badge` | Atom | `glow`, `hit`, `edition`, `tag`, `benefit` | `default` | Hero, BookCard, BoxSet, BookDetailModal | `Icon` |
| `PriceTag` | Atom | `md`, `lg` | `regular`, `sale` | BookCard, BoxSet, BookDetailModal | None |
| `RatingStar` | Atom | `5-star` | `filled`, `empty` | ReviewCard | `Icon` |
| `Divider` | Atom | `horizontal`, `vertical` | `default`, `light` | ReviewCard, CartDrawer | None |
| `SkylineGraphic` | Atom | `default` | `default` | HeroSection | None |

---

## Molecules

| Name | Level | Variants | States | Used in | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `BookCover` | Molecule | `sm`, `md`, `lg`, `tilt-left/center/right` | `default` | HeroSection, BookCard | None |
| `FeatureCard` | Molecule | `pink`, `lavender` | `default`, `hover` | WhySection | `Icon` |
| `BookCard` | Molecule | `hit`, `edition` | `default`, `hover`, `in-stock` | CollectionSection | `Badge`, `BookCover`, `PriceTag`, `Button`, `Icon` |
| `TrackRow` | Molecule | `default` | `default`, `hover`, `active` | AtmosphereSection | None |
| `ReviewCard` | Molecule | `avatarTone 1/2/3` | `default` | ReviewsSection | `RatingStar`, `Divider` |
| `ModalShell` | Molecule | `dark`, `light` | `open`, `closed` | BookDetailModal, ExcerptModal | `Icon` |

---

## Organisms

| Name | Level | Variants | States | Used in | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Header` | Organism | `sticky` | `default`, `mobile-open`, `cart-count` | Landing page | `Icon` |
| `HeroSection` | Organism | `default` | `default` | Landing page | `Badge`, `Button`, `Icon`, `SkylineGraphic`, `BookCover` |
| `WhySection` | Organism | `2-col` | `default` | Landing page | `FeatureCard` |
| `CollectionSection` | Organism | `3-col + boxset` | `default` | Landing page | `BookCard`, `Badge`, `Button`, `Icon`, `PriceTag` |
| `AtmosphereSection` | Organism | `light-lavender` | `playing`, `paused`, `track-selected` | Landing page | `Icon`, `TrackRow` |
| `ReviewsSection` | Organism | `3-col` | `default` | Landing page | `ReviewCard` |
| `CartDrawer` | Organism | `slide-right` | `open`, `closed`, `empty`, `filled`, `checkout` | Global UI | `Button`, `Divider`, `Icon` |
| `Footer` | Organism | `standard` | `default` | Landing page | None |
