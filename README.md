# Kinetiq

**Plan • Focus • Achieve**

Kinetiq adalah aplikasi manajemen tugas berbasis web yang membantu kamu
merencanakan, memprioritaskan, dan menyelesaikan pekerjaan dengan tampilan
yang bersih, cepat, dan responsif.

<p align="left">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white" alt="Vite 8"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4"></a>
</p>

## 📸 Preview

<p align="center">
  <img src="docs/dashboard-preview.png" alt="Dashboard Kinetiq" width="49%">
  <img src="docs/tasks-preview.png" alt="Halaman All Tasks Kinetiq" width="49%">
</p>

---

## Fitur Utama

### Dashboard

- Ringkasan `Total Tasks`, `Completed`, dan `Pending`.
- Kartu `Prioritas` untuk menghitung task `High`, `Medium`, dan `Low`.
- Form tambah task cepat.
- Cuplikan maksimal 5 task terbaru.
- Tautan cepat menuju halaman `All Tasks`.

### Workspace All Tasks

- Filter status: `All`, `Active`, dan `Completed`.
- Filter prioritas: `All`, `High`, `Medium`, dan `Low`.
- Sorting:
  - `Newest`
  - `Oldest`
  - `Priority: High - Low`
  - `Priority: Low - High`
  - `Title: A - Z`
  - `Title: Z - A`
- Pencarian real-time dengan fokus cepat melalui `Ctrl + K`.
- Pagination dengan 10 task per halaman.
- Empty state yang sesuai ketika task belum tersedia atau hasil filter kosong.

### Interaksi Task

- Toggle status selesai dengan indikator centang dan teks dicoret.
- Inline editing untuk judul dan prioritas task.
- Validasi judul agar tidak boleh kosong.
- Penghapusan task langsung tanpa dialog konfirmasi.
- Perubahan data tersinkronisasi ke statistik, tab status, dan ringkasan prioritas.

### Persistensi & Tema

- Task disimpan ke `localStorage` menggunakan key `kinetiq_tasks`.
- State task dimuat melalui lazy initialization tanpa data mockup saat kosong.
- Data yang rusak ditangani aman dan dikembalikan ke empty state.
- Preferensi Dark/Light Mode disimpan ke `localStorage`.
- Completed task memiliki latar yang lebih dalam khusus pada Dark Mode.

### Responsivitas

- Sticky left sidebar pada desktop/tablet.
- Bottom navigation pada mobile dengan dukungan safe area.
- Grid statistik 4 kolom pada desktop, 2 kolom pada tablet, dan 1 kolom pada
  mobile.

---

## 🧱 Tech Stack

- [React 19](https://react.dev/) — UI dan komponen.
- [TypeScript](https://www.typescriptlang.org/) — tipe data yang aman.
- [Vite](https://vite.dev/) — development server dan build produksi.
- [Tailwind CSS 4](https://tailwindcss.com/) — styling utility-first.
- [React Router](https://reactrouter.com/) — navigasi `/` dan `/tasks`.
- [Lucide React](https://lucide.dev/) — ikon.
- Context + `useReducer` — state task terpusat.
- Theme Context — preferensi tema dikelola secara terpisah.
- `localStorage` — persistensi task dan preferensi tema.

---

## 🗂️ Struktur Folder

```text
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── MainLayout.tsx
│   │   └── Sidebar.tsx
│   ├── tasks/
│   │   ├── TaskFilterBar.tsx
│   │   ├── TaskForm.tsx
│   │   ├── TaskItem.tsx
│   │   └── TaskList.tsx
│   ├── Dropdown.tsx
│   └── SearchBar.tsx
├── contexts/
├── pages/
│   ├── DashboardPage.tsx
│   └── TasksPage.tsx
├── reducers/
├── utils/
├── App.tsx
├── index.css
└── main.tsx
```

---

## Getting Started

### Prasyarat

- Node.js dan npm telah terpasang.

### Instalasi

```bash
npm install
```

### Jalankan Development Server

```bash
npm run dev
```

Buka URL yang ditampilkan oleh Vite, biasanya `http://localhost:5173`.

### Build Produksi

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 🧭 Navigasi

- `/` — Dashboard ringkasan dan aksi cepat.
- `/tasks` — Workspace pengelolaan seluruh task.
- `/dashboard` — Redirect ke `/`.

---

## 📝 Catatan

Data task dan preferensi tema disimpan di browser pengguna. Menghapus data
browser atau menggunakan browser/profil berbeda akan menghasilkan state yang
berbeda.
