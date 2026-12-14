# SOFICloud — Angular 21

Landing page for SOFICloud ERP, converted from the static Bootstrap HTML to
Angular 21 (standalone components, zoneless, signals-era control flow) with
Angular Material 3 and Bootstrap Icons.

## Run

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build -> dist/soficloud
npm test           # Vitest unit tests
```

## Structure

```
src/
  styles.scss                 Material theme, brand tokens, grid utilities
  app/
    app.ts / app.html         Page shell composing the sections
    app.config.ts             Registers Bootstrap Icons as mat-icon font set
    core/
      models.ts               IconItem / LocationItem / NavLink types
      site-content.ts         All page copy & card data (edit text here)
    sections/
      navbar/                 mat-toolbar + mat-menu (mobile)
      hero/
      difference/             mat-card grid on dark background
      infrastructure/         architecture cards + Custom Module block
      access/                 location cards with images
      operations/
      modules/                ERP module cards
      benefits/
      cta/
      footer/
```

## Icons

Bootstrap Icons is the default font set for `<mat-icon>`, so use:

```html
<mat-icon fontIcon="bi-cloud-check" />
```

Icons scale with the surrounding `font-size`.

## Layout

Bootstrap's grid was replaced with a small CSS grid utility:

```html
<div class="grid" style="--cols-md: 2; --cols-lg: 4">...</div>
```

`--cols-xs`, `--cols-sm`, `--cols-md`, `--cols-lg` follow Bootstrap's breakpoints.
`.split` is a two-column layout from 992px (ratio via `--split: 5fr 7fr`).
