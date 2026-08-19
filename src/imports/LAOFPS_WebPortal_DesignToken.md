# Inventory Sync Dashboard — Design Token Specification

> เอกสารนี้ถอดระบบดีไซน์จากภาพอ้างอิงขนาด **1200 × 1500 px** เพื่อใช้สร้างหน้า Dashboard ให้ใกล้เคียงต้นฉบับมากที่สุด ทั้งสี ระยะห่าง ขนาดตัวอักษร เส้นขอบ เงา ตาราง กราฟ และสถานะต่าง ๆ  
> เป้าหมายหลัก: **Dark SaaS Dashboard + Orange Accent + Dense Enterprise Layout**

---

## 1. Design Identity

| Token | Value |
|---|---|
| Product name | `Inventory Sync` |
| Visual style | Dark enterprise dashboard |
| Primary accent | Warm orange |
| Secondary semantic | Success green |
| Density | Compact / information-dense |
| Corner style | Soft rounded |
| Surface style | Matte black with subtle borders |
| Contrast | High contrast text, low contrast containers |
| Reference viewport | `1200px × 1500px` |
| Main content max width | Fluid, approximately `920px` inside reference |
| Sidebar width | `230px` |
| Top browser chrome in reference | Approximately `68px` |

---

# 2. Core Color Tokens

## 2.1 Primitive Palette

```css
:root {
  /* Neutral / Black */
  --black-000: #000000;
  --black-900: #08090A;
  --black-850: #0B0C0E;
  --black-800: #0E0F11;
  --black-750: #111214;
  --black-700: #141517;
  --black-650: #17181A;
  --black-600: #1B1C1F;
  --black-550: #202124;
  --black-500: #27282C;
  --black-450: #303136;
  --black-400: #3A3B40;

  /* White / Gray */
  --white-100: #FFFFFF;
  --gray-050: #F7F7F8;
  --gray-100: #E7E7E9;
  --gray-200: #C8C9CC;
  --gray-300: #A8A9AD;
  --gray-400: #85868C;
  --gray-500: #66686E;
  --gray-600: #4D4F55;
  --gray-700: #383A3F;

  /* Orange */
  --orange-050: #FFF3E8;
  --orange-100: #FFE0C2;
  --orange-200: #FFC17D;
  --orange-300: #FFA33A;
  --orange-400: #FF8A16;
  --orange-500: #F87500;
  --orange-600: #D85E00;
  --orange-700: #A74600;
  --orange-800: #6E3108;
  --orange-900: #3D2112;

  /* Green */
  --green-100: #D9FBE4;
  --green-300: #5BDA7B;
  --green-400: #39C862;
  --green-500: #2EBE57;
  --green-700: #17652E;
  --green-900: #102A19;

  /* Amber / Warning */
  --amber-300: #FFB24A;
  --amber-400: #FF991F;
  --amber-500: #E27D0A;
  --amber-900: #34200C;

  /* Red / Error */
  --red-300: #FF7B70;
  --red-400: #F45E53;
  --red-500: #D9483E;
  --red-900: #321514;
}
```

## 2.2 Semantic Color Tokens

