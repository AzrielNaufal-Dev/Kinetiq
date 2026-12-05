## UI

1. buatkan aku mockup design menggunakan Tailwind dengan contoh yang harus kamu ikuti di file gambar: `/src/assets/mockup_design.png.`
2. untuk warna dan font sesuakan dengan CSS Variables dengan yang sudah saya buat di file /src/index.css.
3. buatkan responsive design agar competible di layar hp, tablet dan juga laptop tanpa mengurangi fitur apapun
4. buatkan animasi yang bagus saat pertama kali di render, di scroll, hover, dll.

## Struktur Folder

1. pecah app.tsx menjadi beberapa komponen dengan strutur seperti ini:

```text
src/
├── components/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   ├── TaskForm.tsx
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   ├── TaskFilter.tsx
│   └── SearchBar.tsx
├── App.tsx
└── main.tsx
```

## Rules

1. jangan commit atau push apapun itu tanpa persetujuan saya.
2. jangan tambahkan logika/state apapun itu terlebih dahulu, tujuan versi awal ini hanya untuk membuat mockup design secara statis.
3. jangan melenceng atau menambahkan apapun keluar dari contoh design mockup yang sudah saya siapkan.
4. untuk library cukup gunakan tailwind dan lucide untuk icon, jangan tambahkan apapun lagi seain itu.
5. gunakan aset gambar yang sudah tersedia. gunakan Kinetiq_logo.png untuk logo di sidebar. profile.jpeg untuk profile header

**Tambahan Rules & Instruksi:**

1. **Layout**: Buat layout 3 kolom (Sidebar, Main Content, Right Panel).
2. **Responsive**:

- Mobile: Sidebar jadi bottom nav, Right Panel pindah ke bawah Main Content.
- Tablet: Sidebar mengecil (hanya icon).

3. **Komponen Tambahan**: Buat `RightPanel.tsx` yang berisi Kategori, Prioritas, dan Card "Keep going! (Progress)".
4. **Grafik Card**: Untuk background grafik di Card atas, gunakan SVG sederhana atau CSS absolute positioning dengan opacity rendah.
5. **Aset**: Gunakan `[src/assets/]`.
6. **Animasi**: Gunakan `transition-all duration-300` untuk hover state, dan `animate-in fade-in slide-in-from-bottom-4` (jika pakai tailwind-animate, atau buat custom keyframes di `index.css`) untuk initial render.
7. **Dilarang Keras**: Jangan buat fungsi `onClick`, `onChange`, atau state (`useState`). Semuanya murni visual (hardcode).

## Revisi (V1.1):

Berikut adalah daftar revisi yang bisa Anda berikan ke AI Agent Anda.

#### 1. Layout Utama & Spacing

- **Masalah:** Tampilan secara keseluruhan terlihat terlalu sempit (cramped) dan gepeng.
- **Fix:**
  - Tambahkan `p-6` atau `p-8` pada container utama (antara sidebar dan right panel).
  - Tambahkan `gap-6` atau `gap-8` antar section (Header, Stat Cards, Form, Task List).
  - Pastikan layout menggunakan `grid` atau `flex` yang membatasi lebar maksimal konten (misal `max-w-7xl mx-auto`).

## Revisi (V1.2):

#### 2. Sidebar (Kiri)

- **Masalah:** Logo mengecil dan teks "Plan • Focus • Achieve" terlipat (wrap). Ikon menu berbeda. Toggle "Light Mode" hilang.
- **Fix:**
  - **Logo:** Perbaiki ukuran logo dan teks di sampingnya. Pastikan teks subtitle tidak _wrap_ (`whitespace-nowrap`).
  - **Ikon:** Ganti ikon Dashboard menjadi ikon `Home` (Lucide), bukan ikon grid.
  - **Bottom Sidebar:** Tambahkan kembali toggle "Light Mode" (dengan ikon `Sun` dan switch) di bagian paling bawah sidebar.
  - **Background:** Tambahkan efek gelombang/wave di bagian bawah sidebar (bisa pakai SVG statis atau shape Tailwind dengan `opacity-10`).

## Revisi (V1.3):

#### 3. Stat Cards (3 Kotak di Atas)
-   **Masalah:** Kartu terlalu sempit. Garis grafik (chart) di background terlihat aneh dan kurang halus.
-   **Fix:**
    -   Perlebar kartu (berikan `flex-1` atau `grid-cols-3` dengan `gap-4`).
    -   **Ikon:** Pastikan ikon (Checklist, Clock) berada di dalam kotak dengan background warna solid (Biru, Hijau, Orange) dan `rounded-xl`.
    -   **Chart Background:** Perbaiki SVG garis grafik agar lebih melengkung halus dan gunakan `opacity-20` atau `opacity-30` agar tidak menutupi teks.

## Revisi (V1.4):

#### 4. Task Form (Tambah Task Baru)
*   **Masalah:** Container form tidak memiliki kotak pembungkus (background/border) yang jelas seperti di mockup.
*   **Fix:**
    *   Bungkus seluruh elemen form dengan `bg-[#1e293b]` (atau warna card), `border border-slate-700`, `rounded-xl`, dan `p-4`.
    *   Tambahkan ikon `Plus` berbentuk lingkaran biru di sebelah kiri teks "Tambah Task Baru".
    *   Input field harus memanjang (`w-full flex-1`).
    *   Tombol "Add Task" berikan background biru solid dan ikon plus.

## Revisi (V1.5):

#### 6. Task List (Daftar Tugas)
*   **Masalah:** Tidak ada jarak antar item. Item tugas tidak memiliki background kotak (card). Checkbox terlalu kecil.
*   **Fix:**
    *   Berikan `gap-3` antar item tugas.
    *   Setiap item tugas harus memiliki `bg-[#1e293b]`, `border border-slate-700`, `rounded-xl`, dan `p-4`. (Jangan menempel langsung seperti tabel).
    *   **Checkbox:** Perbesar ukuran lingkaran checkbox (`w-6 h-6`).
    *   **Badge Prioritas:** Berikan `rounded-full`, warna text dan background yang transparan (misal: `bg-yellow-500/20 text-yellow-500`).
    *   **Teks Selesai:** Pastikan teks yang di-check memiliki `line-through` dan warna redup (`text-slate-500`).
    *   **Filter Tabs:** Jadikan satu container abu-abu gelap dengan tombol "All 8" berwarna biru terang.


## Revisi (V1.6):

#### 7. Right Panel (Kategori, Prioritas, Keep Going)
*   **Masalah:** Hilang kotak pembungkus (card background). Kartu "Keep going!" gepeng dan ikon roketnya berantakan.
*   **Fix:**
    *   **Kategori & Prioritas:** Bungkus masing-masing dengan card (`bg-[#1e293b]`, `border`, `rounded-xl`, `p-4`).
    *   **Keep Going Card:** Perbaiki *padding*. Pastikan gambar/ikon roket berukuran pas (tidak terdistorsi). Progress bar di bawahnya berikan warna gradien biru-ungu.
    *   Sesuaikan perataan angka (3, 2, 2, 1) agar mentok ke kanan (`justify-between`).