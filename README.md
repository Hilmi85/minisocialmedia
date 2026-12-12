# Aura — Mini Social Media

Aura adalah ruang sosial yang tenang: berbagi cerita, berdiskusi, dan mengobrol tanpa distraksi. Antarmuka dibangun sebagai SPA ringan di atas Laravel + JWT, dengan tema terang/gelap dan tata letak responsif.

## Menjalankan proyek

```powershell
composer install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
php artisan key:generate
php artisan jwt:secret

php artisan migrate --seed

npm install
composer run dev # satu perintah untuk Laravel dan Vite
```

Buka `http://127.0.0.1:8000` untuk halaman masuk. Untuk demo, buka `http://127.0.0.1:8000/demo`.

**Akun demo:** `demo@aura.app` / `password`

Untuk produksi, jalankan `npm run build` agar aset dimuat dari `public/build`.

## Struktur frontend

```
resources/
├── css/app.css              # design system, komponen, animasi
├── views/
│   ├── auth.blade.php       # halaman masuk & daftar
│   └── app.blade.php        # shell aplikasi
└── js/
    ├── app-runtime.js               # orkestrasi SPA & routing
    ├── auth.js              # logika autentikasi
    ├── core/                # api, session, router, data, events, format
    ├── ui/                  # ikon, avatar, toast, modal, lightbox, tema, waktu
    ├── layouts/              # sidebar, navigasi mobile, right rail
    └── features/
        ├── feed/            # beranda, composer, people strip
        ├── posts/           # kartu cerita, editor, update, hapus
        ├── comments/        # balasan & thread
        ├── likes/           # tombol suka
        ├── messages/        # inbox & percakapan
        ├── profile/         # profil pengguna
        ├── explore/         # jelajah & pencarian
        ├── activity/        # aktivitas
        ├── bookmarks/       # cerita tersimpan
        ├── follow/          # ikuti pengguna
        ├── share/           # bagikan tautan
        └── search/          # command palette (Ctrl/Cmd + K)
```

Setiap fitur berada di folder sendiri agar mudah ditemukan, diubah, dan diuji.

## API

Endpoint berada di `/api/v1` dan dilindungi JWT (kecuali `register` dan `login`):

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| POST | `/register`, `/login` | Autentikasi |
| GET | `/me` | Profil sesi aktif |
| POST | `/logout` | Akhiri sesi |
| GET/POST | `/posts` | Daftar & buat cerita |
| GET/PUT/DELETE | `/posts/{id}` | Detail, sunting, hapus |
| POST | `/comments`, `/likes` | Balasan & suka |
| DELETE | `/comments/{id}`, `/likes/{id}` | Hapus balasan & suka |
| GET | `/users`, `/users/{id}` | Direktori & profil pengguna |
| GET/POST | `/messages` | Inbox & kirim pesan |
| GET | `/messages/conversation/{userId}` | Utas percakapan |

---

# Laravel

<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

You may also try the [Laravel Bootcamp](https://bootcamp.laravel.com), where you will be guided through building a modern Laravel application from scratch.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com/)**
- **[Tighten Co.](https://tighten.co)**
- **[WebReinvent](https://webreinvent.com/)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel/)**
- **[Cyber-Duck](https://cyber-duck.co.uk)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Jump24](https://jump24.co.uk)**
- **[Redberry](https://redberry.international/laravel/)**
- **[Active Logic](https://activelogic.com)**
- **[byte5](https://byte5.de)**
- **[OP.GG](https://op.gg)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
# minisocialmedia
