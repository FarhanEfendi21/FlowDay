# Flowday Design System

> Direction file (`DESIGN.md`) untuk **Flowday** (Student Task & Habit Planner PWA).
> Stack target: Next.js 16, Tailwind CSS v4 (`@theme inline`), Radix UI / shadcn, `next-themes` (Dark + Light), `Pixelify Sans` + `Plus Jakarta Sans`.

---

## 1. Design Read & Liveliness Dials

**Design Read:** Reading this as: student productivity web app & PWA (plus landing page) for Indonesian university students, in a Deep Charcoal + Electric Violet + Acid Lime modern Apple HIG Frost language, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

| Dial | Value | Makna Operasional di Flowday |
|---|---|---|
| **ENERGY** | `2` (Balanced) | Kanvas kerja tenang (`#18181C`) agar fokus belajar terjaga, dipicu satu titik energi tajam (`#B9F500`) di momen aksi utama. |
| **RHYTHM** | `2` (Structured + Intentional Breaks) | App shell konsisten untuk efisiensi harian; landing & dashboard memecah monoton lewat variasi bobot (hero timer/task dominan, bukan grid kartu seragam). |
| **MOTION** | `2` (Purposeful Transitions) | Spring transition ala HIG untuk sheet/dialog, progress ring Pomodoro, dan circular View Transition tema. Nol animasi loop dekoratif. |

### Five Liveliness Levers
1. **One focal point per screen**: tiap layar hanya punya 1 aksi atau metrik primer (mis. tombol "+ Tugas Baru" di Tasks, timer aktif di Pomodoro, 1 CTA utama di Hero).
2. **Hierarchical contrast**: pemisahan tegas antara `Pixelify Sans` (display/angka kunci) dan `Plus Jakarta Sans` (UI/bacaan), serta 3 tier permukaan solid sebelum layer frost.
3. **Whitespace as structure**: jarak antar-grup mengikuti skala 4pt/8pt HIG, lebih rapat di mobile agar konten tidak tenggelam dalam padding kosong.
4. **One deliberate accent**: `#B9F500` (Acid Lime) hanya muncul di maksimal 10% area visual pada titik keputusan/pencapaian utama.
5. **Identity motif**: pasangan kontras "Retro-Pixel Precision x Apple Frost Clarity" (`Pixelify Sans` display anchor + wordmark `Flow` italic 450 / `day` upright 800 + frosted floating chrome bertint violet).

### Keputusan Arah yang Tercatat (R-37)
- **Glassmorphism vs R-10**: Terapkan R-10 (frost/blur hanya pada 1-2 layer navigasi/overlay mengambang per layar, kartu konten tetap solid).
- **Base Hex**: Dikonfirmasi `#18181C` (Deep Charcoal 6-digit).
- **Tema**: Dark-first + Light mode companion (selaras dengan `next-themes` di Flowday, wajib lulus R-21 & R-34).

---

## 2. Prinsip Apple HIG (Diadaptasi untuk Flowday)

Pendekatan Apple Human Interface Guidelines diterapkan pada **prinsip ergonomi dan material**, bukan menyalin chrome macOS/iOS (R-30):

1. **Clarity (Kejelasan)**: kontras teks terverifikasi WCAG AA (`>= 4.5:1` normal, `>= 3.0:1` besar & batas kontrol), `tabular-nums` wajib untuk countdown, timer Pomodoro, streak, dan persentase.
2. **Deference (Konten Utama)**: tugas kuliah, jadwal praktikum, dan sesi fokus menjadi pusat perhatian; navigasi menepi lewat material translusen yang tetap memperlihatkan konteks di belakangnya.
3. **Depth & Materials (Kedalaman Terukur)**:
   - **Tier 0 (Canvas)**: `#18181C` (Dark) / `#F6F6F9` (Light). Dasar paling belakang.
   - **Tier 1 (Solid Grouped Surface)**: `#202026` (Dark) / `#FFFFFF` (Light). Untuk kartu tugas, habit grid, chart card, form panel. **Dilarang diberi blur.**
   - **Tier 2 (Elevated Control)**: `#292933` (Dark) / `#ECECF2` (Light). Untuk input field, segmented control, hover surface, secondary button.
   - **Tier 3 (Frosted Material Overlay, Dose Cap R-10)**: maksimal **1-2 permukaan aktif bersamaan per viewport** (contoh: sticky top bar / mobile sheet / dialog modal / floating Pomodoro bar).
