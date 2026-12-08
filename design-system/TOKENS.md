# Design Tokens: «Місто вітрів» (Windy City Collectors Edition)

Усі візуальні властивості інтерфейсу мають посилатися виключно на ці CSS-змінні з `design-system/tokens/`. Жодного хардкоду значень у компонентах.

---

## 1. Colors (`tokens/colors.css`)

### Brand & Neon Accent
```css
--color-primary: #ff008c;             /* Основна неонова маджента: CTA-кнопки, бейджі «Хіт продажу», зірки */
--color-primary-hover: #ff2da0;       /* Стан наведення для кнопок бренду */
--color-primary-active: #d40074;      /* Стан натискання */
--color-primary-subtle: rgba(255, 0, 140, 0.14); /* Світлий акцентний фон */
--color-primary-glow: rgba(255, 0, 140, 0.38);   /* Неонове сяйво для рамок і тіней */

--color-accent: #f462d4;              /* Лавандово-рожевий акцент: підсвітка заголовків, теги */
--color-accent-bright: #ff66c4;       /* Яскравий акцент для тексту на темному фоні */
--color-accent-hover: #f98be2;        /* Наведення на акцентні елементи */
--color-accent-lavender: #f7a6ea;     /* Світла лаванда для атмосфери */
--color-accent-plum: #9b329b;         /* Сливовий перехід для градієнтів бокс-сету */
--color-accent-gold: #f59e0b;         /* Теплий золотистий індикатор плеєра */
```

### Semantic Statuses
```css
--color-success: #10b981;             /* Наявність, підтвердження, безкоштовна доставка */
--color-success-subtle: rgba(16, 185, 129, 0.16);
--color-warning: #f59e0b;
--color-warning-subtle: rgba(245, 158, 11, 0.16);
--color-danger: #ef4444;
--color-danger-subtle: rgba(239, 68, 68, 0.16);
```

### Deep Violet & Neutrals
```css
--color-violet-950: #1b0330;          /* Найтемніший фон (футер, відгуки) */
--color-violet-900: #24043d;          /* Основний фон сторінки */
--color-violet-850: #2d074b;          /* Вкладені специфікації та контрастні блоки */
--color-violet-800: #360c57;          /* Фон карток, плеєра, темної модалки */
--color-violet-750: #3f1064;          /* Ховер карток */
--color-violet-700: #4c1775;          /* Активні рядки, підняті поверхні */
--color-violet-600: #5c2a75;          /* Другорядний текст на світлій лаванді */
--color-violet-300: #c99ce0;          /* Метадані на темному фоні */
--color-violet-200: #e2cbe9;          /* Основний описовий текст на темному фоні */
--color-violet-100: #fde8fb;          /* Фон маршруту читання та світлої модалки */
--color-neutral-0: #ffffff;           /* Білі заголовки та контрастні акценти */
```

### Surfaces, Gradients & Text
```css
--color-bg-page: var(--color-violet-900);
--color-bg-midnight: var(--color-violet-950);
--color-bg-card: var(--color-violet-800);
--color-bg-card-hover: var(--color-violet-750);
--color-bg-light-section: #f7a6ea;
--color-bg-light-card: var(--color-violet-100);
--color-bg-header: rgba(36, 4, 61, 0.88);
--color-bg-overlay: rgba(18, 2, 32, 0.78);

--color-border: rgba(244, 152, 234, 0.2);
--color-border-hover: rgba(244, 152, 234, 0.42);
--color-border-accent: rgba(255, 0, 140, 0.7);
--color-border-light: rgba(92, 42, 117, 0.18);

--color-text-primary: var(--color-neutral-0);
--color-text-secondary: var(--color-violet-200);
--color-text-muted: var(--color-violet-300);
--color-text-accent: var(--color-accent-bright);
--color-text-dark: #280643;
--color-text-dark-secondary: #5c2a75;
```

---

## 2. Spacing & Grid (`tokens/spacing.css`)

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-14: 56px;
--space-16: 64px;
--space-20: 80px;
--space-24: 96px;

--breakpoint-mobile: 480px;
--breakpoint-tablet: 768px;
--breakpoint-desktop: 1024px;
--breakpoint-wide: 1280px;
--container-max: 1160px;
--container-narrow: 920px;
--header-height: 72px;
```

---

## 3. Typography (`tokens/typography.css`)

```css
--font-sans: 'Plus Jakarta Sans', 'Manrope', system-ui, -apple-system, sans-serif;
--font-display: 'Montserrat', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
--font-script: 'Marck Script', 'Caveat', Georgia, serif;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

--text-2xs: 11px;
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 32px;
--text-4xl: 40px;
--text-5xl: 48px;
--text-hero: clamp(30px, 5vw, 52px);
--text-section: clamp(26px, 3.6vw, 40px);
```

---

## 4. Shape & Motion (`tokens/shape.css`, `tokens/motion.css`)

```css
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-xl: 22px;
--radius-2xl: 28px;
--radius-full: 9999px;

--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;
--ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
```
