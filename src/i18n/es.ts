import type { Dict } from './en';

// Temporary Spanish version of the old home copy. Phase 2 replaces it.
export const es = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    contact: 'Contacto',
    services: 'Servicios',
    artists: 'Artistas',
    book: 'Hablemos',
    work: 'Proyectos',
    menu: 'Menú',
  },
  hero: {
    title: "Las buenas ideas se quedan en las libretas.<br><span class='hero-title-accent'>Yo las construyo.</span>",
    subtitle:
      'Diseño y construyo <strong>portfolios, webs y aplicaciones web</strong> para artistas y negocios creativos, para que tu idea sea algo que la gente pueda ver, abrir y compartir.',
    cta_primary: 'Ver mi trabajo',
    cta_secondary: 'Hablemos de tu idea',
  },
  about: {
    headline: 'Hola, soy Orlando',
    subtitle: 'Desde hace tres años creo webs y aplicaciones web creativas.',
    intro:
      'Trabajo entre dos mundos: me encargo de la parte técnica y me importa cómo se ve y cómo se siente todo. No tienes que explicar tu idea a un desarrollador y luego a un diseñador. La explicas una vez, a mí.',
    how_i_work_title: 'Cómo trabajo',
    how_1_title: 'Simple.',
    how_1_text: 'Planes claros, novedades con palabras sencillas, sin jerga.',
    how_2_title: 'Rápido.',
    how_2_text: 'Ciclos cortos: ves cómo tu idea toma forma en días, no solo al final.',
    how_3_title: 'Creativo.',
    how_3_text: 'Aporto ideas, no me limito a seguir un encargo.',
    what_i_build_title: 'Lo que puedo construir para ti:',
    what_i_build_1: 'Portfolios que se parecen a tu trabajo, para artistas, fotógrafos, intérpretes y empresas',
    what_i_build_2: 'Tu idea hecha digital: aplicaciones, experiencias interactivas, un hogar para tu proyecto',
    what_i_build_3: 'Cuidado de tu web: actualizaciones y arreglos, sin contratos largos',
    what_i_build_4: 'Pequeñas automatizaciones que conectan las herramientas que ya usas',
    meta: 'English · Français · Español • Toulouse / en remoto • Proyectos freelance',
    transition_banner: 'Sencillez • <em>Rapidez</em> • Creatividad',
  },
  projects: {
    title: 'Ideas que han cobrado vida',
    subtitle: 'No me creas a mí: ábrelas y échales un vistazo.',
    filter_apps: 'Aplicaciones',
    filter_websites: 'Webs',
    nectario: { name: 'El nectario', category: 'Blog de escritura' },
    hopper: { name: 'Buscando a Hopper', category: 'Portfolio de fotografía' },
    vagari: { name: 'Vagari', category: 'Experiencia inmersiva' },
  },
  contact: {
    title: 'Cuéntame tu idea',
    subtitle: 'Una idea a medias está bien. Escribe unas líneas o pide una llamada gratuita de 30 minutos.',
    form: {
      name: 'Nombre',
      name_placeholder: 'Tu nombre',
      email: 'Email',
      email_placeholder: 'tu@email.com',
      profile_type: 'Eres...',
      profile_type_placeholder: 'Elige una opción',
      profile_type_artist: 'Artista / Creativo',
      profile_type_small_business: 'Pequeño negocio',
      profile_type_company: 'Empresa / Startup',
      profile_type_recruiter: 'Reclutador / RR. HH.',
      profile_type_other: 'Otro',
      message: 'Mensaje',
      message_placeholder: '¿Cuál es tu idea? ¿Algún plazo?',
      submit: 'Enviar mi idea',
      trust_message:
        'Respuesta en 24 h • Abierto también a trabajos de desarrollo web front-end, en remoto, a tiempo parcial o por proyecto: CV a petición',
    },
  },
  meta: {
    title: 'Orlando — Webs, portfolios y aplicaciones para artistas y negocios creativos | arsomnia',
    description:
      'Diseño y construyo portfolios, webs y aplicaciones web para artistas, intérpretes y pequeños negocios creativos. Toulouse / en remoto. Francés, inglés, español.',
  },
  a11y: {
    skip: 'Ir al contenido',
    nav: 'Navegación principal',
    lang: 'Idioma',
    close: 'Cerrar el menú',
  },
  footer: {
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    siret: 'SIRET',
  },
  project: {
    client: 'Cliente',
    studio: 'Proyecto del estudio',
    visit: 'Visitar la web',
  },
  home: {
    meta: {
      title: 'Del cuaderno a la pantalla',
      description:
        'Estudio independiente en Toulouse. Webs, herramientas, juegos y experiencias interactivas para espacios, eventos y artistas. En francés, inglés y español.',
    },
    hero: {
      eyebrow: 'Estudio independiente · Toulouse',
      title: 'Del cuaderno a la *pantalla*.',
      subtitle: 'Webs, herramientas, juegos y experiencias interactivas para espacios, eventos y artistas.',
      cta_primary: 'Hablemos',
      cta_secondary: 'Ver proyectos',
    },
    proof: {
      title: 'Confían en arsomnia',
    },
    who: {
      title: 'Para quienes venden una experiencia',
      restaurants: { title: 'Restaurantes y hostelería', text: 'Una web tan cálida como tu comedor. Carta, reservas y tu sitio en Google.' },
      events: { title: 'Eventos y cultura', text: 'Páginas de eventos, noticias y contenido en varios idiomas, que publico por ti cada mes.' },
      outdoor: { title: 'Aire libre y experiencias', text: 'Actividades, precios y reservas online, en los idiomas de tus visitantes.' },
      artists: { title: 'Artistas y galerías', text: 'Portfolios, archivos y salas de visionado privadas, a la altura de la obra.', link: 'Para artistas' },
      // DRAFT (not in the brief): carries the "tools, games" positioning of the hero.
      custom: 'Y cuando una idea no cabe en ninguna plantilla: herramientas, juegos en el navegador y experiencias interactivas.',
      custom_link: 'Proyectos a medida',
    },
    work: {
      title: 'Proyectos recientes',
      intro: 'No me creas sin más: ábrelos y echa un vistazo.',
      all: 'Todos los proyectos',
    },
    offers: {
      title: 'Ofertas claras, precios claros',
      line: 'Cada proyecto empieza con un presupuesto cerrado. Sin sorpresas por horas.',
      all: 'Todas las ofertas, también para artistas',
      cta: 'Hablar de esta oferta', // DRAFT
      timeline: 'Plazo:',
      vat: 'Precios sin IVA.',
    },
    how: {
      title: 'Cómo funciona',
      s1: { title: 'Una llamada gratuita de 30 minutos.', text: 'Me hablas de tu espacio o de tu proyecto. Te digo qué construiría y cuánto costaría, más o menos.' },
      s2: { title: 'Un presupuesto cerrado en 48 horas.', text: 'Alcance, precio y plazos, por escrito.' },
      s3: { title: 'Diseño y desarrollo, de 2 a 4 semanas.', text: 'Ves el avance cada semana, en un enlace real.' },
      s4: { title: 'Lanzamiento y mantenimiento.', text: 'Sigo a mano para actualizaciones, contenidos y arreglos.' },
    },
    testimonials: {
      title: 'Lo que dicen mis clientes', // DRAFT
    },
    about: {
      title: 'Hola, soy Orlando.',
      // DRAFT first sentence: the brief says "I build websites"; widened to the new positioning.
      text: 'Escribo, hago fotos y creo webs, herramientas y juegos. arsomnia viene de ars, arte, e insomnia: las ideas que no te dejan dormir. Me explicas tu proyecto una sola vez, a una sola persona, en francés, inglés o español.',
      more: 'Más sobre mí',
      toggle: 'Ver la foto',
      photo_alt: 'Orlando, retrato',
    },
    faq: {
      title: 'Preguntas frecuentes',
    },
    contact: {
      title: 'Cuéntame tu proyecto',
      intro: 'Una idea a medias está bien. Respondo en menos de 24 horas.',
      name: 'Nombre',
      email: 'Email',
      type: 'Tipo de proyecto',
      choose: 'Elige…',
      t_restaurant: 'Restaurante / hostelería',
      t_event: 'Evento / cultura',
      t_outdoor: 'Aire libre / turismo',
      t_artist: 'Artista / galería',
      t_other: 'Otro',
      budget: 'Presupuesto',
      b_under: 'Menos de 1500 €',
      b_low: '1500 – 3000 €',
      b_mid: '3000 – 6000 €',
      b_over: 'Más de 6000 €',
      b_unsure: 'Aún no lo sé',
      when: '¿Para cuándo?',
      optional: 'opcional',
      when_ph: 'p. ej. antes del verano',
      message: 'Mensaje',
      message_ph: 'Tu espacio, tu idea, una web que te guste…',
      submit: 'Enviar mi proyecto',
      call: '¿Prefieres hablar? Reserva una llamada de 30 min',
    },
  },
} satisfies Dict;