4. **Touch & Spatial Ergonomics**: target sentuh minimal `44 x 44px` (`R-03`), jarak antar-target minimal `8px`, hormati `env(safe-area-inset-*)` untuk PWA standalone di iOS/Android.

---

## 3. Sistem Warna 60-30-10

### Proporsi Visual
- **60% Deep Charcoal (`#18181C` family)**: kanvas utama, permukaan kartu solid, ruang bernapas. Menjaga mata mahasiswa tetap nyaman saat belajar malam.
- **30% Electric Violet (`#723BFA` family)**: **bukan** blok ungu neon polos di 30% layar, melainkan lapisan struktural & interaktif:
  - Tint halus pada permukaan frosted & active container (`#221F30` / `rgba(114, 59, 250, 0.14)`).
  - Fill tombol aksi sekunder/aktif, nav item terpilih, progress bar, dan border fokus Light Mode (`#723BFA`).
  - Teks/ikon aksen violet memakai versi dinamis terang (`#B191FF` di Dark, `#5D29DE` di Light) agar lulus WCAG AA.
- **10% Acid Lime (`#B9F500` family)**: aksen fokus tunggal. Hanya untuk:
  - 1 Primary CTA utama per layar (ink wajib `#18181C`, dilarang teks putih).
  - Active ring Pomodoro, streak milestone, dan focus ring keyboard di Dark Mode.
  - Di Light Mode: `#B9F500` hanya boleh dipakai sebagai **fill** dengan teks `#18181C` + border `#4E7300` (agar batas tombol lulus 3:1). Teks/ikon hijau-lime di Light Mode wajib pakai `#3F6000`.

### Tabel Verifikasi Kontras WCAG 2.x (Diukur via `contrast-check.py`)

Semua pasangan warna berikut diuji dengan rumus WCAG 2.x (R-25):

| Mode | Pasangan (Foreground on Background) | Rasio | Normal (4.5:1) | Large / Non-Text (3.0:1) | Peran |
|---|---|---|---|---|---|
| Dark | `#F5F5F7` on `#18181C` | 16.26:1 | PASS | PASS | Primary text on canvas |
| Dark | `#F5F5F7` on `#202026` | 14.88:1 | PASS | PASS | Primary text on card |
| Dark | `#F5F5F7` on `#292933` | 13.22:1 | PASS | PASS | Primary text on control |
| Dark | `#A8A8B8` on `#292933` | 6.14:1 | PASS | PASS | Secondary text (worst solid bg) |
| Dark | `#9494A6` on `#292933` | 4.83:1 | PASS | PASS | Muted metadata / caption |
| Dark | `#FFFFFF` on `#723BFA` | 5.64:1 | PASS | PASS | Button text on Electric Violet |
| Dark | `#FFFFFF` on `#622CE8` | 6.90:1 | PASS | PASS | Button hover on Electric Violet |
| Dark | `#B191FF` on `#292933` | 5.73:1 | PASS | PASS | Violet link/label on dark surfaces |
| Dark | `#723BFA` on `#18181C` | 3.14:1 | FAIL (bukan teks) | PASS | Hanya untuk fill/border/icon besar |
| Dark | `#18181C` on `#B9F500` | 13.59:1 | PASS | PASS | Primary CTA (Acid Lime) |
| Dark | `#B9F500` on `#202026` | 12.44:1 | PASS | PASS | Streak / active indicator / focus ring |
| Dark | `#F5F5F7` on `#34245C` (frost worst-case) | 12.42:1 | PASS | PASS | Teks di atas frosted violet overlay |
| Dark | `#B6B6C6` on `#34245C` (frost worst-case) | 6.76:1 | PASS | PASS | Subteks di atas frosted overlay |
| Dark | `#6C6C7D` on `#18181C` | 3.44:1 | N/A | PASS | Interactive input/control border |
| Dark | `#78788A` on `#202026` | 3.74:1 | N/A | PASS | Input border inside card |
| Dark | `#FF6B7A` / `#FFB536` / `#3DD68C` / `#69B1FF` on `#202026` | 5.89 / 9.19 / 8.64 / 7.20 | PASS | PASS | Danger / Warning / Success / Info |
| Light | `#18181C` on `#F6F6F9` | 16.41:1 | PASS | PASS | Primary text on light canvas |
| Light | `#18181C` on `#FFFFFF` | 17.70:1 | PASS | PASS | Primary text on light card |
| Light | `#525260` on `#F6F6F9` | 7.12:1 | PASS | PASS | Secondary text |
| Light | `#656575` on `#F6F6F9` | 5.30:1 | PASS | PASS | Muted metadata |
| Light | `#723BFA` on `#FFFFFF` | 5.64:1 | PASS | PASS | Violet interactive & focus ring |
| Light | `#5D29DE` on `#F6F6F9` | 6.86:1 | PASS | PASS | Violet text/link on light canvas |
| Light | `#4C1EC4` on `#F1ECFE` | 7.93:1 | PASS | PASS | Violet badge/chip |
| Light | `#18181C` on `#B9F500` | 13.59:1 | PASS | PASS | Acid Lime CTA fill |
| Light | `#4E7300` on `#F6F6F9` | 5.16:1 | PASS | PASS | Border wajib tombol Acid Lime di Light |
| Light | `#3F6000` on `#FFFFFF` | 7.28:1 | PASS | PASS | Lime text/icon di Light (bukan `#B9F500`) |
| Light | `#345000` on `#ECFBC2` | 8.35:1 | PASS | PASS | Lime status badge di Light |
| Light | `#767687` on `#FFFFFF` | 4.46:1 | N/A | PASS | Interactive input/control border |
| Light | `#D92638` / `#9A5B00` / `#0F7A48` / `#005CC8` on `#FFFFFF` | 4.90 / 5.43 / 5.39 / 6.24 | PASS | PASS | Danger / Warning / Success / Info |

