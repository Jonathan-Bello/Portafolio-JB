const es = {
  nav: {
    services: "Servicios",
    home: "Inicio",
    projects: "Proyectos",
    blog: "Blog",
    about: "Sobre mí",
    contact: "Contacto",
    cta: "Escríbeme",
  },
  footer: {
    title: "Jonathan Bello · Equivocarte no quita puntos: te enseña a ganar.",
    btn: "Hablemos",
    privacy: "Aviso de privacidad",
  },
  stage: {
    label: "Principio",
    principles: {
      cutout: {
        name: "Animación por recortes",
        text: "Xanat es un títere de piezas planas que giran sobre sus pivotes, como en su juego de Godot.",
      },
      timing: {
        name: "Tiempo",
        text: "Cada zancada dura lo mismo: el ritmo de los pasos dice qué tan rápido va.",
      },
      crouch: {
        name: "Anticipación",
        text: "Antes de saltar, Xanat se agacha: el cuerpo avisa lo que va a pasar.",
      },
      anticipation: {
        name: "Anticipación",
        text: "Antes de curar, Alex levanta la mano: sabes qué viene antes de que pase.",
      },
      staging: {
        name: "Puesta en escena",
        text: "La cápsula se abre y todo apunta a Alex para que no te pierdas la acción.",
      },
      secondary: {
        name: "Acción secundaria",
        text: "Las burbujas y la respiración le dan vida mientras la acción principal descansa.",
      },
      squash: {
        name: "Estirar y encoger",
        text: "Al caer se aplasta y al subir se estira: así se siente el peso.",
      },
      easing: {
        name: "Entradas y salidas lentas",
        text: "Cada pose arranca y frena suave, como un movimiento real.",
      },
    },
  },
  xanat: {
    close: "Ocultar a Xanat",
    projects: "Hemis: elige un proyecto y entra al nivel.",
    blog: "Hemis: aquí se guardan las bitácoras.",
  },
  eggs: {
    unlocked: "Logro desbloqueado",
    konami: "Viejo confiable: ↑↑↓↓←→←→BA",
    logo: "Curiosidad nivel 5",
    teacherOn: "Modo profesor activado: mira los principios de animación",
    teacherOff: "Modo profesor desactivado",
  },
  home: {
    companion: {
      close: "Ocultar a Alex",
      wave: "¡Hola! Soy yo, en versión videojuego.",
      think: "Así me gusta enseñar.",
      point: "Echa un ojo por aquí.",
      cheer: "¡Logros desbloqueados!",
      idle: "",
      bow: "¡Gracias por jugar!",
    },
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
      eyebrow: "Jonathan Bello · Maestro y desarrollador",
      location: "Puebla, México",
      line1: "Equivocarte no quita puntos:",
      line2: "te enseña a",
      accent: "ganar.",
      subtitle:
        "Talleres, cursos y charlas para aprender programación, videojuegos e IA de la forma más natural: jugando.",
      primary: "Quiero aprender",
      secondary: "Llévalo a tu escuela",
      scroll: "Sigue la ruta",
      codeLeft: "jugar",
      codeRight: "aprender",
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
        description:
          "Sitios, plataformas educativas y experimentos con IA que construyo y asesoro.",
        btn: "Explorar",
      },
      blog: {
        title: "Blog",
        description: "Notas sobre desarrollo, educación, IA y videojuegos.",
        btn: "Leer",
      },
    },
    teach: {
      title: "Cómo enseño",
      subtitle:
        "En un juego nadie te regaña por perder: vuelves a intentarlo hasta que sale. Así se aprende tecnología.",
      steps: [
        {
          title: "Juega",
          text: "Empiezas con un reto, no con un temario. La curiosidad hace el resto.",
        },
        {
          title: "Construye",
          text: "Haces un proyecto tuyo, no uno que te ordené. Ahí es donde se aprende de verdad.",
        },
        {
          title: "Preséntalo",
          text: "Lo muestras con orgullo, en clase, en tu portafolio o en un concurso nacional.",
        },
      ],
    },
    levels: {
      title: "Cada nivel que he pasado",
      subtitle:
        "Empecé haciendo videojuegos en la prepa, llegué a nacionales con mis proyectos y hoy enseño a otros a hacer lo mismo.",
      items: [
        {
          year: "2018",
          title: "Mi primer videojuego",
          text: "El despertar de una nación ganó el primer lugar estatal en Cholula y me llevó a mi primera nacional, en Mérida.",
        },
        {
          year: "2019",
          title: "Segundo lugar nacional",
          text: "Con Choosey Way, un juego sobre salud mental en jóvenes, ganamos el 2.º lugar nacional del ENEIT en Zacatecas.",
        },
        {
          year: "2020–2022",
          title: "De la idea a la empresa",
          text: "ValorArte México ganó Mejor Empresa en JA Puebla y Bronce en Infomatrix, y llegó a la nacional de InnovaTecNM.",
        },
        {
          year: "2022",
          title: "Desarrollo profesional",
          text: "Entré a una agencia de marketing, donde terminé dirigiendo el área de desarrollo web.",
        },
        {
          year: "2024",
          title: "Mi primer curso",
          text: "Publiqué Astro desde cero en EDteam, la plataforma donde yo mismo aprendí a programar.",
        },
        {
          year: "2025",
          title: "Otra nacional",
          text: "Llevé OftalmoTech a la nacional de InnovaTecNM, ahora en nivel posgrado, en Pachuca.",
        },
        {
          year: "2026",
          title: "Investigación y aula",
          text: "Terminé mi maestría con un videojuego para aprender CSS, y empecé a dar clase de videojuegos y animación.",
        },
      ],
    },
    services: {
      title: "¿En qué te puedo ayudar?",
      btn: "Ver todos los servicios",
      items: [
        {
          title: "Talleres",
          text: "Haz tu primer videojuego o tu portafolio web en un taller práctico, de cero a algo que puedas mostrar.",
          audience: "Estudiantes",
        },
        {
          title: "Cursos",
          text: "Programación, videojuegos y desarrollo web, con retos en lugar de temarios.",
          audience: "Estudiantes y autodidactas",
        },
        {
          title: "Charlas",
          text: "Aprender jugando, IA en el aula y cómo presentar un proyecto sin miedo.",
          audience: "Escuelas y eventos",
        },
        {
          title: "Para docentes",
          text: "Cómo usar juegos e IA en tu clase sin perder el control del aprendizaje.",
          audience: "Docentes e instituciones",
        },
        {
          title: "Asesoría de proyectos",
          text: "Te acompaño a preparar tu proyecto, tu pitch y tu stand para concursos como InnovaTecNM.",
          audience: "Equipos de concurso",
        },
      ],
    },
    closing: {
      title: "¿Listo para jugar?",
      text: "Si quieres aprender, o enseñar, de una forma que sí se disfruta, empecemos.",
    },
    achievements: {
      title: "Logros desbloqueados",
      subtitle: "No son trofeos para presumir: son la prueba de que aprender jugando lleva lejos.",
      items: [
        {
          year: "ENEIT 2019",
          title: "2.º lugar nacional",
          place: "Choosey Way",
          tone: "silver",
        },
        {
          year: "JA Puebla 2020",
          title: "Mejor Empresa",
          place: "ValorArte México",
          tone: "gold",
        },
        {
          year: "Infomatrix México 2022",
          title: "Bronce",
          place: "Medalla de bronce",
          tone: "bronze",
        },
        {
          year: "Como líder",
          title: "5 nacionales",
          place: "Proyectos llevados a etapa nacional",
          tone: "red",
        },
        {
          year: "Mi videojuego de tesis",
          title: "De 5.84 a 8.12",
          place: "Mejora en CSS de 50 estudiantes",
          tone: "red",
        },
        {
          year: "EDteam",
          title: "Curso publicado",
          place: "Astro desde cero",
          tone: "red",
        },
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
        {
          title: "Perfil",
          description: "Docente, mentor de proyectos y desarrollador de software",
        },
        {
          title: "Experiencia",
          description:
            "Desde 2022 creo software y sitios web; desde 2026 doy clase en una academia de animación",
        },
        {
          title: "Formación",
          description:
            "Maestro en Sistemas Computacionales con especialidad en IA (título en trámite)",
        },
        {
          title: "Especialidad",
          description:
            "Astro y desarrollo web, videojuegos (Unity, Unreal, Godot), oratoria y mentoría para concursos",
        },
        {
          title: "Valores",
          description:
            "Libertad para equivocarse, pensamiento crítico, aprender con proyectos propios y exigir el porqué",
        },
        {
          title: "Identidad",
          description:
            "Creo que jugar es la forma natural de aprender, por eso mis clases y mis proyectos se parecen a un juego.",
        },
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
        {
          quote:
            "El curso fue genial. Tenía curiosidad por Astro y ahora me parece una herramienta imprescindible.",
          name: "Juan G.",
          date: "noviembre 2025",
        },
        {
          quote:
            "Excelente curso. Da una buena idea de cómo utilizar Astro de manera sencilla, clara y bien explicada.",
          name: "Carlos H.",
          date: "agosto 2026",
        },
        {
          quote: "Excelente curso para comenzar con el framework.",
          name: "Sergio G.",
          date: "julio 2026",
        },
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
        {
          title: "Astro desde cero",
          text: "Mi curso en EDteam: 4.5 de 5 con 424 estudiantes.",
          cta: "Ver el curso",
        },
        {
          title: "Taller de portafolio",
          text: "Armas tu portafolio profesional con Astro, paso a paso.",
          cta: "Ver el taller",
        },
        {
          title: "Canal de YouTube",
          text: "Unity, Unreal, Git e IA explicados con proyectos.",
          cta: "Ir al canal",
        },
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
        "Juegos, sitios y prototipos que sí se terminaron, hechos por mí y con mis alumnos.",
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
    },
    banner: {
      title: "Blog",
      description:
        "Tutoriales, ideas y lo que aprendo en el aula y en el código, para aprender tecnología jugando.",
    },
    categories: {
      title: "Categorías",
      all: "Todas",
    },
  },
  about: {
    title: "Sobre mí",
    hero: {
      eyebrow: "Sobre mí",
      title: "Sobre mí",
      text: "Soy Jonathan Bello, desarrollador y maestro de videojuegos y animación. Creo que jugar es la forma más natural de aprender, y lo aplico en cada clase, curso y proyecto.",
    },
    character: {
      eyebrow: "Selección de personaje",
      title: "Jugador 1: Jonathan",
      avatar:
        "Alex está basado en mí: en cada juego que hago me dibujo con su estilo. Este es el de Noche de Ánimas, el juego que desarrollo en AppDeux.",
      canvasLabel:
        "Alex, un personaje low poly con lentes redondos, chaleco petróleo y rebozo verde, flota dentro de una cápsula de cristal.",
      stats: [
        { label: "Clase", value: "Maestro y desarrollador de videojuegos" },
        { label: "Base", value: "Puebla, México" },
        { label: "Gremio", value: "Academia de animación del ITST" },
        { label: "Especialidad", value: "Videojuegos, animación y web" },
      ],
      healHint: "Toca a Alex para que cure",
      skinLabel: "Skin de Alex",
      skins: {
        curandero: { name: "Curandero", hint: "Toca a Alex para que cure" },
        sensitivo: { name: "Sensitivo", hint: "Toca a Alex para que salude" },
      },
      skillsTitle: "Habilidades",
      skills: ["Astro", "JavaScript", "Three.js", "Tailwind CSS", "Aprendizaje con juegos"],
      specialTitle: "Movimiento especial",
      special: "jugar === aprender",
      passiveTitle: "Pasiva",
      passive: "Equivocarte no quita puntos: te enseña a ganar.",
    },
    story: {
      title: "Mi historia",
      paragraphs: [
        "De niño me regalaron un PlayStation y desde entonces los videojuegos fueron mi forma de entender el mundo. Jugando con mis amigos me tocó ser «fuego», y el rojo se quedó conmigo.",
        "En la prepa un maestro me juntó con un compañero para hacer un videojuego, y ese proyecto me llevó a mi primera nacional. Desde entonces usé cada proyecto escolar como excusa para hacer juegos. Con ellos llegué cinco veces a etapas nacionales, y en 2019 ganamos el segundo lugar nacional del ENEIT.",
        "Estudié Ingeniería en Sistemas Computacionales en el Instituto Tecnológico Superior de Teziutlán (ITST), donde también hice la maestría con especialidad en inteligencia artificial. Mi tesis fue un videojuego para aprender CSS, y lo probé con 50 estudiantes. Su promedio subió de 5.84 a 8.12.",
        "Trabajé cuatro años como desarrollador web, hasta dirigir el área de desarrollo de una agencia. Enseño Astro en EDteam y hoy doy clase de videojuegos y animación en el ITST.",
        "Hubo maestros que creyeron en mis proyectos antes de que fueran buenos. Ahora me toca hacer lo mismo.",
      ],
    },
    beliefs: {
      title: "Lo que creo",
      items: [
        {
          title: "Jugar es aprender",
          text: "En un juego, equivocarse no quita puntos: te enseña a ganar.",
        },
        {
          title: "La IA se enseña, no se prohíbe",
          text: "Primero las bases, después la herramienta, y siempre con criterio.",
        },
        {
          title: "Los proyectos propios enseñan más",
          text: "Aprendes más haciendo lo tuyo que lo que te ordenan.",
        },
      ],
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          period: "2022–2026",
          role: "Desarrollador y director del área de desarrollo web",
          place: "Agencia de marketing, hasta el cierre de la empresa",
        },
        {
          period: "2024–hoy",
          role: "Instructor de Astro",
          place: "EDteam",
        },
        {
          period: "2025–hoy",
          role: "Fundador",
          place:
            "AppDeux · estudio en construcción; primer producto: un juego de cartas de leyendas mexicanas",
        },
        {
          period: "2026–hoy",
          role: "Docente de videojuegos y animación",
          place: "Instituto Tecnológico Superior de Teziutlán (ITST)",
        },
      ],
    },
    education: {
      title: "Formación",
      items: [
        {
          period: "2018",
          role: "Técnico en Programación",
          place: "CBTis No. 44",
        },
        {
          period: "2018–2022",
          role: "Ingeniería en Sistemas Computacionales",
          place: "ITST",
        },
        {
          period: "2024–2026",
          role: "Maestría en Sistemas Computacionales, especialidad en IA",
          place: "ITST · beca SECIHTI",
        },
      ],
    },
    cta: {
      title: "¿Quieres que trabajemos juntos?",
      btn: "Escríbeme",
    },
  },
  services: {
    title: "¿En qué te puedo ayudar?",
    hero: {
      title: "¿En qué te puedo ayudar?",
      text: "Llevo el aprendizaje con juegos a estudiantes, docentes y escuelas: en talleres prácticos, cursos, charlas y asesorías de proyectos.",
    },
    format: "Presencial y en línea",
    btn: "Pide información",
    note: "Mi disponibilidad es limitada por mi carga docente. Escríbeme y vemos fechas.",
  },
  contact: {
    title: "Hablemos",
    description: "¿Un taller, una charla o un proyecto? Escríbeme y lo platicamos.",
    intents: {
      title: "¿En qué te puedo ayudar?",
      items: [
        {
          id: "project",
          title: "Asesoría de proyecto",
          text: "Tu idea, tu proyecto de concurso o tu tesis.",
        },
        { id: "course", title: "Curso o taller", text: "Para tu escuela, empresa o comunidad." },
        {
          id: "talk",
          title: "Plática o conferencia",
          text: "Oratoria, IA con criterio, aprender con proyectos.",
        },
        { id: "software", title: "Software o sitio web", text: "Colaboraciones de desarrollo." },
        { id: "community", title: "Avísame de la comunidad", text: "Quiero entrar cuando abra." },
      ],
    },
    response: "Respondo en cuanto pueda; mi disponibilidad depende de mi carga docente.",
    privacy: { before: "Al enviar aceptas el", link: "aviso de privacidad" },
    form: {
      title: "Envíame un mensaje",
      name: "Nombre",
      email: "Correo electrónico",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando...",
      success: "Gracias. Tu mensaje fue enviado correctamente.",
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
