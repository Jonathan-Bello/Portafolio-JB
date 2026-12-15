const es = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    blog: "Blog",
    about: "Sobre mi",
    contact: "Contacto",
    cta: "Escríbeme",
  },
  footer: {
    title: "¿Construimos algo claro, útil y bien hecho?",
    btn: "Hablemos",
    privacy: "Aviso de privacidad",
  },
  home: {
    banner: {
      title: `Hola, soy
                <span class="text-primary-700 dark:text-neutral-100 font-semibold">Jonathan Bello</span>`,
      title2: "Fullstack Developer",
      subtitle:
        "Desarrollo experiencias web modernas combinando frontend, educación, gestión técnica e inteligencia artificial aplicada.",
      button: "Ver proyectos",
    },
    hero: {
      roles: ["Docente", "Mentor de proyectos", "Desarrollador de software"],
      location: "Puebla, México",
      line1: "Tú pon la idea,",
      line2: "yo te ayudo a llevarla",
      accent: "lejos.",
      subtitle:
        "Doy clase de graficación y realidad virtual, asesoro equipos de concursos y construyo sitios, videojuegos y herramientas con IA.",
      primary: "Ver proyectos",
      secondary: "Hablemos",
      scroll: "Sigue la ruta",
    },
    stops: {
      title: "Elige tu parada",
      subtitle: "Un mapa para llegar más lejos con tu idea.",
      dev: {
        title: "Desarrollo de software",
        description:
          "Sitios y productos web con Astro, Tailwind y React. Dirigí el área de desarrollo de un estudio web y construí más de 25 sitios para clientes.",
      },
      teaching: {
        title: "Docencia",
        description:
          "Graficación, realidad virtual con Unreal y estructura de datos en una academia de animación.",
      },
      mentoring: {
        title: "Mentoría de proyectos",
        description:
          "Asesoro 4 equipos de InnovaTecNM. Llevé cinco proyectos a etapas nacionales y gané un 2.º lugar nacional en ENEIT 2019.",
      },
      courses: {
        title: "Cursos y talleres",
        description:
          "Imparto «Astro desde cero» y un taller de portafolio web con Astro en EDteam.",
      },
      games: {
        title: "Videojuegos",
        description:
          "Prototipos educativos como Citadel of the Solar Souls, mi tesis, y juegos con Unity, Unreal y Godot.",
        btn: "Ver juegos",
      },
      projects: {
        title: "Proyectos",
        description: "Sitios, plataformas educativas y experimentos con IA que construyo y asesoro.",
        btn: "Explorar",
      },
      blog: {
        title: "Blog",
        description: "Notas sobre desarrollo, educación, IA y videojuegos.",
        btn: "Leer",
      },
    },
    signature: {
      eyebrow: "Mi regla en clase",
      before: "Aquí es donde te tienes que",
      accent: "equivocar.",
      description:
        "Con proyectos propios se aprende más que con órdenes. Equivocarte aquí sale barato, y es la mejor forma de llegar lejos.",
    },
    achievements: {
      title: "Logros desbloqueados",
      subtitle: "Concursos y reconocimientos de mi camino como estudiante y mentor.",
      items: [
        { year: "2018", title: "1.er lugar estatal", place: "Concurso Nacional de Prototipos", tone: "gold" },
        { year: "2019", title: "2.º lugar nacional", place: "ENEIT, Zacatecas", tone: "silver" },
        { year: "2020", title: "Mejor Empresa del Año", place: "JA Puebla", tone: "gold" },
        { year: "2022", title: "Medalla de bronce", place: "Infomatrix México", tone: "bronze" },
        { year: "2022 · 2025", title: "Etapas nacionales", place: "InnovaTecNM, Durango y Pachuca", tone: "red" },
      ],
    },
    hability: {
      title: "Lo que aporto",
      card1: {
        title: "Frontend profesional",
        description:
          "Construyo interfaces rápidas, responsivas y mantenibles con Astro, Tailwind CSS, React y buenas prácticas de SEO técnico. Mi enfoque principal está en crear experiencias web claras, accesibles y alineadas con objetivos reales.",
      },
      card2: {
        title: "Fullstack e integraciones",
        description:
          "Desarrollo soluciones completas cuando el proyecto lo requiere: APIs, formularios, pagos, automatizaciones, despliegues y comunicación entre frontend, backend y servicios externos.",
      },
      card3: {
        title: "Educación, IA y gestión",
        description:
          "Combino docencia, pensamiento científico y liderazgo técnico para diseñar productos educativos, coordinar entregas y aplicar inteligencia artificial como apoyo al aprendizaje y la retroalimentación.",
      },
    },
    experience: {
      title: "Experiencia",
      card0: {
        title: "Instituto Tecnológico Superior de Teziutlán",
        duration: "Docente desde 2026 · Maestría 2024 - 2026",
        role: "Docente en la academia de animación y Maestro en Sistemas Computacionales (IA)",
        funciones: [
          "Imparto estructura de datos, graficación por computadora y realidad virtual con Unreal",
          "Asesoro 4 equipos de InnovaTecNM, entre ellos Pictia, una app de pictogramas para niños con discapacidad verbal",
          "Apoyo a los alumnos de animación en oratoria y en la presentación de sus proyectos",
          "Maestría con especialidad en IA y beca SECIHTI (título en trámite)",
          "Tesis: Citadel of the Solar Souls, un videojuego para aprender CSS con IA. Con 50 estudiantes, su calificación de CSS pasó de 5.84 a 8.12 y la usabilidad llegó a 81.4 en la escala SUS",
        ],
      },
      card1: {
        title: "YGU COMUNICAXION",
        duration: "2022 - 2026",
        role: "Director del área de desarrollo de software",
        funciones: [
          "Empecé como desarrollador y terminé dirigiendo el área, hasta el cierre de la empresa",
          "Más de 25 sitios para emprendimientos, turismo y ONGs",
          "Migré el stack de Gatsby a Astro por mejor SEO, mejores métricas y desarrollo más sencillo",
          "Coordinación del equipo, tiempos de entrega, SEO técnico y rendimiento",
        ],
      },
      card2: {
        title: "EDteam",
        duration: "2024 - Presente",
        role: "Instructor de Astro",
        funciones: [
          "Curso «Astro desde cero» (diciembre 2024)",
          "Taller «Tu primer portafolio web profesional con Astro» (mayo 2025)",
          "Rutas de aprendizaje prácticas para estudiantes de desarrollo web",
        ],
      },
      card3: {
        title: "AppDeux",
        duration: "2025 - Presente",
        role: "Cofundador",
        funciones: [
          "Estudio de software y videojuegos en construcción, junto con dos socios",
          "Primer producto propio: Noche de Ánimas, un juego de cartas basado en las ánimas del folclore mexicano",
        ],
      },
    },
    projects: {
      title: "Proyectos destacados",
      btn: "Ver todos",
    },
    about: {
      title: "Sobre mi",
      bio: [
        { title: "Nombre", description: "Jonathan Alexis Bello López" },
        { title: "Perfil", description: "Docente, mentor de proyectos y desarrollador de software" },
        { title: "Experiencia", description: "Desde 2022 creo software y sitios web; desde 2026 doy clase en una academia de animación" },
        { title: "Formación", description: "Maestro en Sistemas Computacionales con especialidad en IA (título en trámite)" },
        { title: "Especialidad", description: "Astro y desarrollo web, videojuegos (Unity, Unreal, Godot), oratoria y mentoría para concursos" },
        { title: "Valores", description: "Libertad para equivocarse, pensamiento crítico, aprender con proyectos propios y exigir el porqué" },
        { title: "Identidad", description: "Creo que jugar es la forma natural de aprender, por eso mis clases y mis proyectos se parecen a un juego." },
      ],
      titleStack: "Stack principal",
      quoteFallback: "Cargando...",
    },
    testimonials: {
      title: "Lo que dicen mis alumnos",
      subtitle: "Reseñas públicas de mi curso «Astro desde cero» en EDteam.",
      stats: [
        { value: "4.5", label: "de 5 en calificación" },
        { value: "37", label: "calificaciones" },
        { value: "424", label: "estudiantes" },
      ],
      items: [
        { quote: "El curso fue genial. Tenía curiosidad por Astro y ahora me parece una herramienta imprescindible.", name: "Juan G.", date: "noviembre 2025" },
        { quote: "Excelente curso. Da una buena idea de cómo utilizar Astro de manera sencilla, clara y bien explicada.", name: "Carlos H.", date: "agosto 2026" },
        { quote: "Excelente curso para comenzar con el framework.", name: "Sergio G.", date: "julio 2026" },
      ],
      source: "Reseñas de EDteam",
      cta: "Ver el curso",
    },
    aboutStrip: {
      eyebrow: "Quién está detrás",
      title: "Alguien confió en mí sin ponerme peros",
      text: "Hoy hago lo mismo: dejo que mis alumnos prueben, se equivoquen y descubran su vocación con proyectos propios.",
      btn: "Conoce mi historia",
    },
    learn: {
      title: "Aprende conmigo",
      text: "Cursos, talleres y videos para aprender construyendo.",
      items: [
        { title: "Astro desde cero", text: "Mi curso en EDteam: 4.5 de 5 con 424 estudiantes.", cta: "Ver el curso" },
        { title: "Taller de portafolio", text: "Armas tu portafolio profesional con Astro, paso a paso.", cta: "Ver el taller" },
        { title: "Canal de YouTube", text: "Unity, Unreal, Git e IA explicados con proyectos.", cta: "Ir al canal" },
      ],
    },
    community: {
      title: "Estoy armando una comunidad",
      text: "Cuando abra el espacio para alumnos y gente que quiere llevar sus ideas lejos, te aviso. Solo ese correo, sin spam.",
      btn: "Quiero que me avisen",
    },
    techs: {
      title: "Tecnologías",
      titleFrontend: "Principales",
      titleBackend: "Complementarias",
      titleUi: "Diseño y producto",
      titleDevelopmentTools: "IA, educación y herramientas",
    },
  },
  projects: {
    banner: {
      title: "Proyectos",
      description:
        "Juegos, cursos, concursos y sitios web, cada uno con lo que logró.",
    },
    categories: {
      title: "Categorías",
      all: "Todas",
    },
    spotlight: { label: "Proyecto estrella", btn: "Ver proyecto" },
    sort: {
      label: "Ordenar proyectos",
      date: "Fecha",
      az: "A-Z",
    },
    empty: {
      title: "Aún no hay proyectos en esta categoría",
      description: "Explora otra categoría o vuelve a ver todos los proyectos.",
    },
  },
  project: {
    title: "Proyectos",
    comments: {
      paused:
        "Los comentarios están pausados temporalmente mientras se implementa moderación y protección antispam.",
    },
  },
  blog: {
    entry: {
      by: "Por",
      readMin: "min de lectura",
      related: "Sigue leyendo",
      ctaTitle: "¿Tienes una idea?",
      ctaText: "Tú pon la idea, yo te ayudo a llevarla lejos.",
      ctaBtn: "Escríbeme",
      signature: "Aquí es donde te tienes que equivocar.",
    },
    banner: {
      title: "Blog",
      description:
        "Notas personales sobre desarrollo web, educación, inteligencia artificial, videojuegos y las ideas que se quedan dando vueltas.",
    },
    categories: {
      title: "Categorías",
      all: "Todas",
    },
  },
  about: {
    title: "Sobre mi",
    hero: {
      eyebrow: "Sobre mí",
      title: "Alguien confió en mí sin ponerme peros",
      text: "Soy docente, mentor de proyectos y desarrollador de software. Creo que se aprende más con proyectos propios que con órdenes, y que equivocarse a tiempo sale barato.",
    },
    story: {
      title: "Mi historia",
      paragraphs: [
        "Empecé ayudando a mis compañeros en la clase de programación cuando el profesor no estaba, y descubrí que lo mío era explicar. Desde la prepa llevé proyectos a concursos: un primer lugar estatal en 2018 y un segundo lugar nacional en el ENEIT 2019.",
        "Después construí sitios web para clientes reales y llegué a dirigir el área de software de un estudio web. Ahí aprendí a coordinar equipos, cuidar el SEO y migrar un stack completo a Astro.",
        "Hoy doy clase en una academia de animación, asesoro equipos de InnovaTecNM, imparto cursos de Astro en EDteam y sigo construyendo videojuegos. Quiero ser el maestro que alguien necesitó: uno que confía, deja equivocarse y ayuda a llevar las ideas lejos.",
      ],
    },
    timeline: {
      title: "El camino hasta aquí",
      items: [
        { year: "2018", title: "Primer lugar estatal", text: "Mi juego sobre la Independencia gana en Prototipos y entro a Ingeniería en Sistemas." },
        { year: "2019", title: "Segundo lugar nacional", text: "Choosey Way, un juego sobre salud mental, llega al ENEIT en Zacatecas." },
        { year: "2020", title: "Mejor Empresa del Año", text: "ValorArte México gana en JA Puebla." },
        { year: "2022", title: "Primer trabajo en software", text: "Entro a un estudio web y gano bronce en Infomatrix México." },
        { year: "2024", title: "Maestría y primer curso", text: "Empiezo la maestría en IA con beca y publico «Astro desde cero» en EDteam." },
        { year: "2025", title: "Etapa nacional", text: "OftalmoTech llega a la etapa nacional de InnovaTecNM en Pachuca." },
        { year: "2026", title: "Docente de animación", text: "Termino la maestría con Citadel of the Solar Souls y empiezo a dar clase." },
      ],
    },
    work: {
      title: "Cómo trabajo contigo",
      items: [
        { title: "Empiezo escuchando", text: "Antes de explicar, pregunto qué fue lo último que viste o construiste." },
        { title: "Proyectos propios", text: "Aprendes más con una idea tuya que con una orden mía." },
        { title: "IA con criterio", text: "La permito y la enseño a usar. Si la usas, te exijo más, porque puedes hacer más." },
        { title: "Me equivoco contigo", text: "Tengo muletillas y a veces digo «vamos a investigarlo». Así se aprende." },
      ],
    },
    cta: {
      title: "¿Qué idea quieres llevar lejos?",
      btn: "Escríbeme",
    },
  },
  contact: {
    title: "Contacto",
    description:
      "Si tienes una idea, un proyecto o un equipo que quiere llegar más lejos, escríbeme. Elige primero en qué te puedo ayudar.",
    intents: {
      title: "¿En qué te puedo ayudar?",
      items: [
        { id: "project", title: "Asesoría de proyecto", text: "Tu idea, tu proyecto de concurso o tu tesis." },
        { id: "course", title: "Curso o taller", text: "Para tu escuela, empresa o comunidad." },
        { id: "talk", title: "Plática o conferencia", text: "Oratoria, IA con criterio, aprender con proyectos." },
        { id: "software", title: "Software o sitio web", text: "Colaboraciones de desarrollo." },
        { id: "community", title: "Avísame de la comunidad", text: "Quiero entrar cuando abra." },
      ],
    },
    response: "Respondo en 2 a 3 días hábiles. Mi disponibilidad es limitada por mi carga docente.",
    privacy: { before: "Al enviar aceptas el", link: "aviso de privacidad" },
    form: {
      title: "Envíame un mensaje",
      name: "Nombre",
      email: "Correo electrónico",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando...",
      success:
        "Gracias. Tu mensaje fue enviado correctamente.",
      error:
        "No se pudo enviar el formulario. Escríbeme directamente a jonathan.bellofg@gmail.com.",
    },
    infoContact: {
      title: "Información de contacto",
      emailTitle: "Email",
      emailValue: "jonathan.bellofg@gmail.com",
      locationTitle: "Ubicación",
      locationValue: "Puebla, México",
    },
    social: {
      title: "Redes oficiales",
    },
    cv: {
      title: "CV profesional",
      status: "CV próximamente",
    },
  },
};

export default es;