> **Aturan Keras**: Jangan pernah menaruh `#723BFA` sebagai teks kecil (`< 18px`) di Dark Mode (3.14:1 FAIL) dan jangan pernah menaruh `#B9F500` sebagai teks di Light Mode (1.30:1 FAIL).

---

## 4. Material Frost & Glassmorphism Specification (Apple HIG x R-10)

```css
/* Dark Mode Frosted Material (hanya untuk Tier 3: max 1-2 elemen aktif/layar) */
.surface-frost {
  background-color: var(--frost-bg);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid var(--frost-border);
  box-shadow:
    inset 0 1px 0 var(--frost-specular),
    var(--shadow-overlay);
}

/* Fallback wajib untuk perangkat tanpa backdrop-filter atau preferensi aksesibilitas */
@supports not (backdrop-filter: blur(1px)) {
  .surface-frost {
    background-color: var(--frost-fallback);
  }
}

@media (prefers-reduced-transparency: reduce) {
  .surface-frost {
    background-color: var(--frost-fallback);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
```

### Matriks Penggunaan Material
| Komponen | Material | Alasan (R-10, R-31) |
|---|---|---|
| Sticky Top Bar / Mobile Header | **Frost (`surface-frost`)** | Memisahkan navigasi dari konten yang discroll sambil memberi konteks kedalaman HIG. |
| Modal Dialog / Command Sheet / Mobile Drawer | **Frost (`surface-frost`)** | Menandai layer sementara di atas workspace utama. |
| Floating Pomodoro Mini-Bar | **Frost (`surface-frost`)** | Mengambang di atas daftar tugas tanpa memutus fokus visual. |
| Task Card, Habit Row, Analytics Card, Form Panel | **Solid (`--surface-1`)** | Menjaga keterbacaan teks padat, kontras AA konsisten, dan mencegah lag GPU saat scroll daftar panjang. |
| Desktop Sidebar | **Solid (`--sidebar`)** | Persisten di sisi layar; jika ikut diblur bersama topbar/modal akan melanggar dose cap R-10. |

---

## 5. Tipografi & Hierarki Font Weight

