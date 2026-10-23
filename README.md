# Laravel 13 + React Starter Kit

Boilerplate aplikasi web modern berbasis **Laravel 13**, **Inertia.js**, dan **React 19**. Repository ini sudah menyiapkan autentikasi lengkap, layout admin, komponen UI reusable, test, CI, serta satu modul CRUD contoh (**Items**) yang bisa dijadikan pola untuk studi kasus lain.

- Repository: `https://github.com/AdyShaputraa/laravel-13-boiler.git`
- Branch utama: `main`
- Modul contoh: `Items` (list, pencarian, filter status, pagination, create, detail, edit, hapus)
- Panduan khusus modul Items: [`docs/items-crud.md`](docs/items-crud.md)

---

## 1. Fitur

### Autentikasi dan keamanan

- Registrasi, login, logout.
- Verifikasi email.
- Lupa password dan reset password.
- Konfirmasi password untuk area sensitif.
- Two-factor authentication (TOTP) dengan recovery codes.
- Passkey (WebAuthn).
- Pembatasan percobaan login dan update password.
- Manajemen profil: ubah nama/email, hapus akun.
- Halaman keamanan: ubah password, kelola 2FA, kelola passkey.

### Antarmuka

- Layout sidebar responsif dengan mode collapse.
- Breadcrumb per halaman.
- Light mode, dark mode, dan mode sistem.
- Toast notification (Sonner).
- Komponen UI berbasis Radix UI dan Tailwind CSS 4.
- Form dengan error validasi per field.
- Dialog konfirmasi untuk aksi destruktif.
- Empty state, loading state, dan pagination.

### Pengembangan

- TypeScript strict.
- Route helper TypeScript otomatis lewat Laravel Wayfinder.
- Format dan lint frontend lewat Vite Plus.
- Format PHP lewat Laravel Pint.
- Analisis statis PHP lewat Larastan/PHPStan level 7.
- Test feature dan unit lewat Pest.
- Docker development lewat Laravel Sail.
- CI GitHub Actions untuk lint, type check, dan test.

---

## 2. Stack

### Backend

| Teknologi         | Versi                 | Kegunaan                                                    |
| ----------------- | --------------------- | ----------------------------------------------------------- |
| PHP               | `^8.3` (Sail/CI: 8.4) | Runtime backend.                                            |
| Laravel Framework | `13.38.0`             | Framework utama.                                            |
| Inertia Laravel   | `3.5.2`               | Menghubungkan controller Laravel dengan halaman React.      |
| Laravel Fortify   | `1.41.0`              | Backend autentikasi, 2FA, passkey.                          |
| Laravel Wayfinder | `0.1.23`              | Generate helper route/action TypeScript dari route Laravel. |
| Laravel Chisel    | `0.1.1`               | Toolkit script internal Laravel.                            |
| MySQL             | `8.4`                 | Database utama.                                             |
| Laravel Sail      | `1.69.0`              | Lingkungan Docker untuk development.                        |

### Frontend

| Teknologi               | Versi                                 | Kegunaan                               |
| ----------------------- | ------------------------------------- | -------------------------------------- |
| React                   | `19.3.1`                              | Library UI.                            |
| Inertia React           | `3.9.1`                               | Adapter Inertia untuk React.           |
| TypeScript              | `^5.7.2`                              | Bahasa frontend dengan strict mode.    |
| Vite                    | `8.3.5`                               | Build tool dan dev server.             |
| Vite Plus (`vp`)        | `0.3.0`                               | Format, lint, dan build frontend.      |
| Tailwind CSS            | `4.3.3`                               | Styling utility-first.                 |
| Radix UI                | Komponen individual                   | Primitive UI yang accessible.          |
| shadcn-style components | Lokal di `resources/js/components/ui` | Komponen UI yang bisa diubah langsung. |
| Lucide React            | `^0.475.0`                            | Ikon.                                  |
| Sonner                  | `^2.0.0`                              | Toast notification.                    |
| React Compiler          | via Babel plugin                      | Optimasi kompilasi React.              |

### Testing dan kualitas kode

| Teknologi           | Versi    | Kegunaan                           |
| ------------------- | -------- | ---------------------------------- |
| Pest                | `5.3.3`  | Test runner.                       |
| Pest Laravel Plugin | `^5.0`   | Integrasi test dengan Laravel.     |
| Larastan            | `3.13.1` | PHPStan untuk Laravel, level 7.    |
| Laravel Pint        | `1.32.1` | Formatter PHP.                     |
| Faker               | `^1.24`  | Data palsu untuk factory dan test. |
| Mockery             | `^1.6`   | Mocking pada test.                 |
| Collision           | `^8.9.3` | Error reporting CLI.               |

### Infrastruktur

