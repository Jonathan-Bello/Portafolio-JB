// Fichas cuyo slug cambia entre español e inglés: español -> inglés.
// Las que tienen el mismo slug en ambos idiomas se emparejan solas.
export const ENTRY_PAIRS: Record<"projects" | "blogs", Record<string, string>> = {
  projects: {
    "cssgame-tesis-ia": "cssgame-ai-thesis",
    "cursos-astro-edteam": "astro-courses-edteam",
    "taller-portafolio-astro-edteam": "astro-portfolio-workshop-edteam",
    "portafolio-web": "portfolio-website",
    "ygu-sitios-clientes": "ygu-client-websites",
  },
  blogs: {
    "experiencia-cursos-astro-edteam": "astro-courses-edteam",
    "tesis-css-videojuegos-ia": "css-games-ai-thesis",
  },
};