Font sudah terpasang di `app/layout.tsx`: **`Pixelify Sans`** (`--font-pixel`) dan **`Plus Jakarta Sans`** (`--font-sans`).

### Pembagian Peran Ketat (R-06)
1. **`Pixelify Sans` (Display & Precision Anchor)**:
   - Dipakai **khusus** untuk: Hero `H1`, judul halaman utama (`Page Title >= 24px`), angka KPI besar, angka jam Pomodoro (`25:00`), dan angka streak milestone.
   - **Dilarang** untuk body copy, deskripsi tugas, label form, atau teks `< 16px` karena struktur piksel menurunkan kecepatan baca pada ukuran kecil.
   - Tracking sedikit rapat (`-0.01em` hingga `-0.02em`), dilarang `uppercase` + `letter-spacing` lebar.
2. **`Plus Jakarta Sans` (UI, Hierarchy & Reading)**:
   - Dipakai untuk semua heading level 2-4, navigasi, kartu tugas, tabel, badge, tombol, form, dan body copy.
   - Wordmark tetap mempertahankan karakter Flowday: *Flow* (`weight 450`, italic) + *day* (`weight 800`, upright).

### Skala Tipografi Fluid & Hierarki Font Weight

Gunakan `rem` dan `clamp()` agar mendukung zoom 200% (WCAG 1.4.4) serta reflow mulus dari HP ke desktop:

| Token Role | Font Family | Size (`clamp` / `rem`) | Line Height | Weight | Tracking | Penggunaan |
|---|---|---|---|---|---|---|
| `display-hero` | `Pixelify Sans` | `clamp(2.25rem, 4.5vw, 3.75rem)` | `1.08` | **700 Bold** | `-0.02em` | H1 Landing Page |
| `page-title` | `Pixelify Sans` | `clamp(1.625rem, 2.5vw, 2.25rem)` | `1.15` | **600 SemiBold** | `-0.015em` | Judul halaman (`/dashboard`, `/tasks`, `/habits`) |
| `metric-figure` | `Pixelify Sans` | `clamp(1.75rem, 3vw, 2.5rem)` | `1.05` | **700 Bold** | `-0.01em` | Angka Pomodoro, Total Streak, KPI utama (`tabular-nums`) |
| `section-title` | `Plus Jakarta Sans` | `clamp(1.125rem, 1.4vw, 1.375rem)` | `1.30` | **700 Bold** | `-0.015em` | Judul bagian / modal / grup kartu |
| `card-title` | `Plus Jakarta Sans` | `1rem` (`16px`) | `1.35` | **600 SemiBold** | `-0.01em` | Judul tugas kuliah, nama habit, nama mata kuliah |
| `body-primary` | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `1.55` | **400 Regular** | `0` | Deskripsi tugas, isi halaman, paragraf |
| `ui-label` | `Plus Jakarta Sans` | `0.875rem` (`14px`) | `1.40` | **500 Medium** | `0` | Nav item, form label, button label, tab |
| `cta-label` | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `1.20` | **600 SemiBold** | `-0.005em` | Primary CTA & dialog action button |
| `caption-meta` | `Plus Jakarta Sans` | `0.8125rem` (`13px`) | `1.40` | **500 Medium** | `0.005em` | Countdown deadline, mata kuliah, timestamp (`tabular-nums`) |
| `micro-badge` | `Plus Jakarta Sans` | `0.75rem` (`12px`) | `1.20` | **600 SemiBold** | `0.01em` | Badge status fungsional (`Praktikum`, `Overdue`, `Selesai`) |

### Aturan Hierarki Font Weight
- **Jangan pernah** melompat sembarangan antar 6-7 weight di satu kartu. Gunakan tepat **4 anak tangga**:
  - `400 Regular`: teks bacaan & deskripsi pasif.
  - `500 Medium`: label UI, navigasi, metadata yang dipindai cepat.
  - `600 SemiBold`: judul kartu, tombol, status aktif, judul halaman (`Pixelify Sans`).
  - `700 Bold`: focal anchor saja (H1, angka KPI/timer, section heading).