| Teknologi       | Versi             | Kegunaan                                   |
| --------------- | ----------------- | ------------------------------------------ |
| Docker          | -                 | Menjalankan service development.           |
| Laravel Sail    | runtime `8.4/app` | Container PHP, Node, dan tool development. |
| MySQL container | `8.4`             | Database development dan testing.          |
| GitHub Actions  | -                 | CI pada push ke `main` dan pull request.   |
| Node.js         | `22` (CI)         | Runtime frontend.                          |

---

## 3. Struktur Proyek

```text
.
├── app/
│   ├── Actions/Fortify/          # Create user dan reset password
│   ├── Concerns/                 # Aturan validasi reusable
│   ├── Http/
│   │   ├── Controllers/          # Controller web dan settings
│   │   ├── Middleware/           # Inertia dan appearance
│   │   └── Requests/             # Form request validasi
│   ├── Models/                   # Model Eloquent
│   └── Providers/                # Service provider
├── bootstrap/app.php             # Konfigurasi routing dan middleware
├── database/
│   ├── factories/                # Factory model
│   ├── migrations/               # Migrasi database
│   └── seeders/                  # Seeder
├── docs/                         # Dokumentasi tambahan
├── public/build/                 # Hasil build frontend (generated)
├── resources/
│   ├── css/app.css               # Tailwind dan tema
│   ├── js/
│   │   ├── actions/              # Action Wayfinder (generated, gitignored)
│   │   ├── components/           # Komponen aplikasi dan UI
│   │   ├── hooks/                # Custom hook
│   │   ├── layouts/              # Layout Inertia
│   │   ├── lib/                  # Helper
│   │   ├── pages/                # Halaman Inertia
│   │   ├── routes/               # Route helper Wayfinder (generated, gitignored)
│   │   ├── types/                # Tipe TypeScript
│   │   └── wayfinder/            # Runtime Wayfinder (generated, gitignored)
│   └── views/app.blade.php       # Root view Inertia
├── routes/
│   ├── web.php                   # Route web utama dan resource Items
│   ├── settings.php              # Route pengaturan akun
│   └── console.php               # Route console
├── tests/
│   ├── Feature/                  # Test fitur
│   └── Unit/                     # Test unit
├── compose.yaml                  # Service Sail dan MySQL
├── composer.json                 # Dependency dan script backend
├── package.json                  # Dependency dan script frontend
├── vite.config.ts                # Konfigurasi Vite, Tailwind, Wayfinder
├── phpstan.neon                  # Konfigurasi Larastan
├── pint.json                     # Konfigurasi Pint
└── tsconfig.json                 # Konfigurasi TypeScript
```

---

## 4. Kebutuhan Sistem

### Opsi A: Docker/Sail (disarankan)

- Docker Desktop 4.x atau Docker Engine terbaru.
- Docker Compose v2.
- Git.
- Tidak perlu PHP, Composer, atau Node.js di host.
- Windows: gunakan WSL2 + Docker Desktop, lalu jalankan perintah Sail dari terminal WSL.

### Opsi B: Tanpa Docker

- PHP 8.3 atau lebih baru, dengan ekstensi umum Laravel.
- Composer 2.
- Node.js 22 dan npm.
- MySQL 8.4 (atau database lain yang didukung Laravel).

> Project ini memakai MySQL. Jika ingin memakai SQLite, ubah `DB_CONNECTION` dan hapus konfigurasi MySQL di `.env`, lalu sesuaikan `compose.yaml` bila tetap memakai Sail.

---

## 5. Menjalankan Proyek

### 5.1 Clone repository

```bash
git clone https://github.com/AdyShaputraa/laravel-13-boiler.git
cd laravel-13-boiler
```

### 5.2 Install dependency backend

Dibutuhkan Composer di host hanya untuk langkah awal ini. Alternatif tanpa PHP lokal ada di bagian 5.6.

```bash
composer install
```

### 5.3 Siapkan environment

```bash
cp .env.example .env
php artisan key:generate
```

Konfigurasi default `.env.example`:

```dotenv
APP_URL=http://localhost

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
FORWARD_DB_PORT=3308
DB_DATABASE=laravel_app
DB_USERNAME=root
DB_PASSWORD=
```

Catatan:

- `DB_HOST=mysql` adalah nama service Docker, bukan `127.0.0.1`.
- Port `3308` adalah port MySQL di host. Port `3306` dipakai di dalam network Docker.
- Ubah `APP_NAME` sesuai nama aplikasi.
- Untuk production, gunakan kredensial database yang kuat dan `APP_DEBUG=false`.

### 5.4 Jalankan container

```bash
./vendor/bin/sail up -d
```

Di Windows PowerShell, jalankan dari WSL:

```bash
./vendor/bin/sail up -d
```

Jika `sail` tidak bisa dieksekusi langsung di Windows, gunakan Docker Compose:

```powershell
docker compose up -d
docker compose exec -T laravel.test php artisan migrate
```

Service yang berjalan:

| Service        | Port host | Keterangan        |
| -------------- | --------- | ----------------- |
| `laravel.test` | `80`      | Aplikasi Laravel. |
| `laravel.test` | `5173`    | Vite dev server.  |
| `mysql`        | `3308`    | MySQL dari host.  |

### 5.5 Migrasi database

```bash
./vendor/bin/sail artisan migrate
```

Database `laravel_app` dibuat otomatis oleh container MySQL. Database `testing` juga disiapkan oleh Sail untuk test.

### 5.6 Install dependency frontend

```bash
./vendor/bin/sail npm install
```

Jika memakai Docker Compose langsung:

```powershell
docker compose exec -T laravel.test npm install
```

### 5.7 Jalankan frontend

Development:

```bash
./vendor/bin/sail npm run dev
```

Build production:

```bash
./vendor/bin/sail npm run build
```

Build wajib dilakukan minimal sekali sebelum mengakses aplikasi tanpa Vite dev server, karena Blade membutuhkan Vite manifest.

### 5.8 Buka aplikasi

- Aplikasi: `http://localhost`
- Halaman login: `http://localhost/login`
- Halaman register: `http://localhost/register`
- Dashboard: `http://localhost/dashboard`
- Items: `http://localhost/items`

Alur pertama:

1. Buka `/register` dan buat akun.
2. Email verifikasi dikirim lewat driver `log` secara default.
3. Buka `storage/logs/laravel.log` dan cari tautan verifikasi.
4. Verifikasi email, lalu masuk ke dashboard dan modul Items.

### 5.9 Alternatif tanpa PHP lokal

Jika belum ada PHP/Composer di host:

```bash
docker run --rm -v "$(pwd):/app" -w /app composer:2 install
```

Lalu lanjutkan langkah environment dan Sail. Untuk Windows PowerShell, gunakan path mount yang sesuai, misalnya:

```powershell
docker run --rm -v "${PWD}:/app" -w /app composer:2 install
```

---

## 6. Perintah Harian

### Development

```bash
# Jalankan semua service
./vendor/bin/sail up -d

# Hentikan service
./vendor/bin/sail stop

# Lihat log
./vendor/bin/sail logs -f

# Artisan
./vendor/bin/sail artisan <perintah>

# Composer
./vendor/bin/sail composer <perintah>

# npm
./vendor/bin/sail npm <perintah>

# Shell container
./vendor/bin/sail shell
```

### Format dan lint

```bash
# Format PHP
./vendor/bin/sail composer lint

# Cek format PHP tanpa mengubah file
./vendor/bin/sail composer lint:check

# Cek format dan lint frontend
./vendor/bin/sail npm run check

# Perbaiki format/lint frontend
./vendor/bin/sail npm run check:fix

# Type check TypeScript
./vendor/bin/sail npm run types:check

# PHPStan/Larastan
./vendor/bin/sail composer types:check
```

### Test

```bash
# Semua test
./vendor/bin/sail composer test

# Semua test tanpa lint dan type check
./vendor/bin/sail artisan test

# Test modul Items
./vendor/bin/sail artisan test tests/Feature/Items/ItemTest.php

# Test dengan filter nama
./vendor/bin/sail artisan test --filter="items can be created"
```

### Pemeriksaan lengkap seperti CI

```bash
./vendor/bin/sail composer ci:check
```

Perintah ini menjalankan:

1. `npm run check`
2. `npm run types:check`
3. Pint check
4. PHPStan
5. Pest

### Build dan optimasi production

```bash
./vendor/bin/sail npm run build
./vendor/bin/sail composer deploy:optimize
```

`deploy:optimize` menjalankan `php artisan optimize`, yaitu cache config, route, view, dan event.

---

## 7. Modul Items

Modul ini adalah contoh CRUD referensi yang lengkap.

### Skema data

Tabel `items`:

| Kolom         | Tipe            | Aturan                   |
| ------------- | --------------- | ------------------------ |
| `id`          | bigint unsigned | Primary key.             |
| `code`        | varchar(50)     | Wajib, unik.             |
| `name`        | varchar         | Wajib.                   |
| `description` | text, nullable  | Opsional.                |
| `is_active`   | boolean         | Default `true`, indexed. |
| `created_at`  | timestamp       | Otomatis.                |
| `updated_at`  | timestamp       | Otomatis.                |

### Route