```css
:root {
  /* App background */
  --color-bg-canvas: #0B0C0E;
  --color-bg-sidebar: #0A0B0D;
  --color-bg-content: #0E0F11;
  --color-bg-elevated: #121315;
  --color-bg-card: #141517;
  --color-bg-card-hover: #17181B;
  --color-bg-card-muted: #111214;
  --color-bg-overlay: rgba(0, 0, 0, 0.72);

  /* Interactive */
  --color-primary: #F87500;
  --color-primary-hover: #FF8614;
  --color-primary-active: #D85E00;
  --color-primary-soft: rgba(248, 117, 0, 0.10);
  --color-primary-softer: rgba(248, 117, 0, 0.06);
  --color-primary-border: rgba(248, 117, 0, 0.25);

  /* Text */
  --color-text-primary: #F3F3F4;
  --color-text-secondary: #A5A6AA;
  --color-text-tertiary: #74767C;
  --color-text-disabled: #56585E;
  --color-text-inverse: #0B0C0E;
  --color-text-accent: #FF7D0A;

  /* Borders */
  --color-border-subtle: #202124;
  --color-border-default: #27282C;
  --color-border-strong: #34353A;
  --color-border-focus: #F87500;
  --color-divider: rgba(255, 255, 255, 0.055);

  /* Status */
  --color-success: #39C862;
  --color-success-soft: rgba(57, 200, 98, 0.12);
  --color-success-border: rgba(57, 200, 98, 0.18);

  --color-warning: #F08A15;
  --color-warning-soft: rgba(240, 138, 21, 0.13);
  --color-warning-border: rgba(240, 138, 21, 0.20);

  --color-danger: #F45E53;
  --color-danger-soft: rgba(244, 94, 83, 0.12);

  --color-info: #7DA7FF;
  --color-info-soft: rgba(125, 167, 255, 0.12);
}
```

---

# 3. Typography Tokens

## 3.1 Font Family

```css
:root {
  --font-sans:
    Inter,
    "SF Pro Display",
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Helvetica,
    Arial,
    sans-serif;

  --font-mono:
    "SFMono-Regular",
    Consolas,
    "Liberation Mono",
    Menlo,
    monospace;
}
```

## 3.2 Font Weights

```css
:root {
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

## 3.3 Font Sizes and Line Heights

```css
:root {
  --text-2xs: 10px;
  --text-xs: 11px;
  --text-sm: 12px;
  --text-md: 13px;
  --text-base: 14px;
  --text-lg: 16px;
  --text-xl: 18px;
  --text-2xl: 22px;
  --text-3xl: 28px;
  --text-4xl: 32px;

  --leading-tight: 1.15;
  --leading-snug: 1.30;
  --leading-normal: 1.45;
  --leading-relaxed: 1.60;
}
```

## 3.4 Typography Roles

| Role | Size | Weight | Line height | Color |
|---|---:|---:|---:|---|
| Page title | `28px` | `700` | `1.18` | `--color-text-primary` |
| Page subtitle | `13px` | `400` | `1.45` | `--color-text-secondary` |
| Card title | `14px` | `600` | `1.3` | `--color-text-primary` |
| Metric label | `11px` | `500` | `1.3` | `--color-text-secondary` |
| Metric value large | `28–30px` | `700` | `1.05` | `--color-text-primary` |
| Metric value accent | `28–30px` | `700` | `1.05` | `--color-primary` |
| Table header | `10px` | `600` | `1.25` | `--color-text-tertiary` |
| Table body | `12px` | `500` | `1.35` | `--color-text-primary` |
| Sidebar group | `10px` | `600` | `1.2` | `--color-text-tertiary` |
| Sidebar item | `12px` | `500` | `1.3` | `--color-text-secondary` |
| Badge | `10px` | `600` | `1` | semantic |
| Helper text | `10–11px` | `400` | `1.4` | `--color-text-tertiary` |

---

# 4. Spacing Tokens

Base spacing unit: **4px**

```css
:root {
  --space-0: 0;
  --space-0_5: 2px;
  --space-1: 4px;
  --space-1_5: 6px;
  --space-2: 8px;
  --space-2_5: 10px;
  --space-3: 12px;
  --space-3_5: 14px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 28px;
  --space-8: 32px;
  --space-9: 36px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
}
```

## Recommended Application

| Area | Spacing |
|---|---:|
| Page content horizontal padding | `32px` |
| Page content vertical padding | `30px` |
| Dashboard section gap | `18px` |
| Card internal padding | `18px` |
| Compact card padding | `16px` |
| Sidebar horizontal padding | `20px` |
| Sidebar item vertical gap | `4px` |
| Table cell horizontal padding | `18px` |
| Table row height | `53–56px` |
| KPI card gap | `14px` |
| Icon to label gap | `10px` |
| Label to metric gap | `8px` |

---

# 5. Radius Tokens

```css
:root {
  --radius-none: 0;
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 10px;
  --radius-xl: 12px;
  --radius-2xl: 14px;
  --radius-pill: 999px;
  --radius-circle: 50%;
}
```

| Component | Radius |
|---|---:|
| Main cards | `12px` |
| KPI cards | `10px` |
| Select / dropdown | `8px` |
| Sidebar active item | `8px` |
| Badge | `5px` |
| Progress bar track | `999px` |
| Icon button | `999px` |
| Donut chart | circular |

---

# 6. Border Tokens

```css
:root {
  --border-width-hairline: 1px;
  --border-width-active: 1px;
  --border-card: 1px solid #202124;
  --border-control: 1px solid #292A2E;
  --border-divider: 1px solid rgba(255, 255, 255, 0.055);
}
```

Card border must be visible only slightly against the canvas. Avoid bright gray outlines.

---

# 7. Shadow Tokens

The reference uses very subtle elevation.

```css
:root {
  --shadow-card:
    0 1px 0 rgba(255, 255, 255, 0.015) inset,
    0 1px 2px rgba(0, 0, 0, 0.24),
    0 8px 24px rgba(0, 0, 0, 0.10);

  --shadow-dropdown:
    0 12px 30px rgba(0, 0, 0, 0.42),
    0 2px 8px rgba(0, 0, 0, 0.26);

  --shadow-focus:
    0 0 0 3px rgba(248, 117, 0, 0.16);

  --shadow-orange-glow:
    0 0 22px rgba(248, 117, 0, 0.12);
}
```

---

# 8. Layout Tokens

```css
:root {
  --layout-sidebar-width: 230px;
  --layout-header-height: 68px;
  --layout-content-padding-x: 32px;
  --layout-content-padding-y: 30px;
  --layout-section-gap: 18px;
  --layout-card-gap: 14px;
  --layout-max-content-width: none;
}
```

## 8.1 Dashboard Grid

```css
.dashboard {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  min-height: 100vh;
  background: var(--color-bg-canvas);
}