- Di dalam satu kartu tugas, maksimal **2 weight** berbeda (contoh: judul tugas `600`, deskripsi `400`, badge/deadline `500` dengan warna `--text-muted`).
- **Wajib** `font-variant-numeric: tabular-nums` pada semua elemen angka dinamis (`CountdownBadge`, `PomodoroTimer`, rasio tugas per mata kuliah, grafik Recharts).

---

## 6. Design Tokens (Siap Pakai untuk Tailwind v4 / `app/globals.css`)

```css
:root {
  /* Light Mode Companion (60% Alabaster / 30% Electric Violet / 10% Acid Lime) */
  --background: #F6F6F9;
  --foreground: #18181C;

  --surface-1: #FFFFFF;
  --surface-2: #ECECF2;
  --surface-3: #E2E2EC;

  --card: #FFFFFF;
  --card-foreground: #18181C;
  --popover: #FFFFFF;
  --popover-foreground: #18181C;

  --primary: #723BFA;
  --primary-hover: #622CE8;
  --primary-foreground: #FFFFFF;
  --primary-text: #5D29DE;
  --primary-tint: #F1ECFE;

  --accent-focal: #B9F500;
  --accent-focal-hover: #A9E000;
  --accent-focal-foreground: #18181C;
  --accent-focal-border: #4E7300;
  --accent-text: #3F6000;
  --accent-tint: #ECFBC2;

  --secondary: #ECECF2;
  --secondary-foreground: #18181C;
  --muted: #ECECF2;
  --muted-foreground: #656575;
  --text-secondary: #525260;

  --border: rgba(24, 24, 28, 0.10);
  --border-control: #767687;
  --input: #767687;
  --ring: #723BFA;

  /* Apple HIG Frost Material (Light) */
  --frost-bg: rgba(255, 255, 255, 0.78);
  --frost-fallback: #FFFFFF;
  --frost-border: rgba(24, 24, 28, 0.10);
  --frost-specular: rgba(255, 255, 255, 0.90);

  /* Semantic Status (WCAG AA on #FFFFFF) */
  --status-danger: #D92638;
  --status-danger-tint: #FDECEF;
  --status-warning: #9A5B00;
  --status-warning-tint: #FEF4E2;
  --status-success: #0F7A48;
  --status-success-tint: #E7F7EF;
  --status-info: #005CC8;
  --status-info-tint: #EAF2FE;

  /* Sidebar */
  --sidebar: #FFFFFF;
  --sidebar-foreground: #18181C;
  --sidebar-primary: #723BFA;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #F1ECFE;
  --sidebar-accent-foreground: #4C1EC4;
  --sidebar-border: rgba(24, 24, 28, 0.08);
  --sidebar-ring: #723BFA;

  /* Elevation & Radius */
  --shadow-overlay: 0 12px 32px rgba(24, 24, 28, 0.12), 0 2px 6px rgba(24, 24, 28, 0.06);
  --shadow-fab: 0 8px 20px rgba(24, 24, 28, 0.16);
  --radius-chip: 0.5rem;    /* 8px */
  --radius-control: 0.75rem;/* 12px */
  --radius-card: 1rem;      /* 16px */
  --radius-sheet: 1.25rem;  /* 20px */
}

.dark {
  /* Dark-First Primary (60% #18181C / 30% #723BFA / 10% #B9F500) */
  --background: #18181C;
  --foreground: #F5F5F7;

  --surface-1: #202026;
  --surface-2: #292933;
  --surface-3: #323240;

  --card: #202026;
  --card-foreground: #F5F5F7;
  --popover: #221F30;
  --popover-foreground: #F5F5F7;

  --primary: #723BFA;
  --primary-hover: #622CE8;
  --primary-foreground: #FFFFFF;
  --primary-text: #B191FF;
  --primary-tint: rgba(114, 59, 250, 0.18);

  --accent-focal: #B9F500;
  --accent-focal-hover: #C8FF1A;
  --accent-focal-foreground: #18181C;
  --accent-focal-border: #B9F500;
  --accent-text: #B9F500;
  --accent-tint: rgba(185, 245, 0, 0.14);

  --secondary: #292933;
  --secondary-foreground: #F5F5F7;
  --muted: #292933;
  --muted-foreground: #9494A6;
  --text-secondary: #A8A8B8;

  --border: rgba(255, 255, 255, 0.09);
  --border-control: #78788A;
  --input: #78788A;
  --ring: #B9F500;

  /* Apple HIG Frost Material (Dark, subtle violet tint) */
  --frost-bg: rgba(34, 31, 48, 0.78);
  --frost-fallback: #221F30;
  --frost-border: rgba(255, 255, 255, 0.12);
  --frost-specular: rgba(255, 255, 255, 0.14);

  /* Semantic Status (WCAG AA on #202026) */
  --status-danger: #FF6B7A;
  --status-danger-tint: rgba(255, 107, 122, 0.16);
  --status-warning: #FFB536;
  --status-warning-tint: rgba(255, 181, 54, 0.16);
  --status-success: #3DD68C;
  --status-success-tint: rgba(61, 214, 140, 0.16);
  --status-info: #69B1FF;
  --status-info-tint: rgba(105, 177, 255, 0.16);

  /* Sidebar */
  --sidebar: #141418;
  --sidebar-foreground: #F5F5F7;
  --sidebar-primary: #723BFA;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: rgba(114, 59, 250, 0.18);
  --sidebar-accent-foreground: #D6C7FF;
  --sidebar-border: rgba(255, 255, 255, 0.08);
  --sidebar-ring: #B9F500;

  /* Elevation & Glow (Dose Cap R-12, R-13) */
  --shadow-overlay: 0 20px 48px rgba(0, 0, 0, 0.48), 0 4px 12px rgba(0, 0, 0, 0.30);
  --shadow-fab: 0 8px 24px rgba(0, 0, 0, 0.45);
  --glow-focal: 0 0 24px rgba(185, 245, 0, 0.22); /* Hanya untuk 1 elemen fokus/layar */
}
```

