export type FlowdayCategory = "Tugas" | "Fokus" | "Habit" | "Sistem"
export type AccentTone = "violet" | "lime"

export interface FlowdayModuleCard {
  id: string
  number: string
  category: FlowdayCategory
  title: string
  titlePrimary: string
  titleAccent: string
  subtitle: string
  metricValue: string
  summary: string
  highlights: string[]
  tilt: number
  accentTone: AccentTone
  route: string
}

export const ORBIT_CATEGORIES: FlowdayCategory[] = [
  "Tugas",
  "Fokus",
  "Habit",
  "Sistem",
]

export const FLOWDAY_CARDS: FlowdayModuleCard[] = [
  {
    id: "countdown",
    number: "01",
    category: "Tugas",
    title: "Countdown Real-time",
    titlePrimary: "Countdown",
    titleAccent: "Real-time",
    subtitle: "Prioritas dan jam presisi",
    metricValue: "< 1j · < 6j · < 24j",
    summary:
      "Pantau sisa waktu tiap tugas kuliah secara langsung dengan status urgensi bertingkat agar tugas kritis selalu terlihat lebih dulu.",
    highlights: [
      "Deadline dengan tanggal dan jam lokal presisi",
      "Status otomatis untuk < 1 jam, < 6 jam, < 24 jam, dan overdue",
      "Urutan otomatis tugas aktif dan deadline terdekat",
    ],
    tilt: -10,
    accentTone: "lime",
    route: "/dashboard/tasks",
  },
  {
    id: "practicum",
    number: "02",
    category: "Tugas",
    title: "Mata Kuliah & Praktikum",
    titlePrimary: "Mata Kuliah",
    titleAccent: "Praktikum",
    subtitle: "Opsi kelas terpisah",
    metricValue: "Teori + Praktikum",
    summary:
      "Kelompokkan tugas berdasarkan mata kuliah yang kamu ambil, lengkap dengan opsi kelas praktikum otomatis tanpa input ganda.",
    highlights: [
      "Tambah mata kuliah langsung dari form tugas",
      "Flag praktikum otomatis membuat entri (Praktikum)",
      "Filter cepat per mata kuliah di halaman Tasks",
    ],
    tilt: 8,
    accentTone: "violet",
    route: "/dashboard/tasks",
  },
  {
    id: "pomodoro",
    number: "03",
    category: "Fokus",
    title: "Pomodoro Timer",
    titlePrimary: "Pomodoro",
    titleAccent: "Fokus",
    subtitle: "Terhubung langsung ke tugas",
    metricValue: "25m · 5m · 15m",
    summary:
      "Jalankan timer Pomodoro langsung dari daftar tugas aktif dengan durasi kerja, istirahat singkat, dan long break yang bisa diatur.",
    highlights: [
      "Tautkan sesi fokus ke tugas prioritas tertentu",
      "Auto-start jeda dan sesi berikutnya sesuai preferensi",
      "Riwayat durasi fokus tersimpan ke halaman Analytics",
    ],
    tilt: -7,
    accentTone: "lime",
    route: "/dashboard/tasks",
  },
  {
    id: "analytics",
    number: "04",
    category: "Fokus",
    title: "Analytics Mingguan",
    titlePrimary: "Analytics",
    titleAccent: "Mingguan",
    subtitle: "Progres dan rasio mata kuliah",
    metricValue: "7 Hari · 30 Hari",
    summary:
      "Ukur ritme belajarmu lewat grafik penyelesaian tugas mingguan, konsistensi habit 30 hari, dan rasio progres per mata kuliah.",
    highlights: [
      "Completion rate tugas dan jumlah overdue",
      "Grafik batang penyelesaian tugas 7 hari terakhir",
      "Distribusi prioritas high, medium, dan low",
    ],
    tilt: 11,
    accentTone: "violet",
    route: "/dashboard/analytics",
  },
  {
    id: "habit",
    number: "05",
    category: "Habit",
    title: "Habit Tracker",
    titlePrimary: "Habit",
    titleAccent: "Tracker",
    subtitle: "Grid 7 hari dan streak",
    metricValue: "Checklist Mingguan",
    summary:
      "Bangun kebiasaan belajar konsisten lewat checklist mingguan yang ringkas dan penghitung streak otomatis di setiap habit.",
    highlights: [
      "Check-in cepat langsung dari Dashboard maupun halaman Habits",
      "Ringkasan habit selesai hari ini dan total streak",
      "Tampilan adaptif 7 hari di desktop dan 2 hari di mobile",
    ],
    tilt: -9,
    accentTone: "violet",
    route: "/dashboard/habits",
  },
  {
    id: "reminder",
    number: "06",
    category: "Habit",
    title: "Pengingat Otomatis",
    titlePrimary: "Pengingat",
    titleAccent: "Otomatis",
    subtitle: "Push dan notifikasi in-app",
    metricValue: "H-1 · 2 Jam",
    summary:
      "Terima pengingat untuk tugas yang jatuh tempo besok, deadline mendesak, serta habit harian yang belum ditandai selesai.",
    highlights: [
      "Notifikasi in-app lewat Notification Bell dengan unread badge",
      "Web Push Notification via Firebase Messaging",
      "Kontrol izin notifikasi langsung dari halaman Settings",
    ],
    tilt: 8,
    accentTone: "violet",
    route: "/dashboard/settings",
  },
  {
    id: "offline",
    number: "07",
    category: "Sistem",
    title: "PWA Offline-First",
    titlePrimary: "Offline",
    titleAccent: "Ready",
    subtitle: "Cache persisten 24 jam",
    metricValue: "Service Worker",
    summary:
      "Pasang Flowday di layar utama HP atau desktop. Data tugas dan habit tetap bisa dibuka saat sinyal kampus sedang lemah.",
    highlights: [
      "Service Worker caching untuk akses cepat dan offline",
      "React Query persisten per user dengan pembersihan saat logout",
      "Banner indikator otomatis saat koneksi terputus dan pulih",
    ],
    tilt: -8,
    accentTone: "violet",
    route: "/dashboard",
  },
  {
    id: "trash",
    number: "08",
    category: "Sistem",
    title: "Trash & Undo",
    titlePrimary: "Trash",
    titleAccent: "& Undo",
    subtitle: "Pemulihan data aman",
    metricValue: "Soft Delete",
    summary:
      "Salah hapus tugas atau habit tidak langsung hilang permanen. Pulihkan dalam satu klik lewat tombol Undo atau halaman Trash.",
    highlights: [
      "Bulk complete dan bulk delete dengan aksi Undo instan",
      "Halaman Trash khusus untuk restore atau hapus permanen",
      "Dialog konfirmasi ganda sebelum penghapusan permanen",
    ],
    tilt: 9,
    accentTone: "violet",
    route: "/dashboard/trash",
  },
]
