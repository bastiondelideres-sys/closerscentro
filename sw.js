/* Service worker del Centro de Closers: solo muestra los avisos (no guarda nada en caché). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let aviso = {};
  try { aviso = e.data ? e.data.json() : {}; } catch (err) { aviso = { cuerpo: e.data && e.data.text() }; }
  e.waitUntil(
    self.registration.showNotification(aviso.titulo || "Centro de Closers", {
      body: aviso.cuerpo || "",
      tag: aviso.tag || undefined,
      icon: "/icono-192.png",
      badge: "/icono-192.png",
      data: { url: aviso.url || "/#/mis-agendas" },
      requireInteraction: true
    })
  );
});

// Al tocar el aviso: abre (o enfoca) el centro en Mis agendas
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const destino = new URL(e.notification.data && e.notification.data.url || "/#/mis-agendas", self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((ventanas) => {
      const abierta = ventanas.find((v) => new URL(v.url).origin === self.location.origin);
      if (abierta) return abierta.focus().then((v) => v.navigate(destino));
      return self.clients.openWindow(destino);
    })
  );
});