---

## 7. Spacing, Radius, Elevation & Motion

### Spacing Scale (4pt / 8pt HIG Grid)
- **Micro (`4px`, `8px`)**: gap ikon-ke-label, jarak antar-chip, jarak minimum antar tap target (`8px`).
- **Component (`12px`, `16px`)**: padding internal kontrol, jarak antar baris tugas, padding kartu mobile (`16px`).
- **Container (`20px`, `24px`)**: padding kartu desktop (`20-24px`), gap antar-panel dashboard.
- **Section (`40px` mobile / `72-96px` desktop)**: pemisah antar-bagian landing page (skala mobile setengah dari desktop agar bebas ruang kosong berlebih).

### Border Radius Hierarchy (R-11)
Dilarang membuat semua elemen berbentuk pill:
- `8px` (`--radius-chip`): status badge (`Praktikum`, `Overdue`), input kecil, checkbox/tag.
- `12px` (`--radius-control`): tombol, input standar, nav item sidebar.
- `16px` (`--radius-card`): kartu tugas, kartu habit, kartu analytics.
- `20px` (`--radius-sheet`): modal dialog, mobile bottom sheet, frosted overlay.
- `9999px`: hanya untuk avatar user (`boring-avatars`), status dot nyata, dan progress ring Pomodoro.

### Elevation & Glow Rules (R-12, R-13)
- **Kartu solid duduk rata (flat)**: dipisahkan lewat kontras warna surface (`#202026` di atas `#18181C`) + border `1px solid var(--border)`, tanpa drop shadow berat.
- **Shadow hanya untuk elemen mengambang**: modal, popover, dropdown, dan FAB (`--shadow-overlay`, `--shadow-fab`).
- **Glow maksimal 1-2 titik per layar**: hanya `--glow-focal` pada active Pomodoro ring atau Primary CTA di hero. Dilarang menaruh glow pada kartu, badge, ikon, atau border secara massal.

### Motion & Interaction (R-19, R-39)
- **Easing standar HIG**: `cubic-bezier(0.22, 1, 0.36, 1)` (swift out, tanpa overshoot berlebihan).
- **Durasi**: `140ms` hover/press, `240ms` dialog/sheet/accordion, `750ms` circular View Transition tema (sudah ada di `lib/theme-transition.ts`).
- **Active press feedback**: `transform: scale(0.98)` pada tombol saat `:active` (memberi rasa taktil HIG pada sentuhan mobile & klik desktop).
- **Reduced Motion wajib**: matikan semua transisi non-esensial dan pulse countdown di bawah `@media (prefers-reduced-motion: reduce)`.

