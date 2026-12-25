const LIMITS = { name: 200, email: 254, message: 10000 };
const MAX_BYTES = 100_000;

const reply = (status, text) => new Response(text, { status, headers: { "Cache-Control": "no-store" } });
const sent = () => reply(200, "Pesan terkirim. / Message sent.");
const failed = (status) => reply(status, "Pesan belum terkirim. / Message not sent.");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/api/contact") return env.ASSETS.fetch(request);

    if (request.headers.get("Origin") !== url.origin) return failed(403);
    if (!(Number(request.headers.get("Content-Length")) <= MAX_BYTES)) return failed(413);

    let form;
    try {
      form = await request.formData();
    } catch {
      return failed(400);
    }
    if (form.get("botcheck")) return sent();

    const fields = {};
    for (const [key, max] of Object.entries(LIMITS)) {
      const value = String(form.get(key) ?? "").trim();
      if (!value || value.length > max) return failed(400);
      fields[key] = key === "message" ? value : value.replace(/\s+/g, " ");
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(fields.email)) return failed(400);

    const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
    if (!success) return failed(429);

    try {
      await env.EMAIL.send({
        to: env.CONTACT_TO,
        from: { email: "form@megalogic.id", name: "Form Megalogic" },
        replyTo: fields.email,
        subject: `[megalogic.id] Pesan dari ${fields.name}`,
        text: `Nama: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}\n`,
      });
    } catch (error) {
      console.error("contact form email failed", error.code ?? error.name);
      return failed(502);
    }
    return sent();
  },
};
