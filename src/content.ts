export type LanguageCode = 'en' | 'es'

type NavItem = {
  id: string
  label: string
}

type ProjectItem = {
  title: string
  description: string
  tech: string[]
  link: string
}

type BlogItem = {
  date: string
  title: string
  tags: string[]
  readTime: string
  link: string
}

type Content = {
  nav: {
    name: string
    download: string
    items: NavItem[]
    languageLabel: string
    themeLabel: string
  }
  hero: {
    command: string
    title: string
    subtitle: string
    highlightsTitle: string
    highlights: string[]
    ctaPrimary: string
    ctaSecondary: string
  }
  whoami: {
    title: string
    lead: string
    emailLabel: string
    email: string
  }
  system: {
    title: string
    items: { label: string; value: string }[]
  }
  tech: {
    title: string
    items: string[]
  }
  personal: {
    title: string
    body: string
    cta: string
    ctaLink: string
  }
  projects: {
    title: string
    items: ProjectItem[]
  }
  blog: {
    title: string
    items: BlogItem[]
  }
  contact: {
    title: string
    body: string
    email: string
  }
  footer: {
    text: string
    links: { label: string; link: string }[]
  }
}

export const content: Record<LanguageCode, Content> = {
  en: {
    nav: {
      name: 'Your Name',
      download: 'download_cv.pdf',
      items: [
        { id: 'home', label: './home' },
        { id: 'about', label: './about' },
        { id: 'projects', label: './projects' },
        { id: 'blog', label: './blog' },
        { id: 'now', label: './now' },
        { id: 'contact', label: './contact' }
      ],
      languageLabel: 'Language',
      themeLabel: 'Theme'
    },
    hero: {
      command: 'whoami',
      title: 'Your Name.',
      subtitle: 'Full-stack developer focused on performance and UX.',
      highlightsTitle: 'cat highlights.txt',
      highlights: [
        '5+ years shipping scalable web systems with React and Node.js.',
        'Open-source contributor to UI libraries and design systems.',
        'Specialized in performance optimization and core web vitals.',
        'Published 20+ technical articles on frontend architecture.'
      ],
      ctaPrimary: '> view_projects',
      ctaSecondary: '> email_me'
    },
    whoami: {
      title: 'whoami',
      lead: 'I design, build, and scale user-facing platforms with a focus on clarity, speed, and maintainability.',
      emailLabel: 'email me',
      email: 'hello@example.com'
    },
    system: {
      title: 'system status check',
      items: [
        { label: 'OS', value: 'MacOS / Linux v6.2' },
        { label: 'Location', value: 'Berlin, DE' },
        { label: 'Availability', value: 'Open to roles' },
        { label: 'Uptime', value: '1,825 Days (Exp)' },
        { label: 'Stack', value: 'TS, React, Go, Docker, PostgreSQL' },
        { label: 'Learning', value: 'Rust, WebAssembly, Zig' }
      ]
    },
    tech: {
      title: 'tech carousel',
      items: [
        'TypeScript',
        'React',
        'Node.js',
        'Go',
        'PostgreSQL',
        'Redis',
        'Docker',
        'Kubernetes',
        'GraphQL',
        'Next.js',
        'Vite',
        'Tailwind',
        'Figma',
        'Storybook'
      ]
    },
    personal: {
      title: 'personal data',
      body: 'I mentor teams, build internal tooling, and prototype UX-heavy products. Looking for impactful collaboration and high-performing teams.',
      cta: 'Read the blog',
      ctaLink: '#blog'
    },
    projects: {
      title: 'projects',
      items: [
        {
          title: 'hyper-cache-v2',
          description: 'Distributed caching layer with sub-millisecond latency for high-traffic commerce APIs.',
          tech: ['Go', 'Redis', 'gRPC'],
          link: 'https://github.com/yourname/hyper-cache-v2'
        },
        {
          title: 'quantum-ui',
          description: 'Headless UI component library with accessibility and motion-performance tooling.',
          tech: ['TypeScript', 'React', 'Storybook'],
          link: 'https://github.com/yourname/quantum-ui'
        },
        {
          title: 'infra-monitor',
          description: 'Real-time infrastructure dashboard for Kubernetes clusters with automated alerting.',
          tech: ['React', 'Go', 'Prometheus'],
          link: 'https://github.com/yourname/infra-monitor'
        }
      ]
    },
    blog: {
      title: 'latest writing',
      items: [
        {
          date: '2026-02-01',
          title: 'architecting-scalable-apis.md',
          tags: ['architecture', 'nodejs'],
          readTime: '12 min read',
          link: '#'
        }
      ]
    },
    contact: {
      title: 'contact',
      body: 'Open to collaborations, speaking, and advisory roles. Reach out and say hello.',
      email: 'hello@example.com'
    },
    footer: {
      text: '© 2026 Your Name — built with Vite + React',
      links: [
        { label: 'GitHub', link: 'https://github.com/yourname' },
        { label: 'LinkedIn', link: 'https://linkedin.com/in/yourname' },
        { label: 'Twitter', link: 'https://x.com/yourname' }
      ]
    }
  },
  es: {
    nav: {
      name: 'Tu Nombre',
      download: 'descargar_cv.pdf',
      items: [
        { id: 'home', label: './inicio' },
        { id: 'about', label: './sobre-mi' },
        { id: 'projects', label: './proyectos' },
        { id: 'blog', label: './blog' },
        { id: 'now', label: './ahora' },
        { id: 'contact', label: './contacto' }
      ],
      languageLabel: 'Idioma',
      themeLabel: 'Tema'
    },
    hero: {
      command: 'whoami',
      title: 'Tu Nombre.',
      subtitle: 'Desarrollador full-stack enfocado en performance y UX.',
      highlightsTitle: 'cat highlights.txt',
      highlights: [
        '5+ años creando sistemas web escalables con React y Node.js.',
        'Contribuidor open-source en librerias UI y design systems.',
        'Especialista en optimizacion de rendimiento y core web vitals.',
        'Mas de 20 articulos tecnicos sobre arquitectura frontend.'
      ],
      ctaPrimary: '> ver_proyectos',
      ctaSecondary: '> escribeme'
    },
    whoami: {
      title: 'whoami',
      lead: 'Diseno, construyo y escalo plataformas con foco en claridad, velocidad y mantenibilidad.',
      emailLabel: 'email me',
      email: 'hola@ejemplo.com'
    },
    system: {
      title: 'system status check',
      items: [
        { label: 'OS', value: 'MacOS / Linux v6.2' },
        { label: 'Ubicacion', value: 'Berlin, DE' },
        { label: 'Disponibilidad', value: 'Abierto a roles' },
        { label: 'Uptime', value: '1,825 Dias (Exp)' },
        { label: 'Stack', value: 'TS, React, Go, Docker, PostgreSQL' },
        { label: 'Aprendiendo', value: 'Rust, WebAssembly, Zig' }
      ]
    },
    tech: {
      title: 'carousel de tecnologias',
      items: [
        'TypeScript',
        'React',
        'Node.js',
        'Go',
        'PostgreSQL',
        'Redis',
        'Docker',
        'Kubernetes',
        'GraphQL',
        'Next.js',
        'Vite',
        'Tailwind',
        'Figma',
        'Storybook'
      ]
    },
    personal: {
      title: 'datos personales',
      body: 'Mentoreo equipos, creo tooling interno y prototipo productos con UX intensiva. Busco colaboraciones con impacto y equipos de alto rendimiento.',
      cta: 'Ir al blog',
      ctaLink: '#blog'
    },
    projects: {
      title: 'proyectos',
      items: [
        {
          title: 'hyper-cache-v2',
          description: 'Capa de cache distribuida con latencia sub-milisegundo para APIs de comercio con alto trafico.',
          tech: ['Go', 'Redis', 'gRPC'],
          link: 'https://github.com/tuusuario/hyper-cache-v2'
        },
        {
          title: 'quantum-ui',
          description: 'Libreria UI headless con accesibilidad y tooling de rendimiento en animacion.',
          tech: ['TypeScript', 'React', 'Storybook'],
          link: 'https://github.com/tuusuario/quantum-ui'
        },
        {
          title: 'infra-monitor',
          description: 'Dashboard en tiempo real para clusters Kubernetes con alertas automatizadas.',
          tech: ['React', 'Go', 'Prometheus'],
          link: 'https://github.com/tuusuario/infra-monitor'
        }
      ]
    },
    blog: {
      title: 'ultima entrada',
      items: [
        {
          date: '2026-02-01',
          title: 'arquitectura-de-apis-escalables.md',
          tags: ['arquitectura', 'nodejs'],
          readTime: '12 min lectura',
          link: '#'
        }
      ]
    },
    contact: {
      title: 'contacto',
      body: 'Disponible para colaboraciones, charlas y roles de advisory. Escribeme y saludame.',
      email: 'hola@ejemplo.com'
    },
    footer: {
      text: '© 2026 Tu Nombre — construido con Vite + React',
      links: [
        { label: 'GitHub', link: 'https://github.com/tuusuario' },
        { label: 'LinkedIn', link: 'https://linkedin.com/in/tuusuario' },
        { label: 'Twitter', link: 'https://x.com/tuusuario' }
      ]
    }
  }
}