.dashboard-main {
  padding: 30px 32px 32px;
  min-width: 0;
}
```

## 8.2 Top Header Row

```css
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.page-header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
```

## 8.3 KPI Grid

Four cards in one row.

```css
.kpi-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr 1.35fr 1fr;
  gap: 14px;
  margin-bottom: 18px;
}
```

Recommended reference height: `124px`.

## 8.4 Analytics Grid

```css
.analytics-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
```

Reference panel height: approximately `365px`.

---

# 9. Sidebar Tokens

## 9.1 Sidebar Shell

```css
.sidebar {
  width: 230px;
  min-height: 100vh;
  padding: 30px 20px 20px;
  background: #0A0B0D;
  border-right: 1px solid #1B1C1F;
  display: flex;
  flex-direction: column;
}
```

## 9.2 Navigation Group

```css
.sidebar-group {
  margin-bottom: 22px;
}

.sidebar-group__label {
  margin: 0 0 10px 12px;
  font-size: 10px;
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: #74767C;
  text-transform: uppercase;
}
```

## 9.3 Sidebar Item

```css
.sidebar-item {
  height: 40px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 11px;
  border-radius: 8px;
  color: #A5A6AA;
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 140ms ease,
    color 140ms ease;
}

.sidebar-item:hover {
  color: #E7E7E9;
  background: rgba(255, 255, 255, 0.035);
}

.sidebar-item[data-active="true"] {
  color: #F87500;
  background: rgba(248, 117, 0, 0.095);
}

.sidebar-item[data-active="true"] .sidebar-icon {
  color: #F87500;
}
```

## 9.4 Sidebar Icons

```css
.sidebar-icon {
  width: 17px;
  height: 17px;
  stroke-width: 1.7;
  color: #777980;
  flex: 0 0 auto;
}
```

## 9.5 Sidebar Bottom Status Card

```css
.sidebar-status {
  margin-top: auto;
  padding: 16px;
  border-radius: 10px;
  background: #111214;
  border: 1px solid #242529;
}

