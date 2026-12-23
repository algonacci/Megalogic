# Megalogic
Megalogic landing page

## Deploy

Cloudflare Workers Static Assets, dari `main`: `npm ci && npm run deploy` (butuh `bunx wrangler login`).

Semua halaman statis tanpa script Worker, jadi request aset gratis dan tidak memotong kuota 100.000 request Worker/hari. Tidak ada cron, D1, KV, atau R2.
