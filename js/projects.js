/**
 * Configuración centralizada y base de datos bilingüe (ES/EN) de proyectos y habilidades.
 *
 * CÓMO COMPLETAR ENLACES, CAPTURAS Y PDFs REALES:
 * 1. PDFs de CV: guardá tus archivos en `assets/cv/` y completá las rutas en `PORTFOLIO_CONFIG.cv`.
 * 2. Capturas reales: guardalas en `assets/screenshots/` y completá `screenshot` en cada proyecto.
 * 3. Repositorios individuales: cuando publiques cada repo en GitHub, completá `repoUrl`.
 * 4. Demos: completá `demoUrl` solo cuando exista una demo real accesible.
 */

window.PORTFOLIO_CONFIG = {
  email: 'ocampoe398@gmail.com',
  githubProfile: 'https://github.com/ocampoe398-lang',
  linkedinProfile: 'https://www.linkedin.com/in/emanuel-ocampo-56b401230',
  cv: {
    generalPdf: '',
    funcionalPdf: '',
    devPdf: ''
  }
};

/**
 * Habilidades diferenciadas por origen real:
 * level: 'project' (aplicado en proyectos) | 'work' (experiencia laboral) | 'practice' (académico / práctica)
 */
window.PORTFOLIO_SKILLS = {
  programming: [
    { name: 'Python', level: 'project' },
    { name: 'JavaScript', level: 'project' },
    { name: 'SQL', level: 'project' },
    { name: 'Java', level: 'practice' },
    { name: 'PHP', level: 'project' },
    { name: 'Dart', level: 'project' }
  ],
  frameworks: [
    { name: 'Flutter', level: 'project' },
    { name: 'PySide6 (Qt)', level: 'project' },
    { name: 'Node.js / Express', level: 'project' },
    { name: 'HTML5', level: 'project' },
    { name: 'CSS3', level: 'project' },
    { name: 'Chart.js', level: 'project' },
    { name: 'Flask', level: 'practice' },
    { name: 'Tkinter', level: 'practice' },
    { name: 'Android Studio', level: 'practice' }
  ],
  databases: [
    { name: 'MySQL', level: 'project' },
    { name: 'SQLite', level: 'project' },
    { name: 'Firebase (Auth / Firestore / Storage)', level: 'project' }
  ],
  tools: [
    { name: 'Git', level: 'project' },
    { name: 'GitHub', level: 'project' },
    { name: 'Figma', level: 'project' },
    { name: 'Postman', level: 'practice' },
    { name: 'Jira', level: 'practice' },
    { name: 'Trello', level: 'practice' },
    { name: 'GanttProject', level: 'practice' }
  ],
  business: [
    { name: { es: 'ERP Isis / Sistemas de Gestión', en: 'Isis ERP / Business Management Systems' }, level: 'work' },
    { name: { es: 'Excel (Intermedio-Avanzado)', en: 'Excel (Intermediate-Advanced)' }, level: 'work' },
    { name: { es: 'Análisis de procesos', en: 'Process Analysis' }, level: 'work' }
  ]
};