.sidebar-status + .sidebar-status-section {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.055);
}
```

---

# 10. Card Tokens

```css
.card {
  background: #141517;
  border: 1px solid #202124;
  border-radius: 12px;
  box-shadow: var(--shadow-card);
}

.card__header {
  min-height: 56px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.055);
}

.card__body {
  padding: 18px;
}

.card__title {
  margin: 0;
  color: #F3F3F4;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
```

---

# 11. KPI Card Tokens

```css
.kpi-card {
  position: relative;
  min-height: 124px;
  padding: 18px;
  overflow: hidden;
  background: #141517;
  border: 1px solid #202124;
  border-radius: 10px;
}

.kpi-card__label {
  color: #A5A6AA;
  font-size: 11px;
  font-weight: 500;
}

.kpi-card__value {
  margin-top: 10px;
  color: #F3F3F4;
  font-size: 29px;
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.kpi-card__value--accent {
  color: #F87500;
}

.kpi-card__meta {
  margin-top: 8px;
  color: #74767C;
  font-size: 10px;
}

.kpi-card__icon {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 28px;
  height: 28px;
  color: #F87500;
}
```

### KPI Card Content

1. **Sync Accuracy**
   - Value: `99%`
   - Value color: orange
   - Supporting status: `Excellent`
   - Supporting color: green
   - Mini sparkline aligned right-bottom

2. **Total SKUs**
   - Value: `24,431`
   - Positive delta: `↗ 2.4%`
   - Subtitle: `Across all warehouses`
   - Orange cube outline icon

3. **Total On Hand**
   - Value: `543,782`
   - Positive delta: `↗ 2.1%`
   - Secondary comparison: `↗ 3.7% vs last 30m`
   - Orange warehouse/boxes icon

4. **Sync Status**
   - Value: `Live •`
   - Value color: orange
   - Subtitle: `Last sync: 10s ago`
   - Orange circular target icon

---

# 12. Form Control Tokens

## 12.1 Select / Dropdown

```css
.select {
  height: 38px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-width: 150px;
  color: #C8C9CC;
  background: #121315;
  border: 1px solid #292A2E;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 500;
}

.select:hover {
  border-color: #383A3F;
  background: #151619;
}

.select:focus-visible {
  outline: 0;
  border-color: #F87500;
  box-shadow: var(--shadow-focus);
}
```

## 12.2 Icon Button

```css
.icon-button {
  width: 38px;
  height: 38px;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  color: #A5A6AA;
  background: #141517;
  border: 1px solid #292A2E;
}

.icon-button:hover {
  color: #F3F3F4;
  background: #191A1D;
}
```

Notification indicator:

```css
.notification-dot {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #F87500;
  box-shadow: 0 0 0 2px #141517;
}
```

---

# 13. Table Tokens

## 13.1 Warehouse Overview Table

```css
.data-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.data-table thead th {
  height: 38px;
  padding: 0 18px;
  text-align: left;
  color: #74767C;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.015em;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(255, 255, 255, 0.055);
}

.data-table tbody td {
  height: 53px;
  padding: 0 18px;
  color: #E7E7E9;
  font-size: 12px;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.048);
}

.data-table tbody tr:last-child td {
  border-bottom: 0;
}

.data-table tbody tr:hover {
  background: rgba(255, 255, 255, 0.018);
}
```

## 13.2 Table Status Cell

```css
.live-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #39C862;
  font-size: 11px;
  font-weight: 500;
}

.live-status::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #39C862;
  box-shadow: 0 0 0 3px rgba(57, 200, 98, 0.08);
}
```

## 13.3 Accuracy Progress Bar

```css
.accuracy {
  display: grid;
  gap: 6px;
}

.accuracy__value {
  font-size: 11px;
  color: #E7E7E9;
}

.accuracy__track {
  width: 105px;
  height: 4px;
  overflow: hidden;
  background: #2A2B2F;
  border-radius: 999px;
}

