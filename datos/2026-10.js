// Octubre 2026
// Pauta: MCP de Meta Ads, cuenta Freepi Inc 670314029809332, solo campañas "SEAL" (sacado el 2026-11-03).
// Redes y contactos: reporte de Javier (Meta Business Suite + TikTok Studio, 1–31 oct).
// Top 5 y portadas: Metricool (brandId 5690979); portada de TikTok del perfil público.
// Sin Google Ads: no hubo campaña activa en octubre.
// Sin métricas de TikTok de 28 días (espectadores) para no mezclarlas con el mes calendario.
REPORTE.agregar({
  id: "2026-10",
  nombre: "Octubre 2026",
  corto: "Oct",
  borrador: true,

  conclusion: "El mes del crecimiento: 223 seguidores nuevos contra 66 en septiembre, e Instagram casi triplicó su alcance con el contenido de internados en Inglaterra. Facebook bajó en vistas porque septiembre tuvo un pico irrepetible de un solo día, pero la campaña de registros sostuvo los leads en 99.",
  kpis: ["comunidad.nuevos", "redes.instagram.alcance", "pauta.leads", "redes.facebook.espectadores"],
  comunidad: [["16", "Videos publicados en TikTok"], ["354", "Me gusta en TikTok", 6.3]],

  pauta: {
    campanas: [
      { nombre: "Registros · sesión de internados", tipo: "captacion", inversion: 1681.71, resultado: 99, alcance: 20879, img: "assets/img/2026-10-anuncio-registros.jpg" },
      { nombre: "Maestría en Dublín", tipo: "crecimiento", inversion: 323.21, resultado: 2709, unidad: "interacciones", alcance: 4598, img: "assets/img/2026-10-anuncio-maestria-dublin.jpg" }
    ],
    totales: { impresiones: 40298, clics: 691, interacciones: 10964, reproducciones: 2560 },
    estrella: {
      nombre: "Invitación a la sesión de internados",
      img: "assets/img/2026-10-anuncio-registros.jpg", boton: "Registrarte",
      titulo: "Sesión gratis: internado en Inglaterra",
      copy: "¿Tu hijo tiene entre 12 y 18 años y alguna vez pensaste en que estudie en Inglaterra? El martes 10 de noviembre te explicamos cómo funciona un internado inglés, cuánto cuesta y cómo se entra.",
      texto: "Un solo anuncio trajo 93 de los 99 leads del mes.",
      leads: 93, alcance: 19281, clics: 413
    },
    siguiente_paso: "Un solo anuncio concentró casi todos los leads. Preparar una segunda versión del video para que no se desgaste y sostener el ritmo de registros rumbo a la sesión del 10 de noviembre."
  },

  contactos: {
    facebook:  { organicos: 1, pagados: 92, nuevos: 93 },
    instagram: { organicos: 2, pagados: 4, nuevos: 6 },
    texto: "99 contactos, apenas cinco menos que septiembre. Casi todos llegaron a partir del 22 de octubre, cuando arrancó la campaña de registros para la sesión de internados en Inglaterra. Todos son personas que escribían por primera vez.",
    siguiente_paso: "Los contactos orgánicos bajaron de 10 a 3. Darle más presencia a las palabras clave para comentar (BOARDING, CITA, UK) y responderlas por mensaje directo el mismo día."
  },

  top_nota: "Contenido propio publicado en octubre, ordenado por visualizaciones.",
  top: [
    { red: "facebook", titulo: "Reel: hay citas de visa americana para noviembre", fecha: "28 oct", stats: "5,763 vistas · 43 interacciones", url: "https://www.facebook.com/reel/1069893589434860/", img: "assets/img/2026-10-top-fb-citas-visa.jpg" },
    { red: "facebook", titulo: "Reel: renovar la visa de un menor ahora pide entrevista", fecha: "15 oct", stats: "4,910 vistas · 25 interacciones", url: "https://www.facebook.com/reel/2427719214635889/", img: "assets/img/2026-10-top-fb-renovar-menores.jpg" },
    { red: "instagram", titulo: "Reel: cuántos alumnos latinos hay en el internado de York", fecha: "21 oct", stats: "3,135 vistas · 116 interacciones", url: "https://www.instagram.com/reel/DexVIEDCb_y/", img: "assets/img/2026-10-top-ig-alumnos-york.jpg" },
    { red: "instagram", titulo: "Reel: half terms y exeat weekend en los internados", fecha: "17 oct", stats: "2,835 vistas · 81 interacciones", url: "https://www.instagram.com/reel/DelAXK9jlYu/", img: "assets/img/2026-10-top-ig-half-terms.jpg" },
    { red: "facebook", titulo: "Reel: cuántos cambios permite el sistema de citas", fecha: "24 oct", stats: "2,710 vistas · 14 interacciones", url: "https://www.facebook.com/reel/1049475878110018/", img: "assets/img/2026-10-top-fb-cambios-cita.jpg" }
  ],

  redes: {
    facebook: {
      visualizaciones: 59800,
      espectadores: 35300,
      interacciones: 488,
      clics_enlace: 589,
      visitas_perfil: 932,
      seguidores_nuevos: 139,
      reparto: { titulo: "Contactos del mes", partes: [["Pagados", 98.9, "92"], ["Orgánicos", 1.1, "1"]] },
      ganador: {
        img: "assets/img/2026-10-top-fb-citas-visa.jpg", url: "https://www.facebook.com/reel/1069893589434860/",
        texto: "Reel “Hay citas de visa americana para noviembre”, 28 de octubre. El contenido de visa sigue siendo el motor de vistas en Facebook.",
        stats: [["5,763", "Vistas"], ["43", "Interacciones"]]
      },
      siguiente_paso: "Las vistas bajaron contra un septiembre con un pico de un solo día, pero las interacciones y los seguidores subieron. Sostener uno o dos reels de visa por semana, que son los que mueven Facebook."
    },
    instagram: {
      alcance: 16300,
      visualizaciones: 27900,
      interacciones: 966,
      clics_enlace: 116,
      visitas_perfil: 248,
      seguidores_nuevos: 84,
      ganador: {
        img: "assets/img/2026-10-top-ig-alumnos-york.jpg", url: "https://www.instagram.com/reel/DexVIEDCb_y/",
        texto: "Reel sobre cuántos alumnos latinos hay en el internado de York, 21 de octubre. El de la sesión informativa del 22 fue el más compartido del mes, con 19 veces compartido.",
        stats: [["3,135", "Vistas"], ["116", "Interacciones"], ["8", "Compartidos"]]
      },
      siguiente_paso: "El mejor mes de Instagram: el alcance casi se triplicó y las interacciones subieron 235%. Los reels de internados con dato concreto son los que rinden; seguir esa línea y reforzarla con el día a día del colegio."
    },
    tiktok: {
      visualizaciones: 9600,
      me_gusta: 354,
      comentarios: 9,
      compartidos: 9,
      visitas_perfil: 48,
      reparto: { titulo: "¿De dónde vienen las visualizaciones?", partes: [["Para ti", 65.8, "65.8%"], ["Búsqueda", 30.9, "30.9%"], ["Perfil", 3.1, "3.1%"]] },
      ganador: {
        img: "assets/img/2026-10-tt-host-family-dublin.jpg", url: "https://www.tiktok.com/@seal.internacional/video/7695182189339643154",
        texto: "“Para vivir con una host family en Dublín necesitas 18 años”, 10 de octubre. Los videos de dato práctico siguen siendo los que más gustan.",
        stats: [["941", "Vistas"], ["52", "Me gusta"]]
      },
      siguiente_paso: "Las vistas se mantuvieron con los mismos 16 videos y los comentarios se multiplicaron. La audiencia de los últimos 28 días creció 37.9%, así que falta convertir esas vistas en visitas al perfil: cerrar cada video invitando a seguir la cuenta."
    }
  }
});
