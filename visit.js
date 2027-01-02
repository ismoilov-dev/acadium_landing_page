// Saytga kirishni sanaydi: brauzerga bir marta tasodifiy device_id beriladi (ism, telefon yoki IP emas).
// worker.js unga davlat va shaharni qo'shib backendga uzatadi, natija super admin panelida ko'rinadi.
(function () {
  try {
    var KEY = "acadium-device";
    var id = localStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY, id);
    }
    var from = "";
    try { from = new URL(document.referrer).hostname; } catch (e) {}
    fetch("/api/visit", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        device_id: id,
        path: location.pathname,
        referrer: from,
        utm_source: new URLSearchParams(location.search).get("utm_source") || "",
      }),
    }).catch(function () {});
  } catch (e) {
    // localStorage yopiq bo'lsa sanalmaydi; sahifa ishlashiga ta'sir qilmaydi
  }
})();