.accuracy__fill {
  height: 100%;
  background: #F87500;
  border-radius: 999px;
  box-shadow: 0 0 8px rgba(248, 117, 0, 0.18);
}
```

---

# 14. Badge Tokens

```css
.badge {
  min-height: 24px;
  padding: 0 9px;
  display: inline-flex;
  align-items: center;
  border-radius: 5px;
  font-size: 10px;
  line-height: 1;
  font-weight: 600;
}

.badge--success {
  color: #5BDA7B;
  background: rgba(57, 200, 98, 0.12);
  border: 1px solid rgba(57, 200, 98, 0.08);
}

.badge--warning {
  color: #FF991F;
  background: rgba(240, 138, 21, 0.13);
  border: 1px solid rgba(240, 138, 21, 0.08);
}

.badge--danger {
  color: #FF7B70;
  background: rgba(244, 94, 83, 0.12);
}
```

---

# 15. Chart Tokens

## 15.1 Line / Area Chart

```css
:root {
  --chart-line-primary: #F87500;
  --chart-line-secondary: #D85E00;
  --chart-grid: rgba(255, 255, 255, 0.045);
  --chart-axis-label: #74767C;
  --chart-area-top: rgba(248, 117, 0, 0.42);
  --chart-area-bottom: rgba(248, 117, 0, 0.025);
}
```

Recommended SVG gradient:

```html
<linearGradient id="syncArea" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stop-color="#F87500" stop-opacity="0.42" />
  <stop offset="100%" stop-color="#F87500" stop-opacity="0.025" />
</linearGradient>
```

Line properties:

```css
.chart-line {
  stroke: #F87500;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.chart-grid-line {
  stroke: rgba(255, 255, 255, 0.045);
  stroke-width: 1;
}

.chart-axis-text {
  fill: #74767C;
  font-family: var(--font-sans);
  font-size: 10px;
}
```

## 15.2 Donut Chart

Reference dimensions: approximately `210px × 210px`

```css
:root {
  --donut-stock: #FF870B;
  --donut-low-stock: #C96309;
  --donut-out-stock: #713C18;
  --donut-track: #222326;
}
```

Values:

| Segment | Value | Percent | Color |
|---|---:|---:|---|
| In Stock | `430,247` | `79%` | `#FF870B` |
| Low Stock | `68,523` | `13%` | `#C96309` |
| Out of Stock | `45,012` | `8%` | `#713C18` |

Donut geometry:

```css
.donut {
  width: 210px;
  height: 210px;
  border-radius: 50%;
  background:
    conic-gradient(
      #FF870B 0 79%,
      #C96309 79% 92%,
      #713C18 92% 100%
    );
  position: relative;
}

.donut::after {
  content: "";
  position: absolute;
  inset: 28px;
  border-radius: 50%;
  background: #141517;
}
```

Center label:

```css
.donut-center__value {
  font-size: 25px;
  font-weight: 700;
  color: #F3F3F4;
  letter-spacing: -0.02em;
}

.donut-center__label {
  margin-top: 5px;
  font-size: 10px;
  color: #85868C;
}
```

---

# 16. Sync Performance Metrics

Bottom summary inside chart card:

```css
.chart-metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 20px;
}

.chart-metric__label {
  color: #74767C;
  font-size: 10px;
  font-weight: 500;
}

.chart-metric__value {
  margin-top: 7px;
  color: #F3F3F4;
  font-size: 21px;
  font-weight: 600;
  line-height: 1;
}

.chart-metric__value--warning {
  color: #F87500;
}
```

Values shown in reference:

| Metric | Value |
|---|---:|
| Average Accuracy | `98.6%` |
| Syncs Completed | `1,243` |
| Failed Syncs | `12` |
| Avg. Sync Time | `18s` |

---

# 17. Link and Text Button Tokens

```css
.text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #F87500;
  font-size: 11px;
  font-weight: 600;
  text-decoration: none;
}

.text-link:hover {
  color: #FF9130;
}

.text-link svg {
  width: 14px;
  height: 14px;
  stroke-width: 1.8;
}
```

---

# 18. Iconography Tokens

Recommended icon library:

