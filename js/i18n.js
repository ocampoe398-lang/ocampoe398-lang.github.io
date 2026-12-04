/**
 * Diccionario bilingüe ES / EN para todo el portafolio de Emanuel Zacarías Ocampo.
 * Cambio de idioma dinámico sin recargar la página, persistido en localStorage.
 */

window.PORTFOLIO_I18N = {
  es: {
    meta: {
      title: 'Emanuel Zacarías Ocampo | Analista Funcional Jr. · Automatización & Desarrollo',
      description:
        'Portafolio profesional de Emanuel Zacarías Ocampo: Analista Funcional Jr., automatización de procesos, sistemas ERP y desarrollo de software (Python, Node.js, Flutter, PHP, SQL).',
      projectPageTitle: 'Caso de Estudio | Emanuel Zacarías Ocampo'
    },
    nav: {
      skip: 'Ir al contenido principal',
      subtitle: 'Análisis Funcional · Automatización · Dev',
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Habilidades',
      education: 'Formación',
      cv: 'CV',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
      themeAria: 'Alternar modo oscuro o claro',
      menuAria: 'Abrir menú de navegación'
    },
    hero: {
      badge: 'Disponible para roles remotos e híbridos · Buenos Aires (GMT-3)',
      name: 'Emanuel Zacarías Ocampo',
      title: 'Analista Funcional Jr. | Automatización de Procesos | Desarrollo de Software',
      description:
        'Técnico Superior en Análisis de Sistemas, con 10 años de experiencia en administración, gestión de procesos y sistemas ERP. Desarrollo soluciones de software y herramientas de automatización orientadas a optimizar tareas, mejorar procesos empresariales y resolver problemas reales.',
      btnProjects: 'Ver mis proyectos',
      btnCv: 'Descargar CV',
      btnContact: 'Contactarme',
      btnGithub: 'Ver GitHub',
      btnLinkedin: 'Ver LinkedIn',
      rolesLabel: 'Posiciones objetivo:',
      roles: [
        'Analista Funcional Jr.',
        'Consultor / Soporte ERP',
        'Automatización de Procesos (Python)',
        'Desarrollador de Software Jr.'
      ],
      showcaseEyebrow: 'SISTEMAS DESARROLLADOS',
      showcaseNote: 'Vista previa de arquitectura y flujo de datos',
      showcaseAction: 'Abrir caso de estudio',
      showcaseDemo: 'Demo en vivo'
    },
    projects: {
      eyebrow: 'Portafolio técnico',
      heading: 'Proyectos Destacados',
      intro:
        'Cuatro desarrollos reales orientados a resolver problemas administrativos, gastronómicos y académicos. Cada tarjeta enlaza a un caso de estudio técnico completo.',
      filters: {
        all: 'Todos (4)',
        automatizacion: 'Automatización & Procesos',
        'web-mobile': 'Web & Mobile',
        datos: 'Web & Datos'
      },
      problemLabel: 'Problema',
      solutionLabel: 'Solución',
      featuresLabel: 'Funcionalidades clave',
      detailsBtn: 'Ver detalles técnicos',
      demoBtn: 'Ver demo',
      repoBtn: 'Repositorio',
      profileGithub: 'Perfil GitHub',
      visualCaption: 'Vista previa de arquitectura y flujo de datos',
      realCaption: 'Captura real de la aplicación'
    },
    caseStudy: {
      backBtn: 'Volver al portafolio',
      breadcrumbProjects: 'Proyectos',
      notFoundTitle: 'Proyecto no encontrado',
      notFoundDesc: 'El identificador solicitado no corresponde a ninguno de los proyectos publicados.',
      sec1: '01. Introducción',
      sec2: '02. Problema que resuelve',
      sec3: '03. Objetivo del desarrollo',
      sec4: '04. Solución implementada',
      sec5: '05. Funcionalidades principales',
      sec6: '06. Tecnologías utilizadas',
      sec7: '07. Arquitectura del sistema',
      sec8: '08. Vista previa visual y demostración',
      sec9: '09. Desafíos técnicos',
      sec10: '10. Aprendizajes',
      linksHeading: 'Enlaces y disponibilidad',
      repoAvailable: 'Ver repositorio en GitHub',
      repoPrivateTitle: 'Código fuente disponible a solicitud',
      repoPrivateDesc:
        'Desarrollo implementado para uso operativo y académico. Podés explorar mi perfil de GitHub o solicitar un recorrido técnico del código durante la entrevista.',
      visitGithubProfile: 'Ver perfil en GitHub',
      demoAvailable: 'Abrir demo en vivo',
      demoLocalTitle: 'Entorno de ejecución',
      visualDisclaimer:
        'Vista previa esquemática basada en la arquitectura, interfaz y flujo real de datos de la aplicación.',
      prevProject: 'Proyecto anterior',
      nextProject: 'Siguiente proyecto'
    },
    experience: {
      eyebrow: 'Diferencial competitivo',
      heading: 'Experiencia Laboral',
      intro:
        'Diez años trabajando en la operación diaria de una empresa me dan una ventaja directa para puestos de análisis funcional, soporte de aplicaciones, consultoría ERP y automatización: entiendo los circuitos administrativos desde adentro.',
      company: 'Protwell S.A.',
      role: 'Administrativo Generalista',
      period: 'Enero 2016 – Actualidad',
      badge: '10 años de trayectoria',
      location: 'Buenos Aires, Argentina',
      diffTitle: '¿Por qué esta experiencia suma en equipos IT?',
      diffText:
        'Permite traducir necesidades de áreas administrativas, contables y operativas en requerimientos técnicos claros, detectar cuellos de botella en circuitos ERP y diseñar automatizaciones alineadas con el uso real del negocio.',
      diffTags: ['ERP Isis', 'Circuitos Contables', 'Tesorería', 'Proveedores y Clientes', 'Análisis de Procesos'],
      bullets: [
        'Gestión diaria de sistemas ERP (Isis), carga, control y procesamiento de información.',
        'Análisis y optimización de procesos administrativos y circuitos internos.',
        'Administración contable y tesorería: registración de facturas y control operativo.',
        'Conciliación de cuentas corrientes de proveedores y gestión de cobranzas.',
        'Atención y seguimiento a proveedores y clientes, además de gestión administrativa ante ART.',
        'Manejo estructurado de datos y operaciones administrativas orientadas a control y trazabilidad.'
      ]
    },
    skills: {
      eyebrow: 'Stack y herramientas',
      heading: 'Habilidades Técnicas',
      intro:
        'Organizadas por categoría y diferenciadas con transparencia según su nivel real de aplicación, sin barras ni porcentajes arbitrarios.',
      legendProject: 'Aplicado en proyectos',
      legendWork: 'Experiencia laboral (ERP / Gestión)',
      legendPractice: 'Conocimiento académico / en práctica',
      categories: {
        programming: 'Programación',
        frameworks: 'Frameworks y desarrollo',
        databases: 'Bases de datos',
        tools: 'Herramientas',
        business: 'Gestión empresarial'
      }
    },
    education: {
      eyebrow: 'Base académica e idiomas',
      heading: 'Formación Académica e Idiomas',
      intro:
        'Formación orientada a ingeniería y análisis de sistemas, complementada con base contable y capacidad para trabajar con documentación técnica en inglés.',
      eduHeading: 'Formación Académica',
      langHeading: 'Idiomas',
      items: [
        {
          title: 'Tecnicatura Superior en Análisis de Sistemas',
          institution: 'I.S.F.T. N.º 182',
          period: '2024 – 2026',
          status: 'Cursada completa · Finales pendientes',
          statusType: 'in-progress',
          detail: 'Cursada completa, exámenes finales pendientes. Enfoque en análisis funcional, ingeniería de software, bases de datos y desarrollo de aplicaciones.'
        },
        {
          title: 'Licenciatura en Sistemas',
          institution: 'Universidad Nacional de General Sarmiento',
          period: '2020 – 2023',
          status: 'Estudios universitarios cursados',
          statusType: 'neutral',
          detail: 'Estudios universitarios cursados con base en lógica, algoritmos, estructuras de datos y programación.'
        },
        {
          title: 'Bachiller con orientación contable',
          institution: 'C.E.N.S. 451 Rodolfo Walsh',
          period: 'Graduado en 2018',
          status: 'Finalizado',
          statusType: 'done',
          detail: 'Formación secundaria con orientación contable y administrativa.'
        }
      ],
      languages: [
        {
          name: 'Español',
          level: 'Idioma principal',
          detail: 'Comunicación oral y escrita nativa en entornos laborales y técnicos.'
        },
        {
          name: 'Inglés',
          level: 'Lectocomprensión técnica',
          detail: 'Capacidad para interpretar documentación oficial, mensajes de error, APIs y guías técnicas.'
        }
      ]
    },
    cv: {
      eyebrow: 'Currículum Vitae',
      heading: 'Descarga de CV',
      intro:
        'Accedé a mi CV actualizado listo para imprimir o guardar en PDF. Elegí la versión que mejor se adapte a tu búsqueda.',
      mainTitle: 'CV General — Perfil Híbrido IT',
      mainDesc: 'Incluye experiencia en Protwell S.A. (ERP Isis), los 4 proyectos desarrollados, stack técnico, formación e idiomas.',
      funcTitle: 'CV Analista Funcional / ERP',
      funcDesc: 'Versión orientada a relevamiento de procesos, consultoría ERP, soporte aplicativo, SQL y gestión con Jira/Trello.',
      devTitle: 'CV Desarrollador Jr. / Automatización Python',
      devDesc: 'Versión enfocada en desarrollo de software, Python, Node.js, Flutter, SQL y automatización de tareas administrativas.',
      btnLabel: 'Ver / Descargar PDF',
      cardNote: 'Formato ATS-friendly · 1 página'
    },
    contact: {
      eyebrow: 'Contacto profesional',
      heading: 'Abierto a oportunidades remotas e híbridas en IT',
      intro:
        'Si buscás un perfil analítico que comprenda procesos administrativos/ERP y pueda colaborar en análisis funcional, soporte aplicativo, automatización o desarrollo junior, conversemos.',
      sendEmailBtn: 'Enviar correo',
      copyEmailBtn: 'Copiar email',
      copiedBtn: '¡Copiado!',
      downloadCvBtn: 'Descargar CV',
      copiedToast: '¡Email copiado al portapapeles!',
      labels: {
        email: 'Correo electrónico',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Ubicación',
        availability: 'Modalidad',
        timezone: 'Zona horaria'
      },
      values: {
        location: 'Moreno, Buenos Aires, Argentina',
        availability: 'Disponible para roles remotos e híbridos (Argentina e internacional)',
        timezone: 'Argentina · GMT-3'
      }
    },
    footer: {
      rights: 'Emanuel Zacarías Ocampo · Moreno, Buenos Aires, Argentina (GMT-3).',
      top: 'Volver arriba'
    }
  },

  en: {
    meta: {
      title: 'Emanuel Zacarías Ocampo | Jr. Functional Analyst · Process Automation & Software Dev',
      description:
        'Professional IT portfolio of Emanuel Zacarías Ocampo: Jr. Functional Analyst, Process Automation, ERP Systems and Junior Software Developer (Python, Node.js, Flutter, PHP, SQL).',
      projectPageTitle: 'Case Study | Emanuel Zacarías Ocampo'
    },
    nav: {
      skip: 'Skip to main content',
      subtitle: 'Functional Analysis · Automation · Dev',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      cv: 'Resume',
      contact: 'Contact',
      downloadCv: 'Download CV',
      themeAria: 'Toggle dark or light mode',
      menuAria: 'Open navigation menu'
    },
    hero: {
      badge: 'Available for remote & hybrid roles · Buenos Aires (GMT-3)',
      name: 'Emanuel Zacarías Ocampo',
      title: 'Jr. Functional Analyst | Process Automation | Software Development',
      description:
        'Systems Analysis student (all coursework completed, final exams pending) with 10 years of experience in business administration, process management, and ERP systems. I build software solutions and automation tools focused on streamlining workflows, improving business operations, and solving real-world problems.',
      btnProjects: 'View my projects',
      btnCv: 'Download CV',
      btnContact: 'Contact me',
      btnGithub: 'View GitHub',
      btnLinkedin: 'View LinkedIn',
      rolesLabel: 'Target roles:',
      roles: [
        'Jr. Functional Analyst',
        'ERP Consultant / Support',
        'Process Automation (Python)',
        'Jr. Software Developer'
      ],
      showcaseEyebrow: 'DEVELOPED SYSTEMS',
      showcaseNote: 'Architecture & data flow preview',
      showcaseAction: 'Open case study',
      showcaseDemo: 'Live demo'
    },
    projects: {
      eyebrow: 'Technical portfolio',
      heading: 'Featured Projects',
      intro:
        'Four real-world systems built to solve administrative, hospitality, and academic workflows. Each project includes a dedicated technical case study.',
      filters: {
        all: 'All (4)',
        automatizacion: 'Automation & Processes',
        'web-mobile': 'Web & Mobile',
        datos: 'Web & Data'
      },
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      featuresLabel: 'Key features',
      detailsBtn: 'View technical details',
      demoBtn: 'Live demo',
      repoBtn: 'Repository',
      profileGithub: 'GitHub profile',
      visualCaption: 'Architecture & data flow preview',
      realCaption: 'Real application screenshot'
    },
    caseStudy: {
      backBtn: 'Back to portfolio',
      breadcrumbProjects: 'Projects',
      notFoundTitle: 'Project not found',
      notFoundDesc: 'The requested project ID does not match any published case study.',
      sec1: '01. Introduction',
      sec2: '02. Problem Solved',
      sec3: '03. Development Objective',
      sec4: '04. Implemented Solution',
      sec5: '05. Key Features',
      sec6: '06. Technologies Used',
      sec7: '07. System Architecture',
      sec8: '08. Visual Preview & Demonstration',
      sec9: '09. Technical Challenges',
      sec10: '10. Key Learnings',
      linksHeading: 'Links & availability',
      repoAvailable: 'View GitHub repository',
      repoPrivateTitle: 'Source code walkthrough available upon request',
      repoPrivateDesc:
        'Built for real operational and academic workflows. Explore my GitHub profile or request a live technical code walkthrough during interviews.',
      visitGithubProfile: 'Visit GitHub profile',
      demoAvailable: 'Open live demo',
      demoLocalTitle: 'Runtime environment',
      visualDisclaimer:
        'Schematic preview grounded in the real architecture, interface layout, and data flow of the application.',
      prevProject: 'Previous project',
      nextProject: 'Next project'
    },
    experience: {
      eyebrow: 'Competitive edge',
      heading: 'Work Experience',
      intro:
        'Ten years working inside day-to-day company operations provide a strong foundation for functional analysis, application support, ERP consulting, and automation roles: I understand business workflows from the inside.',
      company: 'Protwell S.A.',
      role: 'Generalist Administrative Specialist',
      period: 'January 2016 – Present',
      badge: '10 years of experience',
      location: 'Buenos Aires, Argentina',
      diffTitle: 'Why this experience adds value to IT teams',
      diffText:
        'It enables clear translation of administrative, accounting, and operational requirements into technical specifications, spotting ERP workflow bottlenecks and designing practical automation tools.',
      diffTags: ['Isis ERP', 'Accounting Workflows', 'Treasury', 'Suppliers & Clients', 'Process Analysis'],
      bullets: [
        'Daily management of ERP systems (Isis), including data entry, validation, and operational control.',
        'Analysis and continuous improvement of internal administrative circuits and processes.',
        'Accounting administration and treasury operations: invoice entry and daily cash control.',
        'Supplier account reconciliation and receivables / collections management.',
        'Direct support and follow-up with suppliers, clients, and workplace insurance (ART) administration.',
        'Structured operational data handling focused on accuracy, control, and traceability.'
      ]
    },
    skills: {
      eyebrow: 'Stack & tooling',
      heading: 'Technical Skills',
      intro:
        'Organized by category with transparent differentiation based on real-world usage—no arbitrary percentages or skill bars.',
      legendProject: 'Applied in projects',
      legendWork: 'Work experience (ERP / Operations)',
      legendPractice: 'Academic background / practicing',
      categories: {
        programming: 'Programming',
        frameworks: 'Frameworks & Development',
        databases: 'Databases',
        tools: 'Tools',
        business: 'Business Management'
      }
    },
    education: {
      eyebrow: 'Academic background & languages',
      heading: 'Education & Languages',
      intro:
        'Formal Systems Analysis education backed by university coursework, an accounting background, and technical English reading skills.',
      eduHeading: 'Education',
      langHeading: 'Languages',
      items: [
        {
          title: 'Higher Technical Degree in Systems Analysis (Tecnicatura Superior en Análisis de Sistemas)',
          institution: 'I.S.F.T. N.º 182',
          period: '2024 – 2026',
          status: 'Coursework completed · Final exams pending',
          statusType: 'in-progress',
          detail: 'All coursework completed; final exams pending (degree not yet conferred). Focused on functional analysis, software engineering, databases, and application development.'
        },
        {
          title: 'Bachelor’s Degree in Systems (Licenciatura en Sistemas)',
          institution: 'Universidad Nacional de General Sarmiento',
          period: '2020 – 2023',
          status: 'University coursework completed',
          statusType: 'neutral',
          detail: 'University-level coursework covering logic, algorithms, data structures, and programming fundamentals.'
        },
        {
          title: 'High School Diploma in Accounting (Bachiller con orientación contable)',
          institution: 'C.E.N.S. 451 Rodolfo Walsh',
          period: 'Graduated in 2018',
          status: 'Completed',
          statusType: 'done',
          detail: 'Secondary education specialized in accounting and administrative fundamentals.'
        }
      ],
      languages: [
        {
          name: 'Spanish',
          level: 'Native / Primary language',
          detail: 'Native written and spoken communication in business and technical settings.'
        },
        {
          name: 'English',
          level: 'Technical reading comprehension',
          detail: 'Ability to interpret official documentation, error messages, APIs, and technical guides.'
        }
      ]
    },
    cv: {
      eyebrow: 'Resume / CV',
      heading: 'Download Resume',
      intro:
        'Access my up-to-date resume ready to print or save as PDF. Choose the version that best fits your search.',
      mainTitle: 'General Resume — Hybrid IT Profile',
      mainDesc: 'Covers 10 years at Protwell S.A. (Isis ERP), all 4 developed projects, technical stack, education, and languages.',
      funcTitle: 'Functional Analyst / ERP Resume',
      funcDesc: 'Tailored to process analysis, ERP consulting, application support, SQL, and workflow tracking with Jira/Trello.',
      devTitle: 'Jr. Developer / Python Automation Resume',
      devDesc: 'Focused on software development, Python, Node.js, Flutter, SQL, and administrative process automation.',
      btnLabel: 'View / Download PDF',
      cardNote: 'ATS-friendly format · 1 page'
    },
    contact: {
      eyebrow: 'Professional contact',
      heading: 'Open to remote & hybrid IT opportunities',
      intro:
        'If you are looking for an analytical profile who understands business/ERP processes and can contribute to functional analysis, application support, automation, or junior development, let’s connect.',
      sendEmailBtn: 'Send email',
      copyEmailBtn: 'Copy email',
      copiedBtn: 'Copied!',
      downloadCvBtn: 'Download CV',
      copiedToast: 'Email copied to clipboard!',
      labels: {
        email: 'Email',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Location',
        availability: 'Availability',
        timezone: 'Time zone'
      },
      values: {
        location: 'Moreno, Buenos Aires, Argentina',
        availability: 'Available for remote & hybrid roles (Argentina & international)',
        timezone: 'Argentina · GMT-3'
      }
    },
    footer: {
      rights: 'Emanuel Zacarías Ocampo · Moreno, Buenos Aires, Argentina (GMT-3).',
      top: 'Back to top'
    }
  }
};
