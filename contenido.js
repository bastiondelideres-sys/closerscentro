/* =============================================================
   CONTENIDO DEL CENTRO DE CLOSERS
   -------------------------------------------------------------
   Este es el ÚNICO archivo que necesitás editar.
   - Pegá los links de video tal cual los copiás (YouTube, Loom,
     Vimeo o Google Drive). La página los convierte sola.
   - Un módulo con UN video:     video: "link"
     Un módulo con VARIOS videos: videos: ["link 1", "link 2"]
     (se muestran como "Parte 1 de 2", "Parte 2 de 2"...)
     A cada parte le podés poner nombre (también sirve para el buscador):
     videos: [{ titulo: "Nombre de la parte", link: "link 1" }, "link 2"]
   - palabras: ["objeciones", "precio"] (opcional) ayuda a que el
     buscador encuentre un módulo con otras palabras.
   - Si un módulo todavía no tiene video, dejá  video: ""
     y se va a mostrar "Próximamente".
   - Una sección vacía muestra "Pronto vas a encontrar contenido acá".
   - Cuidado con las comas: cada bloque { ... } va separado por coma.
   ============================================================= */

window.CONTENIDO = {
  sitio: {
    titulo: "Centro de Closers",
    marca: "Instituto NAVE"
  },

  // PÁGINA DE INICIO (lo primero que ven, con el buscador)
  inicio: {
    titulo: "Centro de Closers",
    bajada: "Buscá lo que necesites o entrá a una sección para seguir aprendiendo.",
    tituloSecciones: "Secciones"
  },

  secciones: [
    {
      id: "ranking",
      nombre: "Ranking",
      icono: "trofeo",
      destacada: true,   // se ve en dorado en el menú
      titulo: "Ranking",
      resumen: "Llamadas, ventas y % de cierre de cada closer.",
      bajada: "Cómo viene cada closer: llamadas tomadas, ventas cerradas y % de cierre.",
      // Para actualizar: cambiá los números de cada closer. El % de cierre y el orden se calculan solos.
      rankingClosers: {
        // Subsección "Premio Equipo 85K". Los premios se muestran bloqueados ("???").
        // Para revelarlos, poné los textos en premios: ["…", "…"]. No los escribas antes: el código se puede ver.
        premio: { titulo: "Premio Equipo 85K", subtitulo: "Se revelan muy pronto 👀", cantidad: 2, premios: [] },
        periodo: "",        // ej: "Noviembre 2026"
        actualizado: "",    // ej: "30/10/2026"
        closers: [
          { nombre: "Morena Cordoba",   llamadas: 0, ventas: 3 },
          { nombre: "Carola Ramirez",   llamadas: 0, ventas: 1 },
          { nombre: "Thomas Sotelo",    llamadas: 0, ventas: 1 },
          { nombre: "Ivan Primo",       llamadas: 0, ventas: 2 },
          { nombre: "Valentina Seguel", llamadas: 0, ventas: 1 }
        ]
      }
    }

    ,{
      id: "mis-agendas",
      nombre: "Mis agendas",
      icono: "agendaCheck",
      titulo: "Mis agendas",
      resumen: "Tus llamadas agendadas en Calendly, listas para contactar.",
      bajada: "Acá aparecen los leads que agendaron con vos. Escribiles por WhatsApp con un toque.",
      agendasCalendly: {
        // Mensaje que se arma al tocar "WhatsApp". Podés usar:
        // {primerNombre} {nombre} {hora} {fecha} (ej: "viernes 30 de octubre") {dia} ("hoy", "mañana"…) {closer}
        mensaje: "Holaa {primerNombre}, un gusto de mi parte, mi nombre es {closer}, parte del equipo de Jere Brizuela, el Instituto NAVE. " +
          "Te escribo para confirmar la llamada que agendaste para el {fecha} a las {hora}. " +
          "Te llamaré por WhatsApp en breve para poder confirmar algunos detalles de la agenda.",
        // Si algún teléfono llega sin código de país, se le agrega este (ej: "549" para Argentina). Vacío = no agrega nada.
        prefijoPais: "54",
        // Horario laboral: el tiempo de contacto se cuenta SOLO dentro de este horario.
        // dias: 0=domingo, 1=lunes ... 6=sábado · desde/hasta: horas (24 h) · utc: zona horaria (-3 = Argentina)
        // objetivoMin: minutos para considerar un contacto "a tiempo"
        horario: { dias: [1, 2, 3, 4, 5, 6], desde: 9, hasta: 21, utc: -3, objetivoMin: 15 },
        // Setters: el código es el utm_source de su link de Calendly (Centro de Asesores → links de agenda).
        // Se usa en "Agendas por día" para ver quién agenda más y quién menos.
        setters: [
          { codigo: "AS", nombre: "Agustin Sandrini", equipo: "WASABI" },
          { codigo: "PL", nombre: "Pedro Leiva", equipo: "WASABI" },
          { codigo: "IQ", nombre: "Iara Quintupuray", equipo: "WASABI" },
          { codigo: "FO", nombre: "Facundo Ojeda", equipo: "WASABI" },
          { codigo: "EC", nombre: "Ezequiel Coria", equipo: "INCREIBLES" },
          { codigo: "AL", nombre: "Alejandro Ledesma", equipo: "INCREIBLES" },
          { codigo: "JV", nombre: "Joaquin Vignolo", equipo: "INCREIBLES" },
          { codigo: "JA", nombre: "Juanse Alvarez", equipo: "INCREIBLES" },
          { codigo: "GL", nombre: "Gabo Leguizamon", equipo: "LUMEN" },
          { codigo: "CT", nombre: "Candida Tapia", equipo: "LUMEN" },
          { codigo: "CB", nombre: "Camila Berardi", equipo: "LUMEN" },
          { codigo: "AG", nombre: "Agostina Gon", equipo: "LUMEN" },
          { codigo: "JB", nombre: "Jimena Bruhn", equipo: "GOATS" },
          { codigo: "GB", nombre: "Gonzalo Baigorri", equipo: "GOATS" },
          { codigo: "FR", nombre: "Fabiola Rasguido", equipo: "GOATS" },
          { codigo: "KM1", nombre: "Karen Martínez", equipo: "GOATS" },
          { codigo: "YB", nombre: "Yhabri Borquez", equipo: "ELITE ALFA" },
          { codigo: "JU", nombre: "Jimena Undiner", equipo: "ELITE ALFA" },
          { codigo: "SB", nombre: "Solange Busto", equipo: "ELITE ALFA" },
          { codigo: "FA", nombre: "Facundo Abraham", equipo: "ELITE ALFA" },
          { codigo: "KM2", nombre: "Fabiana Karen Martínez", equipo: "ELITE ALFA" },
          { codigo: "AB", nombre: "Alejandra Bonetto", equipo: "BOSS LADIES" },
          { codigo: "CG", nombre: "Camila Giusta", equipo: "BOSS LADIES" },
          { codigo: "PE", nombre: "Paola Espindola", equipo: "BOSS LADIES" },
          { codigo: "SF", nombre: "Sofia Farruggio", equipo: "BOSS LADIES" },
          { codigo: "KM3", nombre: "Karen Estefani Martínez", equipo: "BOSS LADIES" },
          { codigo: "CR", nombre: "Carola Ramirez", equipo: "" }
        ]
      }
    }

    ,{
      id: "precall",
      nombre: "Pre Call",
      icono: "etapas",
      titulo: "Pre Call",
      resumen: "Todo lo que pasa antes de la llamada.",
      bajada: "Los pasos antes de la llamada, en orden.",
      tituloModulos: "Pasos",
      // Cada paso funciona como un módulo: video, descripción y "Ya lo vi".
      // En vez de video puede llevar documento: "link de Google Docs" (se ve adentro del paso).
      modulos: [
        { titulo: "Call Confirmed", descripcion: "", duracion: "",
          video: "https://drive.google.com/file/d/1TQHaajEHUH6sSOh0y7PqGA1COe_fwb2Y/view?usp=sharing",
          tituloDocumento: "el guion",
          documento: "https://docs.google.com/document/d/1ZIqWc8yXsmtrAqrPrZv7AlgkCwrFh_rFJ8Awwpa2ovo/edit?usp=sharing",
          // Subsecciones dentro del paso. Cuando tengas el video, pegalo en  video: "link"
          subsecciones: [
            { titulo: "Roleplay", video: "https://drive.google.com/file/d/1BmR7q5mh4r0MYRFkO4m5XRQYVlIJjpWc/view?usp=sharing" },
            { titulo: "Análisis", video: "https://drive.google.com/file/d/1xC3_Lp8xfzJ8yeW1Q9X-pU_hqZmEx8bA/view?usp=drive_link" }
          ],
          palabras: ["roleplay", "analisis", "practica"] },
        { titulo: "VSL chat + Recordatorios", descripcion: "", duracion: "", video: "",
          enlaces: [{ titulo: "Antes de tu llamada", descripcion: "Página con el VSL para enviarle al lead antes de la llamada.", link: "https://taller-gratuito.instituto-nave.com/antes-de-tu-llamada/" }] }
      ]
    }

    ,{
      id: "call",
      nombre: "Call / Llamada",
      icono: "telefono",
      titulo: "Call / Llamada",
      resumen: "Cómo llevar adelante la llamada.",
      bajada: "Todo lo que necesitás para la llamada con el cliente.",
      tituloModulos: "Pasos",
      // Cada paso funciona como un módulo: video, descripción y "Ya lo vi".
      modulos: [
        { titulo: "Proceso de ventas", descripcion: "", duracion: "", tituloDocumento: "la estructura de closing", documentoArriba: true,
          documento: "https://docs.google.com/document/d/1o11CGLMI7_9UxPIj5qoEn5W5nwJ1hL2W7N3Ruvd2Eqk/edit?usp=sharing",
          // Grupos: cada uno se despliega y muestra lo que tiene adentro (pueden ir grupos dentro de grupos).
          // Para sumar un video:  { titulo: "Nombre", video: "link" }
          subsecciones: [
            { titulo: "Descubrimiento", items: [
              { titulo: "Teoría", video: "https://drive.google.com/file/d/14_lk74BkQoqkuARzcQ2QkobZjn3aiNwm/view?usp=sharing" },
              { titulo: "Análisis", items: [
                { titulo: "Análisis Morena", video: "https://drive.google.com/file/d/1rCOj77WdETGe_W026vBDEV_OUyHkBKzW/view?usp=drive_link" },
                { titulo: "Análisis Thomas", video: "https://drive.google.com/file/d/1KgE3mGXw48U7rabXxYOdIYrqv0pcOxIn/view?usp=sharing" },
                { titulo: "Análisis Carola", video: "https://drive.google.com/file/d/1cpVNzJpsXyddCInffnSUIWxIzyAtQU-V/view?usp=sharing" },
                { titulo: "Análisis Valentina", video: "https://drive.google.com/file/d/1mBJ_akJ4BR16UhUEgltbxukJOAEPz4M3/view?usp=sharing" },
                { titulo: "Llamada Lucho", video: "https://drive.google.com/file/d/16HWnzQVvbETCgrUc1ee0d6cIRfork4BC/view?usp=sharing" },
                { titulo: "Llamada Lucho 2", video: "https://drive.google.com/file/d/1xlAX8q6cyBDNeXgqBGMSVHw2An1Sea7e/view?usp=sharing" }
              ] },
              { titulo: "Roleplay", items: [
                { titulo: "Roleplay Descubrimiento", video: "https://drive.google.com/file/d/1yhDfXnSbUyi9F6VFw6FtG8wPxzDowy_D/view?usp=sharing" },
                { titulo: "Roleplay Descubrimiento 2", video: "https://drive.google.com/file/d/1CFB7GNfrYXiMZSV4a4OjodlG7EStdL0d/view?usp=sharing" }
              ] }
            ] }
          ],
          palabras: ["venta", "descubrimiento", "proceso", "llamada", "guion", "pitch", "teoria", "analisis"] },
        { titulo: "Objeciones", descripcion: "", duracion: "", video: "", palabras: ["objecion", "dudas", "precio", "lo pienso"] },
        { titulo: "Formas de pago", descripcion: "", duracion: "", video: "", palabras: ["pago", "cuotas", "tarjeta", "transferencia", "precio"] }
      ]
    }

    ,{
      id: "postventa",
      nombre: "Post Venta",
      icono: "postventa",
      titulo: "Post Venta",
      resumen: "Qué hacer después de cerrar la venta.",
      bajada: "Todo lo que pasa después de cerrar: seguimiento y acompañamiento del cliente.",
      tituloModulos: "Pasos",
      // Cada paso funciona como un módulo: video, descripción y "Ya lo vi".
      modulos: [
        { titulo: "Cargar Ventas", descripcion: "", duracion: "", video: "https://drive.google.com/file/d/1W3M85Ary5ejr1xhIKNCZ4Tq2H7Lbn8M_/view?usp=drive_link", palabras: ["venta", "registrar", "cargar"] },
        { titulo: "Cargar Registro de Cuotas", descripcion: "", duracion: "", video: "https://drive.google.com/file/d/1pOPfL8YgavCsmF7bvCwVu2BF0iy8MVyJ/view?usp=drive_link", palabras: ["cuotas", "pagos", "registro"] },
        { titulo: "Actualizar Status", descripcion: "", duracion: "", video: "https://drive.google.com/file/d/1DEpWBExratSD8IdGvliuoy9sdg38GzYb/view?usp=drive_link", palabras: ["estado", "status", "actualizar", "crm"] },
        { titulo: "Msj Bienvenida", descripcion: "", duracion: "", video: "", palabras: ["mensaje", "bienvenida", "whatsapp", "msj"] },
        { titulo: "Accesos", descripcion: "", duracion: "", video: "https://drive.google.com/file/d/1RojxNI18TNMAIOZjL9MLqeeLJHgDYmHF/view?usp=drive_link", palabras: ["acceso", "usuario", "plataforma", "contraseña"] }
      ]
    }

    ,{
      id: "buscar-lead",
      nombre: "¿De quién es el lead?",
      icono: "persona",
      titulo: "¿De quién es este lead?",
      resumen: "Cargá un teléfono y mirá a qué asesor pertenece.",
      bajada: "Buscá en las bases de todos los asesores con el número de teléfono.",
      // Las bases se cargan con herramientas/importar-bases.js (quedan en el Centro de Closers).
      buscadorLeads: { api: "/api/lead" }
    }

  ]
};