- `Lucide React`
- Stroke-based icons
- Rounded joins
- No filled icons except tiny status dots

```css
:root {
  --icon-xs: 12px;
  --icon-sm: 14px;
  --icon-md: 17px;
  --icon-lg: 22px;
  --icon-xl: 28px;

  --icon-stroke-default: 1.7;
  --icon-stroke-emphasis: 2;
}
```

Reference icon mapping:

| Navigation | Suggested Lucide icon |
|---|---|
| Dashboard | `LayoutDashboard` |
| Inventory | `Boxes` |
| Products | `Package` |
| Orders | `ShoppingCart` |
| Shipments | `Truck` |
| Returns | `CircleArrowLeft` |
| Inventory Sync | `RefreshCw` |
| Warehouses | `Warehouse` |
| Connections | `Share2` |
| Sync Logs | `ScrollText` |
| Plans | `ClipboardList` |
| Subscribers | `Users` |
| Billing | `CreditCard` |
| Invoices | `ReceiptText` |

---

# 19. Motion Tokens

```css
:root {
  --duration-fast: 120ms;
  --duration-normal: 160ms;
  --duration-slow: 240ms;

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1.2);
}
```

Use motion only for:

- Hover transitions
- Dropdown opening
- Progress updates
- Chart tooltip
- Live status pulse

```css
@keyframes live-pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.55;
    transform: scale(0.88);
  }
}
```

---

# 20. Responsive Tokens

```css
:root {
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1440px;
}
```

Recommended behavior:

```css
@media (max-width: 1100px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .analytics-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .dashboard {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .sidebar {
    width: 72px;
    padding-inline: 12px;
  }

  .sidebar-item span,
  .sidebar-group__label,
  .sidebar-status {
    display: none;
  }
}

@media (max-width: 640px) {
  .dashboard {
    display: block;
  }

  .sidebar {
    display: none;
  }

  .dashboard-main {
    padding: 20px 16px;
  }

  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
  }
}
```

---

# 21. Full CSS Token Block

```css
:root {
  /* Font */
  --font-sans: Inter, "SF Pro Display", "SF Pro Text", -apple-system,
    BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  /* Background */
  --bg-canvas: #0B0C0E;
  --bg-sidebar: #0A0B0D;
  --bg-content: #0E0F11;
  --bg-card: #141517;
  --bg-card-hover: #17181B;
  --bg-control: #121315;

  /* Text */
  --text-primary: #F3F3F4;
  --text-secondary: #A5A6AA;
  --text-tertiary: #74767C;
  --text-disabled: #56585E;

  /* Accent */
  --accent: #F87500;
  --accent-hover: #FF8614;
  --accent-active: #D85E00;
  --accent-soft: rgba(248, 117, 0, 0.10);

  /* Semantic */
  --success: #39C862;
  --success-soft: rgba(57, 200, 98, 0.12);
  --warning: #F08A15;
  --warning-soft: rgba(240, 138, 21, 0.13);
  --danger: #F45E53;
  --danger-soft: rgba(244, 94, 83, 0.12);

  /* Border */
  --border-subtle: #202124;
  --border-default: #27282C;
  --divider: rgba(255, 255, 255, 0.055);

  /* Chart */
  --chart-orange: #F87500;
  --chart-orange-bright: #FF870B;
  --chart-orange-medium: #C96309;
  --chart-orange-dark: #713C18;
  --chart-grid: rgba(255, 255, 255, 0.045);

  /* Radius */
  --radius-control: 8px;
  --radius-card: 12px;
  --radius-pill: 999px;

  /* Layout */
  --sidebar-width: 230px;
  --content-padding-x: 32px;
  --content-padding-y: 30px;
  --section-gap: 18px;
  --card-gap: 14px;

  /* Shadow */
  --shadow-card:
    0 1px 0 rgba(255, 255, 255, 0.015) inset,
    0 1px 2px rgba(0, 0, 0, 0.24),
    0 8px 24px rgba(0, 0, 0, 0.10);
}
```

---