---

## 8. Pemetaan Komponen Inti Flowday & UI States

### 8.1 Hierarki Tombol (3 Tier Jelas)
1. **Focal Primary (10% Acid Lime)**: `bg-[var(--accent-focal)] text-[#18181C] font-semibold` (di Light Mode tambah `border border-[#4E7300]`). Maksimal 1 per layar/dialog (mis. "Buat Tugas", "Mulai Fokus", "Daftar Sekarang").
2. **Structural Primary (30% Electric Violet)**: `bg-[#723BFA] hover:bg-[#622CE8] text-white font-semibold`. Untuk aksi penting sekunder (mis. "Simpan Perubahan", "Restore", tab aktif).
3. **Neutral / Ghost**: `bg-[var(--surface-2)] text-[var(--foreground)] border border-[var(--border-control)]` untuk aksi pendukung ("Batal", filter, ekspor).
- Semua tombol wajib `min-h-[44px]` (`R-03`), `cursor: pointer`, `:focus-visible` ring `2px solid var(--ring)` offset `2px` (`R-32`, `R-39`), dan state `disabled` visual + `cursor: not-allowed`.

### 8.2 Navigation Shell (App Dashboard)
- **Desktop (`>= 1024px`)**: solid sidebar kiri (`--sidebar`, lebar `240px`, bisa collapse dengan tombol `aria-expanded`). Grup navigasi diberi label tenang ("Workspace": Dashboard, Tasks, Habits, Analytics; "Kelola": Trash, Settings, Profile). Item aktif ditandai **kiri pill/bar + fill `--sidebar-accent` + font weight 600** (bukan warna saja, tetap terlihat saat collapsed).
- **Tablet (`640px - 1023px`)**: sidebar rail kompak (`72px` dengan `aria-label` + tooltip tap/focus) atau top bar frost + sheet drawer agar grid konten punya 2 kolom lega (menghindari two-state layout).
- **Mobile (`< 640px`)**: sticky compact top bar (`surface-frost`, tinggi `56px`) + trigger menu berlabel ("Menu") atau bottom bar 4 destinasi utama dengan `padding-bottom: env(safe-area-inset-bottom)` dan scroll padding bawah pada `<main>` agar konten terakhir tidak tertutup.

### 8.3 Komponen Khas Flowday
- **CountdownBadge (`< 1 jam`, `< 6 jam`, `< 24 jam`, `Overdue`, `Selesai`)**: wajib menggabungkan warna status + ikon relevan + teks eksplisit (bukan warna saja, C-4). Status `< 1 jam` tidak boleh hanya mengandalkan `animate-pulse` (sediakan fallback statis kontras tinggi saat `prefers-reduced-motion: reduce`).
- **Badge Mata Kuliah & Praktikum (`P`)**: gunakan `--radius-chip` (`8px`), fill `--status-info-tint` + teks `--status-info`, bukan capsule glow.
- **Pomodoro Focus Timer**: angka waktu pakai `Pixelify Sans` 700 `tabular-nums`, progress ring memakai `#B9F500` saat sesi *Work* aktif dan `#723BFA` saat *Break*, kontrol Play/Pause/Reset berukuran minimal `44 x 44px` dengan `aria-label`.
- **Habit Grid**: 7 hari di desktop, 4-5 hari di tablet, 2 hari di mobile (`Kemarin`, `Hari ini`). Sel check-in minimal `44 x 44px` hit area dengan indikator centang + fill `--accent-focal` (atau `--primary`) agar jelas bagi pengguna buta warna.
- **Charts (`recharts`)**: maksimal 3 seri warna harmonis (`#723BFA` primary series, `#B9F500` target/completion highlight, `#69B1FF` pembanding), tiap chart wajib punya judul yang menjawab pertanyaan spesifik (mis. "Tugas selesai 7 hari terakhir", bukan "Overview").