/**
 * 4 Proyectos reales con contenido completo ES / EN para tarjetas y páginas Case Study.
 * `cardProblem` y `cardSolution` son frases completas y concisas sin truncamiento;
 * `problem` y `solution` conservan el análisis extendido para la página de detalle.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'gestor-recibos',
    category: 'automatizacion',
    year: '2026',
    screenshot: '',
    repoUrl: '',
    demoUrl: '',
    executionType: 'local',
    stack: ['Node.js', 'Express', 'JavaScript', 'pdf-lib', 'pdfjs-dist', 'WhatsApp API', 'SheetJS (xlsx)', 'JSZip'],
    es: {
      name: 'Gestor de Recibos de Sueldo',
      shortTab: 'Gestor Recibos',
      categoryLabel: 'Automatización & Procesos',
      badge: 'Web Local · Automatización RRHH',
      shortDesc:
        'Aplicación web local para automatizar el procesamiento, firmado digital, división, renombrado y envío de recibos de sueldo por WhatsApp.',
      cardProblem:
        'Dividir, firmar, renombrar y enviar manualmente recibos desde un PDF consolidado generaba tareas repetitivas y riesgo de errores de entrega.',
      cardSolution:
        'App local en Node.js y Express que extrae datos por hoja, estampa la firma calibrada en vivo y despacha cada PDF por WhatsApp QR o Meta Cloud API.',
      intro:
        'Herramienta desarrollada en Node.js y Express con interfaz web local para administrar lotes de recibos de sueldo provenientes de un estudio contable. Reúne en un solo flujo la extracción de datos por hoja, el estampado calibrado de la firma del empleador, la administración del padrón de empleados y el envío automatizado por WhatsApp.',
      problem:
        'En circuitos administrativos tradicionales, recibir un único archivo PDF consolidado con todos los recibos implica dividir páginas manualmente, aplicar la firma, renombrar archivo por archivo y enviarlo individualmente a cada empleado, generando carga operativa repetitiva y riesgo de errores de envío.',
      objective:
        'Estandarizar y automatizar el flujo completo de gestión y distribución de recibos de haberes en una herramienta local, simple de operar por personal administrativo y sin depender de procesos manuales hoja por hoja.',
      solution:
        'Se implementó un servidor local en Node.js/Express con servicios modulares para lectura y edición de PDFs (`pdfjs-dist` y `pdf-lib`), limpieza automática de fondo blanco en la firma PNG (`pngjs`), gestión del padrón con importación Excel/CSV (`xlsx`), descarga de lotes en ZIP (`jszip`) y soporte dual para envío por WhatsApp Web mediante QR (`whatsapp-web.js`) o Meta WhatsApp Business Cloud API.',
      features: [
        'Extracción automática de Nombre, Legajo, CUIL, Período y Sueldo Neto desde cada página del PDF consolidado.',
        'Calibración visual en directo de la firma del empleador (desplazamiento X/Y, tamaño, opacidad y remoción de fondo blanco).',
        'Padrón de empleados con carga manual o importación/exportación de planillas Excel y CSV.',
        'Envío por lotes mediante WhatsApp Web (QR con pausas configurables) o Meta WhatsApp Business Cloud API con plantillas.',
        'Panel de seguimiento de estado por recibo, filtros de búsqueda, vista previa individual y exportación masiva en ZIP.'
      ],
      architecture: [
        'Backend HTTP local en Node.js (ES Modules) con Express (`server.js`) y carga de archivos con Multer.',
        'Capa de servicios separados por responsabilidad: `pdfService.js` (análisis y estampado PDF), `storage.js` (persistencia de lotes, padrón y configuración), `whatsappQrService.js` y `whatsappService.js`.',
        'Frontend SPA ligero en HTML5, CSS3 y JavaScript puro (`public/index.html`, `public/app.js`, `public/styles.css`) organizado en 4 pestañas operativas.',
        'Scripts de arranque e instalación local en Windows (`Iniciar_App.vbs`, `Iniciar_App.bat`) para facilitar su uso diario.'
      ],
      challenges: [
        'Detectar con precisión campos variables en PDFs generados por terceros y ubicar la zona exacta de "Firma del empleador" sin superponer texto.',
        'Sincronizar la vista previa interactiva en navegador con las coordenadas reales en puntos PDF al regenerar todos los documentos del lote.',
        'Diseñar una arquitectura desacoplada para alternar entre WhatsApp Web por código QR y la API oficial de Meta sin perder historial ni padrón.'
      ],
      learnings: [
        'Manipulación programática de documentos PDF (extracción de texto con `pdfjs-dist` y composición de capas con `pdf-lib`).',
        'Integración de servicios externos de mensajería considerando controles de pausas, pruebas controladas y manejo de errores.',
        'Diseño de interfaces orientadas a usuarios administrativos reales, priorizando claridad operativa y validación previa al envío.'
      ]
    },
    en: {
      name: 'Payroll Receipt Manager (Gestor de Recibos)',
      shortTab: 'Receipt Manager',
      categoryLabel: 'Automation & Processes',
      badge: 'Local Web App · HR Automation',
      shortDesc:
        'Local web application to automate splitting, digitally signing, renaming, and distributing payroll receipts via WhatsApp.',
      cardProblem:
        'Manually splitting, signing, renaming, and sending payroll receipts from a single consolidated PDF created repetitive tasks and delivery risks.',
      cardSolution:
        'Local Node.js/Express app that parses per-page data, calibrates and stamps the employer signature live, and sends PDFs via WhatsApp QR or Meta Cloud API.',
      intro:
        'Built with Node.js and Express with a clean local web interface to handle consolidated payroll PDF batches from accounting firms. It unifies per-page data extraction, live employer signature calibration, employee directory management, and automated WhatsApp distribution.',
      problem:
        'Traditional administrative workflows receive a single multi-page PDF with all employee receipts, requiring manual splitting, signing, renaming, and one-by-one distribution—creating repetitive work and potential delivery mistakes.',
      objective:
        'Standardize and automate the end-to-end payroll receipt processing and distribution workflow inside a local tool that administrative staff can operate safely and consistently.',
      solution:
        'Implemented a local Node.js/Express server with modular services for PDF parsing and stamping (`pdfjs-dist`, `pdf-lib`), automatic white-background removal for PNG signatures (`pngjs`), Excel/CSV employee directory import (`xlsx`), bulk ZIP export (`jszip`), and dual WhatsApp dispatch via QR (`whatsapp-web.js`) or Meta WhatsApp Business Cloud API.',
      features: [
        'Automatic extraction of Employee Name, ID, Tax ID (CUIL), Period, and Net Pay from each page of the consolidated PDF.',
        'Live interactive signature calibration (X/Y offset, width, opacity, and PNG white-background transparency threshold).',
        'Employee directory supporting manual CRUD as well as Excel and CSV template import/export.',
        'Dual dispatch channel: WhatsApp Web via QR code (with configurable safety delays) or official Meta Cloud API templates.',
        'Batch status tracking table, search filtering, individual PDF preview modal, and bulk ZIP packaging.'
      ],
      architecture: [
        'Local Node.js (ES Modules) + Express HTTP server (`server.js`) handling file uploads via Multer.',
        'Dedicated service layer: `pdfService.js` (PDF parsing & stamping), `storage.js` (batch, employee & config persistence), `whatsappQrService.js`, and `whatsappService.js`.',
        'Lightweight vanilla HTML5/CSS3/JS interface (`public/`) structured across 4 operational workflow tabs.',
        'Windows launch helpers (`Iniciar_App.vbs`, `Iniciar_App.bat`) allowing non-technical startup.'
      ],
      challenges: [
        'Reliably extracting structured metadata from third-party accounting PDF layouts and aligning signatures cleanly above the employer signature line.',
        'Mapping interactive browser canvas coordinates accurately to PDF point coordinates when regenerating full batches.',
        'Designing a provider-agnostic dispatch layer so teams can switch from QR mode to Meta Cloud API without losing employee records.'
      ],
      learnings: [
        'Programmatic PDF text extraction (`pdfjs-dist`) and vector/image stamping (`pdf-lib`).',
        'Integrating messaging workflows with test-send validation, pacing controls, and clear error feedback.',
        'Designing administrative UX focused on operational clarity and safe pre-send verification.'
      ]
    }
  },
  {
    id: 'generador-recibos',
    category: 'automatizacion',
    year: '2026',
    screenshot: '',
    repoUrl: '',
    demoUrl: '',
    executionType: 'desktop',
    stack: ['Python', 'PySide6', 'SQLite', 'ReportLab', 'Pandas', 'OpenPyXL', 'PyMuPDF', 'PyInstaller'],
    es: {
      name: 'Generador de Recibos de Sueldo',
      shortTab: 'Generador .exe',
      categoryLabel: 'Automatización & Procesos',
      badge: 'Escritorio Windows · Offline (.exe)',
      shortDesc:
        'Aplicación de escritorio en Python para convertir planillas Excel de liquidación en recibos PDF A4 con vista previa obligatoria e historial SQLite.',
      cardProblem:
        'Emitir recibos desde planillas Excel exigía conservar importes exactos, evitar duplicados y archivar cada emisión sin depender de Internet.',
      cardSolution:
        'App de escritorio offline en Python (PySide6 + ReportLab) con lectura inteligente de Excel, vista previa PDF previa a emitir e historial en SQLite.',
      intro:
        'Aplicación de escritorio para Windows desarrollada en Python y PySide6, empaquetada como ejecutable independiente (`.exe`) para operar 100% de forma local y sin conexión a Internet. Automatiza la generación mensual de recibos de haberes en formato A4 vertical directamente desde archivos Excel (`.xlsx`).',
      problem:
        'Generar recibos individuales a partir de planillas de liquidación exige conservar los importes originales sin alteraciones, controlar registros duplicados, calcular valores hora de extras sin errores y mantener un archivo histórico organizado.',
      objective:
        'Brindar una herramienta de escritorio confiable, auditable y completamente offline que transforme planillas de liquidación en recibos PDF estandarizados, incorporando revisión previa obligatoria e historial persistente.',
      solution:
        'Se construyó una aplicación modular en Python con lectura inteligente de Excel mediante Pandas/OpenPyXL, generación de plantilla fija A4 con ReportLab, renderizado de vista previa real con PyMuPDF antes de confirmar la emisión, persistencia del historial en SQLite organizado automáticamente en `RECIBOS/<AÑO>/<MES>/` y compilación a `.exe` con PyInstaller.',
      features: [
        'Lectura flexible de archivos Excel (`.xlsx`) detectando automáticamente la hoja de liquidación, período, encabezados y registros.',
        'Conservación exacta de importes originales y cálculo seguro del valor hora en horas extras al 50% y 100% evitando divisiones por cero.',
        'Vista previa PDF real y revisión obligatoria empleado por empleado, con detección de advertencias y posibles duplicados.',
        'Plantilla fija A4 vertical (un recibo por página) con soporte preparado para columnas de descuentos actuales y futuros.',
        'Historial persistente en SQLite con almacenamiento estructurado por año y mes, protección contra sobrescritura y reimpresión directa.'
      ],
      architecture: [
        'Separación clara entre núcleo de negocio (`src/models.py`, `src/excel_processor.py`, `src/formatting.py`, `src/pdf_generator.py`, `src/history_manager.py`) e interfaz gráfica (`src/ui/main_window.py`, `preview_dialog.py`, `history_widget.py`).',
        'Base de datos embebida SQLite (`data/historial_recibos.db`) para trazabilidad de emisiones sin infraestructura externa.',
        'Suite de pruebas automatizadas (`tests/test_excel_and_pdf.py`) sobre una planilla de prueba para validar el procesamiento Excel y la generación PDF.',
        'Script de empaquetado (`build_exe.py`) con PyInstaller para distribución portable en Windows.'
      ],
      challenges: [
        'Garantizar consistencia numérica y de formato monetario al trasladar datos desde planillas Excel con columnas opcionales hacia un layout PDF fijo.',
        'Integrar una vista previa fiel del PDF dentro de PySide6 utilizando PyMuPDF para validar cada documento antes de guardarlo.',
        'Asegurar que el ejecutable compilado con PyInstaller resuelva correctamente rutas relativas de recursos, historial SQLite y carpetas de salida.'
      ],
      learnings: [
        'Arquitectura desacoplada en aplicaciones de escritorio Python separando lógica de negocio, persistencia y capa UI en Qt (PySide6).',
        'Buenas prácticas de validación previa y pruebas automatizadas en procesos sensibles vinculados a liquidación administrativa.',
        'Empaquetado y distribución de software Python offline para usuarios finales en Windows.'
      ]
    },
    en: {
      name: 'Payroll Receipt Generator (.exe)',
      shortTab: 'Generator .exe',
      categoryLabel: 'Automation & Processes',
      badge: 'Windows Desktop · Offline (.exe)',
      shortDesc:
        'Offline Python desktop application converting payroll Excel spreadsheets into A4 PDF receipts with mandatory preview and SQLite history.',
      cardProblem:
        'Generating receipts from Excel sheets required preserving exact figures, preventing duplicates, and archiving monthly runs fully offline.',
      cardSolution:
        'Standalone Python desktop app (PySide6 + ReportLab) with smart Excel parsing, mandatory A4 PDF preview before saving, and SQLite history.',
      intro:
        'Windows desktop application built with Python and PySide6, packaged as a standalone `.exe` executable that works 100% locally without Internet access. It automates monthly vertical A4 payroll receipt generation directly from `.xlsx` spreadsheets.',
      problem:
        'Issuing individual payroll receipts from Excel sheets requires preserving original monetary figures without distortion, preventing duplicate records, computing overtime hourly rates safely, and keeping an organized historical archive.',
      objective:
        'Deliver a reliable, auditable, fully offline desktop tool that converts liquidation spreadsheets into standardized PDF receipts with mandatory pre-generation review and persistent history.',
      solution:
        'Built a modular Python application using Pandas and OpenPyXL for flexible `.xlsx` parsing, ReportLab for consistent A4 PDF layout generation, PyMuPDF for real-time PDF preview prior to confirmation, SQLite for emission history organized under `RECIBOS/<YEAR>/<MONTH>/`, and PyInstaller for standalone Windows packaging.',
      features: [
        'Smart `.xlsx` reading that detects the payroll sheet automatically without relying on hardcoded sheet names.',
        'Exact preservation of source monetary figures and safe 50% / 100% overtime hourly rate calculation preventing divide-by-zero errors.',
        'Mandatory real PDF preview employee by employee, surfacing warnings and duplicate checks before file creation.',
        'Fixed vertical A4 layout (one receipt per page) prepared to handle optional discount columns seamlessly.',
        'Persistent SQLite history with year/month folder archiving, overwrite protection, and quick open/reprint actions.'
      ],
      architecture: [
        'Clean separation between core domain logic (`models.py`, `excel_processor.py`, `formatting.py`, `pdf_generator.py`, `history_manager.py`) and Qt desktop UI (`src/ui/`).',
        'Embedded SQLite database (`data/historial_recibos.db`) for zero-setup local traceability.',
        'Automated test suite (`tests/test_excel_and_pdf.py`) verifying Excel parsing and PDF generation on sample data.',
        'PyInstaller build pipeline (`build_exe.py`) producing a portable Windows executable.'
      ],
      challenges: [
        'Preserving exact numerical formatting and optional spreadsheet columns when mapping rows to a strict A4 PDF template.',
        'Rendering accurate PDF previews inside a PySide6 dialog via PyMuPDF before committing final files.',
        'Ensuring consistent relative path resolution for assets, SQLite storage, and output folders in both dev mode and compiled `.exe` builds.'
      ],
      learnings: [
        'Structuring maintainable Python desktop applications by separating UI widgets from data processing and persistence.',
        'Applying defensive validation and automated tests to sensitive administrative workflows.',
        'Packaging and deploying offline Python software for Windows end users.'
      ]
    }
  },
  {
    id: 'menu-qr',
    category: 'web-mobile',
    year: '2026',
    screenshot: '',
    repoUrl: '',
    demoUrl: 'https://menuqr-1298a.web.app',
    executionType: 'web',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'MercadoPago', 'Figma'],
    es: {
      name: 'MenuQR',
      shortTab: 'MenuQR',
      categoryLabel: 'Web & Mobile',
      badge: 'Multiplataforma · Demo en vivo',
      shortDesc:
        'Sistema de menú digital multiplataforma para gastronomía con panel de gestión, códigos QR exportables, Firebase y flujo de MercadoPago.',
      cardProblem:
        'Los locales gastronómicos asumían costos recurrentes de reimpresión ante cambios de precios y necesitaban una carta ágil desde el celular.',
      cardSolution:
        'Plataforma Flutter Web PWA y Android con Firebase, panel CRM, exportación de QR en PNG/PDF A4, integración con MercadoPago y SysAdmin.',
      intro:
        'Aplicación multiplataforma (Web PWA y Android) desarrollada en Flutter y Dart con backend en Firebase para que bares y restaurantes publiquen y actualicen su carta digital en tiempo real, generando códigos QR listos para compartir o imprimir.',
      problem:
        'Los comercios gastronómicos suelen depender de cartas impresas costosas de actualizar ante cambios de precios o disponibilidad, además de requerir una experiencia ágil desde cualquier teléfono móvil.',
      objective:
        'Diseñar y desarrollar una plataforma gastronómica autogestionable que cubra tanto la carta pública del cliente como el panel administrativo del comercio, la generación de códigos QR y la administración global.',
      solution:
        'Se diseñó la interfaz en Figma y se desarrolló en Flutter con gestión de estado mediante Riverpod y servicios serverless en Firebase (Authentication, Cloud Firestore, Storage y Hosting). Incluye módulo CRM para categorías y productos con compresión de imágenes, generador de QR exportable en PNG y PDF A4, flujo de pagos con MercadoPago y panel SysAdmin.',
      features: [
        'Carta digital pública responsiva accesible mediante enlace único y código QR por comercio.',
        'Panel CRM de autogestión: autenticación, recuperación de contraseña, perfil del local, categorías y productos con imágenes comprimidas.',
        'Generador de código QR de mesa con descarga directa en alta resolución (PNG) o documento imprimible (PDF A4) y enlace compartible.',
        'Módulo de integración con MercadoPago (`mercadopago_service.dart` y modal de pago) orientado a suscripciones.',
        'Panel SysAdmin separado para gestión administrativa de la plataforma.'
      ],
      architecture: [
        'Aplicación Flutter multiplataforma (Web PWA desplegada en Firebase Hosting y soporte Android) con diseño responsivo.',
        'Arquitectura por capas en `lib/`: `models/` (categoría, producto, usuario), `providers/` (Riverpod), `services/` (Auth, Firestore, Storage, MercadoPago), `screens/` (`auth/`, `crm/`, `sysadmin/`) y `widgets/`.',
        'Backend serverless basado en Firebase Authentication, Cloud Firestore y Firebase Storage.',
        'Sistema visual consistente (`japandi_theme.dart`) y prototipado previo de pantallas en Figma.'
      ],
      challenges: [
        'Soportar una misma base de código para Web PWA y dispositivos móviles manteniendo buena experiencia táctil y carga liviana de imágenes.',
        'Generar archivos QR descargables y compartibles en formatos PNG y PDF A4 directamente desde Flutter.',
        'Organizar roles diferenciados entre vista pública, comercio autenticado y panel SysAdmin con estado reactivo.'
      ],
      learnings: [
        'Gestión de estado escalable en Flutter mediante Riverpod y separación limpia de servicios Firebase.',
        'Despliegue de aplicaciones Flutter Web como PWA en Firebase Hosting con reescritura SPA.',
        'Integración de flujos de pago y modelado de productos orientados a comercios reales.'
      ]
    },
    en: {
      name: 'MenuQR',
      shortTab: 'MenuQR',
      categoryLabel: 'Web & Mobile',
      badge: 'Cross-Platform · Live Demo',
      shortDesc:
        'Cross-platform digital menu system for hospitality businesses with CRM management, printable QR codes, Firebase, and MercadoPago flow.',
      cardProblem:
        'Hospitality venues faced recurring print costs whenever prices changed and needed a fast, mobile-first menu experience.',
      cardSolution:
        'Flutter Web PWA and Android platform powered by Firebase, featuring a merchant CRM, PNG/PDF A4 QR export, MercadoPago flow, and SysAdmin panel.',
      intro:
        'Cross-platform application (Web PWA & Android) built with Flutter, Dart, and Firebase enabling bars and restaurants to publish and update their digital menu in real time while generating print-ready QR codes.',
      problem:
        'Hospitality venues frequently incur printing costs whenever prices or item availability change, while customers expect a fast, mobile-friendly menu accessible directly from their phones.',
      objective:
        'Design and build a self-managed digital menu platform covering the public customer menu, business CRM dashboard, QR code generation, and platform-level administration.',
      solution:
        'Prototyped in Figma and implemented with Flutter, Riverpod state management, and Firebase serverless services (Authentication, Cloud Firestore, Storage, and Hosting). Includes category and product management with image compression, high-resolution PNG/PDF A4 QR export, MercadoPago integration flow, and a dedicated SysAdmin dashboard.',
      features: [
        'Responsive public digital menu accessible via unique business link and table QR code.',
        'Self-service CRM panel: authentication, password recovery, store profile, categories, and products with image compression.',
        'Table QR generator with high-resolution PNG download, print-ready A4 PDF export, and shareable link copy.',
        'MercadoPago payment integration flow (`mercadopago_service.dart` and payment modal) designed for merchant plans.',
        'Dedicated SysAdmin module for global platform oversight.'
      ],
      architecture: [
        'Single Flutter codebase targeting Web PWA (deployed on Firebase Hosting) and Android with responsive breakpoints.',
        'Layered folder structure in `lib/`: `models/`, `providers/` (Riverpod), `services/` (Auth, Firestore, Storage, MercadoPago), `screens/` (`auth/`, `crm/`, `sysadmin/`), and `widgets/`.',
        'Serverless cloud backend powered by Firebase Authentication, Cloud Firestore, and Firebase Storage.',
        'Custom design system (`japandi_theme.dart`) aligned with initial Figma prototypes.'
      ],
      challenges: [
        'Maintaining consistent UI responsiveness and fast image loading across both Web PWA and mobile form factors.',
        'Exporting crisp, high-resolution PNG and A4 PDF QR documents reliably across platforms from Flutter.',
        'Separating public menu views, authenticated merchant CRM workflows, and SysAdmin access cleanly.'
      ],
      learnings: [
        'Reactive state management in Flutter with Riverpod and modular Firebase service layers.',
        'Deploying Flutter Web PWAs on Firebase Hosting with SPA routing configuration.',
        'Structuring multi-role SaaS-style applications from Figma design through production deployment.'
      ]
    }
  },
  {
    id: 'encuesta-nutricion',
    category: 'datos',
    year: '2025',
    screenshot: '',
    repoUrl: '',
    demoUrl: '',
    executionType: 'php',
    stack: ['PHP', 'MySQL', 'SQL', 'JavaScript', 'Chart.js', 'HTML5', 'CSS3', 'MVC'],
    es: {
      name: 'Evaluación Nutricional Clínica',
      shortTab: 'Nutrición MVC',
      categoryLabel: 'Web & Datos',
      badge: 'Fullstack MVC · Dashboard Analítico',
      shortDesc:
        'Sistema web en arquitectura MVC para relevamiento de encuestas nutricionales, clasificación de riesgo y panel docente con estadísticas en Chart.js.',
      cardProblem:
        'Relevar encuestas en papel o planillas aisladas dificultaba consolidar respuestas, clasificar riesgos y filtrar datos por carrera o edad.',
      cardSolution:
        'Sistema web MVC en PHP, MySQL y Chart.js con encuesta paso a paso, CRUD de formularios/preguntas y dashboard docente con filtros combinados.',
      intro:
        'Aplicación web desarrollada para la Cátedra de Nutrición de la Carrera de Enfermería. Combina un formulario guiado paso a paso para estudiantes de distintas carreras con un Panel Docente protegido por autenticación para administrar formularios, preguntas y analizar resultados estadísticos.',
      problem:
        'Relevar encuestas nutricionales en papel o planillas aisladas dificulta consolidar respuestas, clasificar niveles de riesgo nutricional y cruzar información por carrera, edad o período de tiempo.',
      objective:
        'Digitalizar la captura de evaluaciones nutricionales en una base de datos relacional y ofrecer a los docentes un dashboard visual con filtros combinados y gestión dinámica de formularios y preguntas.',
      solution:
        'Se implementó un sistema web en PHP, MySQL y JavaScript siguiendo una estructura MVC (`modelo/`, `vista/`, `controlador/`), junto con scripts SQL de esquema y migración (`nutricion.sql`, `migracion_formularios.sql`). El panel docente integra Chart.js para visualizar distribución de riesgo y desglose por carrera y pregunta.',
      features: [
        'Encuesta pública guiada paso a paso con selección de formulario, datos básicos y devolución inmediata de recomendación al finalizar.',
        'Panel Docente autenticado con tres módulos: Dashboard analítico, Gestión de Formularios y Gestión de Preguntas/Opciones.',
        'Visualización interactiva con Chart.js: tarjetas resumen de riesgo (Sin Riesgo, Leve, Moderado, Severo), gráfico de dona, barras por carrera y análisis por pregunta.',
        'Motor de filtros combinados por formulario, edad mínima/máxima, carrera, rango de fechas y pregunta específica.',
        'Visualización detallada de respuestas por persona y operaciones CRUD completas sobre formularios y preguntas.'
      ],
      architecture: [
        'Arquitectura MVC en PHP y JavaScript: `modelo/` (`index.php`, `index.js`), `controlador/` (`app.php`, `dashboard.php`, `filtros.php`, `formularios.php`, `login.php`, `main_admin.php`) y `vista/` (`dashboard.html`, `dashboard.js`, `login.html`, `estilo/estilo.css`).',
        'Base de datos relacional MySQL (`nutricion.sql`) con migración evolutiva (`migracion_formularios.sql`) y normalización de codificación (`fix_encoding.sql`).',
        'Comunicación asíncrona desde JavaScript hacia endpoints PHP para carga dinámica de formularios, filtrado en tiempo real y actualización de gráficos Chart.js.'
      ],
      challenges: [
        'Modelar formularios y preguntas dinámicas en MySQL manteniendo integridad referencial con las evaluaciones ya registradas.',
        'Construir consultas SQL filtrables por múltiples criterios combinados (formulario, edad, carrera, fechas y pregunta) con respuestas consistentes para los gráficos.',
        'Asegurar compatibilidad de codificación de caracteres (UTF-8) entre la base de datos, PHP y la interfaz web.'
      ],
      learnings: [
        'Diseño de bases de datos relacionales y scripts de migración SQL para sistemas con contenido administrable.',
        'Organización de proyectos web en patrón MVC separando acceso a datos, lógica de controladores y vistas.',
        'Transformación de datos tabulares en tableros visuales claros para la toma de decisiones académicas.'
      ]
    },
    en: {
      name: 'Clinical Nutritional Assessment',
      shortTab: 'Nutrition MVC',
      categoryLabel: 'Web & Data',
      badge: 'Fullstack MVC · Analytics Dashboard',
      shortDesc:
        'MVC web application for clinical nutritional surveys, risk classification, and an authenticated faculty dashboard with Chart.js analytics.',
      cardProblem:
        'Paper surveys and isolated sheets made it hard to consolidate entries, classify nutritional risk, and segment insights by major or age.',
      cardSolution:
        'PHP, MySQL, and Chart.js MVC web platform with a guided survey, dynamic form/question CRUD, and a filterable faculty analytics dashboard.',
      intro:
        'Web application built for the Nutrition Chair of the Nursing program. It pairs a step-by-step student assessment survey with an authenticated Faculty Dashboard for managing forms and questions and visualizing aggregated nutritional risk metrics.',
      problem:
        'Collecting nutritional surveys manually or in disconnected spreadsheets makes it difficult to consolidate entries, classify risk levels consistently, and filter insights by major, age range, or date.',
      objective:
        'Digitize nutritional survey collection into a relational database and equip instructors with an interactive analytics dashboard featuring multi-criteria filtering and dynamic form/question management.',
      solution:
        'Implemented a PHP, MySQL, and JavaScript web application structured around an MVC pattern (`modelo/`, `vista/`, `controlador/`) with SQL schema and migration scripts (`nutricion.sql`, `migracion_formularios.sql`). The faculty dashboard integrates Chart.js to visualize risk distribution and breakdowns by major and question.',
      features: [
        'Step-by-step public survey with form selection, basic participant fields, progress tracking, and immediate feedback modal upon completion.',
        'Authenticated Faculty Panel with three tabs: Analytics Dashboard, Form Management, and Question/Option Management.',
        'Interactive Chart.js visualizations: summary KPI cards (No Risk, Mild, Moderate, Severe), doughnut chart, bar chart by academic major, and per-question analysis.',
        'Combined filtering engine by form, min/max age, major, date range, and specific question.',
        'Detailed per-respondent breakdown and full CRUD operations for forms, prompts, and weighted answer options.'
      ],
      architecture: [
        'MVC structure in PHP and JavaScript: `modelo/` (`index.php`, `index.js`), `controlador/` (`app.php`, `dashboard.php`, `filtros.php`, `formularios.php`, `login.php`, `main_admin.php`), and `vista/` (`dashboard.html`, `dashboard.js`, `login.html`, `estilo/estilo.css`).',
        'Relational MySQL database (`nutricion.sql`) with schema migration (`migracion_formularios.sql`) and UTF-8 encoding cleanup (`fix_encoding.sql`).',
        'Asynchronous JavaScript requests against PHP controllers for dynamic form rendering, live filtering, and chart updates.'
      ],
      challenges: [
        'Modeling configurable forms and weighted questions in MySQL while preserving relational integrity with submitted responses.',
        'Writing multi-parameter SQL filter queries (form, age range, major, dates, question) feeding multiple chart widgets consistently.',
        'Handling UTF-8 character encoding cleanly across SQL scripts, PHP responses, and frontend views.'
      ],
      learnings: [
        'Relational database design and incremental SQL migrations for configurable web platforms.',
        'Applying the MVC pattern cleanly in PHP/JS projects without heavy framework overhead.',
        'Turning raw survey entries into actionable visual dashboards for academic staff.'
      ]
    }
  }
];

/**
 * Generador compartido de vistas previas de arquitectura y flujo de datos.
 * Si se configura `project.screenshot`, renderiza automáticamente la captura real.
 */
