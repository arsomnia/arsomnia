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
    book: 'Reservar una llamada',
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
  home: {
    meta: {
      title: 'Webs con alma',
      description:
        'Orlando, diseñador y desarrollador en Toulouse. Webs para restaurantes, eventos, actividades al aire libre y artistas. Desde {price}, online en 2 a 4 semanas.',
    },
    hero: {
      title: 'Lo que haces tiene *alma*. Tu web también debería tenerla.',
      subtitle:
        'Soy Orlando, diseñador y desarrollador en Toulouse. Creo webs para restaurantes, eventos, actividades al aire libre y artistas: webs que transmiten tu ambiente y atraen reservas.',
      cta_primary: 'Reserva una llamada gratis de 30 min',
      cta_secondary: 'Ver los proyectos',
      facts: 'Webs desde {price} · Online en 2 a 4 semanas · Français, English, español',
    },
  },
} satisfies Dict;