### 8.4 Wajib 3 UI States (R-27)
Setiap view data (Tasks, Habits, Analytics, Trash, Notifications) wajib mendefinisikan:
- **Empty State**: jelaskan alasan kosong + 1 tombol aksi langsung (contoh: "Belum ada tugas kuliah minggu ini." + tombol "Tambah Tugas Pertama"). Dilarang teks generik "No data".
- **Loading State**: skeleton solid yang meniru bentuk konten asli (tanpa shimmer agresif) + label aksesibel (`role="status"` "Memuat daftar tugas...").
- **Error State**: pesan sebab singkat dalam bahasa Indonesia natural + tombol "Coba Lagi" yang benar-benar memicu refetch.

---

## 9. Saran Terbaik & Temuan Teknis di Repo Flowday

Temuan langsung dari inspeksi kode aktif saat ini yang sebaiknya diperbaiki bersamaan saat menerapkan design system ini:

1. **Perbaiki `viewport` di `app/layout.tsx` (Prioritas Tinggi, R-39 / WCAG 1.4.4)**:
   - Saat ini `app/layout.tsx` mengeset `maximumScale: 1` dan `userScalable: false`. Ini memblokir pinch-to-zoom di perangkat mobile dan melanggar aksesibilitas. **Hapus kedua properti tersebut** saat implementasi.
2. **Gunakan Satu Bahasa Ikon Konsisten (R-04)**:
   - Repo memakai `lucide-react`. Tetapkan `strokeWidth={1.75}` konsisten (`16px` inline, `20px` nav/button). Larang ikon dekoratif AI (sparkle, robot, magic wand) dan larang emoji di label UI/tombol/heading.
3. **Jaga Performa GPU Glassmorphism di Mobile**:
   - `backdrop-filter: blur(20px)` berat jika dipakai di elemen yang ikut bergulir di dalam list panjang. Batasi blur hanya pada elemen `position: sticky` atau `position: fixed` (maks 1-2 elemen aktif) dan tambahkan `prefers-reduced-transparency` fallback.
4. **Hapus Dead Link & Placeholder Palsu (R-24, R-26, R-38)**:
   - Audit menemukan tautan `"Lupa password?"` di `/login` mengarah ke `href="#"`. Saat redesign, arahkan ke flow reset password nyata atau sembunyikan sampai siap.
   - Jangan pernah menampilkan angka statistik palsu ("10K+ Mahasiswa") atau testimoni fiktif di landing page.
5. **Copywriting Produk (R-02, R-15, R-16)**:
   - Dilarang memakai karakter em dash dalam copy antarmuka.
   - Ganti CTA generik ("Mulai Sekarang", "Pelajari Lebih Lanjut") dengan aksi spesifik Flowday: **"Atur Tugas Semester Ini"**, **"Mulai Sesi Pomodoro"**, **"Buka Workspace"**.
   - Hindari buzzword ("AI Powered", "Revolusioner", "Seamless").

---

## 10. One-Line Decision Log (R-31)

- **Kenapa `#18181C` sebagai 60% base**: charcoal dingin mengurangi silau malam saat mahasiswa mengerjakan tugas, sekaligus menjadi tinta primer di Light Mode.
- **Kenapa `#723BFA` sebagai 30% bertingkat (bukan blok polos)**: menjaga karakter modern tanpa merusak kontras teks atau memicu kelelahan visual.
- **Kenapa `#B9F500` dibatasi 10%**: kontras tinggi (`13.59:1` dengan `#18181C`) langsung menuntun mata ke 1 aksi paling penting per layar.
- **Kenapa Frost/Glass dibatasi 1-2 permukaan (R-10)**: meniru kedalaman Apple HIG Materials untuk navigasi/overlay tanpa mengorbankan keterbacaan kartu konten dan FPS mobile.
- **Kenapa `Pixelify Sans` + `Plus Jakarta Sans`**: `Pixelify Sans` memberi karakter khas student-maker pada judul/angka besar, sementara `Plus Jakarta Sans` menjaga keterbacaan panjang di UI.
- **Kenapa radius bertingkat (8/12/16/20px)**: membedakan chip, kontrol, kartu, dan sheet secara visual tanpa jebakan serba-pill (R-11).
- **Kenapa kartu solid tanpa shadow besar**: membiarkan elevasi hanya bekerja untuk overlay nyata (modal, sheet, FAB) sesuai R-12.
