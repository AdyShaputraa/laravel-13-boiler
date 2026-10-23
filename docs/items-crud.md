# Modul Items dan Pola CRUD Reusable

Modul `Items` adalah contoh CRUD referensi lengkap yang bisa dipakai ulang untuk modul master data lain (kategori, supplier, satuan, dan sejenisnya).

## Struktur Backend

| File                                                           | Fungsi                                                                           |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `database/migrations/2026_10_24_000000_create_items_table.php` | Skema tabel `items`.                                                             |
| `app/Models/Item.php`                                          | Model dengan `#[Fillable]` dan cast `is_active` ke boolean.                      |
| `database/factories/ItemFactory.php`                           | Factory data uji, termasuk state `inactive()`.                                   |
| `app/Concerns/ItemValidationRules.php`                         | Aturan validasi bersama untuk create dan update.                                 |
| `app/Http/Requests/Items/StoreItemRequest.php`                 | Validasi create.                                                                 |
| `app/Http/Requests/Items/UpdateItemRequest.php`                | Validasi update dengan pengecualian kode milik record sendiri.                   |
| `app/Http/Requests/Items/ItemIndexRequest.php`                 | Validasi query `search` dan `status`.                                            |
| `app/Http/Controllers/ItemController.php`                      | Resource controller: list, search, filter, pagination, CRUD.                     |
| `routes/web.php`                                               | `Route::resource('items', ItemController::class)` di middleware `auth,verified`. |

Aturan validasi:

- `code`: wajib, maksimal 50 karakter, unik.
- `name`: wajib, maksimal 255 karakter.
- `description`: opsional.
- `is_active`: wajib boolean.

Request index memakai `searchTerm()` dan `statusFilter()` supaya controller tidak membaca input mentah.

## Struktur Frontend

| File                                  | Fungsi                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `resources/js/pages/items/index.tsx`  | Tabel, pencarian, filter status, pagination, empty state, dialog hapus. |
| `resources/js/pages/items/create.tsx` | Form create dengan error per field.                                     |
| `resources/js/pages/items/edit.tsx`   | Form edit dengan data awal dari server.                                 |
| `resources/js/pages/items/show.tsx`   | Halaman detail dan aksi edit/hapus.                                     |
| `resources/js/types/item.ts`          | Tipe `Item` dan `ItemFormData`.                                         |
| `resources/js/types/pagination.ts`    | Tipe `Paginated<T>` dan `PaginationLink`.                               |

Komponen bersama yang dipakai modul ini:

| Komponen                               | Fungsi                                              |
| -------------------------------------- | --------------------------------------------------- |
| `components/page-header.tsx`           | Judul halaman, deskripsi, dan area aksi.            |
| `components/data-toolbar.tsx`          | Wadah toolbar di atas tabel.                        |
| `components/data-table.tsx`            | Tabel generik `DataTable<T>` dengan definisi kolom. |
| `components/pagination.tsx`            | Navigasi halaman berbasis link Laravel.             |
| `components/empty-state.tsx`           | Tampilan saat data kosong.                          |
| `components/form-field.tsx`            | Label, input, hint, dan pesan error.                |
| `components/confirm-delete-dialog.tsx` | Dialog konfirmasi hapus dengan state processing.    |
| `components/ui/table.tsx`              | Primitive tabel.                                    |
| `components/ui/textarea.tsx`           | Primitive textarea.                                 |

Sidebar menambahkan menu **Items** di `components/app-sidebar.tsx`, dan `components/nav-main.tsx` memakai `isCurrentOrParentUrl` agar menu tetap aktif di halaman turunan seperti create, edit, dan detail.

## Alur Data

1. `GET /items` memvalidasi query, memfilter data, lalu mengirim `items` (paginator) dan `filters` ke Inertia.
2. Form create mengirim `POST /items`; form edit mengirim `PUT /items/{item}`.
3. Setelah create, update, atau delete, controller menulis flash toast lalu redirect ke `items.index`.
4. Hapus data selalu melalui dialog konfirmasi dan request `DELETE`.

Pagination memakai `withQueryString()` sehingga pencarian dan filter tetap terbawa saat berpindah halaman.

## Menyalin Pola untuk Modul Baru

Ganti `Item`/`items` dengan nama modul baru, misalnya `Category`/`categories`:

1. Buat migration, model, dan factory.
2. Buat trait validasi di `app/Concerns` dengan aturan unik yang mengecualikan record saat update.
3. Buat `StoreXRequest`, `UpdateXRequest`, dan `XIndexRequest`.
4. Buat resource controller dengan pola yang sama: filter, paginate, flash toast, redirect.
5. Daftarkan `Route::resource` di grup `auth,verified`.
6. Buat halaman Inertia memakai komponen bersama di atas.
7. Tambahkan menu sidebar dengan helper route Wayfinder.
8. Buat feature test: akses tamu, akses user belum verifikasi, render halaman, validasi, create, update, delete, pencarian, filter, dan 404.

Jalankan `php artisan wayfinder:generate --with-form` setelah menambah route agar helper TypeScript diperbarui.

## Menjalankan

```bash
# dari root proyek
vendor/bin/sail up -d

# buat tabel items di database pengembangan
vendor/bin/sail artisan migrate

# cek kode
vendor/bin/sail composer lint
vendor/bin/sail composer types:check
vendor/bin/sail npm run types:check
vendor/bin/sail npm run check

# test modul
vendor/bin/sail artisan test tests/Feature/Items/ItemTest.php
```

Jika `sail` tidak tersedia di Windows, gunakan `docker compose exec -T laravel.test <perintah>`.

## Catatan Testing

Test modul ada di `tests/Feature/Items/ItemTest.php` dan mencakup:

- redirect tamu ke login;
- penolakan user yang belum verifikasi email;
- render index dengan pagination;
- pencarian berdasarkan kode atau nama;
- filter status aktif/nonaktif;
- penolakan nilai status yang tidak valid;
- render halaman create, show, dan edit;
- create, update, delete;
- validasi field wajib;
- keunikan kode saat create dan update;
- pengecualian kode milik record sendiri saat update;
- respons 404 untuk record yang tidak ada.

Test memakai `RefreshDatabase` dari `tests/Pest.php`, sehingga tidak menyentuh database pengembangan.
