/* =============================================================
   Lógica del Centro de Closers. No hace falta tocar este archivo:
   el contenido se edita en contenido.js
   ============================================================= */
(function () {
  "use strict";

  const datos = window.CONTENIDO;
  const main = document.getElementById("contenido");

  if (!datos || !Array.isArray(datos.secciones) || !datos.secciones.length) {
    main.innerHTML =
      '<p style="padding:48px 0">No se pudo leer <b>contenido.js</b>. Revisá que no falte una coma o una llave.</p>';
    return;
  }

  /* ---------- Íconos ---------- */
  const ICONO = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    flecha: '<svg class="modulo__flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
    cohete: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M38 31c4 14-8 27-30 27 18-4 28-14 30-27z"/><g transform="translate(43 19) rotate(35)"><path d="M0-15c4 7 5 15 4 23h-8c-1-8 0-16 4-23z"/><path d="M-4 2l-7 10 7-3zM4 2l7 10-7-3z"/></g></svg>',
    pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    planilla: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/></svg>',
    descargar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    abrir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    carpeta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    flechaMenu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    lupa: '<svg class="buscador__lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    flechaDer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    casa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
    formulario: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
    grafico: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    bot: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/></svg>',
    globo: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
    calendario: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1.5S10 7 12 7zM12 7c1.5-3 5-3.5 5-1.5S14 7 12 7z"/></svg>',
    trofeo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M10 17h4"/></svg>',
    persona: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    copiar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>',
    etapas: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.5 7.5l4 3M13.5 13.5l4 3"/></svg>',
    telefono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    postventa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9L3.3 14.7l1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8"/></svg>',
    barras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/></svg>',
    agendaCheck: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
    candado: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    refrescar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 1.8.8c-.2 1.2-1.1 1.9-2.3 1.9C11 15.5 8.5 13 8.5 10c0-1.2.7-2.1 1.9-2.3l.8 1.8z"/></svg>',
    libro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>'
  };

  /* ---------- Utilidades ---------- */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Convierte un link de YouTube, Loom, Vimeo o Google Drive a su URL de embed. */
  function aEmbed(url) {
    if (!url || typeof url !== "string") return null;
    url = url.trim();
    let m;

    // YouTube: watch?v=, youtu.be/, shorts/, embed/, live/
    m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) {
      const t = url.match(/[?&#](?:t|start)=(\d+)/);
      return "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0" + (t ? "&start=" + t[1] : "");
    }

    // Loom: loom.com/share/ID o loom.com/embed/ID
    m = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/i);
    if (m) return "https://www.loom.com/embed/" + m[1];

    // Vimeo: vimeo.com/123, vimeo.com/123/hash, player.vimeo.com/video/123, canales, etc.
    m = url.match(/vimeo\.com\/(?:[^?#]*\/)?(\d{6,})(?:\/([\da-f]+))?/i);
    if (m) {
      const h = m[2] || (url.match(/[?&]h=([\da-f]+)/i) || [])[1];
      return "https://player.vimeo.com/video/" + m[1] + (h ? "?h=" + h : "");
    }

    // Google Drive: /file/d/ID/..., open?id=ID, uc?id=ID
    m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?(?:.*&)?id=|uc\?(?:.*&)?id=)([\w-]+)/i);
    if (m) return "https://drive.google.com/file/d/" + m[1] + "/preview";

    return null;
  }

  const driveId = (src) => (String(src).match(/drive\.google\.com\/file\/d\/([\w-]+)/) || [])[1];

  /* ---------- Proporción de cada video ----------
     Drive no avisa el tamaño del video, así que lo leemos de su miniatura
     y ajustamos el recuadro (16:9, 16:10, vertical...) para que no queden franjas negras. */
  const proporciones = {};
  const loomId = (src) => (String(src).match(/loom\.com\/(?:embed|share)\/([\w-]+)/) || [])[1];
  const datosLoom = {};
  function ajustarLoom(caja) {
    const id = caja.dataset.loomId;
    if (!id || caja.dataset.ajustado) return;
    caja.dataset.ajustado = "1";
    const aplicar = (d) => {
      if (d.w && d.h) caja.style.aspectRatio = String(d.w / d.h);
      // Miniatura en celular
      if (caja.classList.contains("video--mini") && d.thumb && !caja.querySelector("img")) {
        caja.insertAdjacentHTML("afterbegin", '<img src="' + esc(d.thumb) + '" alt="">');
      }
    };
    if (datosLoom[id]) return aplicar(datosLoom[id]);
    fetch("https://www.loom.com/v1/oembed?url=" + encodeURIComponent("https://www.loom.com/share/" + id))
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return;
        datosLoom[id] = { w: j.width, h: j.height, thumb: j.thumbnail_url };
        aplicar(datosLoom[id]);
      })
      .catch(() => {}); // si falla, queda en 16:9
  }

  function ajustarProporcion(caja) {
    const id = caja.dataset.driveId;
    if (!id || caja.dataset.ajustado) return;
    caja.dataset.ajustado = "1";
    const aplicar = (r) => {
      caja.style.aspectRatio = String(r);
      // Videos verticales: que no ocupen más que el alto de la pantalla
      if (r < 1) caja.style.width = "min(100%, calc(75vh * " + r + "))";
    };
    if (proporciones[id]) return aplicar(proporciones[id]);
    const fuentes = [
      "https://lh3.googleusercontent.com/d/" + encodeURIComponent(id) + "=w320",
      "https://drive.google.com/thumbnail?id=" + encodeURIComponent(id) + "&sz=w320"
    ];
    const probar = (k) => {
      if (k >= fuentes.length) return; // si no se puede leer, queda en 16:9
      const img = new Image();
      img.referrerPolicy = "no-referrer"; // Google rechaza la miniatura si recibe la página de origen
      img.onload = () => {
        if (!img.naturalWidth || !img.naturalHeight) return probar(k + 1);
        proporciones[id] = img.naturalWidth / img.naturalHeight;
        aplicar(proporciones[id]);
      };
      img.onerror = () => probar(k + 1);
      img.src = fuentes[k];
    };
    probar(0);
  }
  new MutationObserver(() => {
    main.querySelectorAll(".video[data-drive-id]:not([data-ajustado])").forEach(ajustarProporcion);
    main.querySelectorAll(".video[data-loom-id]:not([data-ajustado])").forEach(ajustarLoom);
  }).observe(main, { childList: true, subtree: true });

  function videoHTML(url, titulo, autoplay) {
    if (!url || !String(url).trim()) {
      return '<div class="video video--vacio"><div><strong>Próximamente</strong>Este video todavía no está disponible.</div></div>';
    }
    const src = aEmbed(url);
    if (!src) {
      return (
        '<div class="video video--vacio"><div><strong>No pudimos mostrar este video</strong>' +
        'Podés <a href="' + esc(url) + '" target="_blank" rel="noopener">abrirlo en otra pestaña</a>.</div></div>'
      );
    }
    const conAutoplay = src + (src.includes("?") ? "&" : "?") + "autoplay=1";
    // En celular el reproductor de Drive queda amontonado en un recuadro chico:
    // mostramos la miniatura y el video se abre a pantalla completa.
    if (esCelular()) {
      const id = driveId(src);
      const yt = (src.match(/youtube-nocookie\.com\/embed\/([\w-]{11})/) || [])[1];
      const thumb = id ? "https://lh3.googleusercontent.com/d/" + id + "=w720"
        : yt ? "https://img.youtube.com/vi/" + yt + "/hqdefault.jpg" : "";
      return (
        '<button class="video video--mini" type="button"' + (id ? ' data-drive-id="' + esc(id) + '"' : "") +
        (loomId(src) ? ' data-loom-id="' + esc(loomId(src)) + '"' : "") +
        ' data-src="' + esc(conAutoplay) + '" data-titulo="' + esc(titulo) + '" aria-label="Ver video: ' + esc(titulo) + '">' +
        (thumb ? '<img src="' + esc(thumb) + '" alt="" referrerpolicy="no-referrer">' : "") +
        '<span class="video__play">' + ICONO.play + "</span></button>"
      );
    }
    const srcFinal = autoplay ? conAutoplay : src;
    return (
      '<div class="video"' + (driveId(src) ? ' data-drive-id="' + esc(driveId(src)) + '"' : "") +
      (loomId(src) ? ' data-loom-id="' + esc(loomId(src)) + '"' : "") +
      '><iframe src="' + esc(srcFinal) + '" title="' + esc(titulo) + '" loading="lazy" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" ' +
      'referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'
    );
  }

  const esCelular = () => window.matchMedia("(max-width: 640px)").matches;

  /* ---------- Visor a pantalla completa (celular) ---------- */
  let visor = null;
  function abrirVisor(src, titulo) {
    if (!visor) {
      visor = document.createElement("div");
      visor.className = "visor";
      visor.setAttribute("role", "dialog");
      visor.setAttribute("aria-modal", "true");
      visor.innerHTML =
        '<div class="visor__barra"><span class="visor__titulo"></span>' +
        '<button class="visor__cerrar" type="button" aria-label="Cerrar video">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Cerrar</button></div>' +
        '<div class="visor__video"></div>';
      document.body.appendChild(visor);
      visor.querySelector(".visor__cerrar").addEventListener("click", cerrarVisor);
    }
    visor.querySelector(".visor__titulo").textContent = titulo || "";
    visor.querySelector(".visor__video").innerHTML =
      '<iframe src="' + esc(src) + '" title="' + esc(titulo) + '" ' +
      'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    visor.classList.add("abierto");
    document.documentElement.classList.add("sin-scroll");
    visor.querySelector(".visor__cerrar").focus();
  }
  function cerrarVisor() {
    if (!visor || !visor.classList.contains("abierto")) return;
    visor.classList.remove("abierto");
    visor.querySelector(".visor__video").innerHTML = ""; // corta el video
    document.documentElement.classList.remove("sin-scroll");
  }
  document.addEventListener("click", (e) => {
    const mini = e.target.closest(".video--mini");
    if (mini) abrirVisor(mini.dataset.src, mini.dataset.titulo);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarVisor(); });

  /** Portada propia para el video de bienvenida: el video se carga recién al tocar play. */
  function portadaHTML(intro) {
    if (!aEmbed(intro.video)) return videoHTML(intro.video, intro.titulo);
    const imagen = intro.portada && String(intro.portada).trim();
    return (
      '<button class="portada' + (imagen ? " portada--imagen" : "") + '" type="button" id="portada"' +
      (imagen ? ' style="background-image:url(\'' + esc(imagen) + '\')"' : "") +
      ' aria-label="Reproducir: ' + esc(intro.titulo) + '">' +
      (imagen ? "" :
        '<span class="portada__marca">' + ICONO.cohete + "<span>" + esc(datos.sitio?.marca || "") + "</span></span>") +
      '<span class="portada__play">' + ICONO.play + "</span>" +
      '<span class="portada__texto">Reproducir video' + (intro.duracion ? " · " + esc(intro.duracion) : "") + "</span>" +
      "</button>"
    );
  }

  /** Un módulo puede tener  video: "link"  o  videos: ["link1", "link2", ...] */
  /** Cada video puede ser un link ("https://...") o { titulo: "Nombre", link: "https://..." } */
  const linkDe = (v) => (v && typeof v === "object" ? v.link : v);
  const tituloDe = (v) => (v && typeof v === "object" && v.titulo ? String(v.titulo) : "");
  function partesDe(mod) {
    const lista = Array.isArray(mod.videos) ? mod.videos : [mod.video];
    return lista.filter((v) => linkDe(v) && String(linkDe(v)).trim());
  }
  function videosDe(mod) {
    return partesDe(mod).map(linkDe);
  }

  /** Links extra de un módulo (carpetas, documentos...): se muestran debajo del video. */
  function enlacesHTML(mod) {
    const lista = (Array.isArray(mod.enlaces) ? mod.enlaces : []).filter((e) => e && e.link && String(e.link).trim());
    if (!lista.length) return "";
    return (
      '<ul class="enlaces">' +
      lista
        .map((e) =>
          '<li><a class="enlace" href="' + esc(e.link) + '" target="_blank" rel="noopener">' +
          '<span class="enlace__icono">' + ICONO.carpeta + "</span>" +
          '<span class="enlace__info"><span class="enlace__titulo">' + esc(e.titulo || "Ver material extra") + "</span>" +
          (e.descripcion ? '<span class="enlace__desc">' + esc(e.descripcion) + "</span>" : "") + "</span>" +
          '<span class="material__accion">' + ICONO.abrir + "Abrir</span></a></li>")
        .join("") +
      "</ul>"
    );
  }

  function panelHTML(mod) {
    const subs = subseccionesHTML(mod);
    if (docDe(mod) && mod.documentoArriba) return descargaDocHTML(mod) + (videosDe(mod).length ? panelVideosHTML(mod) : "") + subs + enlacesHTML(mod);
    if (docDe(mod) && videosDe(mod).length) return panelVideosHTML(mod) + subs + descargaDocHTML(mod) + enlacesHTML(mod);
    if (docDe(mod)) return documentoHTML(mod) + subs + enlacesHTML(mod);
    if (soloLinks(mod)) return subs + enlacesHTML(mod); // sin video: solo los links, sin el "Próximamente"
    return panelVideosHTML(mod) + subs + enlacesHTML(mod);
  }

  /** Subsecciones de un paso:  subsecciones: [{ titulo: "Nombre", video: "link" }]  (sin video = "Próximamente").
      Una subsección también puede agrupar videos:  { titulo: "Análisis", items: [{ titulo: "...", video: "link" }] } */
  const subseccionesDe = (mod) => (Array.isArray(mod.subsecciones) ? mod.subsecciones : []).filter((x) => x && x.titulo);
  // Cada fila lleva su "ruta" dentro de las subsecciones: "1" o "0.2.1" (grupos adentro de grupos)
  const tieneVideo = (x) => x && x.video && String(x.video).trim();
  const hijosDe = (x) => (Array.isArray(x.items) ? x.items : []).filter((y) => y && y.titulo);
  const contarVideos = (x) => (Array.isArray(x.items) ? hijosDe(x).reduce((t, y) => t + contarVideos(y), 0) : tieneVideo(x) ? 1 : 0);
  function nodoSub(mod, ruta) {
    const [k, ...resto] = ruta.split(".").map(Number);
    return resto.reduce((x, n) => x.items[n], subseccionesDe(mod)[k]);
  }
  function subseccionesHTML(mod) {
    const lista = subseccionesDe(mod);
    if (!lista.length) return "";
    const fila = (x, ruta) =>
      '<li class="parte" data-ruta="' + ruta + '">' +
      '<button class="parte__boton" type="button" aria-expanded="false">' +
      '<span class="parte__play" aria-hidden="true">' + ICONO.play + "</span>" +
      '<span class="parte__titulo">' + esc(x.titulo) + "</span>" +
      (tieneVideo(x) ? "" : '<span class="etiqueta etiqueta--pronto">Próximamente</span>') +
      ICONO.flecha + "</button>" +
      '<div class="parte__video" hidden></div></li>';
    const nodo = (x, ruta) => (Array.isArray(x.items) ? grupo(x, ruta) : fila(x, ruta));
    const grupo = (x, ruta) => {
      const hijos = hijosDe(x);
      const n = contarVideos(x);
      return (
        '<li class="parte parte--grupo" data-ruta="' + ruta + '">' +
        '<button class="parte__boton" type="button" aria-expanded="false">' +
        '<span class="parte__play parte__play--grupo" aria-hidden="true">' + ICONO.carpeta + "</span>" +
        '<span class="parte__titulo">' + esc(x.titulo) + "</span>" +
        (n ? '<span class="etiqueta">' + n + (n === 1 ? " video" : " videos") + "</span>" : '<span class="etiqueta etiqueta--pronto">Próximamente</span>') +
        ICONO.flecha + "</button>" +
        '<div class="parte__grupo" hidden>' +
        (hijos.length
          ? '<ul class="partes">' + hijos.map((y) => nodo(y, ruta + "." + x.items.indexOf(y))).join("") + "</ul>"
          : '<p class="parte__vacio">Pronto vas a encontrar contenido acá.</p>') +
        "</div></li>"
      );
    };
    return '<ul class="partes partes--sub">' + lista.map((x, k) => nodo(x, String(k))).join("") + "</ul>";
  }

  function soloLinks(mod) {
    return !videosDe(mod).length && (Array.isArray(mod.enlaces) ? mod.enlaces : []).some((e) => e && e.link && String(e.link).trim());
  }

  /** Paso con documento de Google (Docs, Sheets o Slides) en vez de video. */
  function docDe(mod) {
    return mod && mod.documento && String(mod.documento).trim();
  }
  function documentoHTML(mod) {
    const url = docDe(mod);
    const m = url.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([\w-]+)/);
    const vista = m ? "https://docs.google.com/" + m[1] + "/d/" + m[2] + "/preview" : "";
    return (
      (vista ? '<div class="documento"><iframe src="' + esc(vista) + '" title="' + esc(mod.titulo) + '"></iframe></div>' : "") +
      '<a class="enlace documento__abrir" href="' + esc(url) + '" target="_blank" rel="noopener">' +
      '<span class="enlace__icono">' + ICONO.pdf + "</span>" +
      '<span class="enlace__info"><span class="enlace__titulo">Abrir el documento</span>' +
      '<span class="enlace__desc">Se abre en Google Docs, en otra pestaña.</span></span>' +
      '<span class="material__accion">' + ICONO.abrir + "Abrir</span></a>"
    );
  }

  /** Paso con video + documento: el video arriba y, abajo, el link para abrir el documento. */
  function descargaDocHTML(mod) {
    const url = docDe(mod);
    const nombre = mod.tituloDocumento || "el documento";
    const fila = (href, icono, titulo, desc, accion) =>
      '<li><a class="enlace" href="' + esc(href) + '" target="_blank" rel="noopener">' +
      '<span class="enlace__icono">' + icono + "</span>" +
      '<span class="enlace__info"><span class="enlace__titulo">' + esc(titulo) + "</span>" +
      '<span class="enlace__desc">' + esc(desc) + "</span></span>" +
      '<span class="material__accion">' + accion + "</span></a></li>";
    return (
      '<ul class="enlaces">' +
      fila(url, ICONO.abrir, "Ver " + nombre + " en Google Docs", "Se abre en otra pestaña.", ICONO.abrir + "Abrir") +
      "</ul>"
    );
  }

  function panelVideosHTML(mod) {
    const lista = videosDe(mod);
    const partes = partesDe(mod);
    if (lista.length < 2 && !tituloDe(partes[0])) return videoHTML(lista[0], mod.titulo);
    // Varias partes (o subsecciones con nombre): filas compactas; el video se carga recién al tocarla.
    return (
      '<ul class="partes">' +
      lista
        .map((v, j) =>
          '<li class="parte" data-j="' + j + '">' +
          '<button class="parte__boton" type="button" aria-expanded="false">' +
          '<span class="parte__play" aria-hidden="true">' + ICONO.play + "</span>" +
          '<span class="parte__titulo">' +
          (lista.length < 2 ? esc(tituloDe(partes[j])) // subsección única: solo su nombre
            : "Parte " + (j + 1) + '<span class="parte__de"> de ' + lista.length + "</span>" +
              (tituloDe(partes[j]) ? '<span class="parte__nombre">' + esc(tituloDe(partes[j])) + "</span>" : "")) +
          "</span>" +
          ICONO.flecha + "</button>" +
          '<div class="parte__video" hidden></div></li>')
        .join("") +
      "</ul>"
    );
  }

  function conectarPartes(panel, mod) {
    const lista = videosDe(mod);
    // Cierra una fila (y, si es un grupo, todo lo que tenga adentro)
    const cerrar = (otra) => {
      otra.classList.remove("abierta");
      otra.querySelectorAll(".parte").forEach(cerrar);
      otra.querySelector(".parte__boton").setAttribute("aria-expanded", "false");
      const c = otra.querySelector(":scope > .parte__video, :scope > .parte__grupo");
      c.hidden = true;
      if (c.classList.contains("parte__video")) c.innerHTML = "";
    };
    // Una fila abierta por vez dentro de cada lista
    const cerrarHermanas = (li) =>
      Array.from(li.parentElement.children).forEach((otra) => otra !== li && otra.classList.contains("parte") && cerrar(otra));
    panel.querySelectorAll(".parte").forEach((li) => {
      const boton = li.querySelector(":scope > .parte__boton");
      if (li.classList.contains("parte--grupo")) {
        return boton.addEventListener("click", () => {
          const abrir = boton.getAttribute("aria-expanded") !== "true";
          cerrarHermanas(li);
          if (!abrir) return cerrar(li);
          li.classList.add("abierta");
          boton.setAttribute("aria-expanded", "true");
          li.querySelector(":scope > .parte__grupo").hidden = false;
        });
      }
      const sub = li.dataset.ruta != null ? nodoSub(mod, li.dataset.ruta) : null;
      const j = Number(li.dataset.j);
      const url = sub ? sub.video : lista[j];
      const nombre = sub ? mod.titulo + " – " + sub.titulo : mod.titulo + " – parte " + (j + 1);
      const caja = li.querySelector(":scope > .parte__video");
      boton.addEventListener("click", () => {
        const srcParte = aEmbed(url);
        if (esCelular() && srcParte) {
          return abrirVisor(srcParte + (srcParte.includes("?") ? "&" : "?") + "autoplay=1", nombre);
        }
        const abrir = boton.getAttribute("aria-expanded") !== "true";
        // Las partes del video principal y las subsecciones se cierran entre sí
        if (!li.parentElement.closest(".parte")) panel.querySelectorAll(":scope .partes > .parte").forEach((otra) => otra !== li && !otra.parentElement.closest(".parte") && cerrar(otra));
        else cerrarHermanas(li);
        if (abrir) {
          li.classList.add("abierta");
          boton.setAttribute("aria-expanded", "true");
          caja.innerHTML = videoHTML(url, nombre);
          caja.hidden = false;
        }
      });
    });
  }

  /* ---------- Progreso (localStorage) ---------- */
  const claveProgreso = (id) => "centro-comercial:progreso:" + id;

  function leerProgreso(id) {
    try {
      return JSON.parse(localStorage.getItem(claveProgreso(id))) || {};
    } catch (e) {
      return {};
    }
  }
  function guardarProgreso(id, progreso) {
    try {
      localStorage.setItem(claveProgreso(id), JSON.stringify(progreso));
    } catch (e) { /* modo privado: se pierde al cerrar, pero no rompe */ }
  }
  // Se guarda por título, así reordenar módulos no mezcla el avance.
  const claveModulo = (mod, i) => (mod.titulo || "modulo-" + i).trim().toLowerCase();

  /* ---------- Render ---------- */
  /* Página de Inicio: separada de las secciones; es la que se ve al entrar. */
  const INICIO = { id: "inicio", esInicio: true };
  function seccionActual() {
    const id = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/")[0];
    return datos.secciones.find((s) => s.id === id) || INICIO;
  }
  /** Subsección de la ruta: "#/mis-agendas/calendario" → "calendario". */
  const subruta = () => decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/")[1] || "";

  /** Barra lateral: todas las secciones; la activa muestra sus módulos para saltar directo. */
  /* Secciones del menú desplegadas (se recuerda por persona). Arrancan plegadas. */
  const claveMenu = "centro-comercial:menu-abierto";
  function leerMenu() {
    try { return JSON.parse(localStorage.getItem(claveMenu)) || {}; } catch (e) { return {}; }
  }
  function guardarMenu(estado) {
    try { localStorage.setItem(claveMenu, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento */ }
  }
  let irAlCargar = null; // módulo a abrir después de cambiar de sección desde el menú

  /** Barra lateral: todas las secciones; cada una se despliega para ver y saltar a sus módulos. */
  function renderNav(actual) {
    const nav = document.getElementById("nav-secciones");
    const menu = leerMenu();
    nav.innerHTML = datos.secciones
      .map((s) => {
        const mods = Array.isArray(s.modulos) ? s.modulos : [];
        const progreso = leerProgreso(s.id);
        const vistos = mods.filter((m, i) => progreso[claveModulo(m, i)]).length;
        const enCalendario = !!s.agendasCalendly && s === actual && subruta() === "calendario";
        const enPorDia = !!s.agendasCalendly && s === actual && subruta() === "por-dia";
        const enPremio = !!(s.rankingClosers && s.rankingClosers.premio) && s === actual && subruta() === "premio";
        const activa = s === actual && !enCalendario && !enPorDia && !enPremio;
        const abierta = !!menu[s.id] && mods.length > 0;
        const idSub = "sub-" + esc(s.id);
        let html =
          '<div class="seccion-fila' + (abierta ? " desplegada" : "") + '">' +
          '<a class="seccion-link' + (s.destacada ? " seccion-link--destacada" : "") + '" href="#/' + esc(s.id) + '"' + (activa ? ' aria-current="page"' : "") + ">" +
          (ICONO[s.icono] || ICONO.libro) + "<span>" + esc(s.nombre || s.titulo) + "</span>" +
          (mods.length ? '<span class="seccion-link__avance">' + vistos + "/" + mods.length + "</span>" : "") +
          "</a>" +
          (mods.length
            ? '<button class="seccion-toggle" type="button" data-sec="' + esc(s.id) + '" aria-expanded="' + abierta +
              '" aria-controls="' + idSub + '" aria-label="' + (abierta ? "Ocultar" : "Mostrar") + ' módulos de ' +
              esc(s.nombre || s.titulo) + '">' + ICONO.flechaMenu + "</button>"
            : "") +
          "</div>";
        if (s.agendasCalendly) {
          html += '<ul class="sub"><li><a href="#/' + esc(s.id) + '/calendario"' + (enCalendario ? ' aria-current="page"' : "") + ">" +
            '<span class="sub__num sub__num--icono">' + ICONO.calendario + "</span><span>Calendario</span></a></li>" +
            '<li><a href="#/' + esc(s.id) + '/por-dia"' + (enPorDia ? ' aria-current="page"' : "") + ">" +
            '<span class="sub__num sub__num--icono">' + ICONO.barras + "</span><span>Agendas por día</span></a></li></ul>";
        }
        if (s.rankingClosers && s.rankingClosers.premio) {
          html += '<ul class="sub sub--ranking"><li><a href="#/' + esc(s.id) + '/premio"' + (enPremio ? ' aria-current="page"' : "") + ">" +
            '<span class="sub__num sub__num--icono">' + ICONO.regalo + "</span><span>" + esc(s.rankingClosers.premio.titulo || "Premio Equipo 85K") + "</span></a></li></ul>";
        }
        if (mods.length) {
          const item = (m, i) => {
            const visto = !!progreso[claveModulo(m, i)];
            return (
              '<li' + (visto ? ' class="visto"' : "") + '><a href="#/' + esc(s.id) + '" data-sec="' + esc(s.id) + '" data-ir="' + i + '">' +
              '<span class="sub__num">' + (visto ? ICONO.check : i + 1) + "</span>" +
              "<span>" + esc(m.titulo) + "</span></a></li>"
            );
          };
          // Módulos con "grupo" (ej. "Pre Call") se muestran dentro de un desplegable propio
          let cuerpo = "";
          for (let i = 0; i < mods.length; ) {
            const grupo = mods[i].grupo;
            if (!grupo) { cuerpo += item(mods[i], i); i++; continue; }
            const clave = s.id + "::" + grupo;
            const abiertoG = !!menu[clave];
            const idG = "grupo-" + esc(s.id) + "-" + i;
            let hijos = "";
            while (i < mods.length && mods[i].grupo === grupo) { hijos += item(mods[i], i); i++; }
            cuerpo +=
              '<li class="sub__grupo' + (abiertoG ? " desplegada" : "") + '">' +
              '<button class="sub__grupo-boton seccion-toggle" type="button" data-sec="' + esc(clave) + '" aria-expanded="' + abiertoG +
              '" aria-controls="' + idG + '"><span>' + esc(grupo) + "</span>" + ICONO.flechaMenu + "</button>" +
              '<ul class="sub sub--anidada" id="' + idG + '"' + (abiertoG ? "" : " hidden") + ">" + hijos + "</ul></li>";
          }
          html += '<ul class="sub" id="' + idSub + '"' + (abierta ? "" : " hidden") + ">" + cuerpo + "</ul>";
        }
        return html;
      })
      .join("");

    // Flecha: despliega / pliega los módulos de esa sección
    nav.querySelectorAll(".seccion-toggle").forEach((b) =>
      b.addEventListener("click", () => {
        const estado = leerMenu();
        estado[b.dataset.sec] = !estado[b.dataset.sec];
        guardarMenu(estado);
        renderNav(seccionActual());
        const nuevo = nav.querySelector('.seccion-toggle[data-sec="' + b.dataset.sec + '"]');
        if (nuevo) nuevo.focus();
      })
    );
    nav.querySelectorAll('.sub a[href$="/calendario"], .sub a[href$="/por-dia"], .sub a[href$="/premio"]').forEach((a) => a.addEventListener("click", () => cerrarMenu()));
    // Tocar la sección en la que ya estás también la despliega / pliega
    nav.querySelectorAll(".seccion-link").forEach((a) =>
      a.addEventListener("click", (e) => {
        if (a.getAttribute("aria-current") === "page") {
          e.preventDefault();
          a.parentElement.querySelector(".seccion-toggle")?.click();
          return;
        }
        cerrarMenu();
      })
    );
    nav.querySelectorAll("[data-ir]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        cerrarMenu();
        if (a.dataset.sec !== seccionActual().id) {
          irAlCargar = { tipo: "modulo", i: Number(a.dataset.ir) };
          location.hash = "#/" + a.dataset.sec;
          return;
        }
        abrirModulo(Number(a.dataset.ir));
      })
    );
  }

  function abrirModulo(i) {
    abrirGrupoEnMenu(i);
    const li = main.querySelector('.modulo[data-i="' + i + '"]');
    if (!li) return;
    const boton = li.querySelector(".modulo__boton");
    if (boton.getAttribute("aria-expanded") !== "true") boton.click();
    li.scrollIntoView({ behavior: "smooth", block: "start" });
    boton.focus({ preventScroll: true });
    setTimeout(() => {
      if (Math.abs(li.getBoundingClientRect().top) > 80) li.scrollIntoView({ block: "start" });
    }, 900);
  }

  /* ---------- Buscador ---------- */
  // Busca en todas las secciones: módulos, partes, descripciones, materiales y links extra.
  const normalizar = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  // Coincide si alguna palabra del texto EMPIEZA con lo buscado ("ia" encuentra "IA", no "día")
  const coincide = (texto, p) => (" " + texto.replace(/[^a-z0-9ñ]+/g, " ")).includes(" " + p);

  function indiceBusqueda() {
    const items = [];
    datos.secciones.forEach((s) => {
      const nombreSec = s.nombre || s.titulo || "";
      if (s.introduccion && s.introduccion.titulo) {
        items.push({ tipo: "intro", sec: s.id, titulo: s.introduccion.titulo, contexto: nombreSec + " · Video",
          texto: [s.introduccion.titulo, s.introduccion.descripcion, "bienvenida introduccion inicio"].join(" ") });
      }
      (s.modulos || []).forEach((m, i) => {
        items.push({ tipo: "modulo", sec: s.id, i, titulo: m.titulo,
          contexto: nombreSec + (m.grupo ? " · " + m.grupo : " · Módulo " + (i + 1)),
          texto: [m.titulo, m.descripcion, m.grupo, (m.palabras || []).join(" ")].join(" ") });
        partesDe(m).forEach((v, j) => {
          if (tituloDe(v)) items.push({ tipo: "parte", sec: s.id, i, j, titulo: tituloDe(v),
            contexto: "Módulo " + (i + 1) + " · " + m.titulo + " · Parte " + (j + 1), texto: tituloDe(v) });
        });
        subseccionesDe(m).forEach((x) => {
          items.push({ tipo: "modulo", sec: s.id, i, titulo: x.titulo,
            contexto: nombreSec + " · " + m.titulo, texto: x.titulo });
          const recorrer = (g, ctx) => hijosDe(g).forEach((y) => {
            items.push({ tipo: "modulo", sec: s.id, i, titulo: y.titulo, contexto: ctx + " · " + g.titulo, texto: y.titulo });
            recorrer(y, ctx + " · " + g.titulo);
          });
          recorrer(x, nombreSec + " · " + m.titulo);
        });
        (m.enlaces || []).forEach((e) => {
          if (e && e.link) items.push({ tipo: "enlace", sec: s.id, i, titulo: e.titulo || "Material extra", link: e.link,
            contexto: "Módulo " + (i + 1) + " · " + m.titulo, texto: [e.titulo, e.descripcion].join(" ") });
        });
      });
      if (s.formulario && s.formulario.link) {
        items.push({ tipo: "formulario", sec: s.id, titulo: s.formulario.titulo || "Formulario", contexto: nombreSec + " · Formulario",
          texto: [s.formulario.titulo, s.formulario.descripcion, nombreSec, "formulario cargar completar"].join(" ") });
      }
      if (s.agendasCalendly) {
        items.push({ tipo: "misAgendas", sec: s.id, titulo: s.titulo || s.nombre, contexto: "Agendas de Calendly",
          texto: [s.titulo, s.nombre, s.bajada, "agendas calendly leads whatsapp contactar llamadas"].join(" ") });
      }
      if (s.agendas) {
        items.push({ tipo: "agenda", sec: s.id, titulo: (s.agendas.titulo || "Tu link para agendar"), contexto: nombreSec,
          texto: [s.agendas.titulo, s.agendas.descripcion, nombreSec, "agendar agenda calendario link llamada reunion turno"].join(" ") });
      }
      (s.recursos || []).forEach((r, k) => {
        items.push({ tipo: "recurso", sec: s.id, k, titulo: r.titulo, contexto: nombreSec,
          texto: [r.titulo, r.descripcion, r.tituloVideo, (r.palabras || []).join(" "), "herramienta recurso"].join(" ") });
      });
      (s.materiales || []).forEach((m, k) => {
        if (m.archivo || m.link) items.push({ tipo: "material", sec: s.id, k, titulo: m.titulo, contexto: nombreSec + " · Para descargar",
          texto: [m.titulo, m.descripcion, m.tipo === "planilla" ? "planilla excel" : "pdf documento"].join(" ") });
      });
    });
    items.forEach((it) => { it.norm = normalizar(it.texto + " " + it.titulo); });
    return items;
  }

  function buscar(consulta) {
    const palabras = normalizar(consulta).replace(/[^a-z0-9ñ]+/g, " ").split(/\s+/).filter(Boolean);
    if (!palabras.length) return [];
    const orden = { modulo: 0, agenda: 1, recurso: 1, formulario: 2, parte: 3, intro: 4, material: 5, enlace: 6 };
    return indiceBusqueda()
      .filter((it) => palabras.every((p) => coincide(it.norm, p)))
      .map((it) => {
        const t = normalizar(it.titulo);
        const puntos = palabras.reduce((n, p) => n + (t.startsWith(p) ? 3 : t.includes(p) ? 2 : 0), 0);
        return Object.assign(it, { puntos });
      })
      .sort((a, b) => b.puntos - a.puntos || orden[a.tipo] - orden[b.tipo])
      .slice(0, 8);
  }

  function resaltar(texto, consulta) {
    let html = esc(texto);
    const norm = normalizar(texto);
    const marcas = [];
    normalizar(consulta).split(/\s+/).filter(Boolean).forEach((p) => {
      let k = norm.indexOf(p);
      while (k !== -1) { marcas.push([k, k + p.length]); k = norm.indexOf(p, k + p.length); }
    });
    if (!marcas.length) return html;
    marcas.sort((a, b) => a[0] - b[0]);
    let salida = "", desde = 0;
    marcas.forEach(([a, b]) => {
      if (a < desde) return;
      salida += esc(texto.slice(desde, a)) + "<mark>" + esc(texto.slice(a, b)) + "</mark>";
      desde = b;
    });
    return salida + esc(texto.slice(desde));
  }

  function buscadorHTML() {
    return (
      '<div class="buscador" role="search">' +
      '<label class="buscador__caja">' + ICONO.lupa +
      '<span class="sr">Buscar en el Centro</span>' +
      '<input type="search" id="buscador" autocomplete="off" enterkeyhint="search" ' +
      'placeholder="' + (esCelular() ? "Buscá un tema: agendar, errores…" : "¿Qué necesitás? Ej: objeciones, agendar, etiquetas…") + '" ' +
      'role="combobox" aria-expanded="false" aria-controls="buscador-resultados" aria-autocomplete="list">' +
      '<kbd class="buscador__atajo" aria-hidden="true">/</kbd></label>' +
      '<div class="buscador__resultados" id="buscador-resultados" role="listbox" hidden></div>' +
      "</div>"
    );
  }

  const ICONO_TIPO = { modulo: "libro", parte: "play", intro: "play", material: "pdf", enlace: "carpeta", formulario: "formulario", recurso: "bot", agenda: "calendario", misAgendas: "agendaCheck" };
  const ETIQUETA_TIPO = { modulo: "Módulo", parte: "Video", intro: "Video", material: "Descargar", enlace: "Link", formulario: "Formulario", recurso: "Recurso", agenda: "Link", misAgendas: "Agendas" };

  function conectarBuscador() {
    const input = document.getElementById("buscador");
    const caja = document.getElementById("buscador-resultados");
    if (!input) return;
    let resultados = [], activo = -1;

    const pintar = () => {
      const q = input.value.trim();
      if (!q) { caja.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
      resultados = buscar(q);
      activo = resultados.length ? 0 : -1;
      caja.innerHTML = resultados.length
        ? resultados.map((r, k) =>
            '<button type="button" class="resultado" role="option" id="res-' + k + '" data-k="' + k + '"' + (k === activo ? ' aria-selected="true"' : "") + ">" +
            '<span class="resultado__icono resultado__icono--' + r.tipo + '">' + ICONO[ICONO_TIPO[r.tipo]] + "</span>" +
            '<span class="resultado__info"><span class="resultado__titulo">' + resaltar(r.titulo, q) + "</span>" +
            '<span class="resultado__contexto">' + esc(r.contexto) + "</span></span>" +
            '<span class="resultado__tipo">' + ETIQUETA_TIPO[r.tipo] + "</span></button>").join("")
        : '<p class="buscador__vacio">No encontramos nada para “' + esc(q) + '”. Probá con otra palabra.</p>';
      caja.hidden = false;
      input.setAttribute("aria-expanded", "true");
      input.setAttribute("aria-activedescendant", activo >= 0 ? "res-" + activo : "");
    };
    const marcar = (k) => {
      caja.querySelectorAll(".resultado").forEach((b, n) => b.toggleAttribute("aria-selected", n === k));
      activo = k;
      input.setAttribute("aria-activedescendant", "res-" + k);
      caja.querySelector("#res-" + k)?.scrollIntoView({ block: "nearest" });
    };
    const cerrar = () => { caja.hidden = true; input.setAttribute("aria-expanded", "false"); };

    input.addEventListener("input", pintar);
    input.addEventListener("focus", () => { if (input.value.trim()) pintar(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" && resultados.length) { e.preventDefault(); marcar((activo + 1) % resultados.length); }
      else if (e.key === "ArrowUp" && resultados.length) { e.preventDefault(); marcar((activo - 1 + resultados.length) % resultados.length); }
      else if (e.key === "Enter" && activo >= 0) { e.preventDefault(); elegir(resultados[activo]); }
      else if (e.key === "Escape") { if (input.value) { input.value = ""; } cerrar(); }
    });
    caja.addEventListener("mousedown", (e) => e.preventDefault()); // que el input no pierda el foco antes del clic
    caja.addEventListener("click", (e) => {
      const b = e.target.closest(".resultado");
      if (b) elegir(resultados[Number(b.dataset.k)]);
    });
    input.addEventListener("blur", () => setTimeout(cerrar, 100));

    function elegir(r) {
      cerrar();
      input.blur();
      if (r.tipo === "enlace") window.open(r.link, "_blank", "noopener");
      if (r.sec !== seccionActual().id) {
        irAlCargar = r;
        location.hash = "#/" + r.sec;
        return;
      }
      irA(r);
    }
  }

  /** Buscador dentro de una sección: oculta las tarjetas que no coinciden. */
  function conectarFiltro() {
    const input = document.getElementById("filtro-recursos");
    if (!input) return;
    const tarjetas = [...main.querySelectorAll(".recursos__lista > .recurso")];
    const vacio = document.getElementById("filtro-vacio");
    const titulo = document.getElementById("recursos-titulo");
    input.addEventListener("input", () => {
      const palabras = normalizar(input.value).replace(/[^a-z0-9ñ]+/g, " ").split(/\s+/).filter(Boolean);
      let visibles = 0;
      tarjetas.forEach((t) => {
        const ok = palabras.every((p) => coincide(t.dataset.texto, p));
        t.hidden = !ok;
        if (ok) visibles++;
      });
      main.querySelector(".recursos__lista").classList.toggle("filtrando", palabras.length > 0);
      titulo.hidden = visibles === 0;
      vacio.hidden = visibles > 0;
      vacio.textContent = visibles ? "" : "No encontramos recursos para “" + input.value.trim() + "”. Probá con otra palabra.";
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { input.value = ""; input.dispatchEvent(new Event("input")); }
    });
  }

  function abrirGrupoEnMenu(i) {
    const sec = seccionActual();
    const m = (sec.modulos || [])[i];
    if (!m || !m.grupo) return;
    const estado = leerMenu();
    if (estado[sec.id] && estado[sec.id + "::" + m.grupo]) return;
    estado[sec.id] = true;
    estado[sec.id + "::" + m.grupo] = true;
    guardarMenu(estado);
    renderNav(sec);
  }

  /** Lleva a un resultado del buscador y lo destaca un momento. */
  function irA(r) {
    let destino = null;
    if (r.tipo === "intro") destino = main.querySelector(".intro");
    else if (r.tipo === "formulario") destino = main.querySelector("#formulario");
    else if (r.tipo === "recurso") destino = main.querySelector("#recurso-" + r.k);
    else if (r.tipo === "agenda") destino = main.querySelector("#agenda");
    else if (r.tipo === "misAgendas") destino = main.querySelector("#mis-agendas");
    else if (r.tipo === "material") destino = main.querySelector('[data-material="' + r.k + '"] .material');
    else {
      const li = main.querySelector('.modulo[data-i="' + r.i + '"]');
      if (!li) return;
      abrirGrupoEnMenu(r.i);
      const boton = li.querySelector(".modulo__boton");
      if (boton.getAttribute("aria-expanded") !== "true") boton.click();
      destino = li;
      if (r.tipo === "parte" && !esCelular()) {
        const pb = li.querySelectorAll(".parte__boton")[r.j];
        if (pb && pb.getAttribute("aria-expanded") !== "true") pb.click();
      }
    }
    if (!destino) return;
    destino.scrollIntoView({ behavior: "smooth", block: "start" });
    // Respaldo: si algo corta el desplazamiento suave (ej. un formulario cargando), saltamos directo
    setTimeout(() => {
      if (Math.abs(destino.getBoundingClientRect().top) > 80) destino.scrollIntoView({ block: "start" });
    }, 900);
    destino.classList.remove("destacado");
    void destino.offsetWidth;
    destino.classList.add("destacado");
  }

  // Atajo: "/" enfoca el buscador
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const input = document.getElementById("buscador");
    if (input) { e.preventDefault(); input.focus(); }
  });

  /* ---------- Menú en celular ---------- */
  const lateral = document.getElementById("lateral");
  const velo = document.getElementById("velo");
  const abrirMenuBtn = document.getElementById("abrir-menu");
  function abrirMenu() {
    lateral.classList.add("abierta");
    velo.hidden = false;
    abrirMenuBtn.setAttribute("aria-expanded", "true");
  }
  function cerrarMenu() {
    lateral.classList.remove("abierta");
    velo.hidden = true;
    abrirMenuBtn.setAttribute("aria-expanded", "false");
  }
  abrirMenuBtn.addEventListener("click", abrirMenu);
  document.getElementById("cerrar-menu").addEventListener("click", cerrarMenu);
  velo.addEventListener("click", cerrarMenu);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu(); });

  function renderInicio() {
    const ini = datos.inicio || {};
    let html =
      '<section class="encabezado encabezado--inicio">' +
      "<h1>" + esc(ini.titulo || datos.sitio?.titulo || "Centro de Closers") + "</h1>" +
      (ini.bajada ? "<p>" + esc(ini.bajada) + "</p>" : "") +
      buscadorHTML() +
      "</section>";

    html +=
      '<section class="accesos" aria-labelledby="accesos-titulo">' +
      '<h2 id="accesos-titulo">' + esc(ini.tituloSecciones || "Secciones") + "</h2>" +
      '<ul class="accesos__lista">' +
      datos.secciones
        .map((s) => {
          const mods = Array.isArray(s.modulos) ? s.modulos : [];
          const progreso = leerProgreso(s.id);
          const vistos = mods.filter((m, i) => progreso[claveModulo(m, i)]).length;
          const pct = mods.length ? Math.round((vistos / mods.length) * 100) : 0;
          return (
            '<li><a class="acceso' + (pct === 100 ? " completo" : "") + (s.destacada ? " acceso--destacada" : "") + '" href="#/' + esc(s.id) + '">' +
            '<span class="acceso__icono">' + (ICONO[s.icono] || ICONO.libro) + "</span>" +
            '<span class="acceso__info"><span class="acceso__titulo">' + esc(s.nombre || s.titulo) + "</span>" +
            (s.resumen ? '<span class="acceso__desc">' + esc(s.resumen) + "</span>" : "") +
            (mods.length
              ? '<span class="acceso__progreso"><span class="acceso__barra"><span style="width:' + pct + '%"></span></span>' +
                "<span>" + vistos + " de " + mods.length + " vistos</span></span>"
              : "") +
            "</span>" +
            '<span class="acceso__ir">' + (!mods.length ? "Entrar" : vistos ? "Continuar" : "Empezar") + ICONO.flechaDer + "</span></a></li>"
          );
        })
        .join("") +
      "</ul></section>";

    main.innerHTML = html;
    document.title = (datos.sitio?.titulo || "Centro de Closers") + (datos.sitio?.marca ? " · " + datos.sitio.marca : "");
    conectarBuscador();
  }

  /** Formulario (Airtable, Google Forms…): se muestra dentro de la página y con botón para abrirlo aparte. */
  function embedFormulario(link) {
    const url = String(link).trim();
    const air = url.match(/airtable\.com\/(?:embed\/)?(app\w+\/(?:pag|shr)\w+(?:\/form)?|shr\w+)/i);
    if (air) return "https://airtable.com/embed/" + air[1];
    if (/docs\.google\.com\/forms\//i.test(url)) return url.replace(/\/viewform.*$/, "/viewform?embedded=true");
    return null;
  }

  function formularioHTML(f) {
    const embed = f.embebido === false ? null : embedFormulario(f.link);
    return (
      '<section class="formulario" id="formulario" aria-labelledby="formulario-titulo">' +
      '<div class="formulario__cabecera">' +
      '<span class="formulario__icono">' + ICONO.formulario + "</span>" +
      '<div class="formulario__textos"><h2 id="formulario-titulo">' + esc(f.titulo || "Formulario") + "</h2>" +
      (f.descripcion ? "<p>" + esc(f.descripcion) + "</p>" : "") + "</div>" +
      '<a class="formulario__abrir" href="' + esc(f.link) + '" target="_blank" rel="noopener">' + ICONO.abrir +
      "<span>" + esc(f.boton || "Abrir en otra pestaña") + "</span></a></div>" +
      (embed
        ? '<div class="formulario__marco"><p class="formulario__cargando"><span class="spinner" aria-hidden="true"></span>' +
          "Cargando formulario… puede tardar unos segundos. Si no aparece, usá el botón “" + esc(f.boton || "Abrir en otra pestaña") + "”.</p>" +
          '<iframe src="' + esc(embed) + '" title="' + esc(f.titulo || "Formulario") + '"></iframe></div>'
        : "") +
      "</section>"
    );
  }

  /** Recurso: herramienta con botón para abrirla y, opcional, un video que explica cómo usarla. */
  function recursoHTML(r, k) {
    const link = r.link && String(r.link).trim();
    const tieneVideo = r.video && String(r.video).trim();
    return (
      '<li class="recurso" id="recurso-' + k + '" data-texto="' +
      esc(normalizar([r.titulo, r.descripcion, r.boton, (r.palabras || []).join(" ")].join(" "))) + '">' +
      '<div class="recurso__cabecera">' +
      '<span class="recurso__icono">' + (ICONO[r.icono] || ICONO.bot) + "</span>" +
      '<div class="recurso__textos"><h3>' + esc(r.titulo) + "</h3>" +
      (r.descripcion ? "<p>" + esc(r.descripcion) + "</p>" : "") + "</div>" +
      (link
        ? '<a class="formulario__abrir" href="' + esc(link) + '" target="_blank" rel="noopener">' + ICONO.abrir +
          "<span>" + esc(r.boton || "Abrir") + "</span></a>"
        : '<span class="etiqueta etiqueta--pronto">Próximamente</span>') +
      "</div>" +
      (tieneVideo
        ? '<div class="recurso__video"><p class="parte__titulo">' + esc(r.tituloVideo || "Cómo usarlo") +
          (r.duracion ? '<span class="parte__de"> · ' + esc(r.duracion) + "</span>" : "") + "</p>" +
          videoHTML(r.video, r.tituloVideo || r.titulo) + "</div>"
        : "") +
      "</li>"
    );
  }

  /* ---------- Links para agendar ----------
     El asesor escribe su nombre, lo elige de las sugerencias y ve SOLO su link.
     Se recuerda en este dispositivo para que la próxima vez aparezca directo. */
  const claveAsesor = (id) => "centro-comercial:asesor:" + id;
  const asesoresDe = (sec) =>
    ((sec.agendas && sec.agendas.asesores) || []).filter((a) => a && a.nombre && String(a.nombre).trim());

  function agendasHTML(sec) {
    const ag = sec.agendas;
    const hay = asesoresDe(sec).length > 0;
    return (
      '<section class="agenda" id="agenda" aria-labelledby="agenda-titulo">' +
      '<div class="agenda__cabecera"><span class="formulario__icono">' + ICONO.calendario + "</span>" +
      '<div class="formulario__textos"><h2 id="agenda-titulo">' + esc(ag.titulo || "Tu link para agendar") + "</h2>" +
      "<p>" + esc(ag.descripcion || "Escribí tu nombre y elegilo de la lista para ver tu link personal.") + "</p></div></div>" +
      (hay
        ? '<div class="agenda__paso" id="agenda-buscar">' +
          '<div class="buscador"><label class="buscador__caja">' + ICONO.lupa +
          '<span class="sr">Tu nombre</span>' +
          '<input type="text" id="agenda-nombre" autocomplete="off" autocapitalize="words" spellcheck="false" ' +
          'placeholder="Escribí tu nombre…" role="combobox" aria-expanded="false" aria-controls="agenda-sugerencias" aria-autocomplete="list">' +
          "</label>" +
          '<div class="buscador__resultados" id="agenda-sugerencias" role="listbox" hidden></div></div></div>' +
          '<div class="agenda__resultado" id="agenda-resultado" hidden></div>'
        : '<p class="agenda__vacio">Todavía no hay closers cargados. Pronto vas a encontrar tu link acá.</p>') +
      "</section>"
    );
  }

  function conectarAgendas(sec) {
    const lista = asesoresDe(sec);
    const input = document.getElementById("agenda-nombre");
    if (!input) return;
    const caja = document.getElementById("agenda-sugerencias");
    const paso = document.getElementById("agenda-buscar");
    const res = document.getElementById("agenda-resultado");
    let sugerencias = [], activo = -1;

    const cerrar = () => { caja.hidden = true; input.setAttribute("aria-expanded", "false"); };
    const pintar = () => {
      const palabras = normalizar(input.value).replace(/[^a-z0-9ñ]+/g, " ").split(/\s+/).filter(Boolean);
      if (!palabras.length) return cerrar(); // nunca mostramos la lista completa
      const q = palabras.join(" ");
      sugerencias = lista
        .filter((a) => palabras.every((p) => coincide(normalizar(a.nombre + " " + (a.alias || "")), p)))
        .sort((a, b) => (normalizar(b.nombre).startsWith(q) ? 1 : 0) - (normalizar(a.nombre).startsWith(q) ? 1 : 0))
        .slice(0, 6);
      activo = sugerencias.length ? 0 : -1;
      caja.innerHTML = sugerencias.length
        ? sugerencias.map((a, k) =>
            '<button type="button" class="resultado" role="option" id="ag-' + k + '" data-k="' + k + '"' + (k === activo ? ' aria-selected="true"' : "") + ">" +
            '<span class="resultado__icono">' + ICONO.persona + "</span>" +
            '<span class="resultado__info"><span class="resultado__titulo">' + resaltar(a.nombre, input.value) + "</span></span></button>").join("")
        : '<p class="buscador__vacio">No encontramos “' + esc(input.value.trim()) + '”. Revisá cómo lo escribiste o avisale a tu líder.</p>';
      caja.hidden = false;
      input.setAttribute("aria-expanded", "true");
    };
    const marcar = (k) => {
      caja.querySelectorAll(".resultado").forEach((b, n) => b.toggleAttribute("aria-selected", n === k));
      activo = k;
    };

    function mostrar(a) {
      cerrar();
      try { localStorage.setItem(claveAsesor(sec.id), a.nombre); } catch (e) { /* sin almacenamiento */ }
      const link = a.link && String(a.link).trim();
      paso.hidden = true;
      res.hidden = false;
      res.innerHTML =
        '<p class="agenda__hola">Hola, <strong>' + esc(a.nombre) + "</strong> 👋</p>" +
        (link
          ? '<p class="agenda__etiqueta">Tu link para agendar</p>' +
            '<div class="agenda__link"><span class="agenda__url">' + esc(link.replace(/^https?:\/\//, "")) + "</span></div>" +
            '<div class="agenda__acciones">' +
            '<a class="formulario__abrir" href="' + esc(link) + '" target="_blank" rel="noopener">' + ICONO.abrir + "<span>Abrir mi link</span></a>" +
            '<button class="boton-secundario" type="button" id="agenda-copiar">' + ICONO.copiar + "<span>Copiar link</span></button></div>"
          : '<p class="agenda__vacio">Todavía no tenemos tu link cargado. Avisale a tu líder.</p>') +
        '<button class="agenda__cambiar" type="button" id="agenda-cambiar">No soy yo · cambiar nombre</button>';
      const copiar = document.getElementById("agenda-copiar");
      if (copiar) copiar.addEventListener("click", async () => {
        let ok = false;
        try { await navigator.clipboard.writeText(link); ok = true; } catch (e) {
          // Respaldo para navegadores sin permiso de portapapeles
          const t = document.createElement("textarea");
          t.value = link; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
          document.body.appendChild(t); t.select();
          try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
          t.remove();
        }
        copiar.querySelector("span").textContent = ok ? "¡Copiado!" : "No se pudo copiar";
        copiar.classList.toggle("copiado", ok);
        setTimeout(() => { copiar.querySelector("span").textContent = "Copiar link"; copiar.classList.remove("copiado"); }, 2000);
      });
      document.getElementById("agenda-cambiar").addEventListener("click", () => {
        try { localStorage.removeItem(claveAsesor(sec.id)); } catch (e) { /* sin almacenamiento */ }
        res.hidden = true;
        res.innerHTML = "";
        paso.hidden = false;
        input.value = "";
        input.focus();
      });
    }

    input.addEventListener("input", pintar);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" && sugerencias.length) { e.preventDefault(); marcar((activo + 1) % sugerencias.length); }
      else if (e.key === "ArrowUp" && sugerencias.length) { e.preventDefault(); marcar((activo - 1 + sugerencias.length) % sugerencias.length); }
      else if (e.key === "Enter" && activo >= 0) { e.preventDefault(); mostrar(sugerencias[activo]); }
      else if (e.key === "Escape") cerrar();
    });
    caja.addEventListener("mousedown", (e) => e.preventDefault());
    caja.addEventListener("click", (e) => {
      const b = e.target.closest(".resultado");
      if (b) mostrar(sugerencias[Number(b.dataset.k)]);
    });
    input.addEventListener("blur", () => setTimeout(cerrar, 100));

    // ¿Ya eligió su nombre antes en este dispositivo?
    let guardado = null;
    try { guardado = localStorage.getItem(claveAsesor(sec.id)); } catch (e) { guardado = null; }
    const previo = guardado && lista.find((a) => a.nombre === guardado);
    if (previo) mostrar(previo);
  }

  /* ---------- Mis agendas (Calendly) ----------
     El closer entra con su código personal y ve SOLO sus agendas, con un botón
     para escribirle al lead por WhatsApp. Los datos vienen de /api/agendas
     (una función de Vercel que guarda la clave de Calendly en secreto). */
  const CLAVE_CLOSER = "centro-closers:clave";
  const CLAVE_CONTACTADOS = "centro-closers:contactados";
  const guardado = {
    leer(k, sesion) { try { return (sesion ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    poner(k, v, sesion) { try { (sesion ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* sin almacenamiento */ } },
    sacar(k) { try { localStorage.removeItem(k); sessionStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } }
  };
  const leerContactados = () => { try { return JSON.parse(guardado.leer(CLAVE_CONTACTADOS) || "{}") || {}; } catch (e) { return {}; } };
  let refrescoAgendas = null;

  /* ---------- Avisos (notificaciones propias en compu y celular) ----------
     El closer toca "Activar avisos" y su dispositivo queda anotado en /api/avisos.
     El aviso lo muestra sw.js aunque el centro esté cerrado. */
  const API_AVISOS = "/api/avisos";
  const esIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const instalada = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const soportaAvisos = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  let avisosSincronizados = false;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});

  /** Clave pública (base64url) → bytes, como la pide el navegador. */
  function bytesDeClave(b64) {
    const relleno = "=".repeat((4 - (b64.length % 4)) % 4);
    const crudo = atob((b64 + relleno).replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(crudo, (c) => c.charCodeAt(0));
  }
  async function suscripcionActual() {
    if (!soportaAvisos()) return null;
    const reg = await navigator.serviceWorker.ready;
    return reg.pushManager.getSubscription();
  }
  const pedirAvisos = (clave, cuerpo) =>
    fetch(API_AVISOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ clave }, cuerpo)), cache: "no-store" });

  /** Estado de los avisos en este dispositivo. */
  async function estadoAvisos() {
    if (esIOS && !instalada()) return "instalar";
    if (!soportaAvisos()) return "sin-soporte";
    if (Notification.permission === "denied") return "bloqueado";
    const sub = Notification.permission === "granted" ? await suscripcionActual().catch(() => null) : null;
    return sub ? "activo" : "inactivo";
  }

  function avisosHTML(estado) {
    const fila = (texto, botones, extra) =>
      '<div class="avisos avisos--' + estado + '">' + '<span class="avisos__icono" aria-hidden="true">🔔</span>' +
      '<div class="avisos__texto">' + texto + (extra || "") + "</div>" + (botones ? '<div class="avisos__botones">' + botones + "</div>" : "") + "</div>";
    if (estado === "activo") {
      return fila("<strong>Avisos activados en este dispositivo</strong><span>Te avisamos al toque de cada agenda nueva.</span>",
        '<button class="boton-secundario" type="button" data-avisos="probar">Probar aviso</button>' +
        '<button class="agenda__cambiar" type="button" data-avisos="desactivar">Desactivar</button>');
    }
    if (estado === "instalar") {
      return fila("<strong>Para recibir avisos en el iPhone</strong>",
        "", '<ol class="avisos__pasos"><li>Tocá <b>Compartir</b> <span aria-hidden="true">(el cuadrado con la flecha)</span>.</li>' +
        "<li>Elegí <b>Agregar a pantalla de inicio</b>.</li><li>Abrí el centro desde ese ícono y tocá <b>Activar avisos</b>.</li></ol>");
    }
    if (estado === "bloqueado") {
      return fila("<strong>Los avisos están bloqueados</strong><span>Habilitá las notificaciones para este sitio en la configuración del navegador y recargá la página.</span>");
    }
    if (estado === "sin-soporte") {
      return fila("<strong>Este navegador no permite avisos</strong><span>Abrí el centro con Chrome, Edge o Safari actualizado.</span>");
    }
    return fila("<strong>Activá los avisos</strong><span>Enterate al toque de cada agenda nueva y te recordamos a los 15, 30 y 60 min si sigue sin contactar.</span>",
      '<button class="formulario__abrir" type="button" data-avisos="activar"><span>Activar avisos</span></button>');
  }

  async function pintarAvisos(clave) {
    const caja = document.getElementById("avisos-panel");
    if (!caja) return;
    const estado = await estadoAvisos();
    caja.innerHTML = avisosHTML(estado);
    // Una vez por visita, se vuelve a anotar el dispositivo (por si cambió el código o se borró)
    if (estado === "activo" && !avisosSincronizados) {
      avisosSincronizados = true;
      suscripcionActual().then((sub) => sub && pedirAvisos(clave, { accion: "suscribir", suscripcion: sub.toJSON() })).catch(() => {});
    }
    const mensaje = (texto) => {
      let p = caja.querySelector(".avisos__mensaje");
      if (!p) { p = document.createElement("p"); p.className = "avisos__mensaje"; p.setAttribute("role", "status"); caja.querySelector(".avisos__texto").appendChild(p); }
      p.textContent = texto;
    };
    caja.querySelectorAll("[data-avisos]").forEach((b) => b.addEventListener("click", async () => {
      b.disabled = true;
      try {
        if (b.dataset.avisos === "activar") {
          const permiso = await Notification.requestPermission();
          if (permiso !== "granted") return pintarAvisos(clave);
          const r = await fetch(API_AVISOS, { cache: "no-store" });
          const datos = await r.json().catch(() => ({}));
          if (!r.ok || !datos.publica) { b.disabled = false; return mensaje("Los avisos todavía no están configurados. Avisale al líder."); }
          const reg = await navigator.serviceWorker.ready;
          const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytesDeClave(datos.publica) });
          const ok = (await pedirAvisos(clave, { accion: "suscribir", suscripcion: sub.toJSON() })).ok;
          if (!ok) { await sub.unsubscribe(); b.disabled = false; return mensaje("No pudimos activarlos. Probá de nuevo."); }
          avisosSincronizados = true;
          await pintarAvisos(clave);
          const prueba = document.querySelector('#avisos-panel [data-avisos="probar"]');
          if (prueba) prueba.click(); // aviso de bienvenida para confirmar que llega
        } else if (b.dataset.avisos === "probar") {
          const sub = await suscripcionActual();
          const r = sub && (await pedirAvisos(clave, { accion: "probar", endpoint: sub.endpoint }));
          mensaje(r && r.ok ? "Listo: te mandamos un aviso de prueba. Si no lo ves, revisá que el navegador tenga permiso de notificaciones." : "No pudimos mandar la prueba. Desactivá y volvé a activar.");
          b.disabled = false;
        } else if (b.dataset.avisos === "desactivar") {
          const sub = await suscripcionActual();
          if (sub) {
            await pedirAvisos(clave, { accion: "desuscribir", endpoint: sub.endpoint }).catch(() => {});
            await sub.unsubscribe();
          }
          await pintarAvisos(clave);
        }
      } catch (e) {
        b.disabled = false;
        mensaje("No pudimos activarlos en este navegador. Probá de nuevo o usá Chrome.");
      }
    }));
  }

  function misAgendasHTML(sec) {
    return (
      '<section class="mis-agendas" id="mis-agendas" aria-live="polite">' +
      '<div class="mis-agendas__cuerpo" id="mis-agendas-cuerpo"></div>' +
      "</section>"
    );
  }

  /** Deja solo números y agrega el código de país si hace falta, para armar el link de WhatsApp. */
  function numeroWhatsApp(telefono, prefijoPais) {
    const crudo = String(telefono || "").trim();
    let n = crudo.replace(/\D/g, "");
    if (!n) return "";
    if (n.startsWith("00")) n = n.slice(2);
    if (!crudo.startsWith("+") && prefijoPais && n.length <= 11 && !n.startsWith(String(prefijoPais))) {
      n = String(prefijoPais) + n.replace(/^0/, "");
    }
    // Argentina: WhatsApp necesita el 9 después del 54 (+54 9 11...). Si falta, lo agregamos.
    if (/^54[1-8]\d{9}$/.test(n)) n = "549" + n.slice(2);
    return n.length >= 8 ? n : "";
  }

  function textoMensaje(plantilla, a, closer) {
    const fecha = new Date(a.inicio);
    const datos = {
      nombre: a.nombre || "",
      primerNombre: String(a.nombre || "").trim().split(/\s+/)[0].replace(/^./, (c) => c.toUpperCase()) || "",
      hora: fecha.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
      dia: diaRelativo(fecha).toLowerCase(),
      // "viernes 30 de octubre" (siempre con fecha, sin "hoy"/"mañana")
      fecha: fecha.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }).replace(",", ""),
      // El closer de la agenda (así el líder también manda el nombre correcto)
      closer: a.anfitrion || closer || ""
    };
    return String(plantilla || "Hola {primerNombre}!").replace(/\{(\w+)\}/g, (m, k) => (k in datos ? datos[k] : m));
  }

  /** "7 min", "1 h 20 min", "2 días" */
  function duracion(ms) {
    const min = Math.max(0, Math.round(ms / 60000));
    if (min < 60) return min + " min";
    const h = Math.floor(min / 60), m = min % 60;
    if (h < 24) return h + " h" + (m ? " " + m + " min" : "");
    const d = Math.round(h / 24);
    return d + (d === 1 ? " día" : " días");
  }
  function fechaCorta(iso) {
    const f = new Date(iso);
    const hora = f.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const dia = diaRelativo(f);
    return (/^(Hoy|Ayer|Mañana)$/.test(dia) ? dia.toLowerCase() : f.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" })) + " " + hora;
  }
  /** Línea de tiempos de una agenda: cuándo agendó, cuándo se contactó y cuánto se tardó. */
  /* ---------- Horario laboral ----------
     La demora se cuenta solo dentro del horario de trabajo: si un lead agenda a las 2 AM
     y lo contactan a las 9:05, la demora es 5 min (no 7 h). Se configura en contenido.js. */
  let HORARIO = { dias: [1, 2, 3, 4, 5, 6], desde: 9, hasta: 21, utc: -3, objetivoMin: 15 };
  function configurarHorario(h) {
    if (!h) return;
    HORARIO = Object.assign({}, HORARIO, h);
  }
  /** Milisegundos entre dos momentos contando solo el horario laboral. */
  function demoraLaboral(inicioMs, finMs) {
    if (!(finMs > inicioMs)) return 0;
    const H = 3600000, D = 24 * H, off = (Number(HORARIO.utc) || 0) * H;
    const desde = Number(HORARIO.desde) * H, hasta = Number(HORARIO.hasta) * H;
    const dias = HORARIO.dias || [0, 1, 2, 3, 4, 5, 6];
    // Pasamos a "hora local" de la zona elegida y recorremos día por día
    const a = inicioMs + off, b = finMs + off;
    let total = 0;
    for (let dia = Math.floor(a / D) * D; dia < b; dia += D) {
      if (!dias.includes(new Date(dia).getUTCDay())) continue;
      const ini = Math.max(a, dia + desde), fin = Math.min(b, dia + hasta);
      if (fin > ini) total += fin - ini;
    }
    return total;
  }
  const demoraDe = (a) => demoraLaboral(new Date(a.agendadoEn).getTime(), new Date(a.contacto.en).getTime());

  /** Cartel para el líder: la agenda no cuenta en los tiempos de contacto. */
  const noAplicaHTML = (tiempo) =>
    '<span class="demora demora--noaplica" title="Marcada por el líder: no cuenta en el promedio ni en el % a tiempo">No aplica' +
    (tiempo ? ' <span class="demora__real">(fue a los ' + esc(tiempo) + ")</span>" : "") + "</span>";

  function tiemposHTML(a, verCloser) {
    if (!a.agendadoEn) return "";
    const agendo = new Date(a.agendadoEn).getTime();
    const objetivo = HORARIO.objetivoMin * 60000;
    let html = '<p class="lead__tiempos"><span>Agendó: <b>' + esc(fechaCorta(a.agendadoEn)) + "</b></span>";
    if (a.contacto && a.contacto.en) {
      const demora = demoraDe(a);
      const real = new Date(a.contacto.en).getTime() - agendo;
      const clase = demora <= objetivo ? "rapido" : demora <= 4 * objetivo ? "medio" : "lento";
      html += "<span>Contactado: <b>" + esc(fechaCorta(a.contacto.en)) + "</b>" +
        (verCloser && a.contacto.closer ? " por " + esc(a.contacto.closer) : "") + "</span>" +
        (a.noAplica && verCloser ? noAplicaHTML(duracion(demora)) :
        '<span class="demora demora--' + clase + '" title="Tiempo contado solo en horario laboral">a los ' + esc(duracion(demora)) +
        (real - demora > 60000 ? ' <span class="demora__real">(' + esc(duracion(real)) + " reales)</span>" : "") + "</span>");
    } else if (a.noAplica && verCloser) {
      html += noAplicaHTML("");
    } else {
      const espera = demoraLaboral(agendo, Date.now());
      html += espera > 0
        ? '<span class="demora demora--' + (espera > objetivo ? "lento" : "espera") + '">Sin contactar · hace ' + esc(duracion(espera)) + "</span>"
        : '<span class="demora demora--espera">Sin contactar · fuera de horario</span>';
    }
    return html + "</p>";
  }

  /** Respuestas del formulario de Calendly, en un desplegable. */
  function respuestasHTML(a) {
    const lista = Array.isArray(a.respuestas) ? a.respuestas : [];
    if (!lista.length) return "";
    const items = lista.map((r) => {
      let respuesta = esc(r.respuesta).replace(/\n/g, "<br>");
      // Instagram: link directo al perfil
      if (/instagram/i.test(r.pregunta)) {
        const m = String(r.respuesta).match(/(?:instagram\.com\/)?@?([A-Za-z0-9._]{2,30})/);
        if (m) respuesta = '<a href="https://instagram.com/' + encodeURIComponent(m[1]) + '" target="_blank" rel="noopener">@' + esc(m[1]) + "</a>";
      }
      return '<div class="lead__respuesta"><dt>' + esc(r.pregunta).replace(/\n+/g, " ") + "</dt><dd>" + respuesta + "</dd></div>";
    }).join("");
    return '<details class="lead__formulario"><summary>Respuestas del formulario (' + lista.length + ")</summary><dl>" + items + "</dl></details>";
  }

  function diaRelativo(fecha) {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const d = new Date(fecha); d.setHours(0, 0, 0, 0);
    const dif = Math.round((d - hoy) / 86400000);
    if (dif === 0) return "Hoy";
    if (dif === 1) return "Mañana";
    if (dif === -1) return "Ayer";
    const t = fecha.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function conectarMisAgendas(sec) {
    const cfg = sec.agendasCalendly || {};
    configurarHorario(cfg.horario);
    const cuerpo = document.getElementById("mis-agendas-cuerpo");
    if (!cuerpo) return;
    clearInterval(refrescoAgendas);

    // Filtros: buscador (en el navegador) y rango de fechas (se pide al servidor)
    const hoyISO = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const restarDias = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
    const sumarDias = (iso, n) => restarDias(iso, -n);
    const lunesDe = (iso) => restarDias(iso, (new Date(iso + "T12:00:00").getDay() + 6) % 7);
    const filtro = { texto: "", rango: "proximas", desde: restarDias(hoyISO(), 7), hasta: hoyISO(), closer: "",
      vista: subruta() === "calendario" ? "calendario" : subruta() === "por-dia" ? "porDia" : "lista", semana: lunesDe(hoyISO()),
      rangoDia: "7" };
    const pedidoFiltro = () => {
      if (filtro.vista === "calendario") {
        return { desde: new Date(filtro.semana + "T00:00:00").toISOString(), hasta: new Date(sumarDias(filtro.semana, 6) + "T23:59:59").toISOString() };
      }
      if (filtro.vista === "porDia") {
        const d = filtro.rangoDia === "fechas" ? filtro.desde : restarDias(hoyISO(), Number(filtro.rangoDia) - 1);
        const h = filtro.rangoDia === "fechas" ? filtro.hasta : hoyISO();
        return { porCreacion: true, desde: new Date(d + "T00:00:00").toISOString(), hasta: new Date(h + "T23:59:59").toISOString() };
      }
      if (filtro.rango === "pasadas") return { rango: "pasadas" };
      if (filtro.rango === "fechas") {
        return { desde: new Date(filtro.desde + "T00:00:00").toISOString(), hasta: new Date(filtro.hasta + "T23:59:59").toISOString() };
      }
      return {};
    };

    const clave = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
    if (clave) cargar(clave, false);
    else pantallaIngreso();

    function pantallaIngreso(error) {
      clearInterval(refrescoAgendas);
      cuerpo.innerHTML =
        '<form class="agenda mis-agendas__ingreso" id="mis-agendas-form" autocomplete="off">' +
        '<div class="agenda__cabecera"><span class="formulario__icono">' + ICONO.candado + "</span>" +
        '<div class="formulario__textos"><h2>' + esc(cfg.tituloIngreso || "Entrá con tu código") + "</h2>" +
        "<p>" + esc(cfg.textoIngreso || "Cada closer tiene su código personal. Si no lo tenés, pedíselo a tu líder.") + "</p></div></div>" +
        '<label class="sr" for="mis-agendas-clave">Tu código</label>' +
        '<div class="mis-agendas__fila">' +
        '<input class="mis-agendas__clave" id="mis-agendas-clave" type="password" inputmode="text" autocapitalize="characters" spellcheck="false" placeholder="Tu código de closer" required>' +
        '<button class="formulario__abrir" type="submit"><span>Entrar</span></button></div>' +
        '<label class="mis-agendas__recordar"><input type="checkbox" id="mis-agendas-recordar" checked> Recordarme en este dispositivo</label>' +
        (error ? '<p class="mis-agendas__error" role="alert">' + esc(error) + "</p>" : "") +
        "</form>";
      const form = document.getElementById("mis-agendas-form");
      const input = document.getElementById("mis-agendas-clave");
      input.focus({ preventScroll: true });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const valor = input.value.trim();
        if (!valor) return;
        const recordar = document.getElementById("mis-agendas-recordar").checked;
        cargar(valor, true, recordar);
      });
    }

    async function cargar(valor, desdeIngreso, recordar) {
      if (desdeIngreso) {
        const boton = cuerpo.querySelector('button[type="submit"]');
        if (boton) { boton.disabled = true; boton.querySelector("span").textContent = "Entrando…"; }
      } else if (cuerpo.querySelector(".mis-agendas__filtros")) {
        const zona = cuerpo.querySelector("#mis-agendas-resultados");
        if (zona && !zona.dataset.cargando) {
          zona.dataset.cargando = "1";
          zona.innerHTML = '<p class="mis-agendas__estado"><span class="spinner" aria-hidden="true"></span>Buscando agendas…</p>';
        }
      } else if (!cuerpo.querySelector(".mis-agendas__lista")) {
        cuerpo.innerHTML = '<p class="mis-agendas__estado"><span class="spinner" aria-hidden="true"></span>Buscando tus agendas…</p>';
      }
      let r, datos;
      try {
        r = await fetch(cfg.api || "/api/agendas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.assign({ clave: valor }, pedidoFiltro())),
          cache: "no-store"
        });
        datos = await r.json().catch(() => ({}));
      } catch (e) {
        return mostrarError("No pudimos conectarnos. Revisá tu internet y probá de nuevo.", valor);
      }
      if (r.status === 401) {
        guardado.sacar(CLAVE_CLOSER);
        return pantallaIngreso("Ese código no es válido. Revisalo o pedíselo a tu líder.");
      }
      if (!r.ok) {
        const mensajes = {
          sin_configurar: "El sistema todavía no está conectado a Calendly. Avisale al administrador.",
          token: "La conexión con Calendly se venció. Avisale al administrador.",
          calendly: "Calendly no respondió. Probá de nuevo en unos minutos."
        };
        return mostrarError(mensajes[datos.error] || "Algo salió mal. Probá de nuevo en unos minutos.", valor, datos.error === "sin_configurar");
      }
      if (desdeIngreso) {
        guardado.sacar(CLAVE_CLOSER);
        guardado.poner(CLAVE_CLOSER, valor, !recordar);
      }
      pintar(datos);
      clearInterval(refrescoAgendas);
      refrescoAgendas = setInterval(() => {
        if (!document.getElementById("mis-agendas-cuerpo")) return clearInterval(refrescoAgendas);
        if (document.visibilityState === "visible") cargar(valor, false);
      }, 3 * 60 * 1000);
    }

    function mostrarError(texto, valor, sinReintentar) {
      cuerpo.innerHTML =
        '<div class="agenda"><p class="mis-agendas__error" role="alert">' + esc(texto) + "</p>" +
        '<div class="agenda__acciones">' +
        (sinReintentar ? "" : '<button class="formulario__abrir" type="button" id="mis-agendas-reintentar"><span>Probar de nuevo</span></button>') +
        '<button class="boton-secundario" type="button" id="mis-agendas-salir"><span>Salir</span></button></div></div>';
      const re = document.getElementById("mis-agendas-reintentar");
      if (re) re.addEventListener("click", () => cargar(valor, false));
      document.getElementById("mis-agendas-salir").addEventListener("click", salir);
    }

    function salir() {
      guardado.sacar(CLAVE_CLOSER);
      pantallaIngreso();
    }

    /** Cuenta agendadas / contactadas (con el botón) / faltan y el tiempo promedio de contacto. */
    /** Cuenta agendadas, contactadas, faltan, promedio (en horario) y % a tiempo.
        "A tiempo" = contactada dentro del objetivo (ej. 15 min de horario laboral).
        Las no contactadas que ya superaron el objetivo cuentan como fuera de tiempo. */
    function calcular(lista) {
      const objetivo = HORARIO.objetivoMin * 60000;
      const contactadas = lista.filter((a) => a.contacto && a.contacto.en);
      // Las marcadas "No aplica" por el líder no cuentan en los tiempos ni como pendientes
      const cuentan = lista.filter((a) => !a.noAplica);
      const demoras = contactadas.filter((a) => a.agendadoEn && !a.noAplica).map(demoraDe);
      const aTiempo = demoras.filter((d) => d <= objetivo).length;
      const vencidas = cuentan.filter((a) => !(a.contacto && a.contacto.en) && a.agendadoEn &&
        demoraLaboral(new Date(a.agendadoEn).getTime(), Date.now()) > objetivo).length;
      const medibles = demoras.length + vencidas;
      return {
        agendadas: lista.length,
        contactadas: contactadas.length,
        faltan: cuentan.filter((a) => !(a.contacto && a.contacto.en)).length,
        promedio: demoras.length ? demoras.reduce((x, y) => x + y, 0) / demoras.length : null,
        aTiempo,
        medibles,
        pctATiempo: medibles ? Math.round((aTiempo / medibles) * 100) : null
      };
    }
    function estadisticasHTML(lista) {
      const c = calcular(lista);
      const tile = (etiqueta, valor, nota, clase) =>
        '<div class="stat' + (clase ? " " + clase : "") + '"><p class="stat__etiqueta">' + etiqueta + '</p><p class="stat__valor">' + valor + "</p>" +
        (nota ? '<p class="stat__nota">' + nota + "</p>" : "") + "</div>";
      const pct = c.agendadas ? Math.round((c.contactadas / c.agendadas) * 100) : 0;
      return '<div class="mis-agendas__stats" role="group" aria-label="Resumen">' +
        tile("Agendas", c.agendadas, filtro.closer ? esc(nombreCorto(filtro.closer)) : "todo el equipo") +
        tile("Contactadas", c.contactadas, c.agendadas ? pct + "% del total" : "") +
        tile("Faltan contactar", c.faltan, c.faltan ? "⚠ pendientes" : "✓ ninguna", c.faltan ? "stat--pendiente" : "") +
        tile("Tiempo promedio de contacto", c.promedio === null ? "—" : esc(duracion(c.promedio)), c.contactadas ? "en horario laboral" : "sin contactos todavía") +
        tile("Contactadas a tiempo", c.pctATiempo === null ? "—" : c.pctATiempo + "%",
          c.medibles ? c.aTiempo + " de " + c.medibles + " en menos de " + HORARIO.objetivoMin + " min" : "menos de " + HORARIO.objetivoMin + " min") +
        "</div>";
    }
    /** "Morena Valentina Córdoba Pacheco" → "Morena Córdoba" (nombre + primer apellido). */
    const nombreCorto = (n) => {
      const p = String(n || "").trim().split(/\s+/);
      return p.length >= 4 ? p[0] + " " + p[2] : p.length >= 2 ? p[0] + " " + p[p.length - 1] : p[0] || "";
    };
    /** Tabla por closer (solo líder): para comparar quién contacta más rápido. */
    function equipoHTML(todas) {
      const nombres = [...new Set(todas.map((a) => a.anfitrion).filter(Boolean))];
      if (nombres.length < 2 && !filtro.closer) return "";
      const filas = nombres.map((n) => Object.assign({ nombre: n }, calcular(todas.filter((a) => a.anfitrion === n))))
        .sort((x, y) => (x.pctATiempo === null) - (y.pctATiempo === null) || (y.pctATiempo || 0) - (x.pctATiempo || 0) ||
          (x.promedio === null) - (y.promedio === null) || (x.promedio || 0) - (y.promedio || 0) || y.agendadas - x.agendadas);
      const col = (largo, corto) => '<th scope="col"><span class="col-largo">' + largo + '</span><span class="col-corto" aria-hidden="true">' + corto + "</span></th>";
      return '<div class="mis-agendas__equipo"><table><thead><tr><th scope="col">Closer</th>' +
        col("Agendas", "Ag.") + col("Contactadas", "Cont.") + col("Faltan", "Faltan") + col("Promedio", "Prom.") +
        col("A tiempo (&lt;" + HORARIO.objetivoMin + " min)", "&lt;" + HORARIO.objetivoMin + "′") + "</tr></thead><tbody>" +
        filas.map((f) =>
          '<tr' + (filtro.closer === f.nombre ? ' class="activa"' : "") + '><th scope="row"><button type="button" data-ver-closer="' + esc(f.nombre) + '" title="' + esc(f.nombre) + '">' + esc(nombreCorto(f.nombre)) + "</button></th>" +
          "<td>" + f.agendadas + "</td><td>" + f.contactadas + "</td><td" + (f.faltan ? ' class="pendiente"' : "") + ">" + f.faltan + "</td>" +
          "<td>" + (f.promedio === null ? "—" : esc(duracion(f.promedio))) + "</td>" +
          "<td>" + (f.pctATiempo === null ? "—" : f.pctATiempo + "%") + "</td></tr>").join("") +
        "</tbody></table></div>";
    }

    /** El líder puede pasar cualquier llamada; cada closer, las que son suyas. */
    const puedePasar = (a, datos) => !!a.ev && Array.isArray(datos.closers) && datos.closers.length > 1 &&
      (datos.todos || (!!datos.yo && a.responsable === datos.yo));

    const waDe = (a, datos) => {
      const numero = numeroWhatsApp(a.telefono, cfg.prefijoPais);
      return numero ? "https://wa.me/" + numero + "?text=" + encodeURIComponent(textoMensaje(cfg.mensaje, a, datos.closer)) : "";
    };
    const fechaLocal = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const diaMes = (iso, opciones) => new Date(iso + "T12:00:00").toLocaleDateString("es-AR", opciones);

    /** Flechas para moverse de semana + "Ir a una fecha". */
    function semanaNavHTML() {
      const fin = sumarDias(filtro.semana, 6);
      const esta = filtro.semana === lunesDe(hoyISO());
      return '<div class="cal-nav">' +
        '<button type="button" class="boton-secundario cal-nav__flecha" data-semana="-1" aria-label="Semana anterior">‹</button>' +
        '<p class="cal-nav__rango">' + esc(diaMes(filtro.semana, { day: "numeric", month: "short" }) + " – " + diaMes(fin, { day: "numeric", month: "short" }) + " " + fin.slice(0, 4)) + "</p>" +
        '<button type="button" class="boton-secundario cal-nav__flecha" data-semana="1" aria-label="Semana siguiente">›</button>' +
        (esta ? "" : '<button type="button" class="filtro-chip" data-semana="hoy">Esta semana</button>') +
        '<label class="cal-nav__fecha">Ir a <input type="date" id="cal-ir-fecha" value="' + esc(filtro.semana) + '"></label></div>';
    }

    /** Semana en grilla: días en columnas, horas en filas; cada agenda en su casillero. */
    /** Días del rango de "Agendas por día" (del más nuevo al más viejo). */
    function diasPorDia() {
      const d = filtro.rangoDia === "fechas" ? filtro.desde : restarDias(hoyISO(), Number(filtro.rangoDia) - 1);
      const h = filtro.rangoDia === "fechas" ? (filtro.hasta > hoyISO() ? hoyISO() : filtro.hasta) : hoyISO();
      const dias = [];
      for (let x = h; x >= d && dias.length < 62; x = restarDias(x, 1)) dias.push(x);
      return dias;
    }
    const isoLocal = (fecha) => fecha.getFullYear() + "-" + String(fecha.getMonth() + 1).padStart(2, "0") + "-" + String(fecha.getDate()).padStart(2, "0");

    /** "De estas 55: 41 en Próximas y 14 ya tuvieron la llamada", para que cierre con Mis agendas.
        Próximas = llamadas que todavía no terminaron (igual que el servidor y el calendario). */
    function repartoHTML(lista) {
      if (!lista.length) return "";
      const ahora = Date.now();
      const proximas = lista.filter((a) => new Date(a.fin || a.inicio).getTime() > ahora).length;
      const pasadas = lista.length - proximas;
      return '<p class="pordia__reparto">De estas <b>' + lista.length + "</b>: " +
        "<b>" + proximas + "</b> todavía " + (proximas === 1 ? "tiene" : "tienen") + " la llamada por delante <span>(están en Próximas)</span> y " +
        "<b>" + pasadas + "</b> ya " + (pasadas === 1 ? "tuvo" : "tuvieron") + " la llamada" + (filtro.rangoDia === "7" ? " <span>(están en Pasadas)</span>" : "") + ".</p>";
    }

    /** Cantidad de agendas hechas cada día (según el día en que el lead agendó).
        Las canceladas no suman al total: se muestran aparte. */
    function porDiaHTML(lista, datos) {
      const dias = diasPorDia();
      const cuenta = {}, porCloser = {}, canceladas = {};
      lista.forEach((a) => {
        if (!a.agendadoEn) return;
        const dia = isoLocal(new Date(a.agendadoEn));
        cuenta[dia] = (cuenta[dia] || 0) + 1;
        const c = (porCloser[dia] ||= {});
        const n = nombreCorto(a.anfitrion) || "Sin closer";
        c[n] = (c[n] || 0) + 1;
      });
      // Las canceladas se muestran aparte
      (datos.canceladas || []).filter((a) => !filtro.closer || a.anfitrion === filtro.closer).forEach((a) => {
        if (!a.agendadoEn) return;
        const dia = isoLocal(new Date(a.agendadoEn));
        const c = (canceladas[dia] ||= { total: 0, lead: 0, closer: 0 });
        c.total++;
        if (a.por) c[a.por]++;
      });
      const cancDe = (d) => (canceladas[d] ? canceladas[d].total : 0);
      const valores = dias.map((d) => cuenta[d] || 0);
      const totalCanceladas = dias.reduce((x, d) => x + cancDe(d), 0);
      const total = valores.reduce((x, y) => x + y, 0);
      const maximo = Math.max(1, ...valores);
      const mejor = dias[valores.indexOf(Math.max(...valores))];
      const hoy = hoyISO(), ayer = restarDias(hoy, 1);
      const etiqueta = (iso) => {
        const f = new Date(iso + "T12:00:00");
        const t = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][f.getDay()] + " " + f.getDate() + "/" + (f.getMonth() + 1);
        return (iso === hoy ? "Hoy · " : iso === ayer ? "Ayer · " : "") + t;
      };
      const tile = (e, v, n) => '<div class="stat"><p class="stat__etiqueta">' + e + '</p><p class="stat__valor">' + v + "</p>" + (n ? '<p class="stat__nota">' + n + "</p>" : "") + "</div>";
      const desglose = datos.todos && !filtro.closer;
      let html =
        '<div class="mis-agendas__stats pordia__stats" role="group" aria-label="Resumen">' +
        tile("Agendas hechas", total, dias.length + (dias.length === 1 ? " día" : " días")) +
        tile("Canceladas", totalCanceladas, "aparte, no suman") +
        tile("Promedio por día", (Math.round((total / dias.length) * 10) / 10).toLocaleString("es-AR"), "") +
        tile("Día con más agendas", total ? Math.max(...valores) : "—", total ? esc(etiqueta(mejor)) : "") +
        "</div>" + repartoHTML(lista) +
        '<ol class="pordia" aria-label="Agendas por día">';
      dias.forEach((d, i) => {
        const n = valores[i];
        const c = canceladas[d];
        const quien = c ? [c.lead ? c.lead + " por el lead" : "", c.closer ? c.closer + " por el closer" : ""].filter(Boolean).join(", ") : "";
        const detalle = [
          desglose && porCloser[d] ? Object.entries(porCloser[d]).sort((x, y) => y[1] - x[1]).map(([k, v]) => esc(k) + " " + v).join(" · ") : "",
          c ? '<span class="pordia__cancel">+ ' + c.total + (c.total === 1 ? " cancelada" : " canceladas") + (quien ? " (" + esc(quien) + ")" : "") + "</span>" : ""
        ].filter(Boolean).join(" · ");
        const ancho = (x) => (x ? Math.max(2, (x / maximo) * 100) : 0);
        html +=
          '<li class="pordia__fila' + (n ? "" : " pordia__fila--cero") + '">' +
          '<span class="pordia__dia">' + esc(etiqueta(d)) + "</span>" +
          '<span class="pordia__barra" aria-hidden="true">' + (n ? '<span style="width:' + ancho(n) + '%"></span>' : "") + "</span>" +
          '<strong class="pordia__num">' + n + "</strong>" +
          (detalle ? '<span class="pordia__detalle">' + detalle + "</span>" : "") +
          "</li>";
      });
      html += "</ol>" + (datos.todos ? settersHTML(lista, datos) : "") +
        '<p class="pordia__nota">Se cuenta el día en que el lead agendó, no el de la llamada (por eso no coincide con Mis agendas, que muestra las llamadas). ' +
        "Las canceladas no suman: se muestran aparte. Las reprogramadas cuentan una sola vez, el día en que se agendaron por primera vez.</p>";
      return html;
    }

    /** Líder: agendas hechas por cada setter en el rango, de más a menos (las canceladas, aparte). */
    function settersHTML(lista, datos) {
      const lista_setters = Array.isArray(cfg.setters) ? cfg.setters : [];
      const porCodigo = {};
      lista_setters.forEach((s) => { porCodigo[String(s.codigo).toUpperCase()] = { nombre: s.nombre, equipo: s.equipo || "", total: 0, canceladas: 0 }; });
      const sumar = (a, cancelada) => {
        const codigo = String(a.setter || "").trim().toUpperCase();
        const fila = porCodigo[codigo] || (porCodigo[codigo] = { nombre: codigo ? "Código " + codigo : "Sin setter", equipo: "", total: 0, canceladas: 0, otro: true });
        if (cancelada) fila.canceladas++;
        else fila.total++;
      };
      lista.forEach((a) => sumar(a, false));
      (datos.canceladas || []).filter((a) => !filtro.closer || a.anfitrion === filtro.closer).forEach((a) => sumar(a, true));
      const filas = Object.values(porCodigo).sort((x, y) => y.total - x.total || x.nombre.localeCompare(y.nombre));
      const conocidos = filas.filter((f) => !f.otro);
      if (!conocidos.length) return "";
      const maximo = Math.max(1, ...conocidos.map((f) => f.total));
      const fila = (f, i) =>
        '<li class="setters__fila">' +
        '<span class="setters__pos">' + (i + 1) + "</span>" +
        '<span class="setters__nombre">' + esc(f.nombre) + (f.equipo ? '<small>' + esc(f.equipo) + "</small>" : "") + "</span>" +
        '<span class="pordia__barra" aria-hidden="true">' + (f.total ? '<span style="width:' + Math.min(100, Math.max(2, (f.total / maximo) * 100)) + '%"></span>' : "") + "</span>" +
        '<strong class="pordia__num">' + f.total + "</strong>" +
        (f.canceladas ? '<span class="pordia__detalle"><span class="pordia__cancel">+ ' + f.canceladas + (f.canceladas === 1 ? " cancelada" : " canceladas") + "</span></span>" : "") +
        "</li>";
      const top = Math.min(5, Math.ceil(conocidos.length / 2));
      const mas = conocidos.slice(0, top);
      const menos = conocidos.slice(-top).reverse();
      return '<section class="setters" aria-labelledby="setters-titulo">' +
        '<h2 id="setters-titulo">Agendas por setter</h2>' +
        '<div class="setters__grilla">' +
        '<div class="setters__caja"><h3>⬆ Los que más agendan</h3><ol class="pordia">' + mas.map((f) => fila(f, conocidos.indexOf(f))).join("") + "</ol></div>" +
        '<div class="setters__caja"><h3>⬇ Los que menos agendan</h3><ol class="pordia">' + menos.map((f) => fila(f, conocidos.indexOf(f))).join("") + "</ol></div>" +
        "</div>" +
        '<details class="setters__todos"><summary>Ver todos los setters (' + filas.length + ")</summary>" +
        '<ol class="pordia">' + filas.map(fila).join("") + "</ol></details>" +
        "</section>";
    }

    function calendarioHTML(lista, datos) {
      const dias = Array.from({ length: 7 }, (_, k) => sumarDias(filtro.semana, k));
      const hoy = hoyISO();
      const ahora = Date.now();
      const contactados = leerContactados();
      const celdas = {}, porDia = {};
      let hMin = Number(HORARIO.desde) || 9, hMax = (Number(HORARIO.hasta) || 21) - 1;
      lista.forEach((a) => {
        const ini = new Date(a.inicio);
        const dia = fechaLocal(ini);
        if (!dias.includes(dia)) return;
        const h = ini.getHours();
        hMin = Math.min(hMin, h); hMax = Math.max(hMax, h);
        (celdas[dia + "|" + h] = celdas[dia + "|" + h] || []).push(a);
        porDia[dia] = (porDia[dia] || 0) + 1;
      });
      const item = (a) => {
        const ini = new Date(a.inicio);
        const fin = new Date(a.fin || a.inicio);
        const contactado = !!contactados[a.id] || !!(a.contacto && a.contacto.en);
        const estado = contactado ? " cal__item--contactado" : fin.getTime() < ahora ? " cal__item--paso" : "";
        return '<button type="button" class="cal__item' + estado + (a.noAplica && datos.todos ? " cal__item--noaplica" : "") + '" data-cal="' + esc(a.id) + '" data-busqueda="' +
          esc(normalizar([a.nombre, a.email, a.setter, a.anfitrion, a.telefono, String(a.telefono || "").replace(/\D/g, "")].join(" "))) + '" title="' +
          esc((a.nombre || "Sin nombre") + (a.anfitrion ? " · Closer: " + a.anfitrion : "")) + '">' +
          "<b>" + esc(ini.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })) + "</b> " +
          '<span class="cal__lead">' + esc(nombreCorto(a.nombre) || "Sin nombre") + "</span>" +
          (datos.todos && a.anfitrion && !filtro.closer ? '<span class="cal__closer">' + esc(nombreCorto(a.anfitrion)) + "</span>" : "") +
          "</button>";
      };
      let html = '<div class="cal__scroll"><table class="cal"><thead><tr><th scope="col" class="cal__esquina"><span class="sr">Hora</span></th>' +
        dias.map((d) =>
          '<th scope="col"' + (d === hoy ? ' class="cal__hoy"' : "") + ">" +
          '<span class="cal__dia-nombre">' + esc(diaMes(d, { weekday: "short" }).replace(".", "")) + "</span>" +
          '<span class="cal__dia-num">' + esc(diaMes(d, { day: "numeric" })) + "</span>" +
          '<span class="cal__dia-cant">' + (porDia[d] ? porDia[d] + (porDia[d] === 1 ? " agenda" : " agendas") : "—") + "</span></th>").join("") +
        "</tr></thead><tbody>";
      for (let h = hMin; h <= hMax; h++) {
        html += '<tr><th scope="row" class="cal__hora">' + String(h).padStart(2, "0") + ":00</th>" +
          dias.map((d) => '<td' + (d === hoy ? ' class="cal__hoy"' : "") + ">" +
            (celdas[d + "|" + h] || []).sort((x, y) => String(x.inicio).localeCompare(String(y.inicio))).map(item).join("") + "</td>").join("") +
          "</tr>";
      }
      html += "</tbody></table></div>" +
        '<p class="cal__leyenda"><span class="cal__muestra"></span>Por contactar<span class="cal__muestra cal__muestra--contactado"></span>Contactada' +
        '<span class="cal__muestra cal__muestra--paso"></span>Ya pasó' +
        (datos.todos ? '<span class="cal__muestra cal__muestra--noaplica"></span>No aplica' : "") + "</p>" +
        (lista.length ? "" : '<p class="agenda__vacio">No hay agendas esta semana.</p>');
      return html;
    }

    let ultimosDatos = null;
    function pintar(datos) {
      ultimosDatos = datos;
      const contactados = leerContactados();
      const todas = datos.agendas || [];
      if (filtro.closer && !todas.some((a) => a.anfitrion === filtro.closer)) filtro.closer = "";
      const lista = filtro.closer ? todas.filter((a) => a.anfitrion === filtro.closer) : todas;
      const ahora = Date.now();
      const cantidad = lista.length;
      const actualizado = new Date(datos.actualizado || Date.now()).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
      let html =
        '<div class="mis-agendas__barra">' +
        '<p class="agenda__hola">Hola, <strong>' + esc(datos.closer || "closer") + "</strong> 👋" +
        '<span class="mis-agendas__resumen">' + (cantidad ? cantidad + (cantidad === 1 ? " agenda" : " agendas") : "Sin agendas") +
        (filtro.vista === "porDia" ? " hechas en " + diasPorDia().length + " días" : filtro.vista === "calendario" ? " en la semana" : filtro.rango === "pasadas" ? " pasadas" : filtro.rango === "fechas"
          ? " del " + esc(new Date(filtro.desde + "T12:00:00").toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" })) +
            " al " + esc(new Date(filtro.hasta + "T12:00:00").toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" }))
          : " próximas") +
        (datos.todos ? (filtro.closer ? " · viendo las de " + esc(filtro.closer) : " · viendo las de todo el equipo") : "") + " · actualizado " + actualizado + "</span></p>" +
        '<div class="mis-agendas__botones">' +
        '<button class="boton-secundario" type="button" id="mis-agendas-actualizar">' + ICONO.refrescar + "<span>Actualizar</span></button>" +
        '<button class="agenda__cambiar" type="button" id="mis-agendas-salir">Salir</button></div></div>' +
        '<div id="avisos-panel"></div>';

      if (datos.registroCentral === false && datos.todos) {
        html += '<p class="mis-agendas__aviso">Los horarios de contacto todavía no se guardan en un lugar central: falta conectar la base de datos en Vercel.</p>';
      }
      const chip = (valor, texto) =>
        '<button type="button" class="filtro-chip" data-rango="' + valor + '" aria-pressed="' + (filtro.rango === valor) + '">' + texto + "</button>";
      html +=
        '<div class="mis-agendas__filtros">' +
        '<label class="buscador__caja mis-agendas__buscar"' + (filtro.vista === "porDia" ? " hidden" : "") + ">" + ICONO.lupa +
        '<span class="sr">Buscar lead</span>' +
        '<input type="search" id="mis-agendas-buscar" autocomplete="off" placeholder="' + (esCelular() ? "Buscar lead…" : "Buscar lead por nombre, teléfono o setter…") + '" value="' + esc(filtro.texto) + '"></label>' +
        '<div class="filtro-fila">' +
        (datos.todos
          ? '<label class="filtro-closer">Closer <select id="mis-agendas-closer"><option value="">Todo el equipo</option>' +
            [...new Set(todas.map((a) => a.anfitrion).filter(Boolean))].sort().map((n) =>
              '<option value="' + esc(n) + '"' + (filtro.closer === n ? " selected" : "") + ">" + esc(nombreCorto(n)) + "</option>").join("") +
            "</select></label>"
          : "") +
        (filtro.vista === "porDia"
          ? '<div class="filtro-chips" role="group" aria-label="Fechas">' +
            [["7", "Últimos 7 días"], ["30", "Últimos 30 días"], ["fechas", "Elegir fechas"]].map(([v, t]) =>
              '<button type="button" class="filtro-chip" data-pordia="' + v + '" aria-pressed="' + (filtro.rangoDia === v) + '">' + t + "</button>").join("") + "</div>"
          : "") +
        (filtro.vista === "calendario" || filtro.vista === "porDia" ? "" :
          '<div class="filtro-chips" role="group" aria-label="Fechas">' +
          chip("proximas", "Próximas") + chip("pasadas", "Pasadas (7 días)") + chip("fechas", "Elegir fechas") + "</div>") + "</div>" +
        (filtro.vista === "calendario" ? semanaNavHTML() : "") +
        '<form class="filtro-fechas" id="mis-agendas-fechas"' + ((filtro.vista === "porDia" ? filtro.rangoDia === "fechas" : filtro.rango === "fechas" && filtro.vista !== "calendario") ? "" : " hidden") + ">" +
        '<label>Desde <input type="date" id="mis-agendas-desde" value="' + esc(filtro.desde) + '" required></label>' +
        '<label>Hasta <input type="date" id="mis-agendas-hasta" value="' + esc(filtro.hasta) + '" required></label>' +
        '<button class="formulario__abrir" type="submit"><span>Ver</span></button>' +
        '<span class="filtro-fechas__nota">Hasta 31 días por búsqueda.</span></form>' +
        "</div>" +
        (filtro.vista === "calendario" || filtro.vista === "porDia" ? "" : estadisticasHTML(lista) + (datos.todos ? equipoHTML(todas) : "")) +
        '<div id="mis-agendas-resultados">';

      const textoVacio = filtro.rango === "pasadas"
        ? "No hubo agendas en los últimos 7 días."
        : filtro.rango === "fechas"
          ? "No hay agendas entre esas fechas."
          : "No tenés agendas en los próximos días. Cuando un lead agende con vos, va a aparecer acá.";
      if (filtro.vista === "porDia") {
        html += porDiaHTML(lista, datos);
      } else if (filtro.vista === "calendario") {
        html += calendarioHTML(lista, datos) + estadisticasHTML(lista) + (datos.todos ? equipoHTML(todas) : "");
      } else if (!lista.length) {
        html += '<p class="agenda__vacio">' + textoVacio + "</p>";
      } else {
        html += '<p class="agenda__vacio mis-agendas__sin-coincidencias" hidden>No hay agendas que coincidan con la búsqueda.</p>';
        html += '<div class="mis-agendas__lista">';
        let diaActual = "";
        lista.forEach((a) => {
          const inicio = new Date(a.inicio);
          const fin = new Date(a.fin || a.inicio);
          const dia = diaRelativo(inicio);
          if (dia !== diaActual) {
            diaActual = dia;
            html += '<h3 class="mis-agendas__dia">' + esc(dia) + "</h3>";
          }
          const yaPaso = fin.getTime() < ahora;
          const enCurso = !yaPaso && inicio.getTime() <= ahora;
          const wa = waDe(a, datos);
          const contactado = !!contactados[a.id] || !!(a.contacto && a.contacto.en);
          html +=
            '<article class="lead' + (yaPaso ? " lead--paso" : "") + (contactado ? " lead--contactado" : "") + '" data-id="' + esc(a.id) + '" data-busqueda="' +
            esc(normalizar([a.nombre, a.email, a.setter, a.anfitrion, a.telefono, String(a.telefono || "").replace(/\D/g, "")].join(" "))) + '">' +
            '<div class="lead__hora"><strong>' + esc(inicio.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })) + "</strong>" +
            (enCurso ? '<span class="lead__estado lead__estado--ahora">En curso</span>' : yaPaso ? '<span class="lead__estado">Ya pasó</span>' : "") + "</div>" +
            '<div class="lead__info"><h4>' + esc(a.nombre || "Sin nombre") + (a.reprogramado ? ' <span class="etiqueta">Reprogramada</span>' : "") + "</h4>" +
            '<p class="lead__datos">' +
            (a.telefono ? '<span>' + ICONO.telefono + esc(a.telefono) + "</span>" : '<span class="lead__falta">Sin teléfono</span>') +
            (a.setter ? '<span>Setter: <b>' + esc(a.setter) + "</b></span>" : "") +
            (datos.todos && a.anfitrion ? "<span>Closer: <b>" + esc(a.anfitrion) + "</b></span>" : "") +
            (a.pasada ? '<span class="lead__pasada">↪ ' + (datos.todos ? "Pasada de <b>" + esc(nombreCorto(a.pasada.de)) + "</b>" : "Te la pasó <b>" + esc(nombreCorto(a.pasada.por || a.pasada.de)) + "</b>") + "</span>" : "") +
            "</p>" + tiemposHTML(a, datos.todos) + respuestasHTML(a) + "</div>" +
            '<div class="lead__acciones">' +
            (wa
              ? '<a class="boton-whatsapp" href="' + esc(wa) + '" target="_blank" rel="noopener" data-wa="' + esc(a.id) + '">' + ICONO.whatsapp + "<span>WhatsApp</span></a>"
              : '<span class="boton-whatsapp boton-whatsapp--off" aria-disabled="true">' + ICONO.whatsapp + "<span>Sin número</span></span>") +
            '<label class="lead__check"><input type="checkbox" data-contactado="' + esc(a.id) + '"' + (contactado ? " checked" : "") + "> Contactado</label>" +
            (puedePasar(a, datos) && !yaPaso ? '<button class="lead__ocultar lead__pasar" type="button" data-pasar="' + esc(a.id) + '" title="Pasarle esta llamada a otro closer">↪ Pasar</button>' : "") +
            (datos.todos ? '<span class="lead__lider">' : "") +
            (datos.todos ? '<button class="lead__ocultar lead__noaplica" type="button" data-noaplica="' + esc(a.id) + '" aria-pressed="' + !!a.noAplica + '" title="' +
              (a.noAplica ? "Volver a contar esta agenda en los tiempos" : "Que esta agenda no cuente en los tiempos de contacto") + '">' + (a.noAplica ? "✓ No aplica" : "No aplica") + "</button>" : "") +
            (datos.todos ? '<button class="lead__ocultar" type="button" data-ocultar="' + esc(a.id) + '" title="Ocultar esta agenda del sistema (por ejemplo, una prueba)">Ocultar</button></span>' : "") +
            "</div></article>";
        });
        html += "</div>";
      }
      html += "</div>"; // fin de #mis-agendas-resultados
      cuerpo.innerHTML = html;
      // Calendario angosto (celular): arranca mostrando el día de hoy
      const colHoy = cuerpo.querySelector(".cal thead th.cal__hoy");
      const scroll = cuerpo.querySelector(".cal__scroll");
      if (colHoy && scroll && colHoy.offsetLeft + colHoy.offsetWidth > scroll.clientWidth) {
        scroll.scrollLeft = colHoy.offsetLeft + colHoy.offsetWidth - scroll.clientWidth;
      }

      // Buscador: filtra en el momento, sin volver a pedir datos
      const buscar = document.getElementById("mis-agendas-buscar");
      const aplicarBusqueda = () => {
        filtro.texto = buscar.value;
        const palabras = normalizar(buscar.value).replace(/[^a-z0-9ñ+]+/g, " ").split(/\s+/).filter(Boolean);
        let visibles = 0;
        cuerpo.querySelectorAll(".mis-agendas__lista > .lead").forEach((card) => {
          // Números (4 o más): en cualquier parte del teléfono. Palabras: por el comienzo ("as" no encuentra "Thomas").
          const ok = palabras.every((p) => (/^\d{4,}$/.test(p) ? card.dataset.busqueda.includes(p) : coincide(card.dataset.busqueda, p)));
          card.hidden = !ok;
          if (ok) visibles++;
        });
        // Títulos de día: solo si tienen alguna agenda visible debajo
        cuerpo.querySelectorAll(".mis-agendas__lista > .mis-agendas__dia").forEach((h) => {
          let el = h.nextElementSibling, hay = false;
          while (el && !el.classList.contains("mis-agendas__dia")) { if (!el.hidden) { hay = true; break; } el = el.nextElementSibling; }
          h.hidden = !hay;
        });
        const sin = cuerpo.querySelector(".mis-agendas__sin-coincidencias");
        if (sin) sin.hidden = visibles > 0 || !palabras.length;
        cuerpo.querySelectorAll(".cal__item").forEach((it) => {
          it.hidden = !palabras.every((p) => (/^\d{4,}$/.test(p) ? it.dataset.busqueda.includes(p) : coincide(it.dataset.busqueda, p)));
        });
      };
      buscar.addEventListener("input", aplicarBusqueda);
      buscar.addEventListener("keydown", (e) => { if (e.key === "Escape") { buscar.value = ""; aplicarBusqueda(); } });
      if (filtro.texto) aplicarBusqueda();

      // Filtro por closer (líder): no vuelve a pedir datos
      const elegirCloser = (n) => { filtro.closer = n; pintar(ultimosDatos); };
      const sel = document.getElementById("mis-agendas-closer");
      if (sel) sel.addEventListener("change", () => elegirCloser(sel.value));
      cuerpo.querySelectorAll("[data-ver-closer]").forEach((b) => b.addEventListener("click", () =>
        elegirCloser(filtro.closer === b.dataset.verCloser ? "" : b.dataset.verCloser)));

      // Rango de fechas
      const recargar = () => {
        const v = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
        if (v) cargar(v, false); else pantallaIngreso();
      };
      // Calendario: navegación por semanas
      cuerpo.querySelectorAll("[data-semana]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.semana;
        filtro.semana = v === "hoy" ? lunesDe(hoyISO()) : sumarDias(filtro.semana, 7 * Number(v));
        recargar();
      }));
      const irFecha = document.getElementById("cal-ir-fecha");
      if (irFecha) irFecha.addEventListener("change", () => {
        if (!irFecha.value) return;
        filtro.semana = lunesDe(irFecha.value);
        recargar();
      });
      cuerpo.querySelectorAll("[data-cal]").forEach((b) => b.addEventListener("click", () => {
        const a = lista.find((x) => x.id === b.dataset.cal);
        if (a) abrirDetalle(a);
      }));

      cuerpo.querySelectorAll("[data-pordia]").forEach((b) => b.addEventListener("click", () => {
        const v = b.dataset.pordia;
        if (v === "fechas") {
          cuerpo.querySelectorAll("[data-pordia]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          document.getElementById("mis-agendas-fechas").hidden = false;
          document.getElementById("mis-agendas-desde").focus();
          return;
        }
        if (filtro.rangoDia === v) return;
        filtro.rangoDia = v;
        recargar();
      }));
      cuerpo.querySelectorAll("[data-rango]").forEach((b) => b.addEventListener("click", () => {
        const rango = b.dataset.rango;
        if (rango === "fechas") {
          filtro.rango = "fechas";
          cuerpo.querySelectorAll("[data-rango]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          const f = document.getElementById("mis-agendas-fechas");
          f.hidden = false;
          document.getElementById("mis-agendas-desde").focus();
          return;
        }
        if (filtro.rango === rango) return;
        filtro.rango = rango;
        recargar();
      }));
      document.getElementById("mis-agendas-fechas").addEventListener("submit", (e) => {
        e.preventDefault();
        let d = document.getElementById("mis-agendas-desde").value;
        let h = document.getElementById("mis-agendas-hasta").value;
        if (!d || !h) return;
        if (h < d) { const t = d; d = h; h = t; }
        filtro.desde = d;
        filtro.hasta = h;
        if (filtro.vista === "porDia") filtro.rangoDia = "fechas";
        else filtro.rango = "fechas";
        recargar();
      });

      document.getElementById("mis-agendas-actualizar").addEventListener("click", () => {
        const v = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
        if (v) cargar(v, false); else pantallaIngreso();
      });
      pintarAvisos(guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true));
      document.getElementById("mis-agendas-salir").addEventListener("click", salir);
      const marcar = (id, valor) => {
        const c = leerContactados();
        if (valor) c[id] = Date.now(); else delete c[id];
        // Limpieza: olvida marcas de más de 30 días
        Object.keys(c).forEach((k) => { if (Date.now() - c[k] > 30 * 86400000) delete c[k]; });
        guardado.poner(CLAVE_CONTACTADOS, JSON.stringify(c));
        const card = cuerpo.querySelector('.lead[data-id="' + CSS.escape(id) + '"]');
        if (card) {
          card.classList.toggle("lead--contactado", valor);
          const chk = card.querySelector("[data-contactado]");
          if (chk) chk.checked = valor;
        }
      };
      cuerpo.querySelectorAll("[data-contactado]").forEach((chk) =>
        chk.addEventListener("change", () => marcar(chk.dataset.contactado, chk.checked)));
      // Al tocar WhatsApp: se marca como contactado y se registra la hora en el servidor (solo la primera vez)
      cuerpo.querySelectorAll("[data-wa]").forEach((b) => b.addEventListener("click", () => registrarWhatsApp(b.dataset.wa)));
      function registrarWhatsApp(id) {
        const a = lista.find((x) => x.id === id);
        marcar(id, true);
        const clave = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
        if (!a || !clave) return;
        if (!a.contacto) {
          a.contacto = { en: new Date().toISOString(), closer: datos.closer || "" };
          actualizarTiempos(id, a);
        }
        fetch(cfg.api || "/api/agendas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clave, accion: "contacto", id }),
          keepalive: true
        }).then((r) => r.json()).then((d) => {
          if (d && d.contacto) { a.contacto = d.contacto; actualizarTiempos(id, a); }
        }).catch(() => { /* si falla, queda marcado en este dispositivo */ });
      }

      /** Detalle de una agenda del calendario (en una ventanita). */
      function abrirDetalle(a) {
        const viejo = document.getElementById("cal-detalle");
        if (viejo) viejo.remove();
        const inicio = new Date(a.inicio);
        const wa = waDe(a, datos);
        const contactado = !!leerContactados()[a.id] || !!(a.contacto && a.contacto.en);
        const d = document.createElement("dialog");
        d.id = "cal-detalle";
        d.className = "cal-detalle";
        d.setAttribute("aria-labelledby", "cal-detalle-titulo");
        d.innerHTML =
          '<div class="cal-detalle__cabecera"><div><p class="cal-detalle__cuando">' +
          esc(inicio.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }) + " · " +
            inicio.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) + " h") + "</p>" +
          '<h3 id="cal-detalle-titulo">' + esc(a.nombre || "Sin nombre") + (a.reprogramado ? ' <span class="etiqueta">Reprogramada</span>' : "") + "</h3></div>" +
          '<button type="button" class="cal-detalle__cerrar" aria-label="Cerrar">×</button></div>' +
          '<p class="lead__datos">' +
          (a.telefono ? "<span>" + ICONO.telefono + esc(a.telefono) + "</span>" : '<span class="lead__falta">Sin teléfono</span>') +
          (a.setter ? "<span>Setter: <b>" + esc(a.setter) + "</b></span>" : "") +
          (datos.todos && a.anfitrion ? "<span>Closer: <b>" + esc(a.anfitrion) + "</b></span>" : "") + "</p>" +
          tiemposHTML(a, datos.todos) + respuestasHTML(a) +
          '<div class="cal-detalle__acciones">' +
          (wa ? '<a class="boton-whatsapp" href="' + esc(wa) + '" target="_blank" rel="noopener" data-wa-detalle>' + ICONO.whatsapp + "<span>WhatsApp</span></a>"
            : '<span class="boton-whatsapp boton-whatsapp--off" aria-disabled="true">' + ICONO.whatsapp + "<span>Sin número</span></span>") +
          (a.reunion ? '<a class="boton-secundario" href="' + esc(a.reunion) + '" target="_blank" rel="noopener"><span>Link de la reunión</span></a>' : "") +
          (contactado ? '<span class="cal-detalle__ok">✓ Contactado</span>' : "") + "</div>";
        document.body.appendChild(d);
        const cerrar = () => { d.close(); d.remove(); };
        d.querySelector(".cal-detalle__cerrar").addEventListener("click", cerrar);
        d.addEventListener("click", (e) => { if (e.target === d) cerrar(); });
        d.addEventListener("cancel", (e) => { e.preventDefault(); cerrar(); });
        const b = d.querySelector("[data-wa-detalle]");
        if (b) b.addEventListener("click", () => {
          registrarWhatsApp(a.id);
          const it = cuerpo.querySelector('.cal__item[data-cal="' + CSS.escape(a.id) + '"]');
          if (it) { it.classList.add("cal__item--contactado"); }
        });
        d.showModal();
      }
      // Pasar la llamada a otro closer (solo cambia dentro del centro, no en Calendly)
      cuerpo.querySelectorAll("[data-pasar]").forEach((b) => b.addEventListener("click", () => {
        const a = lista.find((x) => x.id === b.dataset.pasar);
        if (a) abrirPasar(a);
      }));
      function abrirPasar(a) {
        const viejo = document.getElementById("pasar-llamada");
        if (viejo) viejo.remove();
        const opciones = datos.closers.filter((c) => c.id !== a.responsable);
        const inicio = new Date(a.inicio);
        const d = document.createElement("dialog");
        d.id = "pasar-llamada";
        d.className = "cal-detalle pasar";
        d.setAttribute("aria-labelledby", "pasar-titulo");
        d.innerHTML =
          '<div class="cal-detalle__cabecera"><div><p class="cal-detalle__cuando">' +
          esc(inicio.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }) + " · " +
            inicio.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) + " h") + "</p>" +
          '<h3 id="pasar-titulo">Pasar la llamada de ' + esc(a.nombre || "este lead") + "</h3></div>" +
          '<button type="button" class="cal-detalle__cerrar" aria-label="Cerrar">×</button></div>' +
          "<p class=\"pasar__ahora\">Ahora la tiene: <b>" + esc(a.anfitrion || "—") + "</b>" +
          (a.pasada ? " <span>(era de " + esc(a.pasada.original || a.pasada.de) + ")</span>" : "") + "</p>" +
          '<label class="pasar__elegir">¿A quién se la pasás?<select id="pasar-a"><option value="">Elegí un closer…</option>' +
          opciones.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.nombre) + "</option>").join("") + "</select></label>" +
          '<p class="pasar__nota">Le aparece en Mis agendas con los avisos y recordatorios. En Calendly sigue a nombre de ' + esc((a.pasada && a.pasada.original) || a.anfitrion || "quien la tenía") + ".</p>" +
          '<p class="mis-agendas__error" id="pasar-error" role="alert" hidden></p>' +
          '<div class="agenda__acciones"><button class="formulario__abrir" type="button" id="pasar-ok" disabled><span>Pasar llamada</span></button>' +
          '<button class="boton-secundario" type="button" id="pasar-cancelar"><span>Cancelar</span></button></div>';
        document.body.appendChild(d);
        const cerrar = () => { d.close(); d.remove(); };
        d.querySelector(".cal-detalle__cerrar").addEventListener("click", cerrar);
        d.querySelector("#pasar-cancelar").addEventListener("click", cerrar);
        d.addEventListener("click", (e) => { if (e.target === d) cerrar(); });
        const sel = d.querySelector("#pasar-a"), ok = d.querySelector("#pasar-ok"), error = d.querySelector("#pasar-error");
        sel.addEventListener("change", () => { ok.disabled = !sel.value; });
        ok.addEventListener("click", async () => {
          const clave = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
          ok.disabled = true; ok.querySelector("span").textContent = "Pasando…"; error.hidden = true;
          try {
            const r = await fetch(cfg.api || "/api/agendas", { method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ clave, accion: "reasignar", id: a.id, ev: a.ev, para: sel.value }) });
            if (!r.ok) throw new Error(r.status === 403 ? "Esta llamada ya no es tuya: actualizá la página." : "No se pudo pasar. Probá de nuevo.");
            cerrar();
            const v = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
            if (v) cargar(v, false);
          } catch (e) {
            error.textContent = e.message || "No se pudo pasar. Probá de nuevo.";
            error.hidden = false;
            ok.disabled = false; ok.querySelector("span").textContent = "Pasar llamada";
          }
        });
        d.showModal();
        sel.focus();
      }

      // Ocultar (solo líder): saca la agenda del sistema para todos, sin cancelarla en Calendly
      cuerpo.querySelectorAll("[data-ocultar]").forEach((b) => b.addEventListener("click", async () => {
        const id = b.dataset.ocultar;
        const a = lista.find((x) => x.id === id);
        if (!confirm("¿Ocultar la agenda de " + ((a && a.nombre) || "este lead") + " del sistema?\n\nNo se cancela en Calendly: solo deja de aparecer acá para todos.")) return;
        const clave = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
        b.disabled = true; b.textContent = "Ocultando…";
        try {
          const r = await fetch(cfg.api || "/api/agendas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clave, accion: "ocultar", id }) });
          if (!r.ok) throw new Error();
          const card = cuerpo.querySelector('.lead[data-id="' + CSS.escape(id) + '"]');
          if (card) card.remove();
          const i = lista.findIndex((x) => x.id === id);
          if (i >= 0) lista.splice(i, 1);
          const j = todas.findIndex((x) => x.id === id);
          if (j >= 0) todas.splice(j, 1);
          cuerpo.querySelectorAll(".mis-agendas__lista > .mis-agendas__dia").forEach((h) => {
            const sig = h.nextElementSibling;
            if (!sig || sig.classList.contains("mis-agendas__dia")) h.remove();
          });
          refrescarNumeros();
        } catch (e) {
          b.disabled = false; b.textContent = "Ocultar";
          alert("No se pudo ocultar. Probá de nuevo.");
        }
      }));

      // "No aplica" (solo líder): la agenda queda a la vista pero sale de los cálculos de tiempo
      cuerpo.querySelectorAll("[data-noaplica]").forEach((b) => b.addEventListener("click", async () => {
        const id = b.dataset.noaplica;
        const a = lista.find((x) => x.id === id);
        if (!a) return;
        const nuevo = !a.noAplica;
        const clave = guardado.leer(CLAVE_CLOSER) || guardado.leer(CLAVE_CLOSER, true);
        b.disabled = true;
        try {
          const r = await fetch(cfg.api || "/api/agendas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clave, accion: nuevo ? "noaplica" : "aplica", id }) });
          if (!r.ok) throw new Error();
          a.noAplica = nuevo;
          b.setAttribute("aria-pressed", String(nuevo));
          b.textContent = nuevo ? "✓ No aplica" : "No aplica";
          b.title = nuevo ? "Volver a contar esta agenda en los tiempos" : "Que esta agenda no cuente en los tiempos de contacto";
          actualizarTiempos(id, a);
        } catch (e) {
          alert("No se pudo guardar. Probá de nuevo.");
        }
        b.disabled = false;
      }));

      function actualizarTiempos(id, a) {
        const card = cuerpo.querySelector('.lead[data-id="' + CSS.escape(id) + '"]');
        const viejo = card && card.querySelector(".lead__tiempos");
        if (viejo) viejo.outerHTML = tiemposHTML(a, datos.todos);
        refrescarNumeros();
      }
      function refrescarNumeros() {
        const st = cuerpo.querySelector(".mis-agendas__stats");
        if (st) st.outerHTML = estadisticasHTML(lista);
        const eq = cuerpo.querySelector(".mis-agendas__equipo");
        if (eq) {
          eq.outerHTML = equipoHTML(todas) || "";
          cuerpo.querySelectorAll("[data-ver-closer]").forEach((b) => b.addEventListener("click", () =>
            elegirCloser(filtro.closer === b.dataset.verCloser ? "" : b.dataset.verCloser)));
        }
      }
    }
  }

  /* ---------- ¿De quién es este lead? ---------- */
  function buscadorLeadsHTML(sec) {
    const b = sec.buscadorLeads;
    return (
      '<section class="agenda" aria-labelledby="lead-titulo">' +
      '<div class="agenda__cabecera"><span class="formulario__icono">' + ICONO.persona + "</span>" +
      '<div class="formulario__textos"><h2 id="lead-titulo">' + esc(b.titulo || "¿De quién es este lead?") + "</h2>" +
      "<p>" + esc(b.descripcion || "Escribí el teléfono del lead y te decimos a qué asesor pertenece.") + "</p></div></div>" +
      '<form class="buscador lead-buscar" id="lead-form" autocomplete="off">' +
      '<label class="buscador__caja">' + ICONO.lupa + '<span class="sr">Teléfono del lead</span>' +
      '<input type="tel" id="lead-telefono" inputmode="tel" enterkeyhint="search" maxlength="40" placeholder="Ej: 11 5555 1234"></label>' +
      '<button class="formulario__abrir" type="submit">' + ICONO.lupa + "<span>Buscar</span></button></form>" +
      '<div class="agenda__resultado" id="lead-resultado" aria-live="polite" hidden></div>' +
      "</section>"
    );
  }

  function conectarBuscadorLeads(sec) {
    const form = document.getElementById("lead-form");
    if (!form) return;
    const input = document.getElementById("lead-telefono");
    const res = document.getElementById("lead-resultado");
    const mostrar = (html) => { res.innerHTML = html; res.hidden = false; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const telefono = input.value.trim();
      if (input.value.replace(/\D/g, "").length < 8) {
        return mostrar('<p class="agenda__hola">Escribí el número completo, con código de área.</p>');
      }
      mostrar('<p class="agenda__hola">Buscando…</p>');
      try {
        const r = await fetch(sec.buscadorLeads.api || "/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ telefono })
        });
        if (!r.ok) throw new Error(r.status);
        const d = await r.json();
        if (!d.cargadas) return mostrar('<p class="agenda__hola">Todavía no hay bases cargadas.</p>');
        if (!d.resultados.length) {
          return mostrar('<p class="agenda__hola"><strong>No encontramos este número</strong> en ninguna base.</p>' +
            '<p class="lead-nota">Revisá que esté bien escrito, con el código de área.</p>');
        }
        mostrar(
          '<p class="agenda__etiqueta">' + (d.resultados.length > 1 ? "Está en " + d.resultados.length + " bases" : "Pertenece a") + "</p>" +
          d.resultados.map((x) =>
            '<p class="lead-asesor">' + ICONO.persona + "<span><strong>" + esc(x.asesor) + "</strong>" +
            (x.grupo ? " · Grupo " + esc(x.grupo) : "") + "</span></p>").join("")
        );
      } catch (err) {
        mostrar('<p class="agenda__hola">No pudimos buscar ahora. Probá de nuevo en un rato.</p>');
      }
    });
  }

  const COPA =
    '<svg class="ranking__copa-svg" viewBox="0 0 120 120" aria-hidden="true">' +
    '<defs><linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE59A"/><stop offset=".5" stop-color="#F2C14E"/><stop offset="1" stop-color="#C98A12"/></linearGradient></defs>' +
    '<path d="M34 22c-14 0-20 6-18 17 2 12 12 19 24 20M86 22c14 0 20 6 18 17-2 12-12 19-24 20" fill="none" stroke="url(#oro)" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M32 14h56v26c0 17-12 30-28 30S32 57 32 40z" fill="url(#oro)"/>' +
    '<path d="M60 26l4 8 9 1-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9-6.5-6 9-1z" fill="#FFF6D6" opacity=".9"/>' +
    '<rect x="53" y="69" width="14" height="16" fill="url(#oro)"/>' +
    '<path d="M38 96c0-7 5-11 11-11h22c6 0 11 4 11 11v6H38z" fill="url(#oro)"/>' +
    '<rect x="32" y="100" width="56" height="10" rx="3" fill="#8A5A06"/></svg>';

  /* ---------- Premio Equipo 85K (subsección del Ranking) ---------- */
  // Mientras no se revelen, los premios se muestran bloqueados (sin el texto real en el código)
  function premioHTML(p) {
    const premios = Array.isArray(p.premios) && p.premios.length ? p.premios : Array.from({ length: p.cantidad || 2 }, () => null);
    // Letras al azar para el texto borroso: no da ninguna pista del premio real
    const textoFalso = () => [7, 5].map((n) => Array.from({ length: n + Math.floor(Math.random() * 4) },
      () => "abcdefghijklmnoprstuvz"[Math.floor(Math.random() * 22)]).join("")).join(" ").replace(/^./, (c) => c.toUpperCase());
    return (
      '<section class="ranking">' +
      '<div class="ranking__copa">' + COPA +
      '<div><span class="ranking__copa-etiqueta">' + premios.length + " premios en juego</span>" +
      "<strong>" + esc(p.titulo || "Premio Equipo 85K") + "</strong>" +
      "<span>" + esc(p.subtitulo || "Se revelan muy pronto 👀") + "</span></div></div>" +
      '<div class="premios">' +
      premios.map((x, k) =>
        x
          ? '<div class="premio"><span class="premio__icono">' + ICONO.regalo + "</span>" +
            '<span class="premio__num">Premio ' + (k + 1) + "</span><strong>" + esc(x) + "</strong></div>"
          : '<div class="premio premio--bloqueado" aria-label="Premio ' + (k + 1) + ': todavía es un secreto">' +
            '<span class="premio__sello">Top secret</span>' +
            '<span class="premio__icono">' + ICONO.candado + "</span>" +
            '<span class="premio__num">Premio ' + (k + 1) + "</span>" +
            '<strong class="premio__borroso" aria-hidden="true">' + textoFalso() + "</strong>" +
            '<span class="premio__pista">Clasificado · se revela muy pronto</span></div>').join("") +
      "</div></section>"
    );
  }

  /* ---------- Ranking de closers ---------- */
  // Orden: más ventas primero; si empatan, mejor % de cierre.
  function rankingClosersHTML(sec) {
    const r = sec.rankingClosers;
    const num = (n) => (Number.isFinite(Number(n)) ? Number(n) : 0);
    const pct = (x) => x.toLocaleString("es-AR", { maximumFractionDigits: 1 }) + "%";
    const lista = (Array.isArray(r.closers) ? r.closers : []).filter((c) => c && c.nombre).map((c) => {
      const llamadas = num(c.llamadas), ventas = num(c.ventas);
      return { nombre: String(c.nombre), llamadas, ventas, cierre: llamadas > 0 ? (ventas / llamadas) * 100 : 0 };
    }).sort((a, b) => b.ventas - a.ventas || b.cierre - a.cierre || a.nombre.localeCompare(b.nombre));
    if (!lista.length) return "";
    const max = Math.max(0, ...lista.map((c) => c.ventas));
    const pie = [r.periodo ? "Período: " + r.periodo : "", r.actualizado ? "Actualizado el " + r.actualizado : ""].filter(Boolean).join(" · ");
    return (
      '<section class="formulario rk" aria-labelledby="rk-titulo">' +
      '<div class="formulario__cabecera"><span class="formulario__icono">' + ICONO.trofeo + "</span>" +
      '<div class="formulario__textos"><h2 id="rk-titulo">Ranking de closers</h2><p>Ordenado por ventas.</p></div></div>' +
      '<ol class="rk__lista">' +
      lista.map((c, k) =>
        '<li class="rk__fila' + (k < 3 && c.ventas > 0 ? " rk__fila--" + (k + 1) : "") + '">' +
        '<span class="rk__pos" aria-label="Puesto ' + (k + 1) + '">' + (k + 1) + "</span>" +
        '<span class="rk__nombre"><strong>' + esc(c.nombre) + "</strong>" +
        '<span class="rk__barra" aria-hidden="true"><span style="width:' + (max ? (c.ventas / max) * 100 : 0) + '%"></span></span></span>' +
        '<span class="rk__dato"><b>' + c.ventas + "</b><small>ventas</small></span>" +
        '<span class="rk__dato"><b>' + c.llamadas + "</b><small>llamadas</small></span>" +
        '<span class="rk__dato"><b>' + pct(c.cierre) + "</b><small>cierre</small></span></li>").join("") +
      "</ol>" + (pie ? '<p class="rk__pie">' + esc(pie) + "</p>" : "") + "</section>" +
      '<section class="formulario rk" aria-labelledby="rk-grafico-titulo">' +
      '<div class="formulario__cabecera"><span class="formulario__icono">' + ICONO.grafico + "</span>" +
      '<div class="formulario__textos"><h2 id="rk-grafico-titulo">Gráfico de closers</h2><p>Elegí qué querés comparar. Pasá el mouse por una columna para ver el detalle.</p></div></div>' +
      '<div class="grafico__opciones" role="group" aria-label="Qué mostrar">' +
      RK_METRICAS.map((m) => '<button type="button" class="grafico__opcion" data-metrica="' + m.id + '">' + m.nombre + "</button>").join("") +
      '</div><div class="grafico" id="rk-grafico"></div></section>'
    );
  }

  /* Gráfico de columnas: una métrica por vez (sin doble eje) */
  const RK_METRICAS = [
    { id: "ventas", nombre: "Ventas", valor: (c) => c.ventas, texto: (n) => n.toLocaleString("es-AR") },
    { id: "llamadas", nombre: "Llamadas", valor: (c) => c.llamadas, texto: (n) => n.toLocaleString("es-AR") },
    { id: "cierre", nombre: "% de cierre", valor: (c) => c.cierre, texto: (n) => n.toLocaleString("es-AR", { maximumFractionDigits: 1 }) + "%" }
  ];
  /** Tope "redondo" para el eje: 1, 2, 2.5, 5 o 10 × 10^n, dividido en 4. */
  function topeEje(max) {
    if (max <= 0) return 4;
    const base = Math.pow(10, Math.floor(Math.log10(max / 4)));
    return [1, 2, 2.5, 5, 10].map((f) => f * base).find((p) => p * 4 >= max) * 4;
  }
  function datosRankingClosers(r) {
    return (Array.isArray(r.closers) ? r.closers : []).filter((c) => c && c.nombre).map((c) => {
      const llamadas = Number(c.llamadas) || 0, ventas = Number(c.ventas) || 0;
      return { nombre: String(c.nombre), llamadas, ventas, cierre: llamadas > 0 ? (ventas / llamadas) * 100 : 0 };
    });
  }
  function graficoClosersHTML(lista, id) {
    const m = RK_METRICAS.find((x) => x.id === id) || RK_METRICAS[0];
    const orden = lista.slice().sort((a, b) => m.valor(b) - m.valor(a) || a.nombre.localeCompare(b.nombre));
    const tope = topeEje(Math.max(...orden.map(m.valor)));
    const lider = orden[0] && m.valor(orden[0]) > 0 ? orden[0] : null;
    const pct = (x) => x.toLocaleString("es-AR", { maximumFractionDigits: 1 }) + "%";
    return (
      '<div class="grafico__area">' +
      [4, 3, 2, 1, 0].map((k) => '<div class="grafico__linea" style="bottom:' + k * 25 + '%"><span>' + m.texto((tope / 4) * k) + "</span></div>").join("") +
      '<ol class="grafico__columnas">' +
      orden.map((c) =>
        '<li class="grafico__col' + (c === lider ? " grafico__col--lider" : "") + '" tabindex="0">' +
        '<span class="grafico__valor">' + m.texto(m.valor(c)) + "</span>" +
        '<span class="grafico__barra" style="height:' + (m.valor(c) / tope) * 100 + '%"></span>' +
        '<span class="grafico__tip" role="tooltip"><strong>' + esc(c.nombre) + "</strong>" +
        c.ventas + " ventas · " + c.llamadas + " llamadas · " + pct(c.cierre) + " de cierre</span></li>").join("") +
      "</ol></div>" +
      '<ol class="grafico__nombres" aria-hidden="true">' + orden.map((c) => "<li>" + esc(c.nombre) + "</li>").join("") + "</ol>"
    );
  }
  function conectarRankingClosers(sec) {
    const caja = document.getElementById("rk-grafico");
    if (!caja) return;
    const lista = datosRankingClosers(sec.rankingClosers);
    const botones = document.querySelectorAll(".grafico__opcion");
    const mostrar = (id) => {
      caja.innerHTML = graficoClosersHTML(lista, id);
      botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.metrica === id)));
    };
    botones.forEach((b) => b.addEventListener("click", () => mostrar(b.dataset.metrica)));
    // Mientras no haya ventas cargadas, arranca mostrando las llamadas
    mostrar(lista.some((c) => c.ventas > 0) ? "ventas" : "llamadas");
  }

  function renderSeccion(sec) {
    const intro = sec.introduccion;
    const modulos = Array.isArray(sec.modulos) ? sec.modulos : [];
    const progreso = leerProgreso(sec.id);

    const calendario = !!sec.agendasCalendly && subruta() === "calendario";
    const porDia = !!sec.agendasCalendly && subruta() === "por-dia";
    const premio = sec.rankingClosers && sec.rankingClosers.premio && subruta() === "premio" ? sec.rankingClosers.premio : null;
    const titulo = porDia ? "Agendas por día" : calendario ? sec.agendasCalendly.tituloCalendario || "Calendario"
      : premio ? "Ranking · " + (premio.titulo || "Premio Equipo 85K") : sec.titulo || datos.sitio?.titulo;
    const bajada = porDia ? "Cuántas agendas se hicieron cada día." : calendario ? sec.agendasCalendly.bajadaCalendario || "Todas las agendas de la semana, por día y hora."
      : premio ? premio.bajada || "Dos premios sorpresa para el equipo. ¿Te animás a adivinar?" : sec.bajada;
    let html =
      '<section class="encabezado">' +
      "<h1>" + esc(titulo) + "</h1>" +
      (bajada ? "<p>" + esc(bajada) + "</p>" : "") +
      "</section>";

    if (intro) {
      html +=
        '<section class="intro' + (intro.formato === "grande" ? " intro--grande" : "") + '" aria-labelledby="intro-titulo">' +
        '<div class="intro__grilla"><div class="intro__texto">' +
        '<div class="intro__cabecera"><span class="chip">' + ICONO.play + esc(intro.etiqueta || "Empezá por acá") + "</span>" +
        (intro.duracion ? '<span class="intro__duracion">' + esc(intro.duracion) + "</span>" : "") + "</div>" +
        '<h2 id="intro-titulo">' + esc(intro.titulo) + "</h2>" +
        (intro.descripcion ? '<p class="intro__desc">' + esc(intro.descripcion) + "</p>" : "") +
        "</div>" +
        '<div class="intro__media">' + portadaHTML(intro) + "</div></div>" +
        "</section>";
    }

    if (sec.formulario && sec.formulario.link) html += formularioHTML(sec.formulario);
    if (sec.agendas) html += agendasHTML(sec);
    if (sec.buscadorLeads) html += buscadorLeadsHTML(sec);
    if (sec.rankingClosers) html += premio ? premioHTML(premio) : rankingClosersHTML(sec);
    if (sec.agendasCalendly) html += misAgendasHTML(sec);

    const recursos = Array.isArray(sec.recursos) ? sec.recursos : [];
    if (recursos.length) {
      html +=
        '<section class="recursos" aria-labelledby="recursos-titulo">' +
        (sec.buscadorRecursos
          ? '<div class="buscador buscador--filtro"><label class="buscador__caja">' + ICONO.lupa +
            '<span class="sr">Buscar en ' + esc(sec.nombre || "esta sección") + "</span>" +
            '<input type="search" id="filtro-recursos" autocomplete="off" enterkeyhint="search" placeholder="' +
            esc(sec.textoBuscador || "Buscar un recurso…") + '"></label></div>'
          : "") +
        '<h2 id="recursos-titulo">' + esc(sec.tituloRecursos || "Herramientas") + "</h2>" +
        '<ul class="recursos__lista">' + recursos.map(recursoHTML).join("") + "</ul>" +
        '<p class="buscador__vacio filtro__vacio" id="filtro-vacio" role="status" hidden></p></section>';
    }

    const materiales = Array.isArray(sec.materiales) ? sec.materiales : [];
    if (materiales.length) {
      html +=
        '<section class="materiales" aria-labelledby="materiales-titulo">' +
        '<h2 id="materiales-titulo">' + esc(sec.tituloMateriales || "Materiales") + "</h2>" +
        '<ul class="materiales__lista">' + materiales.map((m, k) => materialHTML(m).replace("<li>", '<li data-material="' + k + '">')).join("") + "</ul></section>";
    }

    if (modulos.length) {
      html +=
        '<section class="modulos" aria-labelledby="modulos-titulo">' +
        '<div class="modulos__cabecera"><h2 id="modulos-titulo">' + esc(sec.tituloModulos || "Módulos") + "</h2>" +
        '<div class="progreso" id="progreso" role="status" aria-live="polite">' +
        '<div class="progreso__texto"><span><b id="progreso-n">0</b> de ' + modulos.length + ' vistos</span><span id="progreso-pct">0%</span></div>' +
        '<div class="progreso__barra"><div class="progreso__relleno" id="progreso-relleno"></div></div></div></div>' +
        '<ol class="lista">' +
        modulos.map((mod, i) =>
          (mod.grupo && (i === 0 || modulos[i - 1].grupo !== mod.grupo)
            ? '<li class="grupo-titulo"><h3>' + esc(mod.grupo) + "</h3></li>" : "") +
          moduloHTML(mod, i, !!progreso[claveModulo(mod, i)])).join("") +
        "</ol></section>";
    }

    // Sección todavía sin contenido: aviso en lugar de una página vacía
    const tieneContenido = intro || modulos.length || (sec.formulario && sec.formulario.link) ||
      (Array.isArray(sec.materiales) && sec.materiales.length) || (Array.isArray(sec.recursos) && sec.recursos.length) || !!sec.agendasCalendly || sec.agendas || !!sec.buscadorLeads || !!sec.rankingClosers;
    if (!tieneContenido) {
      html +=
        '<section class="vacio"><span class="vacio__icono">' + (ICONO[sec.icono] || ICONO.carpeta) + "</span>" +
        "<h2>" + esc(sec.textoVacio || "Pronto vas a encontrar contenido acá") + "</h2>" +
        '<p>Estamos preparando esta sección. Mientras tanto, seguí con la capacitación.</p>' +
        '<a class="formulario__abrir" href="#/inicio">' + ICONO.casa + "<span>Volver al inicio</span></a></section>";
    }

    main.innerHTML = html;
    document.title = (sec.titulo || sec.nombre || "Sección") + " · " + (datos.sitio?.titulo || "Centro de Closers");
    actualizarProgreso(sec, modulos);
    conectarEventos(sec, modulos);
    conectarFiltro();
    if (sec.agendas) conectarAgendas(sec);
    if (sec.buscadorLeads) conectarBuscadorLeads(sec);
    if (sec.rankingClosers) conectarRankingClosers(sec);
    if (sec.agendasCalendly) conectarMisAgendas(sec);
    const portada = document.getElementById("portada");
    if (portada) portada.addEventListener("click", () => {
      if (esCelular()) {
        const src = aEmbed(intro.video);
        return abrirVisor(src + (src.includes("?") ? "&" : "?") + "autoplay=1", intro.titulo);
      }
      portada.outerHTML = videoHTML(intro.video, intro.titulo, true);
    });
  }

  function materialHTML(m) {
    const archivo = m.archivo && String(m.archivo).trim();
    const link = m.link && String(m.link).trim();
    const icono = m.tipo === "planilla" ? ICONO.planilla : ICONO.pdf;
    const clase = "material material--" + (m.tipo === "planilla" ? "planilla" : "pdf");
    const cuerpo =
      '<span class="material__icono">' + icono + "</span>" +
      '<span class="material__info"><span class="material__titulo">' + esc(m.titulo) + "</span>" +
      (m.descripcion ? '<span class="material__desc">' + esc(m.descripcion) + "</span>" : "") + "</span>";
    if (!archivo && !link) {
      return '<li><div class="' + clase + ' material--pronto">' + cuerpo +
        '<span class="etiqueta etiqueta--pronto">Próximamente</span></div></li>';
    }
    const href = archivo || link;
    const attrs = archivo ? " download" : ' target="_blank" rel="noopener"';
    return '<li><a class="' + clase + '" href="' + esc(href) + '"' + attrs + ">" + cuerpo +
      '<span class="material__accion">' + (archivo ? ICONO.descargar + "Descargar" : ICONO.abrir + "Abrir") + "</span></a></li>";
  }

  function moduloHTML(mod, i, visto) {
    const cantidad = videosDe(mod).length;
    const panel = "panel-" + i;
    return (
      '<li class="modulo' + (visto ? " visto" : "") + '" data-i="' + i + '">' +
      '<div class="modulo__fila">' +
      '<button class="modulo__boton" type="button" aria-expanded="false" aria-controls="' + panel + '">' +
      '<span class="modulo__num" aria-hidden="true">' + (visto ? ICONO.check : i + 1) + "</span>" +
      '<span class="modulo__info">' +
      '<span class="modulo__titulo"><span class="sr">Módulo ' + (i + 1) + ": </span>" + esc(mod.titulo) + "</span>" +
      (mod.descripcion ? '<p class="modulo__desc">' + esc(mod.descripcion) + "</p>" : "") +
      '<span class="modulo__meta">' +
      (mod.duracion ? '<span class="etiqueta">' + ICONO.reloj + esc(mod.duracion) + "</span>" : "") +
      (cantidad > 1 ? '<span class="etiqueta">' + ICONO.play + cantidad + " videos</span>" : "") +
      (docDe(mod) ? '<span class="etiqueta">' + ICONO.pdf + (cantidad ? "Video + " : "") + (/guion/i.test(mod.tituloDocumento || "") ? "Guion" : "Documento") + "</span>"
        : soloLinks(mod) ? '<span class="etiqueta">' + ICONO.abrir + "Link</span>"
        : cantidad ? "" : '<span class="etiqueta etiqueta--pronto">Próximamente</span>') +
      "</span></span>" +
      ICONO.flecha +
      "</button>" +
      '<label class="visto-check">' +
      '<input type="checkbox"' + (visto ? " checked" : "") + ' aria-label="Ya vi el módulo ' + (i + 1) + '">' +
      '<span class="visto-check__caja">' + ICONO.check + "</span><span>Ya lo vi</span></label>" +
      "</div>" +
      '<div class="modulo__panel" id="' + panel + '" hidden></div>' +
      "</li>"
    );
  }

  function actualizarProgreso(sec, modulos) {
    const progreso = leerProgreso(sec.id);
    const n = modulos.filter((m, i) => progreso[claveModulo(m, i)]).length;
    const pct = modulos.length ? Math.round((n / modulos.length) * 100) : 0;
    const caja = document.getElementById("progreso");
    if (!caja) return;
    document.getElementById("progreso-n").textContent = n;
    document.getElementById("progreso-pct").textContent = pct === 100 ? "¡Completo!" : pct + "%";
    document.getElementById("progreso-relleno").style.width = pct + "%";
    caja.classList.toggle("completo", pct === 100);
  }

  function conectarEventos(sec, modulos) {
    main.querySelectorAll(".modulo").forEach((li) => {
      const i = Number(li.dataset.i);
      const mod = modulos[i];
      const boton = li.querySelector(".modulo__boton");
      const panel = li.querySelector(".modulo__panel");
      const check = li.querySelector("input[type=checkbox]");

      boton.addEventListener("click", () => {
        const abrir = boton.getAttribute("aria-expanded") !== "true";
        boton.setAttribute("aria-expanded", String(abrir));
        li.classList.toggle("abierto", abrir);
        if (abrir) {
          // El iframe se crea recién al abrir, así la página carga rápido.
          panel.innerHTML = panelHTML(mod);
          conectarPartes(panel, mod);
          panel.hidden = false;
        } else {
          panel.hidden = true;
          panel.innerHTML = ""; // corta la reproducción al cerrar
        }
      });

      check.addEventListener("change", () => {
        const progreso = leerProgreso(sec.id);
        const clave = claveModulo(mod, i);
        if (check.checked) progreso[clave] = true;
        else delete progreso[clave];
        guardarProgreso(sec.id, progreso);
        li.classList.toggle("visto", check.checked);
        li.querySelector(".modulo__num").innerHTML = check.checked ? ICONO.check : i + 1;
        actualizarProgreso(sec, modulos);
        renderNav(sec);
      });
    });
  }

  function render() {
    const sec = seccionActual();
    if (!sec.agendasCalendly) clearInterval(refrescoAgendas);
    renderNav(sec);
    const navInicio = document.getElementById("nav-inicio");
    if (sec.esInicio) navInicio.setAttribute("aria-current", "page");
    else navInicio.removeAttribute("aria-current");
    if (sec.esInicio) renderInicio();
    else renderSeccion(sec);
    if (irAlCargar !== null) { const r = irAlCargar; irAlCargar = null; setTimeout(() => irA(r), 50); }
  }

  /* ---------- Inicio ---------- */
  document.querySelectorAll("[data-marca]").forEach((el) => (el.textContent = datos.sitio?.marca || ""));
  document.getElementById("nav-inicio").insertAdjacentHTML("afterbegin", ICONO.casa);
  document.getElementById("nav-inicio").addEventListener("click", () => cerrarMenu());
  document.getElementById("pie-texto").textContent =
    (datos.sitio?.titulo || "Centro de Closers") + (datos.sitio?.marca ? " · " + datos.sitio.marca : "");
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  render();
})();