| Method    | URI                  | Name            | Fungsi                               |
| --------- | -------------------- | --------------- | ------------------------------------ |
| GET       | `/items`             | `items.index`   | List, pencarian, filter, pagination. |
| GET       | `/items/create`      | `items.create`  | Form create.                         |
| POST      | `/items`             | `items.store`   | Simpan item.                         |
| GET       | `/items/{item}`      | `items.show`    | Detail item.                         |
| GET       | `/items/{item}/edit` | `items.edit`    | Form edit.                           |
| PUT/PATCH | `/items/{item}`      | `items.update`  | Update item.                         |
| DELETE    | `/items/{item}`      | `items.destroy` | Hapus item.                          |

Semua route berada di middleware `auth` dan `verified`.

### File utama

Backend:

- `app/Models/Item.php`
- `app/Concerns/ItemValidationRules.php`
- `app/Http/Requests/Items/`
- `app/Http/Controllers/ItemController.php`
- `database/migrations/2026_10_24_000000_create_items_table.php`
- `database/factories/ItemFactory.php`

Frontend:

- `resources/js/pages/items/index.tsx`
- `resources/js/pages/items/create.tsx`
- `resources/js/pages/items/edit.tsx`
- `resources/js/pages/items/show.tsx`
- `resources/js/types/item.ts`
- `resources/js/types/pagination.ts`

Komponen reusable:

- `resources/js/components/page-header.tsx`
- `resources/js/components/data-toolbar.tsx`
- `resources/js/components/data-table.tsx`
- `resources/js/components/pagination.tsx`
- `resources/js/components/empty-state.tsx`
- `resources/js/components/form-field.tsx`
- `resources/js/components/confirm-delete-dialog.tsx`
- `resources/js/components/ui/table.tsx`
- `resources/js/components/ui/textarea.tsx`

Test:

- `tests/Feature/Items/ItemTest.php` (17 test)

Dokumentasi rinci pola CRUD ada di [`docs/items-crud.md`](docs/items-crud.md).

---

## 8. Testing

Test memakai Pest dan `RefreshDatabase` otomatis untuk semua test di `tests/Feature`.

Cakupan test saat ini:

- Autentikasi: login, logout, rate limit, 2FA.
- Verifikasi email.
- Reset password.
- Registrasi.
- Dashboard.
- Pengaturan profil.
- Pengaturan keamanan dan password.
- CRUD Items, validasi, pencarian, filter, pagination, dan 404.

Menjalankan test:

```bash
./vendor/bin/sail artisan test
```

Menjalankan satu file:

```bash
./vendor/bin/sail artisan test tests/Feature/Items/ItemTest.php
```

Test menggunakan database `testing`, bukan database `laravel_app`.

---

## 9. Deployment Production

Checklist minimum:

1. Set environment production:

    ```dotenv
    APP_ENV=production
    APP_DEBUG=false
    APP_URL=https://domain-anda.com
    ```

2. Install dependency tanpa package development:

    ```bash
    composer install --no-dev --optimize-autoloader
    ```

3. Build asset:

    ```bash
    npm ci
    npm run build
    ```

4. Jalankan migrasi:

    ```bash
    php artisan migrate --force
    ```

5. Buat symbolic link storage bila memakai upload file:

    ```bash
    php artisan storage:link
    ```

6. Optimasi cache:

    ```bash
    composer deploy:optimize
    ```

    Atau langsung:

    ```bash
    php artisan optimize
    ```

7. Pastikan permission `storage/` dan `bootstrap/cache/` dapat ditulis oleh user web server.

8. Jalankan queue worker bila memakai queue:

    ```bash
    php artisan queue:work
    ```

9. Jalankan scheduler bila memakai scheduled task:

    ```cron
    * * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
    ```

Catatan:

- Jangan commit `.env`, kredensial, atau file database.
- Jangan menjalankan `migrate:fresh` di production.
- Setelah mengubah route, jalankan `php artisan wayfinder:generate --with-form` pada build pipeline atau sebelum `npm run build`; plugin Vite juga menjalankannya saat build.
- `public/build/` adalah hasil generated dan tidak perlu di-commit.

---

## 10. Memakai Repository Ini untuk Studi Kasus Baru

Ada dua skenario:

1. **Menjadikan repository ini sebagai aplikasi baru** (paling mudah).
2. **Memindahkan pola/modul ke project Laravel lain** yang sudah ada.

### 10.1 Skenario A: Repository ini menjadi aplikasi baru

#### Langkah 1: Salin repository

```bash
git clone https://github.com/AdyShaputraa/laravel-13-boiler.git nama-studi-kasus
cd nama-studi-kasus
```

Jika tidak ingin membawa riwayat Git lama:

```bash
rm -rf .git
git init
git add .
git commit -m "init: project from laravel 13 starter kit"
```

#### Langkah 2: Ubah identitas aplikasi

Ubah:

- `APP_NAME` di `.env` dan `.env.example`.
- `APP_URL`.
- Nama database di `.env`.
- `composer.json` bagian `name`, `description`, dan `keywords`.
- `package.json` bagian `name` (tambahkan bila belum ada).
- Judul/logo di `resources/js/components/app-logo.tsx` dan `app-logo-icon.tsx`.
- Teks dan tautan di `resources/js/pages/welcome.tsx`.
- Menu footer di `resources/js/components/app-sidebar.tsx` (`footerNavItems`).

#### Langkah 3: Siapkan database baru

```bash
./vendor/bin/sail up -d
./vendor/bin/sail artisan migrate
```

Jika memakai database dengan nama berbeda, sesuaikan `DB_DATABASE` terlebih dahulu.

#### Langkah 4: Tentukan nasib modul Items

Pilih salah satu:

**A. Pertahankan sebagai contoh internal**

Biarkan modul Items, lalu tambahkan modul baru di sampingnya. Berguna untuk referensi pola.

**B. Ganti nama menjadi entitas studi kasus**

Misalnya Items menjadi `Products`:

1. Ganti nama model, tabel, route, controller, request, concern, factory, page, tipe, dan test.
2. Ubah kolom sesuai domain.
3. Hapus migration lama, buat migration baru.
4. Regenerate Wayfinder.
5. Perbarui sidebar dan dokumentasi.

**C. Hapus modul demo**

Hapus:

- `app/Models/Item.php`
- `app/Concerns/ItemValidationRules.php`
- `app/Http/Requests/Items/`
- `app/Http/Controllers/ItemController.php`
- `database/factories/ItemFactory.php`
- `database/migrations/2026_10_24_000000_create_items_table.php`
- `resources/js/pages/items/`
- `resources/js/types/item.ts`
- `tests/Feature/Items/`
- `docs/items-crud.md`

Ubah juga:

- `routes/web.php`: hapus `Route::resource('items', ...)` dan import controller.
- `resources/js/components/app-sidebar.tsx`: hapus menu Items dan import route Items.
- `resources/js/types/pagination.ts`: boleh dipertahankan karena generik.

Karena tabel `items` mungkin sudah dibuat, buat migration baru untuk drop tabel, atau gunakan `migrate:fresh` **hanya di database development yang boleh dihapus**.

#### Langkah 5: Buat modul studi kasus

Ikuti pola di bagian 10.3.

### 10.2 Skenario B: Memindahkan modul ke project Laravel lain

Prasyarat project tujuan:

- Laravel 13.
- Inertia Laravel 3 dan Inertia React 3.
- React 19 + TypeScript.
- Tailwind CSS 4.
- Laravel Wayfinder.
- Komponen Radix UI yang dipakai (`dialog`, `select`, `checkbox`, `label`, `slot`).
- Sonner bila ingin memakai toast.
- Pest dan Larastan bila ingin memakai test dan analisis statis.

Jika project tujuan belum memakai Wayfinder, pola import route di halaman Items harus diganti menjadi URL literal atau helper lain.

#### File yang harus disalin

**Backend**

| File sumber                                                    | Tujuan                  | Wajib diubah                                       |
| -------------------------------------------------------------- | ----------------------- | -------------------------------------------------- |
| `database/migrations/2026_10_24_000000_create_items_table.php` | `database/migrations/`  | Nama tabel, kolom, index, foreign key.             |
| `app/Models/Item.php`                                          | `app/Models/`           | Nama class, `#[Fillable]`, cast, relasi, docblock. |
| `database/factories/ItemFactory.php`                           | `database/factories/`   | Nama model dan field.                              |
| `app/Concerns/ItemValidationRules.php`                         | `app/Concerns/`         | Nama trait, model, aturan validasi.                |
| `app/Http/Requests/Items/StoreItemRequest.php`                 | `app/Http/Requests/...` | Namespace, nama class, trait.                      |
| `app/Http/Requests/Items/UpdateItemRequest.php`                | `app/Http/Requests/...` | Namespace, nama class, route parameter.            |
| `app/Http/Requests/Items/ItemIndexRequest.php`                 | `app/Http/Requests/...` | Namespace, nama class, aturan filter.              |
| `app/Http/Controllers/ItemController.php`                      | `app/Http/Controllers/` | Nama controller, model, request, view, route name. |
| `tests/Feature/Items/ItemTest.php`                             | `tests/Feature/...`     | Nama model, route, field, assertion.               |

**Frontend**