# 22. Tailwind CSS Theme Mapping

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B0C0E",
        sidebar: "#0A0B0D",
        content: "#0E0F11",
        card: "#141517",
        "card-hover": "#17181B",
        control: "#121315",

        primary: {
          DEFAULT: "#F87500",
          hover: "#FF8614",
          active: "#D85E00",
          soft: "rgba(248, 117, 0, 0.10)",
        },

        success: {
          DEFAULT: "#39C862",
          soft: "rgba(57, 200, 98, 0.12)",
        },

        warning: {
          DEFAULT: "#F08A15",
          soft: "rgba(240, 138, 21, 0.13)",
        },

        danger: {
          DEFAULT: "#F45E53",
          soft: "rgba(244, 94, 83, 0.12)",
        },

        foreground: {
          DEFAULT: "#F3F3F4",
          secondary: "#A5A6AA",
          tertiary: "#74767C",
          disabled: "#56585E",
        },

        border: {
          subtle: "#202124",
          DEFAULT: "#27282C",
          strong: "#34353A",
        },
      },

      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "SF Pro Text",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },

      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "10px",
        xl: "12px",
        pill: "999px",
      },

      boxShadow: {
        card:
          "inset 0 1px 0 rgba(255,255,255,.015), 0 1px 2px rgba(0,0,0,.24), 0 8px 24px rgba(0,0,0,.10)",
        focus: "0 0 0 3px rgba(248,117,0,.16)",
      },

      spacing: {
        sidebar: "230px",
        "page-x": "32px",
        "page-y": "30px",
        section: "18px",
        "card-gap": "14px",
      },
    },
  },
  plugins: [],
} satisfies Config;
```

---

# 23. Suggested HTML Structure

```html
<div class="dashboard">
  <aside class="sidebar">
    <nav>
      <section class="sidebar-group">
        <p class="sidebar-group__label">Main</p>
        <!-- navigation items -->
      </section>

      <section class="sidebar-group">
        <p class="sidebar-group__label">Sync & Integrations</p>
        <!-- navigation items -->
      </section>

      <section class="sidebar-group">
        <p class="sidebar-group__label">Subscriptions</p>
        <!-- navigation items -->
      </section>
    </nav>

    <div class="sidebar-status">
      <!-- system status + API usage -->
    </div>
  </aside>

  <main class="dashboard-main">
    <header class="page-header">
      <!-- title, subtitle, filters, notification -->
    </header>

    <section class="kpi-grid">
      <!-- 4 KPI cards -->
    </section>

    <section class="card warehouse-overview">
      <!-- table -->
    </section>

    <section class="analytics-grid">
      <article class="card">
        <!-- sync performance -->
      </article>

      <article class="card">
        <!-- inventory health -->
      </article>
    </section>

    <section class="card sync-logs">
      <!-- logs table -->
    </section>
  </main>
</div>
```

---

# 24. Exact Visual Rules

1. ใช้พื้นหลังเกือบดำ แต่ไม่ใช้ `#000000` เป็นพื้นหลัก
2. Card ต้องสว่างกว่าพื้นหลังเพียงเล็กน้อย
3. เส้นขอบทุก Card บางมากและคอนทราสต์ต่ำ
4. สีส้มใช้เฉพาะ Active state, KPI สำคัญ, Chart และ CTA
5. ข้อความหลักเป็นสีขาวอมเทา ไม่ใช่ขาวล้วนทุกจุด
6. ข้อความรองต้องลดคอนทราสต์อย่างชัดเจน
7. Sidebar มีความกว้างคงที่และแบ่งหมวดด้วยหัวข้อ uppercase
8. Active menu เป็นพื้นส้มโปร่งใส ไม่ใช่ส้มทึบ
9. ตารางใช้เส้นแบ่งแนวนอนบาง ๆ ไม่มีเส้นแนวตั้ง
10. KPI card ต้องมีพื้นที่ว่างและ icon อยู่มุมขวาบน
11. Chart area ต้องไล่ opacity จากส้มเข้มด้านบนไปโปร่งใสด้านล่าง
12. Donut chart ใช้เฉดส้ม 3 ระดับ ไม่มีสีอื่น
13. Status “Live” ใช้จุดสีเขียวขนาดเล็ก
14. Success badge ใช้พื้นเขียวโปร่งใสและตัวอักษรเขียว
15. Warning badge ใช้พื้นส้ม/น้ำตาลโปร่งใส
16. ทุก component ใช้ radius อยู่ระหว่าง `8–12px`
17. ระยะห่างแนวตั้งค่อนข้างแน่น เพื่อให้ข้อมูลจำนวนมากอยู่ในหน้าเดียว
18. หลีกเลี่ยง gradient บนพื้นหลัง Card
19. หลีกเลี่ยงเงาฟุ้งแรง
20. ใช้ icon แบบ outline เท่านั้น

