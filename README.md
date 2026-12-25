# Megalogic
Megalogic landing page

## Deploy

Cloudflare Workers Static Assets, dari `main`: `npm ci && npm run deploy` (butuh `bunx wrangler login`).

Semua halaman statis, jadi request aset gratis dan tidak memotong kuota 100.000 request Worker/hari. Yang memotong kuota hanya kiriman formulir. Tidak ada cron, D1, KV, atau R2.

## Formulir kontak

`worker/index.js` menerima `POST /api/contact` dan mengirimnya lewat Cloudflare Email dari `form@megalogic.id`. Penerimanya ada di secret `CONTACT_TO` (`npx wrangler@4 secret put CONTACT_TO`) dan harus terverifikasi di Email Routing. Tes: `npm test`.
