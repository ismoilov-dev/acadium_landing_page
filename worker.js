// Demo so'rovini qabul qilib, egasining emailiga yuboradi. Qolgan hamma manzil — statik fayllar.
const LABELS = { name: "Ism", phone: "Telefon", center: "Muassasa", lang: "Sayt tili" };

const reply = (status, success) => Response.json({ success }, { status });

const clean = (value, max) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";

async function demo(request, env) {
  if (request.method !== "POST") return reply(405, false);
  // Faqat o'z sahifamizdagi forma
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, false);

  const { success: allowed } = await env.DEMO_LIMIT.limit({
    key: request.headers.get("CF-Connecting-IP") || "unknown",
  });
  if (!allowed) return reply(429, false);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, false);
  if (body._honey) return reply(200, true); // bot: jim o'tkazib yuboramiz

  const lead = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 40),
    center: clean(body.center, 150),
    lang: clean(body.lang, 5),
  };
  if (lead.name.length < 2 || lead.center.length < 2 || lead.phone.replace(/\D/g, "").length < 9)
    return reply(400, false);

  const time = new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" });
  const lines = Object.entries(LABELS).map(([key, label]) => `${label}: ${lead[key]}`);
  try {
    await env.EMAIL.send({
      to: env.DEMO_TO,
      from: { email: env.DEMO_FROM, name: "Acadium" },
      subject: `Yangi demo so'rovi: ${lead.center}`,
      text: `${lines.join("\n")}\nVaqt: ${time} (Toshkent)\n`,
    });
  } catch (err) {
    console.error("Demo so'rovi emailga yuborilmadi:", err.code, err.message);
    return reply(502, false);
  }
  return reply(200, true);
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/demo") return demo(request, env);
    // Qidiruv tizimlari uchun bitta asosiy manzil: https://acadium.uz
    if (url.hostname === "www.acadium.uz" || (url.hostname === "acadium.uz" && url.protocol === "http:"))
      return Response.redirect(`https://acadium.uz${url.pathname}${url.search}`, 301);
    return env.ASSETS.fetch(request);
  },
};