---

# 25. Reference Content Data

```json
{
  "page": {
    "title": "Inventory Sync",
    "subtitle": "Real-time 3PL inventory synchronization and overview"
  },
  "filters": [
    "All Warehouses",
    "Last 30 Minutes"
  ],
  "kpis": [
    {
      "label": "Sync Accuracy",
      "value": "99%",
      "status": "Excellent"
    },
    {
      "label": "Total SKUs",
      "value": "24,431",
      "delta": "2.4%",
      "description": "Across all warehouses"
    },
    {
      "label": "Total On Hand",
      "value": "543,782",
      "delta": "2.1%",
      "comparison": "3.7% vs last 30m"
    },
    {
      "label": "Sync Status",
      "value": "Live",
      "description": "Last sync: 10s ago"
    }
  ],
  "warehouses": [
    {
      "name": "Warehouse Alpha",
      "status": "Live",
      "accuracy": 99,
      "lastSync": "10s ago",
      "skus": "8,431",
      "onHand": "189,392",
      "alerts": 2
    },
    {
      "name": "Warehouse Beta",
      "status": "Live",
      "accuracy": 98,
      "lastSync": "15s ago",
      "skus": "6,214",
      "onHand": "142,589",
      "alerts": 1
    },
    {
      "name": "Warehouse Gamma",
      "status": "Live",
      "accuracy": 99,
      "lastSync": "20s ago",
      "skus": "5,982",
      "onHand": "123,765",
      "alerts": 0
    },
    {
      "name": "Warehouse Delta",
      "status": "Live",
      "accuracy": 97,
      "lastSync": "25s ago",
      "skus": "3,804",
      "onHand": "87,176",
      "alerts": 3
    }
  ],
  "performance": {
    "averageAccuracy": "98.6%",
    "syncsCompleted": "1,243",
    "failedSyncs": "12",
    "averageSyncTime": "18s"
  },
  "inventoryHealth": {
    "totalOnHand": "543,782",
    "inStock": {
      "value": "430,247",
      "percent": 79
    },
    "lowStock": {
      "value": "68,523",
      "percent": 13
    },
    "outOfStock": {
      "value": "45,012",
      "percent": 8
    }
  }
}
```

---

# 26. Quality Checklist

- [ ] Canvas background is `#0B0C0E`
- [ ] Sidebar width is `230px`
- [ ] Main content padding is `30px 32px`
- [ ] Card background is `#141517`
- [ ] Card border is `#202124`
- [ ] Accent orange is `#F87500`
- [ ] Main text is `#F3F3F4`
- [ ] Secondary text is `#A5A6AA`
- [ ] Tertiary text is `#74767C`
- [ ] Success green is `#39C862`
- [ ] Card radius is `12px`
- [ ] Control radius is `8px`
- [ ] KPI grid contains 4 cards
- [ ] Warehouse table contains 4 rows
- [ ] Analytics area contains 2 equal columns
- [ ] Donut chart contains 3 orange segments
- [ ] Table has no vertical borders
- [ ] Sidebar active item uses transparent orange fill
- [ ] Chart area uses orange gradient fill
- [ ] All icons are outline style
- [ ] Font is Inter or SF Pro fallback