| File sumber                                         | Tujuan                        | Wajib diubah                                    |
| --------------------------------------------------- | ----------------------------- | ----------------------------------------------- |
| `resources/js/pages/items/index.tsx`                | `resources/js/pages/<modul>/` | Tipe, route, kolom, label, filter.              |
| `resources/js/pages/items/create.tsx`               | `resources/js/pages/<modul>/` | Tipe form, route, field, label.                 |
| `resources/js/pages/items/edit.tsx`                 | `resources/js/pages/<modul>/` | Tipe form, route, field, label.                 |
| `resources/js/pages/items/show.tsx`                 | `resources/js/pages/<modul>/` | Tipe, route, field detail.                      |
| `resources/js/types/item.ts`                        | `resources/js/types/`         | Nama tipe dan properti.                         |
| `resources/js/types/pagination.ts`                  | `resources/js/types/`         | Tidak, kecuali ingin mengubah bentuk paginator. |
| `resources/js/components/data-table.tsx`            | `resources/js/components/`    | Tidak, generik.                                 |
| `resources/js/components/data-toolbar.tsx`          | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/pagination.tsx`            | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/empty-state.tsx`           | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/page-header.tsx`           | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/form-field.tsx`            | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/confirm-delete-dialog.tsx` | `resources/js/components/`    | Tidak.                                          |
| `resources/js/components/ui/table.tsx`              | `resources/js/components/ui/` | Tidak.                                          |
| `resources/js/components/ui/textarea.tsx`           | `resources/js/components/ui/` | Tidak.                                          |
| `resources/js/lib/date.ts`                          | `resources/js/lib/`           | Sesuaikan locale bila perlu.                    |

**File yang harus diubah di project tujuan**

| File                                      | Perubahan                                                             |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `routes/web.php`                          | Tambahkan `Route::resource(...)` di middleware `auth,verified`.       |
| `resources/js/components/app-sidebar.tsx` | Tambahkan menu dan import route helper.                               |
| `resources/js/components/nav-main.tsx`    | Gunakan `isCurrentOrParentUrl` agar subpage tetap aktif.              |
| `resources/js/types/index.ts`             | Export tipe modul baru.                                               |
| `resources/js/app.tsx`                    | Tidak perlu diubah untuk CRUD biasa; layout default dipakai otomatis. |
| `vite.config.ts`                          | Pastikan plugin Wayfinder aktif dengan `formVariants: true`.          |
| `package.json`                            | Pastikan dependency UI, ikon, dan Sonner tersedia.                    |

**Jangan disalin**

- `vendor/`
- `node_modules/`
- `.env`
- `storage/logs/*`
- `public/build/`
- `resources/js/actions/`, `resources/js/routes/`, `resources/js/wayfinder/` (generated)
- File cache di `bootstrap/cache/`

#### Setelah menyalin

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan wayfinder:generate --with-form
npm run build
```

Jika project tujuan belum punya Wayfinder:

```bash
composer require laravel/wayfinder
npm install -D @laravel/vite-plugin-wayfinder
```

Lalu tambahkan plugin di `vite.config.ts`:

```ts
wayfinder({
    formVariants: true,
});
```

### 10.3 Pola menambah modul baru

Contoh: modul `Category`.

#### Langkah 1: Tentukan nama

| Konsep           | Contoh                           |
| ---------------- | -------------------------------- |
| Model            | `Category`                       |
| Tabel            | `categories`                     |
| Route resource   | `categories`                     |
| Route parameter  | `{category}`                     |
| Controller       | `CategoryController`             |
| Concern validasi | `CategoryValidationRules`        |
| Store request    | `StoreCategoryRequest`           |
| Update request   | `UpdateCategoryRequest`          |
| Index request    | `CategoryIndexRequest`           |
| Halaman          | `resources/js/pages/categories/` |
| Tipe             | `Category`, `CategoryFormData`   |
| Factory          | `CategoryFactory`                |

Gunakan bahasa yang konsisten. Jangan mencampur `Category` dan `Categories` dalam nama class.

#### Langkah 2: Buat migration

```bash
./vendor/bin/sail artisan make:migration create_categories_table
```

Isi contoh:

```php
Schema::create('categories', function (Blueprint $table) {
    $table->id();
    $table->string('code', 50)->unique();
    $table->string('name');
    $table->text('description')->nullable();
    $table->boolean('is_active')->default(true)->index();
    $table->timestamps();
});
```

Jika ada relasi:

```php
$table->foreignId('category_id')->constrained()->cascadeOnDelete();
```

Sesuaikan tipe kolom dengan kebutuhan. Gunakan `nullable()` hanya jika data memang boleh kosong.

#### Langkah 3: Buat model dan factory

```bash
./vendor/bin/sail artisan make:model Category -f
```

Model:

```php
#[Fillable(['code', 'name', 'description', 'is_active'])]
class Category extends Model
{
    /** @use HasFactory<CategoryFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }
}
```

Tambahkan docblock `@property` agar PHPStan tetap bersih.

Factory harus menghasilkan data unik untuk kolom unik:

```php
'code' => strtoupper(fake()->unique()->bothify('CAT-####-???')),
```

#### Langkah 4: Buat trait validasi

Salin `app/Concerns/ItemValidationRules.php` menjadi `CategoryValidationRules.php`.

Hal yang wajib diubah:

- Namespace tetap `App\Concerns`.
- Import model baru.
- Nama method, misalnya `categoryRules`.
- `Rule::unique(Category::class)`.
- Nama field.
- Aturan `max`, `in`, dan relasi.

Contoh unique yang mengabaikan record saat update:

```php
$category === null
    ? Rule::unique(Category::class)
    : Rule::unique(Category::class)->ignore($category),
```

#### Langkah 5: Buat form request

Buat tiga request:

- `StoreCategoryRequest`: memanggil `categoryRules()` tanpa argumen.
- `UpdateCategoryRequest`: mengambil `$this->route('category')` dan memanggil `categoryRules($category)`.
- `CategoryIndexRequest`: memvalidasi query `search` dan filter yang dipakai.

Jangan lupa import `Illuminate\Contracts\Validation\ValidationRule` untuk tipe docblock `rules()`.

#### Langkah 6: Buat controller

```bash
./vendor/bin/sail artisan make:controller CategoryController --resource
```

Pola method:

- `index`: validasi query, filter, `paginate(10)`, `withQueryString()`, kirim data dan filter ke Inertia.
- `create`: render halaman form.
- `store`: `Category::create($request->validated())`, flash toast, redirect.
- `show`: kirim satu record.
- `edit`: kirim satu record.
- `update`: `$category->update(...)`, flash toast, redirect.
- `destroy`: `$category->delete()`, flash toast, redirect.

Gunakan `to_route('categories.index')` agar redirect konsisten.

#### Langkah 7: Daftarkan route

```php
use App\Http\Controllers\CategoryController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('categories', CategoryController::class);
});
```

Jika modul boleh diakses tanpa verifikasi email, sesuaikan middleware, tetapi pertimbangkan implikasi keamanannya.

#### Langkah 8: Generate helper TypeScript

```bash
./vendor/bin/sail artisan wayfinder:generate --with-form
```

Setelah itu import route dari `@/routes/categories`, misalnya:

```tsx
import { create, destroy, edit, index, show } from '@/routes/categories';
```

Jangan menulis URL `/categories` secara manual jika helper tersedia.

#### Langkah 9: Buat tipe frontend

Salin `resources/js/types/item.ts` menjadi `category.ts`, ubah nama tipe dan properti. Tambahkan export di `resources/js/types/index.ts`.

#### Langkah 10: Buat halaman

Salin empat halaman Items, lalu ubah:

- Nama komponen dan `Head` title.
- Import route.
- Tipe data.
- Kolom tabel.
- Field form.
- Label dan pesan.
- Breadcrumb.
- Endpoint delete.

Gunakan komponen reusable yang sudah ada. Jangan menduplikasi tabel, pagination, atau dialog hapus kecuali ada kebutuhan khusus.

#### Langkah 11: Tambahkan menu sidebar

Di `resources/js/components/app-sidebar.tsx`:

```tsx
import { Tags } from 'lucide-react';
import { index as categoriesIndex } from '@/routes/categories';

const mainNavItems: NavItem[] = [
    // ...
    {
        title: 'Categories',
        href: categoriesIndex(),
        icon: Tags,
    },
];
```

`nav-main.tsx` sudah memakai `isCurrentOrParentUrl`, sehingga menu tetap aktif di halaman create, edit, dan detail.

#### Langkah 12: Buat test

Salin `tests/Feature/Items/ItemTest.php` lalu ubah model, route, dan field.

Minimal test yang perlu ada:

1. Tamu diarahkan ke login.
2. User belum verifikasi ditolak.
3. Index merender komponen dan pagination.
4. Pencarian bekerja.
5. Filter bekerja.
6. Nilai filter tidak valid ditolak.
7. Halaman create, show, dan edit merender.
8. Create valid menyimpan data.
9. Field wajib divalidasi.
10. Kolom unik ditolak saat create.
11. Update valid menyimpan perubahan.
12. Kolom unik boleh memakai nilai sendiri saat update.
13. Kolom unik milik record lain ditolak saat update.
14. Delete menghapus data.
15. Record yang tidak ada menghasilkan 404.

#### Langkah 13: Dokumentasikan

Buat `docs/<modul>.md` dengan:

- Skema tabel.
- Daftar route.
- File backend dan frontend.
- Aturan validasi.
- Cara menjalankan test.
- Catatan khusus domain.

#### Langkah 14: Jalankan pemeriksaan

```bash
./vendor/bin/sail composer lint
./vendor/bin/sail npm run check:fix
./vendor/bin/sail npm run types:check
./vendor/bin/sail composer types:check
./vendor/bin/sail artisan test
./vendor/bin/sail npm run build
```

### 10.4 Checklist rename modul

Saat mengganti `Item` menjadi entitas lain, periksa semua kemunculan berikut:

- [ ] Nama class model dan file.
- [ ] Nama tabel di migration.
- [ ] Nama factory dan state.
- [ ] Namespace dan nama trait validasi.
- [ ] Nama method aturan validasi.
- [ ] Nama Store/Update/Index request.
- [ ] Nama controller dan import.
- [ ] Nama route resource dan route parameter.
- [ ] Nama route helper di frontend.
- [ ] Nama folder halaman.
- [ ] Nama tipe dan field TypeScript.
- [ ] Label teks di UI.
- [ ] Menu sidebar dan ikon.
- [ ] Breadcrumb.
- [ ] Test dan assertion.
- [ ] Dokumentasi.
- [ ] Nama file migration (timestamp dan nama tabel).

Cari dengan:

```bash
git grep -n "Item"
git grep -n "items"
git grep -n "item"
```

Lalu regenerate Wayfinder dan build ulang.

### 10.5 Kesalahan umum saat memindahkan modul

| Masalah                                  | Penyebab                                           | Solusi                                                                     |
| ---------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| `Unable to locate file in Vite manifest` | Asset belum di-build atau manifest stale.          | Jalankan `npm run build`.                                                  |
| Route helper tidak ditemukan             | Wayfinder belum di-generate.                       | Jalankan `php artisan wayfinder:generate --with-form`.                     |
| Menu tidak aktif di halaman edit         | Memakai `isCurrentUrl`.                            | Gunakan `isCurrentOrParentUrl`.                                            |
| `Class "App\Models\Item" not found`      | Namespace atau autoload belum diperbarui.          | Periksa namespace dan jalankan `composer dump-autoload`.                   |
| Unique gagal saat update                 | Tidak memakai `->ignore($model)`.                  | Perbaiki aturan unik di trait validasi.                                    |
| Test gagal karena database               | `RefreshDatabase` memakai database `testing`.      | Pastikan database testing tersedia dan `.env.testing`/`phpunit.xml` benar. |
| `EACCES` saat npm di container           | File `node_modules` dimiliki user lain.            | Jalankan npm sebagai user yang sesuai atau perbaiki permission.            |
| Halaman 500 setelah clone                | `.env`, key, migrasi, atau build belum dijalankan. | Ikuti urutan setup di bagian 5.                                            |

---

## 11. Troubleshooting

### Port 80 sudah dipakai

Ubah `APP_PORT` di `.env`:

```dotenv
APP_PORT=8080
```

Lalu jalankan ulang container dan akses `http://localhost:8080`.

### Port MySQL bentrok

Ubah `FORWARD_DB_PORT`, misalnya:

```dotenv
FORWARD_DB_PORT=3309
```

### Perubahan frontend tidak muncul

- Pastikan `npm run dev` berjalan.
- Atau jalankan `npm run build` bila tidak memakai dev server.
- Hapus cache browser bila perlu.

### Perubahan route belum terbaca di TypeScript

```bash
./vendor/bin/sail artisan wayfinder:generate --with-form
```

### Error cache setelah mengubah `.env`

```bash
./vendor/bin/sail artisan optimize:clear
```

### Melihat email verifikasi

Driver mail default adalah `log`:

```bash
./vendor/bin/sail artisan pail
```

Atau buka `storage/logs/laravel.log` dan cari tautan verifikasi.

### Menjalankan test saat frontend belum di-build

Test yang merender halaman Inertia membutuhkan Vite manifest. Jalankan:

```bash
./vendor/bin/sail npm run build
```

---

## 12. CI

Workflow: `.github/workflows/tests.yml`

Trigger:

- Push ke branch `main`.
- Pull request.

Langkah CI:

1. Checkout kode.
2. Setup PHP 8.4 dan Composer.
3. Setup Node.js 22.
4. `composer setup`.
5. `composer ci:check`.

`composer ci:check` mencakup:

- Format/lint frontend.
- Type check TypeScript.
- Pint check.
- PHPStan.
- Pest.

Database CI memakai service MySQL 8.4 dengan database `laravel_app`.

---

## 13. Dokumentasi Terkait

- [`docs/items-crud.md`](docs/items-crud.md): pola CRUD Items dan cara menyalinnya.
- [Laravel 13](https://laravel.com/docs/13.x)
- [Inertia.js](https://inertiajs.com/)
- [Laravel Fortify](https://laravel.com/docs/13.x/fortify)
- [Laravel Wayfinder](https://github.com/laravel/wayfinder)
- [Laravel Sail](https://laravel.com/docs/13.x/sail)
- [Pest](https://pestphp.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)

---

## 14. Lisensi

Project ini mengikuti lisensi MIT dari Laravel React Starter Kit. Lihat `composer.json` untuk informasi lisensi.
