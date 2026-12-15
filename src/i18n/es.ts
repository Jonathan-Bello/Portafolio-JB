const es = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    blog: "Blog",
    about: "Sobre mi",
    contact: "Contacto",
  },
  footer: {
    title: "¿Construimos algo claro, útil y bien hecho?",
    btn: "Hablemos",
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
        duration: "Agosto 2026 - Presente",
        role: "Docente, academia de animación",
        funciones: [
          "Imparto estructura de datos, graficación por computadora y realidad virtual con Unreal",
          "Asesoro 4 equipos de InnovaTecNM, entre ellos Pictia, una app de pictogramas para niños con discapacidad verbal",
          "Apoyo a los alumnos de animación en oratoria y en la presentación de sus proyectos",
          "Mis alumnos de 3.er semestre presentaron sus juegos con tráiler animado y los de 7.º construyeron cuatro juegos de realidad virtual",
        ],
      },
      card1: {
        title: "Maestría en Sistemas Computacionales",
        duration: "2024 - 2026",
        role: "Especialidad en IA (título en trámite)",
        funciones: [
          "Becario SECIHTI en el Instituto Tecnológico Superior de Teziutlán",
          "Tesis: Citadel of the Solar Souls, un videojuego para aprender CSS con asistente de IA",
          "Evaluación con 50 estudiantes: su calificación de CSS pasó de 5.84 a 8.12 y la usabilidad llegó a 81.4 en la escala SUS",
          "Presenté la tesis en CIIDTec 2025 y 2026",
        ],
      },
      card2: {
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
      card3: {
        title: "EDteam",
        duration: "2024 - Presente",
        role: "Instructor de Astro",
        funciones: [
          "Curso «Astro desde cero» (diciembre 2024)",
          "Taller «Tu primer portafolio web profesional con Astro» (mayo 2025)",
          "Rutas de aprendizaje prácticas para estudiantes de desarrollo web",
        ],
      },
      card4: {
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
        "Una curaduría de sitios web, productos educativos, integraciones y experimentos con IA.",
    },
    categories: {
      title: "Categorías",
      all: "Todas",
    },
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
    description:
      "Soy docente, mentor de proyectos y desarrollador de software. Doy clase en una academia de animación, asesoro equipos de concursos y construyo sitios web y videojuegos. Creo que se aprende más con proyectos propios que con órdenes.",
    cardCharacter: {
      header: {
        name: "Jonathan Bello",
        class: "Clase: Maestro y desarrollador",
        level: "Región: Puebla, México",
        description: `"Tú pon la idea, yo te ayudo a llevarla lejos."`,
      },
      mainStats: {
        language: "Lenguaje principal",
        framework: "Framework favorito",
        skill: "Habilidad única",
        arm: "Especialidad",
        languageValue: "JavaScript / Go",
        frameworkValue: "Astro.js",
        skillValue: "Oratoria + IA",
        armValue: "Mentoría de proyectos",
      },
    },
    stats: {
      dev: "Desarrollo Web",
      charisma: "Oratoria",
      logic: "Lógica",
      english: "Aprendizaje",
      luck: "Creatividad",
    },
    myHistory: {
      title: "Mi historia",
      description:
        "Empecé construyendo interfaces y sitios para clientes reales, y de ahí pasé a dirigir el área de software de un estudio web. Hoy mi trabajo gira en torno a ayudar a otros a llevar sus ideas lejos: doy clase en una academia de animación, asesoro proyectos de concursos, imparto cursos y talleres, y sigo construyendo software y videojuegos.",
    },
    myExperience: {
      title: "Experiencia actual",
      description: `<ul>
          <li>Docente en el Instituto Tecnológico Superior de Teziutlán desde agosto de 2026, en la academia de animación.</li>
          <li>Maestro en Sistemas Computacionales con especialidad en IA (título en trámite).</li>
          <li>Director del área de desarrollo de software de un estudio web de 2022 a 2026.</li>
          <li>Instructor de Astro en EDteam: un curso y un taller.</li>
          <li>Cofundador de AppDeux, un estudio en construcción.</li>
          <li>Segundo lugar nacional en ENEIT 2019 y cinco proyectos llevados a etapas nacionales.</li>
        </ul>
        `,
    },
    myVision: {
      title: "Visión",
      description:
        "Quiero ser el maestro que alguien necesitó: uno que confía, deja equivocarse y ayuda a llevar las ideas lejos. Me interesa unir educación, videojuegos e IA, usando la IA como herramienta y no como atajo.",
    },
  },
  contact: {
    title: "Contacto",
    description:
      "Si tienes una idea, un proyecto o un equipo que quiere llegar más lejos, escríbeme. Atiendo asesorías de proyectos, cursos, talleres, pláticas y colaboraciones de software, con disponibilidad limitada por mi carga docente.",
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
      locationValue: "México",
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
