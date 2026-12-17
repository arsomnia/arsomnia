import type { Dict } from './en';

export const es = {
  nav: {
    about: 'Sobre mí',
    services: 'Servicios',
    artists: 'Artistas',
    book: 'Hablemos',
    work: 'Proyectos',
    menu: 'Menú',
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
        'Estudio independiente en Toulouse. Webs para espacios, eventos y artistas: escribo los textos, hago las fotos y construyo la web. En francés, inglés y español.',
    },
    hero: {
      eyebrow: 'Estudio independiente · Toulouse',
      title: 'Del cuaderno a la *pantalla*.',
      subtitle: 'Webs a la altura de lo que haces, para espacios, eventos y artistas. Escribo los textos, hago las fotos y construyo la web. Tú le dedicas dos horas.',
      cta_primary: 'Hablemos',
      cta_secondary: 'Ver proyectos',
    },
    proof: {
      title: 'Confían en arsomnia',
    },
    who: {
      title: 'Para quienes venden una experiencia',
      restaurants: { title: 'Restaurantes y hostelería', text: 'Una web tan cálida como tu comedor. Carta, reservas y tu sitio en Google.' },
      events: { title: 'Eventos y cultura', text: 'Páginas de eventos, noticias y contenido en varios idiomas, que publico por ti cuando lo necesitas.' },
      outdoor: { title: 'Aire libre y experiencias', text: 'Actividades, precios y reservas online, en los idiomas de tus visitantes.' },
      artists: { title: 'Artistas y galerías', text: 'Portfolios, archivos y salas de visionado privadas, a la altura de la obra.', link: 'Hablemos de tu obra' },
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
      cta: 'Hablar de esta oferta', // DRAFT
      timeline: 'Plazo:',
      vat: 'Sin IVA: el precio indicado es el precio final.',
      recommended: 'Recomendada',
      included: 'Cada oferta incluye una ronda de cambios y arreglos durante 30 días tras el lanzamiento. Pago: 50 % al empezar, 50 % en el lanzamiento.',
      after: 'Después del lanzamiento: cambios a demanda, a precio fijo por tarea, acordado antes de empezar. Sin suscripción.',
    },
    how: {
      title: 'Cómo funciona',
      s1: { title: 'Una llamada gratuita de 30 minutos.', text: 'Me hablas de tu espacio o de tu proyecto. Te digo qué haría y cuánto costaría, más o menos.' },
      s2: { title: 'Un presupuesto cerrado en 48 horas.', text: 'Alcance, precio y plazos, por escrito.' },
      s3: { title: 'Una hora de entrevista.', text: 'Yo hago las preguntas y escribo tus textos a partir de tus respuestas. Si hace falta, media jornada de fotos.' },
      s4: { title: 'Diseño y desarrollo en 2 semanas.', text: 'Ves el avance en un enlace real y me das tu opinión una sola vez.' },
      s5: { title: 'Lanzamiento.', text: 'Los arreglos están incluidos durante 30 días. Después, cambios a demanda, a precio fijo. Sin suscripción.' },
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
      b_under_900: 'Menos de 900 €',
      b_900_1500: '900 – 1500 €',
      b_1500_2500: '1500 – 2500 €',
      b_over_2500: 'Más de 2500 €',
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
