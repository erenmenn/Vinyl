# Panduan Pengujian API dengan Postman

Dokumen ini adalah panduan langkah demi langkah untuk menguji seluruh endpoint API Vinyl Ecommerce menggunakan Postman.

## 1. Persiapan Awal

1. Pastikan server backend Anda sedang berjalan (`php artisan serve` di folder `ecommerce-api`). Biasanya berjalan di `http://127.0.0.1:8000`.
2. Impor file `postman_collection.json` ke dalam aplikasi Postman Anda.
3. Di Postman, klik koleksi **"Vinyl Ecommerce API"**, lalu buka tab **Variables**.
4. Pastikan `base_url` diatur ke `http://127.0.0.1:8000/api`.

---

## 2. Pengujian Otentikasi (Auth)

Sebagian besar endpoint memerlukan otentikasi (login). Mari kita mulai dengan mendaftar dan login.

### A. Register (Mendaftar Akun Baru)
1. Buka folder **Auth** -> **Register**.
2. Di bagian **Body** (raw/JSON), pastikan data sudah terisi (nama, email, password, password_confirmation).
3. Klik **Send**.
4. **Ekspektasi Hasil**: Status `201 Created`. Anda akan melihat data user beserta `access_token` di dalam respon.

### B. Login
1. Buka folder **Auth** -> **Login**.
2. Di bagian **Body**, masukkan email dan password yang baru saja didaftarkan.
3. Klik **Send**.
4. **Ekspektasi Hasil**: Status `200 OK`. Respon akan memberikan `access_token`.
5. **PENTING**: Salin (Copy) teks token dari `access_token` (tanpa tanda kutip).

### C. Mengatur Token di Postman
1. Klik nama koleksi **"Vinyl Ecommerce API"** di panel sebelah kiri.
2. Buka tab **Variables**.
3. Pada baris variabel `token`, tempel (paste) token yang baru saja Anda salin ke kolom **Initial value** dan **Current value**.
4. Klik tombol **Save** (Ctrl+S / Cmd+S).
5. *Sekarang semua endpoint yang terkunci otomatis dapat diakses.*

### D. Get User Profile (Cek Auth)
1. Buka folder **Auth** -> **Get User**.
2. Klik **Send**.
3. **Ekspektasi Hasil**: Status `200 OK`. Mengembalikan data profil user Anda saat ini. Ini membuktikan token bekerja.

---

## 3. Pengujian Kategori (Categories)

### A. Create Category (Membuat Kategori Baru)
1. Buka folder **Categories** -> **Create Category**.
2. Di bagian **Body**, ganti `"name"` menjadi kategori yang Anda inginkan (misal: "Rock", "Pop", "Jazz").
3. Klik **Send**.
4. **Ekspektasi Hasil**: Status `201 Created`. Data kategori beserta ID-nya akan muncul. Ingat ID ini untuk langkah selanjutnya.

### B. List Categories (Melihat Semua Kategori)
1. Buka folder **Categories** -> **List Categories**.
2. Klik **Send**.
3. **Ekspektasi Hasil**: Status `200 OK`. Muncul daftar semua kategori yang ada di database.

### C. Get Category (Melihat Satu Kategori)
1. Buka folder **Categories** -> **Get Category**.
2. Pada URL, ganti angka `1` di akhir URL dengan ID kategori yang Anda buat tadi (misal: `{{base_url}}/categories/1`).
3. Klik **Send**.

### D. Update Category (Mengubah Kategori)
1. Buka folder **Categories** -> **Update Category**.
2. Sesuaikan angka ID di URL.
3. Di **Body**, ubah `"name"` menjadi nama kategori yang baru.
4. Klik **Send**.
5. **Ekspektasi Hasil**: Status `200 OK`. Nama kategori berhasil diubah.

---

## 4. Pengujian Produk (Products)

### A. Create Product (Membuat Produk Baru)
1. Buka folder **Products** -> **Create Product**.
2. Di tab **Body**, pastikan tipenya adalah **form-data**.
3. Isi kolom yang ada:
   * `category_id`: Masukkan ID kategori yang sudah ada (misal: `1`).
   * `name`: Nama album vinyl (misal: "The Dark Side of the Moon").
   * `description`: Deskripsi album.
   * `price`: Harga (misal: `29.99`).
   * `image`: Arahkan kursor ke key 'image', ubah dropdown dari Text ke **File**, lalu pilih file gambar dari komputer Anda.
4. Klik **Send**.
5. **Ekspektasi Hasil**: Status `201 Created`. Produk baru tersimpan beserta link ke gambarnya.

### B. List Products (Melihat Semua Produk)
1. Buka folder **Products** -> **List Products**.
2. Anda juga dapat menggunakan parameter pencarian di tab **Params**, misalnya mengisi key `search` dengan value "Moon".
3. Klik **Send**.
4. **Ekspektasi Hasil**: Status `200 OK`. Menampilkan daftar produk beserta data pagination.

### C. Update Product (Mengubah Produk Beserta Gambar)
1. Buka folder **Products** -> **Update Product**.
2. Sesuaikan angka ID di URL ke ID produk Anda.
3. Di tab **Body** (**form-data**):
   * Perhatikan bahwa ada field `_method` bernilai `PUT`. Ini wajib ada karena form-data tidak bisa langsung menggunakan method PUT HTTP standar di Laravel.
   * Ubah data seperti `name` atau `price`.
   * Anda juga dapat mengunggah gambar baru di field `image` (opsional).
4. Klik **Send**.
5. **Ekspektasi Hasil**: Status `200 OK`. Produk telah terupdate.

### D. Delete Product (Menghapus Produk)
1. Buka folder **Products** -> **Delete Product**.
2. Sesuaikan ID di URL ke produk yang ingin dihapus.
3. Klik **Send**.
4. **Ekspektasi Hasil**: Status `204 No Content`. Produk berhasil dihapus dari database beserta gambarnya.

---

## 5. Logout
1. Jika sudah selesai, buka **Auth** -> **Logout**.
2. Klik **Send**.
3. **Ekspektasi Hasil**: Status `200 OK` dengan pesan "Logged out successfully". Token Anda sekarang sudah tidak berlaku lagi.