window.renderProjectVisual = function (project, lang) {
  const t = window.PORTFOLIO_I18N[lang] || window.PORTFOLIO_I18N.es;
  const localized = project[lang] || project.es;

  if (project.screenshot) {
    return `
      <figure class="visual-frame is-real">
        <img src="${project.screenshot}" alt="${localized.name}" loading="lazy" />
        <figcaption class="visual-caption">${t.projects.realCaption}</figcaption>
      </figure>
    `;
  }

  let body = '';
  switch (project.id) {
    case 'gestor-recibos':
      body = `
        <div class="ui-schematic sch-gestor" aria-hidden="true">
          <div class="sch-win">
            <div class="sch-topbar">
              <span class="sch-dots"><i></i><i></i><i></i></span>
              <span class="sch-title">gestor-recibos · Node.js + Express + PDF + WhatsApp</span>
            </div>
            <div class="sch-split">
              <div class="sch-panel">
                <div class="sch-kicker">PDF + FIRMA PNG</div>
                <div class="sch-line w-85"></div>
                <div class="sch-line w-65"></div>
                <div class="sch-sig-box">Firma Empleador (X/Y)</div>
              </div>
              <div class="sch-panel">
                <div class="sch-kicker">LOTE DE ENVÍO</div>
                <div class="sch-item"><span>Empleado A · PDF</span><b class="tag-cyan">Firmado</b></div>
                <div class="sch-item"><span>Empleado B · PDF</span><b class="tag-blue">WhatsApp QR</b></div>
                <div class="sch-item"><span>Meta Cloud API</span><b class="tag-violet">Integrado</b></div>
              </div>
            </div>
          </div>
        </div>`;
      break;

    case 'generador-recibos':
      body = `
        <div class="ui-schematic sch-generador" aria-hidden="true">
          <div class="sch-win">
            <div class="sch-topbar">
              <span class="sch-dots"><i></i><i></i><i></i></span>
              <span class="sch-title">GeneradorRecibos.exe · Python + PySide6 + SQLite</span>
            </div>
            <div class="sch-pipeline">
              <div class="sch-node">
                <span class="sch-kicker">ENTRADA</span>
                <strong>Liquidación .xlsx</strong>
                <small>Pandas / OpenPyXL</small>
              </div>
              <div class="sch-arrow">→</div>
              <div class="sch-node active">
                <span class="sch-kicker">VISTA PREVIA</span>
                <strong>Revisión PDF A4</strong>
                <small>ReportLab + PyMuPDF</small>
              </div>
              <div class="sch-arrow">→</div>
              <div class="sch-node">
                <span class="sch-kicker">HISTORIAL</span>
                <strong>SQLite Local</strong>
                <small>Año / Mes (Offline)</small>
              </div>
            </div>
          </div>
        </div>`;
      break;

    case 'menu-qr':
      body = `
        <div class="ui-schematic sch-menuqr" aria-hidden="true">
          <div class="sch-win">
            <div class="sch-topbar">
              <span class="sch-dots"><i></i><i></i><i></i></span>
              <span class="sch-title">MenuQR · Flutter + Firebase + MercadoPago</span>
            </div>
            <div class="sch-menu-grid">
              <div class="sch-phone">
                <div class="sch-phone-head">
                  <strong>Carta Digital</strong>
                  <span class="tag-cyan">PWA</span>
                </div>
                <div class="sch-menu-row"><span>Categorías</span><b>Firestore</b></div>
                <div class="sch-menu-row"><span>Productos</span><b>En vivo</b></div>
                <div class="sch-menu-row"><span>Suscripción</span><b>MercadoPago</b></div>
              </div>
              <div class="sch-qr-panel">
                <div class="sch-qr-grid">
                  <span></span><span></span><span class="q-acc"></span>
                  <span></span><span class="q-acc"></span><span></span>
                  <span class="q-acc"></span><span></span><span></span>
                </div>
                <strong>QR PNG / PDF A4</strong>
                <small>CRM + SysAdmin</small>
              </div>
            </div>
          </div>
        </div>`;
      break;

    case 'encuesta-nutricion':
    default:
      body = `
        <div class="ui-schematic sch-nutri" aria-hidden="true">
          <div class="sch-win">
            <div class="sch-topbar">
              <span class="sch-dots"><i></i><i></i><i></i></span>
              <span class="sch-title">Evaluación Nutricional · PHP MVC + MySQL + Chart.js</span>
            </div>
            <div class="sch-nutri-grid">
              <div class="sch-kpis">
                <div class="sch-kpi"><span>Sin Riesgo</span><i class="bar-c"></i></div>
                <div class="sch-kpi"><span>Leve</span><i class="bar-b"></i></div>
                <div class="sch-kpi"><span>Moderado</span><i class="bar-v"></i></div>
                <div class="sch-kpi"><span>Severo</span><i class="bar-r"></i></div>
              </div>
              <div class="sch-chart-box">
                <div class="sch-kicker">PANEL DOCENTE · FILTROS SQL</div>
                <div class="sch-bars">
                  <span style="height:82%"></span>
                  <span style="height:60%"></span>
                  <span style="height:46%"></span>
                  <span style="height:70%"></span>
                  <span style="height:36%"></span>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      break;
  }

  return `
    <figure class="visual-frame is-schematic">
      ${body}
      <figcaption class="visual-caption">${t.projects.visualCaption}</figcaption>
    </figure>
  `;
};
