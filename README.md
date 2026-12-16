# belajar-vibe-coding

Proyek backend dasar menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.com) (v1.4+)
- Server MySQL

## Instalasi & Konfigurasi

1. Install dependencies:
   ```bash
   bun install
   ```

2. Salin `.env.example` menjadi `.env` dan sesuaikan kredensial MySQL:
   ```bash
   cp .env.example .env
   ```

## Menjalankan Server

- Mode development (auto-reload):
  ```bash
  bun run dev
  ```
- Mode production:
  ```bash
  bun run start
  ```

Endpoint yang tersedia:
- `GET /` — Cek status server
- `GET /health` — Cek status server dan koneksi MySQL melalui Drizzle

## Perintah Database (Drizzle Kit)

- Generate file migrasi dari schema:
  ```bash
  bun run db:generate
  ```
- Terapkan migrasi ke database:
  ```bash
  bun run db:migrate
  ```
- Push schema langsung ke database (development):
  ```bash
  bun run db:push
  ```
- Buka Drizzle Studio:
  ```bash
  bun run db:studio
  ```

## Type Check

```bash
bun run typecheck
```
