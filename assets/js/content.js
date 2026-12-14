/* ==========================================================================
   Manuel David Maya Rosero — Portfolio content, in Spanish / English / French.
   Structured data consumed by app.js. Edit copy here; layout lives in index.html.
   ========================================================================== */

window.SITE = {

  meta: {
    name: "Manuel David Maya Rosero",
    initials: "MM",
    role: { es: "AI Software Engineer · Datos e IA", en: "AI Software Engineer · Data & AI", fr: "AI Software Engineer · Data & IA" },
    email: "manueldmaya@gmail.com",
    phoneDisplay: "+33 7 67 30 41 69",
    phoneHref: "+33767304169",
    location: { es: "París, Francia", en: "Paris, France", fr: "Paris, France" },
    linkedinUser: "manueldmaya",
    linkedinUrl: "https://www.linkedin.com/in/manueldmaya",
    githubUser: "Manuelma4",
    githubUrl: "https://github.com/Manuelma4",
    cvFiles: {
      es: "assets/files/CV_ManuelDavid_MAYAROSERO_Engineering.pdf",
      en: "assets/files/CV_ManuelDavid_MAYAROSERO_Engineering.pdf",
      fr: "assets/files/CV_Manuel_David_MAYAROSERO_FR.pdf"
    }
  },

  ui: {
    es: {
      skills_familiar: "También he trabajado con",
      tl_more: "Ver {n} logros más",
      tl_less: "Ver menos",
      dg_zoom: "Ampliar diagrama",
      dg_close: "Cerrar",
      dg_zoom_hint: "Desplázate para recorrer el diagrama",
      nav_home: "Inicio",
      nav_about: "Perfil",
      nav_work: "Arquitectura",
      nav_education: "Formación",
      nav_experience: "Experiencia",
      nav_projects: "Proyectos",
      nav_skills: "Habilidades",
      nav_certifications: "Certificaciones",
      nav_contact: "Contacto",
      language_selector: "Seleccionar idioma",
      hero_role_line: "AI Software Engineer — Ingeniería de Datos, Backend, IA",
      cmd_home: "whoami",
      cmd_about: "cat about.md",
      cmd_work: "ls -l ~/architecture",
      cmd_experience: "cat experience.log",
      cmd_projects: "ls ~/projects",
      cmd_education: "cat education.md",
      cmd_skills: "cat skills.md",
      cmd_certifications: "ls ~/certifications",
      cmd_contact: "cat contact.txt",
      smi_title: "manuel-smi",
      desk_dock: "Aplicaciones",
      desk_profile: "perfil.md",
      desk_cv: "CV.pdf",
      desk_wallpaper: "Cambiar el fondo",
      desk_min: "Minimizar",
      desk_max: "Maximizar",
      bar_hide: "Ocultar la barra superior",
      bar_show: "Mostrar la barra superior",
      desk_files: "archivos",
      desk_settings: "Ajustes",
      desk_stickers_reset: "Recolocar los stickers",
      files_path: "Ruta",
      files_pick: "Elige un archivo para leerlo.",
      files_run: "Ejecutar",
      files_open: "Ver en el perfil",
      files_link: "Abrir el enlace",
      set_wallpaper: "Fondo de pantalla",
      set_wp1: "Azufral",
      set_wp2: "Cielo",
      set_wp3: "Circuito",
      set_theme: "Tema",
      set_light: "Claro",
      set_dark: "Oscuro",
      set_lang: "Idioma",
      set_bar: "Barra superior",
      set_shown: "Visible",
      set_hidden: "Oculta",
      set_sound: "Sonido de bs48",
      set_on: "Activado",
      set_off: "Desactivado",
      set_keys: "Atajos de teclado",
      key_snap: "Alt + Mayús + ← →   media pantalla",
      key_max: "Alt + Mayús + ↑ ↓   pantalla completa y volver",
      key_min: "Alt + Mayús + M     minimizar",
      key_next: "Alt + Mayús + W     siguiente ventana",
      key_term: "Alt + Mayús + T     terminal",
      key_set: "Alt + Mayús + S     ajustes",
      set_local: "Todo esto se guarda solo en este navegador.",
      cert_verify: "Verificar la credencial",
      desk_close: "Cerrar",
      desk_idle: "perfil.md está cerrado.",
      desk_reopen: "Abrir perfil.md",
      desk_hint: ">_ prueba el terminal: ls, cat, open",
      game_file: "pipeline.sh",
      game_help: "Gira las piezas hasta conectar todas las tablas con la fuente.",
      game_grid: "Tablero de pipeline",
      game_linked: "conectadas",
      game_moves: "giros",
      game_new: "Nuevo tablero",
      game_won: "Pipeline en verde en {n} giros.",
      game_keys: "Clic o Enter: girar · Mayús + clic: al revés · flechas: moverse",
      game_score: "puntos",
      game_best: "récord",
      bs_sound: "Sonido",
      bs_scores: "Mejores partidas",
      bs_noscores: "Aún no hay partidas terminadas.",
      bs_file: "bs48.sh",
      bs_difficulty: "Dificultad",
      bs_easy: "Fácil",
      bs_normal: "Normal",
      bs_hard: "Difícil",
      bs_change: "¿Empezar una partida en modo {level}? Perderás el tablero actual.",
      bs_ceiling: "Margen de {misses} fallos",
      bs_rescue: "Protección desde {rescue}",
      bs_next: "Siguiente",
      bs_margin: "Hasta bajar",
      bs_how: "Cómo jugar",
      bs_help: "Junta burbujas iguales hasta llegar a 2048. Los aros marcan la primera fusión. Tres ochos dejan un 16 y un 8. En los disparos y las filas nuevas solo salen 2, 4, 8, 16 y 32. Las burbujas protegidas vuelven a subir si se sueltan.",
      bs_danger: "Ese tiro termina la partida.",
      bs_board: "Tablero de bs48.sh",
      bs_won: "Llegaste a 2048. Puedes seguir jugando.",
      bs_lost: "Las burbujas cruzaron la línea. Fin de la partida.",
      bs_keys: "Apunta y suelta, o usa ← → y Espacio. Cada fallo apaga un punto. Cuando se acaban, baja el techo. Cada fusión extra del mismo tiro recupera un punto, o dos si forma un 128 o más.",
      shell_file: "terminal",
      shell_input: "Comando",
      shell_output: "Salida del terminal",
      shell_welcome: "Este sitio como un repositorio. Escribe help para ver los comandos; Tab completa nombres.",
      shell_help: "ls [ruta]        lista archivos y carpetas\ncd <carpeta>     entra en una carpeta (cd .. sube, cd vuelve a ~)\ncat <archivo>    muestra un archivo\nopen <archivo>   lo abre en el perfil, o abre su enlace\ntree             muestra todo el árbol\ngit remote -v    enlace al repositorio\nwhoami · pwd · date · history · clear\nlang es|en|fr    cambia el idioma\ntheme            cambia entre claro y oscuro\n./pipeline.sh · ./bs48.sh    abre un juego\nexit             cierra la terminal",
      shell_notfound: "comando no encontrado. Prueba help",
      shell_nofile: "no existe el archivo o la carpeta",
      shell_isdir: "es una carpeta: usa ls o cd",
      shell_notdir: "no es una carpeta",
      shell_opening: "abriendo",
      shell_denied: "permiso denegado: buen intento.",
      shell_usage: "uso",
      shell_more: "más: open",
      hero_lede: "Construyo software de punta a punta: servicios backend y plataformas internas, los pipelines de datos que los alimentan y funciones de IA cuando de verdad aportan.",
      hero_status: "AI Software Architect en MODUO Ingénierie · desde sept. 2026",
      cta_cv: "Descargar CV",
      cta_contact: "Contactarme",
      cta_projects: "Ver proyectos",
      about_eyebrow: "Perfil",
      about_title: "Sobre mí",
      about_lede: "Ingeniero de software colombiano en París: backend, ingeniería de datos e IA aplicada, con una segunda mirada desde la economía digital.",
      work_eyebrow: "Casos de estudio",
      work_title: "Aplicaciones y plataformas que he diseñado y hecho evolucionar",
      work_lede: "Diez casos, cada uno con la arquitectura que pedía su problema. Abre uno para ver su diagrama, su stack y sus atributos de calidad.",
      work_kind_professional: "Profesional",
      work_fig: "Fig.",
      work_cicd: "CI/CD",
      work_replicas: "réplicas",
      work_qualities: "Atributos de calidad",
      work_stack: "Stack",
      work_show: "Ver detalle y arquitectura", work_hide: "Ocultar detalle", work_expand_all: "Desplegar todo", work_collapse_all: "Replegar todo", work_count: "{n} casos", work_open_count: "{n} abiertos", work_open_count_1: "{n} abierto",
      quality_scalability: "Escalabilidad",
      quality_availability: "Disponibilidad",
      quality_operability: "Operabilidad",
      quality_maintainability: "Mantenibilidad",
      quality_security: "Seguridad",
      quality_observability: "Observabilidad",
      quality_reproducibility: "Reproducibilidad",
      quality_testability: "Pruebas",
      edu_eyebrow: "Formación académica",
      edu_title: "Formación",
      edu_lede: "Un recorrido entre Bogotá y París: Ingeniería de Sistemas y Computación, un programa de ingeniería en Télécom Paris y el doble diploma M2 IREN.",
      exp_eyebrow: "Trayectoria profesional",
      exp_title: "Experiencia",
      exp_lede: "Roles en desarrollo de software, ingeniería de datos e IA aplicada, en Colombia y Francia.",
      proj_eyebrow: "Proyectos personales y académicos",
      proj_title: "Proyectos",
      proj_lede: "Proyectos personales y trabajo académico por institución. Filtra por área para ir directo al software.",
      filter_label: "Filtrar proyectos por área",
      filter_all: "Todo",
      filter_software: "Software",
      filter_ml: "ML y datos",
      filter_econ: "Economía digital",
      projects_open_pdf: "Abrir PDF",
      skills_eyebrow: "Caja de herramientas",
      skills_title: "Habilidades técnicas",
      skills_lede: "Las herramientas con las que trabajo, agrupadas según para qué las uso.",
      lang_title: "Idiomas",
      certs_eyebrow: "Aprendizaje continuo",
      certs_title: "Certificaciones",
      certs_lede: "Organizadas por nivel y proveedor; cada una enlaza a su verificación oficial.",
      certs_issued: "Emitido",
      certs_expires: "Expira",
      certs_credential: "ID de credencial",
      certs_number: "Número de certificación",
      certs_verify: "Verificar credencial",
      certs_more_skills: "más",
      certs_view_all: "Ver todas en LinkedIn",
      certs_stat_total: "Credenciales",
      certs_stat_certification: "Certificaciones",
      certs_stat_micro: "Microcertificaciones",
      certs_stat_knowledge: "Knowledge badges",
      certs_category_certification: "Certificaciones",
      certs_category_certification_desc: "Certificaciones profesionales verificables.",
      certs_category_micro: "Microcertificaciones",
      certs_category_micro_desc: "Credenciales prácticas basadas en habilidades demostradas, incluidas Microsoft Applied Skills.",
      certs_category_knowledge: "Knowledge Badges",
      certs_category_knowledge_desc: "Credenciales de formación y conocimiento por tecnología.",
      certs_credentials: "credenciales",
      certs_credentials_1: "credencial",
      certs_badge_alt: "Badge de",
      certs_type_knowledge: "Knowledge Badges",
      certs_type_knowledge_1: "Knowledge Badge",
      certs_type_micro: "Microcredenciales",
      certs_type_micro_1: "Microcredencial",
      certs_type_certification: "Certificaciones profesionales",
      certs_type_certification_1: "Certificación profesional",
      certs_type_applied: "Microsoft Applied Skills",
      certs_type_applied_1: "Microsoft Applied Skill",
      contact_eyebrow: "Contacto",
      contact_title: "Hablemos",
      contact_lede: "¿Hablamos de software, datos o IA? Escríbeme o descarga mi CV completo.",
      contact_cta_email: "Escribir un correo",
      contact_cta_cv: "Descargar CV completo",
      contact_copy: "Copiar correo",
      contact_copied: "Copiado",
      contact_label_email: "Correo",
      contact_label_phone: "Teléfono",
      footer_rights: "Todos los derechos reservados.",
      footer_source: "Código fuente",      scroll_top: "Volver arriba",
      theme_toggle: "Cambiar entre tema claro y oscuro",
      menu_toggle: "Abrir menú",
      skip_link: "Ir al contenido",
      palette_open: "Abrir la paleta de comandos",
      palette_hint: "Comandos",
      palette_placeholder: "Escribe un comando o una sección…",
      palette_empty: "Sin resultados",
      palette_group_go: "Ir a",
      palette_group_actions: "Acciones",
      palette_group_lang: "Idioma",
      palette_theme: "Cambiar tema claro / oscuro",
      palette_copy_email: "Copiar correo electrónico",
      palette_open_github: "Abrir GitHub",
      palette_open_linkedin: "Abrir LinkedIn",
      palette_download_cv: "Descargar CV",
      palette_nav_hint: "navegar",
      palette_enter_hint: "abrir",
      palette_esc_hint: "cerrar",
      work_kind_academic: "Proyecto académico en equipo"
    },
    en: {
      skills_familiar: "Also worked with",
      tl_more: "Show {n} more",
      tl_less: "Show less",
      dg_zoom: "Enlarge diagram",
      dg_close: "Close",
      dg_zoom_hint: "Scroll to move around the diagram",
      nav_home: "Home",
      nav_about: "Profile",
      nav_work: "Architecture",
      nav_education: "Education",
      nav_experience: "Experience",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_certifications: "Certifications",
      nav_contact: "Contact",
      language_selector: "Select language",
      hero_role_line: "AI Software Engineer — Data Engineering, Backend, AI",
      cmd_home: "whoami",
      cmd_about: "cat about.md",
      cmd_work: "ls -l ~/architecture",
      cmd_experience: "cat experience.log",
      cmd_projects: "ls ~/projects",
      cmd_education: "cat education.md",
      cmd_skills: "cat skills.md",
      cmd_certifications: "ls ~/certifications",
      cmd_contact: "cat contact.txt",
      smi_title: "manuel-smi",
      desk_dock: "Applications",
      desk_profile: "profile.md",
      desk_cv: "CV.pdf",
      desk_wallpaper: "Change wallpaper",
      desk_min: "Minimize",
      desk_max: "Maximize",
      bar_hide: "Hide the top bar",
      bar_show: "Show the top bar",
      desk_files: "files",
      desk_settings: "Settings",
      desk_stickers_reset: "Put the stickers back",
      files_path: "Path",
      files_pick: "Pick a file to read it.",
      files_run: "Run",
      files_open: "Show in the profile",
      files_link: "Open the link",
      set_wallpaper: "Wallpaper",
      set_wp1: "Azufral",
      set_wp2: "Sky",
      set_wp3: "Circuit",
      set_theme: "Theme",
      set_light: "Light",
      set_dark: "Dark",
      set_lang: "Language",
      set_bar: "Top bar",
      set_shown: "Shown",
      set_hidden: "Hidden",
      set_sound: "Sound in bs48",
      set_on: "On",
      set_off: "Off",
      set_keys: "Keyboard shortcuts",
      key_snap: "Alt + Shift + ← →   half of the screen",
      key_max: "Alt + Shift + ↑ ↓   full screen and back",
      key_min: "Alt + Shift + M     minimise",
      key_next: "Alt + Shift + W     next window",
      key_term: "Alt + Shift + T     terminal",
      key_set: "Alt + Shift + S     settings",
      set_local: "All of this is kept in this browser only.",
      cert_verify: "Verify the credential",
      desk_close: "Close",
      desk_idle: "profile.md is closed.",
      desk_reopen: "Open profile.md",
      desk_hint: ">_ try the terminal: ls, cat, open",
      game_file: "pipeline.sh",
      game_help: "Rotate the pieces until every table is connected to the source.",
      game_grid: "Pipeline board",
      game_linked: "connected",
      game_moves: "turns",
      game_new: "New board",
      game_won: "Pipeline green in {n} turns.",
      game_keys: "Click or Enter: rotate · Shift + click: the other way · arrows: move",
      game_score: "points",
      game_best: "best",
      bs_sound: "Sound",
      bs_scores: "Best games",
      bs_noscores: "No finished games yet.",
      bs_file: "bs48.sh",
      bs_difficulty: "Difficulty",
      bs_easy: "Easy",
      bs_normal: "Normal",
      bs_hard: "Hard",
      bs_change: "Start a new game on {level}? You will lose the current board.",
      bs_ceiling: "{misses} misses per drop",
      bs_rescue: "Protected from {rescue}",
      bs_next: "Next",
      bs_margin: "Misses left",
      bs_how: "How to play",
      bs_help: "Merge equal bubbles to reach 2048. Rings show the first merge. Three 8s leave a 16 and an 8. Shots and new rows only contain 2, 4, 8, 16 and 32. Protected bubbles float back up if detached.",
      bs_danger: "That shot ends the game.",
      bs_board: "bs48.sh board",
      bs_won: "You reached 2048. You can keep playing.",
      bs_lost: "The bubbles crossed the line. Game over.",
      bs_keys: "Aim and release, or use ← → and Space. Each miss costs one dot. When the dots run out, the ceiling drops. Each extra merge in a shot restores one dot, or two if it makes 128 or more.",
      shell_file: "terminal",
      shell_input: "Command",
      shell_output: "Terminal output",
      shell_welcome: "This site as a repository. Type help for the commands; Tab completes names.",
      shell_help: "ls [path]        list files and folders\ncd <folder>      enter a folder (cd .. goes up, cd goes back to ~)\ncat <file>       print a file\nopen <file>      open it in the profile, or open its link\ntree             print the whole tree\ngrep <text>      search every file\nman <command>    explain a command\nneofetch         about this site\nfiles · settings open those windows\ngit remote -v    link to the repository\nwhoami · pwd · date · history · clear\nlang es|en|fr    switch language\ntheme            switch between light and dark\n./pipeline.sh · ./bs48.sh    open a game\nexit             close the terminal\n\nTab completes; → accepts the grey suggestion after the cursor.",
      shell_notfound: "command not found. Try help",
      shell_nofile: "no such file or directory",
      shell_isdir: "is a directory: use ls or cd",
      shell_notdir: "not a directory",
      shell_opening: "opening",
      shell_denied: "permission denied: nice try.",
      shell_usage: "usage",
      shell_more: "more: open",
      hero_lede: "I build software end to end: backend services and internal platforms, the data pipelines that feed them, and AI features where they genuinely help.",
      hero_status: "AI Software Architect at MODUO Ingénierie · since Sept 2026",
      cta_cv: "Download CV",
      cta_contact: "Get in touch",
      cta_projects: "View projects",
      about_eyebrow: "Profile",
      about_title: "About me",
      about_lede: "A Colombian software engineer in Paris: backend, data engineering and applied AI, with a second lens from digital economics.",
      work_eyebrow: "Case studies",
      work_title: "Applications and platforms I've designed and evolved",
      work_lede: "Ten cases, each with the architecture its problem called for. Open one to see its diagram, stack and quality attributes.",
      work_kind_professional: "Professional",
      work_fig: "Fig.",
      work_cicd: "CI/CD",
      work_replicas: "replicas",
      work_qualities: "Quality attributes",
      work_stack: "Stack",
      work_show: "Show details and architecture", work_hide: "Hide details", work_expand_all: "Expand all", work_collapse_all: "Collapse all", work_count: "{n} cases", work_open_count: "{n} open", work_open_count_1: "{n} open",
      quality_scalability: "Scalability",
      quality_availability: "Availability",
      quality_operability: "Operability",
      quality_maintainability: "Maintainability",
      quality_security: "Security",
      quality_observability: "Observability",
      quality_reproducibility: "Reproducibility",
      quality_testability: "Testing",
      edu_eyebrow: "Academic background",
      edu_title: "Education",
      edu_lede: "A journey between Bogotá and Paris: Systems and Computer Engineering, Télécom Paris's engineering programme, and the M2 IREN double degree.",
      exp_eyebrow: "Career path",
      exp_title: "Experience",
      exp_lede: "Roles in software development, data engineering and applied AI, across Colombia and France.",
      proj_eyebrow: "Personal and academic work",
      proj_title: "Projects",
      proj_lede: "Personal projects, and academic work by institution. Filter by area to go straight to the software.",
      filter_label: "Filter projects by area",
      filter_all: "All",
      filter_software: "Software",
      filter_ml: "ML & data",
      filter_econ: "Digital economics",
      projects_open_pdf: "Open PDF",
      skills_eyebrow: "Toolbox",
      skills_title: "Technical skills",
      skills_lede: "The tools I work with, grouped by what I use them for.",
      lang_title: "Languages",
      certs_eyebrow: "Continuous learning",
      certs_title: "Certifications",
      certs_lede: "Organised by level and provider; each one links to its official verification.",
      certs_issued: "Issued",
      certs_expires: "Expires",
      certs_credential: "Credential ID",
      certs_number: "Certification number",
      certs_verify: "Verify credential",
      certs_more_skills: "more",
      certs_view_all: "View all on LinkedIn",
      certs_stat_total: "Credentials",
      certs_stat_certification: "Certifications",
      certs_stat_micro: "Microcredentials",
      certs_stat_knowledge: "Knowledge badges",
      certs_category_certification: "Certifications",
      certs_category_certification_desc: "Verifiable professional certifications.",
      certs_category_micro: "Microcredentials",
      certs_category_micro_desc: "Hands-on credentials based on demonstrated skills, including Microsoft Applied Skills.",
      certs_category_knowledge: "Knowledge Badges",
      certs_category_knowledge_desc: "Training and technology knowledge credentials.",
      certs_credentials: "credentials",
      certs_credentials_1: "credential",
      certs_badge_alt: "Badge for",
      certs_type_knowledge: "Knowledge Badges",
      certs_type_knowledge_1: "Knowledge Badge",
      certs_type_micro: "Microcredentials",
      certs_type_micro_1: "Microcredential",
      certs_type_certification: "Professional certifications",
      certs_type_certification_1: "Professional certification",
      certs_type_applied: "Microsoft Applied Skills",
      certs_type_applied_1: "Microsoft Applied Skill",
      contact_eyebrow: "Contact",
      contact_title: "Let's talk",
      contact_lede: "Let's talk software, data, or AI. Reach out, or download my full CV.",
      contact_cta_email: "Send an email",
      contact_cta_cv: "Download full CV",
      contact_copy: "Copy email",
      contact_copied: "Copied",
      contact_label_email: "Email",
      contact_label_phone: "Phone",
      footer_rights: "All rights reserved.",
      footer_source: "Source code",      scroll_top: "Back to top",
      theme_toggle: "Switch between light and dark theme",
      menu_toggle: "Open menu",
      skip_link: "Skip to content",
      palette_open: "Open the command palette",
      palette_hint: "Commands",
      palette_placeholder: "Type a command or a section…",
      palette_empty: "No results",
      palette_group_go: "Go to",
      palette_group_actions: "Actions",
      palette_group_lang: "Language",
      palette_theme: "Toggle light / dark theme",
      palette_copy_email: "Copy email address",
      palette_open_github: "Open GitHub",
      palette_open_linkedin: "Open LinkedIn",
      palette_download_cv: "Download CV",
      palette_nav_hint: "navigate",
      palette_enter_hint: "open",
      palette_esc_hint: "close",
      work_kind_academic: "Academic team project"
    },
    fr: {
      skills_familiar: "J'ai aussi travaillé avec",
      tl_more: "Voir {n} de plus",
      tl_less: "Voir moins",
      dg_zoom: "Agrandir le schéma",
      dg_close: "Fermer",
      dg_zoom_hint: "Faites défiler pour parcourir le schéma",
      nav_home: "Accueil",
      nav_about: "Profil",
      nav_work: "Architecture",
      nav_education: "Formation",
      nav_experience: "Expérience",
      nav_projects: "Projets",
      nav_skills: "Compétences",
      nav_certifications: "Certifications",
      nav_contact: "Contact",
      language_selector: "Choisir la langue",
      hero_role_line: "AI Software Engineer — Data Engineering, Backend, IA",
      cmd_home: "whoami",
      cmd_about: "cat about.md",
      cmd_work: "ls -l ~/architecture",
      cmd_experience: "cat experience.log",
      cmd_projects: "ls ~/projects",
      cmd_education: "cat education.md",
      cmd_skills: "cat skills.md",
      cmd_certifications: "ls ~/certifications",
      cmd_contact: "cat contact.txt",
      smi_title: "manuel-smi",
      desk_dock: "Applications",
      desk_profile: "profil.md",
      desk_cv: "CV.pdf",
      desk_wallpaper: "Changer le fond d'écran",
      desk_min: "Réduire",
      desk_max: "Agrandir",
      bar_hide: "Masquer la barre du haut",
      bar_show: "Afficher la barre du haut",
      desk_files: "fichiers",
      desk_settings: "Réglages",
      desk_stickers_reset: "Remettre les stickers en place",
      files_path: "Chemin",
      files_pick: "Choisissez un fichier pour le lire.",
      files_run: "Lancer",
      files_open: "Voir dans le profil",
      files_link: "Ouvrir le lien",
      set_wallpaper: "Fond d'écran",
      set_wp1: "Azufral",
      set_wp2: "Ciel",
      set_wp3: "Circuit",
      set_theme: "Thème",
      set_light: "Clair",
      set_dark: "Sombre",
      set_lang: "Langue",
      set_bar: "Barre du haut",
      set_shown: "Visible",
      set_hidden: "Masquée",
      set_sound: "Son de bs48",
      set_on: "Activé",
      set_off: "Désactivé",
      set_keys: "Raccourcis clavier",
      key_snap: "Alt + Maj + ← →   moitié de l'écran",
      key_max: "Alt + Maj + ↑ ↓   plein écran et retour",
      key_min: "Alt + Maj + M     réduire",
      key_next: "Alt + Maj + W     fenêtre suivante",
      key_term: "Alt + Maj + T     terminal",
      key_set: "Alt + Maj + S     réglages",
      set_local: "Tout cela est conservé uniquement dans ce navigateur.",
      cert_verify: "Vérifier le certificat",
      desk_close: "Fermer",
      desk_idle: "profil.md est fermé.",
      desk_reopen: "Ouvrir profil.md",
      desk_hint: ">_ essayez le terminal : ls, cat, open",
      game_file: "pipeline.sh",
      game_help: "Tournez les pièces jusqu'à relier toutes les tables à la source.",
      game_grid: "Plateau du pipeline",
      game_linked: "reliées",
      game_moves: "rotations",
      game_new: "Nouveau plateau",
      game_won: "Pipeline au vert en {n} rotations.",
      game_keys: "Clic ou Entrée : tourner · Maj + clic : dans l'autre sens · flèches : se déplacer",
      game_score: "points",
      game_best: "record",
      bs_sound: "Son",
      bs_scores: "Meilleures parties",
      bs_noscores: "Aucune partie terminée pour l'instant.",
      bs_file: "bs48.sh",
      bs_difficulty: "Difficulté",
      bs_easy: "Facile",
      bs_normal: "Normal",
      bs_hard: "Difficile",
      bs_change: "Commencer une partie en mode {level} ? Le plateau actuel sera perdu.",
      bs_ceiling: "Marge de {misses} ratés",
      bs_rescue: "Protection dès {rescue}",
      bs_next: "Suivante",
      bs_margin: "Avant baisse",
      bs_how: "Comment jouer",
      bs_help: "Fusionnez les bulles identiques pour atteindre 2048. Les anneaux indiquent la première fusion. Trois 8 donnent un 16 et un 8. Les tirs et les nouvelles rangées ne contiennent que des 2, 4, 8, 16 et 32. Les bulles protégées remontent si elles se détachent.",
      bs_danger: "Ce tir met fin à la partie.",
      bs_board: "Plateau de bs48.sh",
      bs_won: "2048 atteint. Vous pouvez continuer.",
      bs_lost: "Les bulles ont franchi la ligne. Partie terminée.",
      bs_keys: "Visez et relâchez ou utilisez ← → et Espace. Chaque tir sans fusion éteint un point. Quand il n’en reste plus, le plafond descend. Chaque fusion supplémentaire du même tir rend un point, ou deux si elle produit au moins 128.",
      shell_file: "terminal",
      shell_input: "Commande",
      shell_output: "Sortie du terminal",
      shell_welcome: "Ce site comme un dépôt. Tapez help pour voir les commandes ; Tab complète les noms.",
      shell_help: "ls [chemin]      liste les fichiers et dossiers\ncd <dossier>     entre dans un dossier (cd .. remonte, cd revient à ~)\ncat <fichier>    affiche un fichier\nopen <fichier>   l'ouvre dans le profil, ou ouvre son lien\ntree             affiche toute l'arborescence\ngit remote -v    lien vers le dépôt\nwhoami · pwd · date · history · clear\nlang es|en|fr    change la langue\ntheme            bascule entre clair et sombre\n./pipeline.sh · ./bs48.sh    ouvre un jeu\nexit             ferme le terminal",
      shell_notfound: "commande introuvable. Essayez help",
      shell_nofile: "aucun fichier ou dossier de ce nom",
      shell_isdir: "est un dossier : utilisez ls ou cd",
      shell_notdir: "n'est pas un dossier",
      shell_opening: "ouverture de",
      shell_denied: "permission refusée : bien essayé.",
      shell_usage: "usage",
      shell_more: "suite : open",
      hero_lede: "Je construis du logiciel de bout en bout : services backend et plateformes internes, pipelines de données qui les alimentent, et fonctionnalités d'IA là où elles sont vraiment utiles.",
      hero_status: "AI Software Architect chez MODUO Ingénierie · depuis sept. 2026",
      cta_cv: "Télécharger le CV",
      cta_contact: "Me contacter",
      cta_projects: "Voir les projets",
      about_eyebrow: "Profil",
      about_title: "À propos",
      about_lede: "Ingénieur logiciel colombien à Paris : backend, data engineering et IA appliquée, avec un second regard venu de l'économie numérique.",
      work_eyebrow: "Études de cas",
      work_title: "Applications et plateformes que j'ai conçues et fait évoluer",
      work_lede: "Dix cas, chacun avec l'architecture que son problème demandait. Ouvrez-en un pour voir son schéma, sa stack et ses attributs de qualité.",
      work_kind_professional: "Professionnel",
      work_fig: "Fig.",
      work_cicd: "CI/CD",
      work_replicas: "réplicas",
      work_qualities: "Attributs de qualité",
      work_stack: "Stack",
      work_show: "Voir le détail et l’architecture", work_hide: "Masquer le détail", work_expand_all: "Tout déplier", work_collapse_all: "Tout replier", work_count: "{n} cas", work_open_count: "{n} ouverts", work_open_count_1: "{n} ouvert",
      quality_scalability: "Scalabilité",
      quality_availability: "Disponibilité",
      quality_operability: "Exploitabilité",
      quality_maintainability: "Maintenabilité",
      quality_security: "Sécurité",
      quality_observability: "Observabilité",
      quality_reproducibility: "Reproductibilité",
      quality_testability: "Tests",
      edu_eyebrow: "Parcours académique",
      edu_title: "Formation",
      edu_lede: "Un parcours entre Bogotá et Paris : génie informatique, diplôme d'ingénieur, puis double diplôme en économie numérique.",
      exp_eyebrow: "Parcours professionnel",
      exp_title: "Expérience",
      exp_lede: "Des missions en développement logiciel, ingénierie des données et IA appliquée, entre la Colombie et la France.",
      proj_eyebrow: "Projets personnels et académiques",
      proj_title: "Projets",
      proj_lede: "Projets personnels, et travaux académiques par établissement. Filtrez par domaine pour aller droit au logiciel.",
      filter_label: "Filtrer les projets par domaine",
      filter_all: "Tout",
      filter_software: "Logiciel",
      filter_ml: "ML et données",
      filter_econ: "Économie numérique",
      projects_open_pdf: "Ouvrir le PDF",
      skills_eyebrow: "Boîte à outils",
      skills_title: "Compétences techniques",
      skills_lede: "Les outils avec lesquels je travaille, regroupés par usage.",
      lang_title: "Langues",
      certs_eyebrow: "Formation continue",
      certs_title: "Certifications",
      certs_lede: "Classées par niveau et par fournisseur ; chacune renvoie à sa vérification officielle.",
      certs_issued: "Délivré",
      certs_expires: "Expire",
      certs_credential: "ID de certification",
      certs_number: "Numéro de certification",
      certs_verify: "Vérifier la certification",
      certs_more_skills: "de plus",
      certs_view_all: "Voir tout sur LinkedIn",
      certs_stat_total: "Certifications",
      certs_stat_certification: "Certifications professionnelles",
      certs_stat_micro: "Microcertifications",
      certs_stat_knowledge: "Knowledge badges",
      certs_category_certification: "Certifications",
      certs_category_certification_desc: "Certifications professionnelles vérifiables.",
      certs_category_micro: "Microcertifications",
      certs_category_micro_desc: "Certifications pratiques fondées sur des compétences démontrées, dont Microsoft Applied Skills.",
      certs_category_knowledge: "Knowledge Badges",
      certs_category_knowledge_desc: "Certifications de formation et de connaissance technologique.",
      certs_credentials: "certifications",
      certs_credentials_1: "certification",
      certs_badge_alt: "Badge de",
      certs_type_knowledge: "Knowledge Badges",
      certs_type_knowledge_1: "Knowledge Badge",
      certs_type_micro: "Microcertifications",
      certs_type_micro_1: "Microcertification",
      certs_type_certification: "Certifications professionnelles",
      certs_type_certification_1: "Certification professionnelle",
      certs_type_applied: "Microsoft Applied Skills",
      certs_type_applied_1: "Microsoft Applied Skill",
      contact_eyebrow: "Contact",
      contact_title: "Discutons",
      contact_lede: "Parlons logiciel, data ou IA. Écrivez-moi ou téléchargez mon CV complet.",
      contact_cta_email: "Envoyer un e-mail",
      contact_cta_cv: "Télécharger le CV complet",
      contact_copy: "Copier l'e-mail",
      contact_copied: "Copié",
      contact_label_email: "E-mail",
      contact_label_phone: "Téléphone",
      footer_rights: "Tous droits réservés.",
      footer_source: "Code source",      scroll_top: "Retour en haut",
      theme_toggle: "Basculer entre thème clair et sombre",
      menu_toggle: "Ouvrir le menu",
      skip_link: "Aller au contenu",
      palette_open: "Ouvrir la palette de commandes",
      palette_hint: "Commandes",
      palette_placeholder: "Tapez une commande ou une section…",
      palette_empty: "Aucun résultat",
      palette_group_go: "Aller à",
      palette_group_actions: "Actions",
      palette_group_lang: "Langue",
      palette_theme: "Basculer thème clair / sombre",
      palette_copy_email: "Copier l'adresse e-mail",
      palette_open_github: "Ouvrir GitHub",
      palette_open_linkedin: "Ouvrir LinkedIn",
      palette_download_cv: "Télécharger le CV",
      palette_nav_hint: "naviguer",
      palette_enter_hint: "ouvrir",
      palette_esc_hint: "fermer",
      work_kind_academic: "Projet académique en équipe"
    }
  },

  /* Short facts shown in the hero instead of vanity counters. */
  heroFacts: [
    {
      label: { es: "Ahora", en: "Now", fr: "Actuellement" },
      value: { es: "AI Software Architect · MODUO Ingénierie", en: "AI Software Architect · MODUO Ingénierie", fr: "AI Software Architect · MODUO Ingénierie" }
    },
    {
      label: { es: "Formación", en: "Studies", fr: "Formation" },
      value: { es: "Télécom Paris + M2 IREN Dauphine–PSL · 2026", en: "Télécom Paris + M2 IREN Dauphine–PSL · 2026", fr: "Télécom Paris + M2 IREN Dauphine–PSL · 2026" }
    },
    {
      label: { es: "Idiomas", en: "Languages", fr: "Langues" },
      value: { es: "Español · Inglés C1 · Francés C1", en: "Spanish · English C1 · French C1", fr: "Espagnol · Anglais C1 · Français C1" }
    },
    {
      label: { es: "Enfoque", en: "Focus", fr: "Axes" },
      value: { es: "Arquitectura de software · ingeniería de plataforma · datos e IA aplicada", en: "Software architecture · platform engineering · data & applied AI", fr: "Architecture logicielle · ingénierie de plateforme · data et IA appliquée" }
    }
  ],

  /* Figures of the `manuel-smi` panel in the hero: each one carries its date. */
  heroSmi: [
    { value: 12, suffix: "", label: { es: "aplicaciones internas con inicio de sesión único · oct. 2026", en: "internal applications behind single sign-on · Oct 2026", fr: "applications internes derrière l'authentification unique · oct. 2026" } },
    { value: 11, suffix: "", label: { es: "aplicaciones en producción auditadas · sept. 2026", en: "production applications audited · Sept 2026", fr: "applications en production auditées · sept. 2026" } },
    { value: 13, suffix: "", label: { es: "decisiones de arquitectura registradas (ADR) · sept.–oct. 2026", en: "architecture decisions recorded (ADR) · Sept–Oct 2026", fr: "décisions d'architecture consignées (ADR) · sept.–oct. 2026" } },
    { value: 200, suffix: "+", label: { es: "pares pregunta-respuesta de evaluación · Siigo, 2024", en: "evaluation question-answer pairs · Siigo, 2024", fr: "paires question-réponse d'évaluation · Siigo, 2024" } }
  ],

  about: {
    paragraphs: {
      es: [
        "Me gusta hacerme cargo de un sistema de punta a punta: la API, la base de datos que hay detrás, el pipeline que la alimenta y el despliegue que la mantiene en marcha. Estudié Ingeniería de Sistemas y Computación en la Universidad Nacional de Colombia para construir una base sólida en infraestructura, desarrollo web, bases de datos y trabajo en equipos ágiles; allí también tuve mis primeros acercamientos a la ciencia de datos y al procesamiento del lenguaje natural.",
        "En Télécom Paris profundicé en Data Science y MODS. Después elegí el doble diploma M2 IREN con Dauphine–PSL para complementar la ingeniería con economía digital, industrias de red, competencia y regulación. Llegué a MODUO Ingénierie como AI Data Engineer Intern: hice evolucionar el portal interno de gestión de proyectos (Django, PostgreSQL), diseñé y desplegué un servicio central de identidad OIDC que hoy da acceso a doce aplicaciones internas y construí pipelines de datos BIM y asistentes RAG.",
        "Desde septiembre de 2026 soy AI Software Architect en MODUO Ingénierie. Me ocupo de la arquitectura de las aplicaciones internas y de la plataforma de datos e IA, registrada en decisiones de arquitectura (ADR): qué se mantiene como monolito modular y qué se divide en servicios, APIs contract-first entre aplicaciones, cómo escalan las bases de datos, y los estándares comunes de entrega (CI/CD), copias de seguridad, operación y observabilidad. También gobierno el uso de la IA: administro la organización Claude de MODUO, los conectores MCP del equipo y nuestros propios servidores MCP, y dirijo los agentes de IA de desarrollo para que la información de la empresa siga siendo privada y segura."
      ],
      en: [
        "I like owning a system end to end: the API, the database behind it, the pipeline that feeds it and the deployment that keeps it running. I studied Systems and Computer Engineering at Universidad Nacional de Colombia to build solid foundations in infrastructure, web development, databases, and agile teamwork; it was also where I first explored data science and natural language processing.",
        "At Télécom Paris, I deepened my training in Data Science and MODS. I then chose the M2 IREN double-degree track with Dauphine–PSL to complement engineering with digital economics, network industries, competition, and regulation. I joined MODUO Ingénierie as an AI Data Engineer Intern: I evolved the internal project-management portal (Django, PostgreSQL), designed and deployed a central OIDC identity service that now serves twelve internal applications, and built BIM data pipelines and RAG assistants.",
        "Since September 2026 I am the AI Software Architect at MODUO Ingénierie. I own the architecture of the internal applications and of the data and AI platform, recorded in architecture decision records: what stays a modular monolith and what is split into services, contract-first APIs between applications, how the databases scale, and the shared standards for delivery (CI/CD), backups, operations and observability. I also govern how AI is used: I administer MODUO's Claude organisation, the team's MCP connectors and our own MCP servers, and I direct the AI coding agents so that company information stays private and secure."
      ],
      fr: [
        "J'aime prendre en charge un système de bout en bout : l'API, la base de données derrière, le pipeline qui l'alimente et le déploiement qui le fait tourner. J'ai étudié l'ingénierie des systèmes et de l'informatique à l'Universidad Nacional de Colombia afin d'acquérir des bases solides en infrastructure, développement web, bases de données et travail agile ; j'y ai également découvert la data science et le traitement automatique du langage.",
        "À Télécom Paris, j'ai approfondi la Data Science et le parcours MODS. J'ai ensuite choisi le double diplôme M2 IREN avec Dauphine–PSL afin de compléter l'ingénierie par l'économie numérique, les industries de réseau, la concurrence et la régulation. J'ai rejoint MODUO Ingénierie comme stagiaire ingénieur Data & IA : j'ai fait évoluer le portail interne de gestion de projets (Django, PostgreSQL), conçu et déployé un service d'identité OIDC central qui sert aujourd'hui douze applications internes, et construit des pipelines de données BIM et des assistants RAG.",
        "Depuis septembre 2026, je suis AI Software Architect chez MODUO Ingénierie. Je suis responsable de l'architecture des applications internes et de la plateforme data et IA, consignée dans des registres de décisions d'architecture : ce qui reste un monolithe modulaire et ce qui est découpé en services, des API contract-first entre applications, la montée en charge des bases de données, et les standards communs de livraison (CI/CD), de sauvegarde, d'exploitation et d'observabilité. Je gouverne aussi l'usage de l'IA : j'administre l'organisation Claude de MODUO, les connecteurs MCP de l'équipe et nos propres serveurs MCP, et je dirige les agents d'IA de développement afin que l'information de l'entreprise reste privée et sécurisée."
      ]
    },
    highlights: [
      {
        icon: "code",
        title: { es: "Backend y plataformas", en: "Backend & platforms", fr: "Backend et plateformes" },
        text: {
          es: "Servicios en Django, FastAPI, Go y Node.js/TypeScript sobre PostgreSQL y MongoDB; SSO con OIDC para doce aplicaciones internas.",
          en: "Django, FastAPI, Go and Node.js/TypeScript services on PostgreSQL and MongoDB; OIDC single sign-on for twelve internal apps.",
          fr: "Services Django, FastAPI, Go et Node.js/TypeScript sur PostgreSQL et MongoDB ; SSO OIDC pour douze applications internes."
        }
      },
      {
        icon: "database",
        title: { es: "Ingeniería de datos e IA", en: "Data engineering & AI", fr: "Data engineering et IA" },
        text: {
          es: "Pipelines de datos, capas bronze/silver/gold, Databricks, asistentes RAG con evaluación por lotes y agentes de IA gobernados con MCP.",
          en: "Data pipelines, bronze/silver/gold layers, Databricks, RAG assistants with batch evaluation, and governed AI agents with MCP.",
          fr: "Pipelines de données, couches bronze/silver/gold, Databricks, assistants RAG avec évaluation par lots et agents IA gouvernés avec MCP."
        }
      },
      {
        icon: "layers",
        title: { es: "Ingeniería + economía digital", en: "Engineering + digital economy", fr: "Ingénierie + économie numérique" },
        text: {
          es: "Formación técnica combinada con la especialización IREN en industrias de red y regulación digital.",
          en: "Technical training combined with the IREN specialization in network industries and digital regulation.",
          fr: "Formation technique combinée à la spécialisation IREN en industries de réseau et régulation numérique."
        }
      }
    ]
  },

  /* ------------------------------------------------------------------------
     Architecture case studies — one application per entry, each with an
     architecture diagram. Diagram: nodes sit on a (col,row) grid; groups span
     cells; edges connect node ids. edge.sides = "<from side><to side>" using
     l/r/t/b (default "rl"); fromPos/toPos (0..1) slide the port along that
     side; via = [{col,row}] routes through cells (half values = the gap).
     ------------------------------------------------------------------------ */
  work: [
    {
      id: "moduo-chat",
      title: "MODUO Chat",
      tagline: {
        es: "El chatbot de la empresa sobre la documentación de cada proyecto: microservicios, GraphQL y modelos servidos en casa",
        en: "The company chatbot over each project's documentation: microservices, GraphQL and models served in-house",
        fr: "Le chatbot de l'entreprise sur la documentation de chaque projet : microservices, GraphQL et modèles servis en interne"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "Un asistente conversacional que responde con fuentes sobre la documentación BIM y técnica de cada proyecto de ingeniería. Lo diseñé como un conjunto de servicios pequeños detrás de un gateway GraphQL: la ingesta es asíncrona y se escala con la cola, la ruta de consulta es sin estado y se replica, y la recuperación se apoya en embeddings y reranking locales, bajo la política de uso de IA de la empresa.",
        en: "A conversational assistant that answers with sources over the BIM and technical documentation of each engineering project. I designed it as a set of small services behind a GraphQL gateway: ingestion is asynchronous and scales with the queue, the query path is stateless and replicated, and retrieval runs on local embeddings and reranking, under the company's AI usage policy.",
        fr: "Un assistant conversationnel qui répond avec ses sources sur la documentation BIM et technique de chaque projet d'ingénierie. Je l'ai conçu comme un ensemble de petits services derrière une gateway GraphQL : l'ingestion est asynchrone et suit la file d'attente, le chemin de requête est sans état et répliqué, et la recherche s'appuie sur des embeddings et un reranking locaux, sous la politique d'usage de l'IA de l'entreprise."
      },
      points: {
        es: [
          "Gateway GraphQL en TypeScript como único punto de entrada: esquema tipado para el cliente web, autenticación con los tokens de Moduo Connect, límites de uso y streaming de las respuestas.",
          "Servicios en Python con una responsabilidad cada uno: chat (orquestación y citas), recuperación (búsqueda híbrida y reordenación por proyecto) e ingesta (Apache Tika, chunking, embeddings), desacoplada mediante RabbitMQ y escalada según la profundidad de la cola.",
          "Datos aislados por proyecto: una colección de ChromaDB por proyecto y filtros obligatorios en la recuperación; conversaciones y feedback en PostgreSQL.",
          "Generación con el proveedor de modelos que la política de IA autoriza para cada clase de datos, con embeddings y reranker locales; cada respuesta llega con el documento y la página de origen.",
          "Evaluación automática en CI sobre un conjunto de preguntas de referencia (groundedness, relevancia, latencia) como puerta de entrada a cada despliegue; trazas por petición para depurar recuperación y generación."
        ],
        en: [
          "GraphQL gateway in TypeScript as the single entry point: a typed schema for the web client, authentication with Moduo Connect tokens, rate limits and streamed answers.",
          "Python services with one responsibility each: chat (orchestration and citations), retrieval (hybrid search and per-project reranking) and ingestion (Apache Tika, chunking, embeddings), decoupled through RabbitMQ and scaled with queue depth.",
          "Data isolated per project: one ChromaDB collection per project and mandatory filters at retrieval time; conversations and feedback in PostgreSQL.",
          "Generation through the model provider the AI usage policy allows for each data class, with a local embedding model and reranker; every answer carries its source document and page.",
          "Automated evaluation in CI over a golden question set (groundedness, relevance, latency) as the gate before each deployment; per-request traces to debug retrieval and generation."
        ],
        fr: [
          "Gateway GraphQL en TypeScript comme point d'entrée unique : schéma typé pour le client web, authentification avec les jetons Moduo Connect, limitation de débit et réponses en streaming.",
          "Services Python à responsabilité unique : chat (orchestration et citations), recherche (recherche hybride et reclassement par projet) et ingestion (Apache Tika, découpage, embeddings), découplés via RabbitMQ et dimensionnés selon la profondeur de la file.",
          "Données isolées par projet : une collection ChromaDB par projet et des filtres obligatoires à la recherche ; conversations et retours dans PostgreSQL.",
          "Génération via le fournisseur de modèles que la politique IA autorise pour chaque classe de données, avec embeddings et reranker locaux ; chaque réponse indique le document et la page d'origine.",
          "Évaluation automatique en CI sur un jeu de questions de référence (groundedness, pertinence, latence) comme condition de chaque déploiement ; traces par requête pour déboguer recherche et génération."
        ]
      },
      stack: ["TypeScript", "GraphQL", "Python", "FastAPI", "RabbitMQ", "ChromaDB", "PostgreSQL", "Ollama", "Apache Tika", "Docker", "OIDC", "CI/CD"],
      qualities: [
        { key: "scalability", text: { es: "Servicios sin estado con réplicas independientes; los workers de ingesta escalan con la cola; una colección por proyecto.", en: "Stateless services replicated independently; ingestion workers scale with the queue; one collection per project.", fr: "Services sans état répliqués indépendamment ; les workers d'ingestion suivent la file ; une collection par projet." } },
        { key: "availability", text: { es: "Dos réplicas por servicio, cola con reintentos que absorbe picos de ingesta y despliegues progresivos sin corte.", en: "Two replicas per service, a retrying queue that absorbs ingestion bursts, and rolling deployments with no downtime.", fr: "Deux réplicas par service, file avec reprises qui absorbe les pics d'ingestion et déploiements progressifs sans coupure." } },
        { key: "security", text: { es: "SSO con Moduo Connect, aislamiento por proyecto en la recuperación, embeddings y reranking locales, y generación solo con el proveedor que la política de IA autoriza para cada clase de datos.", en: "SSO through Moduo Connect, per-project isolation enforced at retrieval, local embeddings and reranking, and answer generation only through the provider the AI usage policy allows for each data class.", fr: "SSO via Moduo Connect, isolation par projet à la recherche, embeddings et reranking locaux, et génération des réponses uniquement via le fournisseur que la politique IA autorise pour chaque classe de données." } },
        { key: "operability", text: { es: "Trazas por petición, métricas de latencia y calidad, evaluación en CI y entornos dev/prod idénticos.", en: "Per-request traces, latency and quality metrics, evaluation in CI and identical dev/prod environments.", fr: "Traces par requête, métriques de latence et de qualité, évaluation en CI et environnements dev/prod identiques." } },
        { key: "maintainability", text: { es: "Contratos explícitos (esquema GraphQL, REST tipado), un servicio por responsabilidad y pruebas de contrato entre ellos.", en: "Explicit contracts (GraphQL schema, typed REST), one service per responsibility and contract tests between them.", fr: "Contrats explicites (schéma GraphQL, REST typé), un service par responsabilité et tests de contrat entre eux." } }
      ],
      diagram: {
        cols: 5,
        rows: 3,
        style: { es: "Microservicios · ingesta por eventos", en: "Microservices · event-driven ingestion", fr: "Microservices · ingestion événementielle" },
        styleIcon: "network",
        caption: {
          es: "Arriba, la ingesta asíncrona de documentos; en el centro, la ruta de una pregunta a través del gateway GraphQL; abajo, el estado, los modelos y la telemetría.",
          en: "Top: asynchronous document ingestion. Middle: the path of a question through the GraphQL gateway. Bottom: state, models and telemetry.",
          fr: "En haut, l'ingestion asynchrone des documents ; au centre, le trajet d'une question à travers la gateway GraphQL ; en bas, l'état, les modèles et la télémétrie."
        },
        groups: [
          { col: 1, row: 0, colSpan: 3, rowSpan: 1, tone: "accent", icon: "arrowLeftRight", label: { es: "Ingesta · asíncrona, escala con la cola", en: "Ingestion · asynchronous, scales with the queue", fr: "Ingestion · asynchrone, suit la file d'attente" } },
          { col: 1, row: 1, colSpan: 3, rowSpan: 1, tone: "primary", icon: "container", label: { es: "Ruta de consulta · servicios sin estado · Docker", en: "Query path · stateless services · Docker", fr: "Chemin de requête · services sans état · Docker" } },
          { col: 3, row: 2, colSpan: 1, rowSpan: 1, tone: "violet", icon: "cpu", label: { es: "Modelos bajo política", en: "Models under policy", fr: "Modèles sous politique" } }
        ],
        nodes: [
          { id: "docs", col: 0, row: 0, kind: "source", label: { es: "Documentos del proyecto", en: "Project documents", fr: "Documents du projet" }, sub: "PDF · DOCX · IFC" },
          { id: "queue", col: 1, row: 0, kind: "queue", label: "RabbitMQ", sub: { es: "trabajos · reintentos", en: "jobs · retries", fr: "tâches · reprises" } },
          { id: "ingest", col: 2, row: 0, kind: "worker", replicas: 3, tech: "Python", label: { es: "Workers de ingesta", en: "Ingestion workers", fr: "Workers d'ingestion" }, sub: "Apache Tika · chunking" },
          { id: "embed", col: 3, row: 0, kind: "worker", tech: "Python", label: { es: "Servicio de embeddings", en: "Embedding service", fr: "Service d'embeddings" }, sub: { es: "por lotes · GPU", en: "batched · GPU", fr: "par lots · GPU" } },
          { id: "chroma", col: 4, row: 0, kind: "store", label: "ChromaDB", sub: { es: "una colección por proyecto", en: "one collection per project", fr: "une collection par projet" } },
          { id: "web", col: 0, row: 1, kind: "client", tech: "TypeScript", label: { es: "Chat web", en: "Web chat", fr: "Chat web" }, sub: "React · streaming" },
          { id: "gateway", col: 1, row: 1, kind: "gateway", replicas: 2, tech: "TypeScript", label: "GraphQL gateway", sub: { es: "esquema · auth · límites", en: "schema · auth · rate limits", fr: "schéma · auth · limites" } },
          { id: "chat", col: 2, row: 1, kind: "service", primary: true, replicas: 2, tech: "Python", label: { es: "Servicio de chat", en: "Chat service", fr: "Service de chat" }, sub: { es: "FastAPI · orquestación · citas", en: "FastAPI · orchestration · citations", fr: "FastAPI · orchestration · citations" } },
          { id: "retrieval", col: 3, row: 1, kind: "service", replicas: 2, tech: "Python", label: { es: "Servicio de recuperación", en: "Retrieval service", fr: "Service de recherche" }, sub: { es: "búsqueda híbrida · rerank", en: "hybrid search · rerank", fr: "recherche hybride · rerank" } },
          { id: "sso", col: 0, row: 2, kind: "external", icon: "keyRound", label: "Moduo Connect", sub: "OIDC · SSO" },
          { id: "pg", col: 1, row: 2, kind: "store", label: "PostgreSQL", sub: { es: "conversaciones · feedback", en: "conversations · feedback", fr: "conversations · retours" } },
          { id: "llm", col: 3, row: 2, kind: "llm", label: "LLM", sub: { es: "proveedor según la política", en: "provider per policy", fr: "fournisseur selon la politique" } },
          { id: "ops", col: 4, row: 2, kind: "ops", label: { es: "Observabilidad", en: "Observability", fr: "Observabilité" }, sub: { es: "trazas · métricas · logs", en: "traces · metrics · logs", fr: "traces · métriques · logs" } }
        ],
        edges: [
          { from: "docs", to: "queue", kind: "async", label: { es: "evento de subida", en: "upload event", fr: "événement d'envoi" } },
          { from: "queue", to: "ingest", kind: "async", label: { es: "trabajos", en: "jobs", fr: "tâches" } },
          { from: "ingest", to: "embed", label: "chunks" },
          { from: "embed", to: "chroma", label: { es: "vectores", en: "vectors", fr: "vecteurs" } },
          { from: "web", to: "gateway", label: "GraphQL · SSE" },
          { from: "gateway", to: "chat", label: "REST · JWT" },
          { from: "chat", to: "retrieval", label: { es: "recupera", en: "retrieve", fr: "recherche" } },
          { from: "retrieval", to: "chroma", sides: "rb", fromPos: 0.3, label: { es: "top-k · por proyecto", en: "top-k · per project", fr: "top-k · par projet" } },
          { from: "chat", to: "pg", sides: "bl", fromPos: 0.3, label: { es: "historial", en: "history", fr: "historique" } },
          { from: "chat", to: "llm", sides: "br", fromPos: 0.7, label: { es: "genera · stream", en: "generate · stream", fr: "génère · stream" } },
          { from: "sso", to: "web", sides: "tb", dashed: true, label: "OIDC" },
          { from: "retrieval", to: "ops", sides: "rt", fromPos: 0.7, dashed: true, label: { es: "telemetría", en: "telemetry", fr: "télémétrie" } }
        ],
        pipeline: [
          { label: "Git", sub: { es: "monorepo · revisión de PR", en: "monorepo · PR review", fr: "monorepo · revue de PR" } },
          { label: "CI", sub: { es: "unitarias · contrato", en: "unit · contract tests", fr: "unitaires · contrat" } },
          { label: { es: "Evaluación RAG", en: "RAG eval", fr: "Évaluation RAG" }, sub: { es: "golden set · groundedness", en: "golden set · groundedness", fr: "golden set · groundedness" } },
          { label: { es: "Imágenes", en: "Images", fr: "Images" }, sub: { es: "una por servicio", en: "one per service", fr: "une par service" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "dev → prod · progresivo", en: "dev → prod · rolling", fr: "dev → prod · progressif" } }
        ]
      }
    },
    {
      id: "moduocopil",
      title: "ModuoCopil",
      tagline: {
        es: "El portal de gestión de proyectos y el ecosistema de aplicaciones internas que comparten un mismo inicio de sesión",
        en: "The project-management portal and the ecosystem of internal applications that share one sign-in",
        fr: "Le portail de gestion de projets et l'écosystème d'applications internes qui partagent une même connexion"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "ModuoCopil es la aplicación en producción con la que la empresa pilota sus proyectos: seguimiento, administración y registro de horas. Es un monolito modular en Django, y forma parte de un ecosistema de doce aplicaciones internas (oct. 2026) que autentican en Moduo Connect, el servicio central de identidad OIDC que diseñé y desplegué para que ninguna aplicación mantenga su propia tabla de usuarios.",
        en: "ModuoCopil is the production application the company runs its projects on: tracking, administration and time logging. It is a modular monolith in Django, and part of an ecosystem of twelve internal applications (Oct 2026) that authenticate through Moduo Connect, the central OIDC identity service I designed and deployed so that no application keeps its own user table.",
        fr: "ModuoCopil est l'application en production avec laquelle l'entreprise pilote ses projets : suivi, administration et saisie des temps. C'est un monolithe modulaire en Django, au sein d'un écosystème de douze applications internes (oct. 2026) qui s'authentifient via Moduo Connect, le service d'identité OIDC central que j'ai conçu et déployé pour qu'aucune application ne gère sa propre table d'utilisateurs."
      },
      points: {
        es: [
          "Monolito modular en Django: tableros, administración, registro de horas y una API de referencia /api/v1 contract-first (OpenAPI) para proyectos y personas son apps separadas que comparten un único modelo de datos en PostgreSQL, con migraciones versionadas y pruebas por módulo.",
          "Un solo desplegable, varias instancias: dos procesos Gunicorn detrás de Nginx, y las tareas pesadas (informes, exportaciones, correos) fuera del ciclo de petición mediante un worker y Redis.",
          "Base de datos escalada para el reporting: réplica de lectura para los tableros y copias cifradas semanales con restauración de prueba automática.",
          "Ecosistema de aplicaciones: ModuoCopil es una de las doce aplicaciones internas que delegan la autenticación en Moduo Connect (Authentik, OIDC/OAuth 2.0), con aislamiento de sesión por aplicación y una migración que conservó los hashes de contraseña existentes; incorporar una aplicación nueva es una tarea de configuración.",
          "Entregas con Git y CI/CD: pruebas, una guardia que bloquea las migraciones destructivas salvo que su sha256 esté aprobado, imagen Docker versionada, despliegue en desarrollo y luego en producción con comprobaciones de salud; Django 5.2 LTS desde oct. 2026."
        ],
        en: [
          "Modular monolith in Django: dashboards, administration, time tracking and a contract-first /api/v1 reference API (OpenAPI) for projects and people are separate apps sharing a single PostgreSQL data model, with versioned migrations and tests per module.",
          "One deployable, several instances: two Gunicorn processes behind Nginx, with heavy work (reports, exports, e-mails) moved off the request cycle through a worker and Redis.",
          "Database scaled for reporting: a read replica for the dashboards and weekly encrypted backups with an automated test restore.",
          "Application ecosystem: ModuoCopil is one of twelve internal applications that delegate authentication to Moduo Connect (Authentik, OIDC/OAuth 2.0), with per-application session isolation and a migration that preserved existing password hashes; onboarding a new application is a configuration task.",
          "Releases through Git and CI/CD: tests, a guard that blocks destructive migrations unless their sha256 is approved, a versioned Docker image, deployment to development and then to production with health checks; Django 5.2 LTS since Oct 2026."
        ],
        fr: [
          "Monolithe modulaire en Django : tableaux de bord, administration, suivi du temps et une API Référentiel /api/v1 contract-first (OpenAPI) pour les projets et les personnes sont des apps séparées qui partagent un modèle PostgreSQL unique, avec migrations versionnées et tests par module.",
          "Un seul livrable, plusieurs instances : deux processus Gunicorn derrière Nginx, et les traitements lourds (rapports, exports, e-mails) sortis du cycle de requête via un worker et Redis.",
          "Base de données dimensionnée pour le reporting : réplica en lecture pour les tableaux de bord et sauvegardes chiffrées hebdomadaires avec restauration de test automatique.",
          "Écosystème d'applications : ModuoCopil est l'une des douze applications internes qui délèguent l'authentification à Moduo Connect (Authentik, OIDC/OAuth 2.0), avec isolement des sessions par application et une migration qui a préservé les hachages de mots de passe existants ; intégrer une nouvelle application est une tâche de configuration.",
          "Livraisons via Git et CI/CD : tests, garde qui bloque les migrations destructives sauf sha256 approuvé, image Docker versionnée, déploiement en développement puis en production avec contrôles de santé ; Django 5.2 LTS depuis oct. 2026."
        ]
      },
      stack: ["Django", "Python", "PostgreSQL", "Redis", "Celery", "Nginx", "Tailwind CSS", "Authentik", "OIDC", "Docker", "CI/CD"],
      qualities: [
        { key: "maintainability", text: { es: "Apps Django con responsabilidades separadas, migraciones versionadas, pruebas por módulo y un único modelo de datos documentado.", en: "Django apps with separate responsibilities, versioned migrations, tests per module and one documented data model.", fr: "Apps Django aux responsabilités séparées, migrations versionnées, tests par module et un modèle de données unique documenté." } },
        { key: "scalability", text: { es: "Instancias web sin estado detrás de Nginx, réplica de lectura para los tableros y trabajos pesados en un worker aparte.", en: "Stateless web instances behind Nginx, a read replica for dashboards and heavy jobs on a separate worker.", fr: "Instances web sans état derrière Nginx, réplica en lecture pour les tableaux de bord et traitements lourds sur un worker séparé." } },
        { key: "availability", text: { es: "Dos réplicas de la aplicación, comprobaciones de salud en el despliegue y copias de seguridad con restauración probada.", en: "Two application replicas, health checks during deployment and backups with tested restores.", fr: "Deux réplicas de l'application, contrôles de santé au déploiement et sauvegardes avec restauration testée." } },
        { key: "operability", text: { es: "Entornos dev y prod idénticos, configuración por variables de entorno, logs y métricas con alertas.", en: "Identical dev and prod environments, configuration through environment variables, logs and metrics with alerts.", fr: "Environnements dev et prod identiques, configuration par variables d'environnement, logs et métriques avec alertes." } },
        { key: "security", text: { es: "SSO OIDC con Moduo Connect para las doce aplicaciones, permisos por rol y sesiones aisladas por aplicación.", en: "OIDC SSO through Moduo Connect for all twelve applications, role-based permissions and sessions isolated per application.", fr: "SSO OIDC via Moduo Connect pour les douze applications, permissions par rôle et sessions isolées par application." } }
      ],
      diagram: {
        cols: 5,
        rows: 3,
        style: { es: "Monolito modular · ecosistema con SSO", en: "Modular monolith · SSO ecosystem", fr: "Monolithe modulaire · écosystème SSO" },
        styleIcon: "box",
        caption: {
          es: "ModuoCopil como monolito modular con su capa de datos escalada; arriba, el ecosistema de aplicaciones internas que comparten Moduo Connect.",
          en: "ModuoCopil as a modular monolith with its scaled data tier; top: the ecosystem of internal applications sharing Moduo Connect.",
          fr: "ModuoCopil en monolithe modulaire avec sa couche de données dimensionnée ; en haut, l'écosystème d'applications internes qui partagent Moduo Connect."
        },
        groups: [
          { col: 0, row: 0, colSpan: 2, rowSpan: 1, tone: "neutral", icon: "users", label: { es: "Ecosistema de aplicaciones internas · un solo inicio de sesión", en: "Internal application ecosystem · one sign-in", fr: "Écosystème d'applications internes · une seule connexion" } },
          { col: 2, row: 1, colSpan: 1, rowSpan: 2, tone: "primary", icon: "box", label: { es: "Monolito modular", en: "Modular monolith", fr: "Monolithe modulaire" } },
          { col: 3, row: 1, colSpan: 2, rowSpan: 2, tone: "violet", icon: "database", label: { es: "Capa de datos · PostgreSQL", en: "Data tier · PostgreSQL", fr: "Couche de données · PostgreSQL" } }
        ],
        nodes: [
          { id: "apps", col: 0, row: 0, kind: "app", replicas: 11, label: { es: "11 aplicaciones internas más", en: "11 more internal apps", fr: "11 autres applications internes" }, sub: { es: "misma identidad · una sesión cada una", en: "same identity · one session each", fr: "même identité · une session chacune" } },
          { id: "sso", col: 1, row: 0, kind: "external", icon: "keyRound", label: "Moduo Connect", sub: "Authentik · OIDC · OAuth 2.0" },
          { id: "ops", col: 4, row: 0, kind: "ops", label: { es: "Observabilidad", en: "Observability", fr: "Observabilité" }, sub: { es: "logs · métricas · alertas", en: "logs · metrics · alerts", fr: "logs · métriques · alertes" } },
          { id: "browser", col: 0, row: 1, kind: "client", label: { es: "Navegador", en: "Browser", fr: "Navigateur" }, sub: { es: "render en servidor · Tailwind", en: "server-rendered · Tailwind", fr: "rendu serveur · Tailwind" } },
          { id: "proxy", col: 1, row: 1, kind: "proxy", label: "Nginx", sub: { es: "TLS · estáticos", en: "TLS · static files", fr: "TLS · statiques" } },
          { id: "app", col: 2, row: 1, kind: "service", primary: true, replicas: 2, tech: "Python", label: "ModuoCopil · Django", sub: { es: "proyectos · tableros · horas · API", en: "projects · dashboards · timelog · API", fr: "projets · tableaux · temps · API" } },
          { id: "db", col: 3, row: 1, kind: "store", label: "PostgreSQL", sub: { es: "primario", en: "primary", fr: "primaire" } },
          { id: "replica", col: 4, row: 1, kind: "store", label: { es: "Réplica de lectura", en: "Read replica", fr: "Réplica en lecture" }, sub: { es: "tableros · reporting", en: "dashboards · reporting", fr: "tableaux de bord · reporting" } },
          { id: "worker", col: 2, row: 2, kind: "worker", tech: "Python", label: { es: "Worker en segundo plano", en: "Background worker", fr: "Worker en arrière-plan" }, sub: { es: "informes · exportaciones · correos", en: "reports · exports · e-mails", fr: "rapports · exports · e-mails" } },
          { id: "redis", col: 3, row: 2, kind: "cache", label: "Redis", sub: { es: "cola · caché", en: "queue · cache", fr: "file · cache" } },
          { id: "backups", col: 4, row: 2, kind: "storage", label: { es: "Copias de seguridad", en: "Backups", fr: "Sauvegardes" }, sub: { es: "cifradas · restauración semanal", en: "encrypted · weekly test restore", fr: "chiffrées · restauration hebdomadaire" } }
        ],
        edges: [
          { from: "apps", to: "sso", label: "OIDC" },
          { from: "sso", to: "app", sides: "rt", label: { es: "OIDC · login", en: "OIDC · login", fr: "OIDC · connexion" } },
          { from: "browser", to: "proxy", label: "HTTPS" },
          { from: "proxy", to: "app" },
          { from: "app", to: "db", label: { es: "ORM · migraciones", en: "ORM · migrations", fr: "ORM · migrations" } },
          { from: "db", to: "replica", kind: "repl", label: { es: "replicación", en: "replication", fr: "réplication" } },
          { from: "app", to: "worker", sides: "bt", label: { es: "tareas", en: "jobs", fr: "tâches" } },
          { from: "worker", to: "redis", label: { es: "cola", en: "queue", fr: "file" } },
          { from: "replica", to: "backups", sides: "bt", dashed: true, label: "pg_dump" },
          { from: "app", to: "ops", sides: "tl", fromPos: 0.8, dashed: true, label: { es: "telemetría", en: "telemetry", fr: "télémétrie" } }
        ],
        pipeline: [
          { label: "Git", sub: { es: "PR · revisión de código", en: "PR · code review", fr: "PR · revue de code" } },
          { label: "CI", sub: { es: "pruebas · lint · migraciones", en: "tests · lint · migration check", fr: "tests · lint · migrations" } },
          { label: { es: "Imagen", en: "Image", fr: "Image" }, sub: { es: "Docker · versionada", en: "Docker · versioned", fr: "Docker · versionnée" } },
          { label: { es: "Despliegue dev", en: "Deploy dev", fr: "Déploiement dev" }, sub: { es: "smoke tests", en: "smoke tests", fr: "smoke tests" } },
          { label: { es: "Despliegue prod", en: "Deploy prod", fr: "Déploiement prod" }, sub: { es: "migraciones · health checks", en: "migrations · health checks", fr: "migrations · health checks" } }
        ]
      }
    },
    {
      id: "bim-pipeline",
      title: { es: "Análisis ACV: de la maqueta BIM al coste y al carbono", en: "LCA analysis: from the BIM model to cost and carbon", fr: "Analyse ACV : de la maquette BIM au coût et au carbone" },
      tagline: { es: "Un pipeline de datos por eventos, con arquitectura medallion, para el análisis de costes e impacto ambiental", en: "An event-driven data pipeline, on a medallion architecture, for cost and environmental-impact analysis", fr: "Un pipeline de données événementiel, en architecture médaillon, pour l'analyse des coûts et de l'impact environnemental" },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "Cada nueva revisión de una maqueta Revit/IFC dispara trabajos de extracción que, junto con los precios de proveedores y los datos de ciclo de vida de una base de FDES (INIES), alimentan tres capas de datos en PostgreSQL. El resultado es un análisis de costes y de carbono automatizado y repetible, consumido desde Power BI y desde las herramientas de los equipos de ingeniería.",
        en: "Every new revision of a Revit/IFC model triggers extraction jobs that, together with supplier pricing and life-cycle data from an EPD database (INIES), feed three data layers in PostgreSQL. The result is an automated, repeatable cost and carbon analysis consumed from Power BI and from the engineering teams' tools.",
        fr: "Chaque nouvelle révision d'une maquette Revit/IFC déclenche des tâches d'extraction qui, avec les prix fournisseurs et les données de cycle de vie d'une base de FDES (INIES), alimentent trois couches de données dans PostgreSQL. Le résultat est une analyse des coûts et du carbone automatisée et répétable, consommée depuis Power BI et depuis les outils des équipes d'ingénierie."
      },
      points: {
        es: [
          "Ingesta por eventos: cada maqueta nueva lanza trabajos de extracción en Python con IfcOpenShell que se ejecutan en paralelo, conservan el archivo original en almacenamiento de objetos y escriben en bronze en modo solo anexar.",
          "Fuentes externas en la misma capa: precios de proveedores (CSV, Excel, APIs) y datos de ciclo de vida a través de una API de base de FDES (datos INIES), con trazabilidad del origen de cada dato.",
          "Arquitectura medallion sobre PostgreSQL: bronze (crudo), silver (limpio, modelado y particionado por proyecto) y gold (marts de coste y carbono); cada capa se reprocesa sin volver a las fuentes.",
          "Orquestación con planificación, reintentos y alertas; puertas de calidad (pruebas SQL, linaje, documentación) antes de publicar en gold; réplica de lectura para Power BI y para las herramientas en Python y VBA de los equipos.",
          "Gobierno del dato desde el diseño: convenciones de nombres, control de accesos por esquema y rol, documentación de los modelos y supervisión de las ejecuciones.",
          "La aplicación Analyse ACV (monolito modular en Django, en producción) asigna a cada objeto IFC un estado, un nivel de confianza y la regla aplicada sobre los 13 lotes RE2020; un arnés de regresión reproduce 10 maquetas BIM reales antes de cualquier cambio de reglas, y los objetos por verificar bajaron de 1.208 a 134 (oct. 2026)."
        ],
        en: [
          "Event-driven ingestion: each new model launches Python extraction jobs with IfcOpenShell that run in parallel, keep the original file in object storage and write to bronze in append-only mode.",
          "External sources in the same layer: supplier pricing (CSV, Excel, APIs) and life-cycle data through an EPD database API (INIES data), with the origin of every value traceable.",
          "Medallion architecture on PostgreSQL: bronze (raw), silver (cleaned, modelled and partitioned by project) and gold (cost and carbon marts); each layer can be reprocessed without going back to the sources.",
          "Orchestration with schedules, retries and alerts; quality gates (SQL tests, lineage, documentation) before publishing to gold; a read replica for Power BI and for the teams' Python and VBA tools.",
          "Data governance by design: naming conventions, access control per schema and role, documented models and monitoring of every run.",
          "The Analyse ACV application itself (Django modular monolith, in production) gives every IFC object a status, a confidence level and the rule applied across the 13 RE2020 lots; a regression harness replays 10 real BIM models before any rule change, and objects left to verify fell from 1,208 to 134 (Oct 2026)."
        ],
        fr: [
          "Ingestion événementielle : chaque nouvelle maquette lance des tâches d'extraction Python avec IfcOpenShell exécutées en parallèle, qui conservent le fichier d'origine dans un stockage objet et écrivent en bronze en mode ajout seul.",
          "Sources externes dans la même couche : prix fournisseurs (CSV, Excel, API) et données de cycle de vie via une API de base de FDES (données INIES), avec traçabilité de l'origine de chaque donnée.",
          "Architecture médaillon sur PostgreSQL : bronze (brut), silver (nettoyé, modélisé et partitionné par projet) et gold (marts coût et carbone) ; chaque couche se retraite sans revenir aux sources.",
          "Orchestration avec planification, reprises et alertes ; portes de qualité (tests SQL, lignage, documentation) avant publication en gold ; réplica en lecture pour Power BI et pour les outils Python et VBA des équipes.",
          "Gouvernance des données dès la conception : conventions de nommage, contrôle des accès par schéma et rôle, documentation des modèles et supervision des exécutions.",
          "L'application Analyse ACV (monolithe modulaire Django, en production) attribue à chaque objet IFC un statut, un niveau de confiance et la règle appliquée sur les 13 lots RE2020 ; un harnais de non-régression rejoue 10 maquettes BIM réelles avant tout changement de règles, et les objets à vérifier sont passés de 1 208 à 134 (oct. 2026)."
        ]
      },
      stack: ["Python", "SQL", "Django", "IfcOpenShell", "EPD API (INIES)", "PostgreSQL", "Medallion Architecture", "Data Modeling", "RE2020", "Power BI", "VBA", "CI/CD"],
      qualities: [
        { key: "reproducibility", text: { es: "Bronze solo anexar y originales conservados: cualquier capa se recalcula desde la anterior, para un proyecto o para todos.", en: "Append-only bronze and preserved originals: any layer can be recomputed from the previous one, for one project or all of them.", fr: "Bronze en ajout seul et originaux conservés : toute couche se recalcule depuis la précédente, pour un projet ou pour tous." } },
        { key: "scalability", text: { es: "Extracción en paralelo por maqueta, tablas particionadas por proyecto y réplica de lectura para el BI.", en: "Parallel extraction per model, tables partitioned by project and a read replica for BI.", fr: "Extraction en parallèle par maquette, tables partitionnées par projet et réplica en lecture pour la BI." } },
        { key: "operability", text: { es: "Ejecuciones orquestadas con reintentos, alertas de frescura y linaje visible de cada valor publicado.", en: "Orchestrated runs with retries, freshness alerts and visible lineage for every published value.", fr: "Exécutions orchestrées avec reprises, alertes de fraîcheur et lignage visible de chaque valeur publiée." } },
        { key: "maintainability", text: { es: "Modelos SQL probados y documentados, convenciones de nombres y una capa por responsabilidad.", en: "Tested, documented SQL models, naming conventions and one layer per responsibility.", fr: "Modèles SQL testés et documentés, conventions de nommage et une couche par responsabilité." } },
        { key: "security", text: { es: "Accesos por esquema y rol: los equipos consultan gold y la réplica, nunca las capas crudas.", en: "Access per schema and role: teams query gold and the replica, never the raw layers.", fr: "Accès par schéma et rôle : les équipes interrogent gold et le réplica, jamais les couches brutes." } }
      ],
      diagram: {
        cols: 6,
        rows: 3,
        style: { es: "Pipeline por eventos · medallion", en: "Event-driven pipeline · medallion", fr: "Pipeline événementiel · médaillon" },
        styleIcon: "workflow",
        caption: { es: "De las fuentes a los informes: extracción en paralelo, tres capas de datos con puertas de calidad, y una réplica de lectura para el BI y las herramientas de los equipos.", en: "From sources to reports: parallel extraction, three data layers with quality gates, and a read replica for BI and the teams' tools.", fr: "Des sources aux rapports : extraction en parallèle, trois couches de données avec portes de qualité, et un réplica en lecture pour la BI et les outils des équipes." },
        groups: [
          { col: 0, row: 0, colSpan: 1, rowSpan: 3, tone: "neutral", icon: "fileText", label: { es: "Fuentes", en: "Sources", fr: "Sources" } },
          { col: 1, row: 1, colSpan: 1, rowSpan: 2, tone: "accent", icon: "cpu", label: { es: "Ingesta", en: "Ingestion", fr: "Ingestion" } },
          { col: 2, row: 0, colSpan: 2, rowSpan: 1, tone: "violet", icon: "workflow", label: { es: "Orquestación · gobierno", en: "Orchestration · governance", fr: "Orchestration · gouvernance" } },
          { col: 2, row: 1, colSpan: 3, rowSpan: 1, tone: "primary", icon: "database", label: { es: "PostgreSQL · capas medallion", en: "PostgreSQL · medallion layers", fr: "PostgreSQL · couches médaillon" } }
        ],
        nodes: [
          { id: "ifc", col: 0, row: 0, kind: "source", label: "Revit · IFC", sub: { es: "una por revisión", en: "one per revision", fr: "une par révision" } },
          { id: "vizcab", col: 0, row: 1, kind: "external", label: { es: "API de FDES", en: "EPD API", fr: "API FDES" }, sub: { es: "análisis de ciclo de vida", en: "life-cycle assessment", fr: "analyse de cycle de vie" } },
          { id: "prices", col: 0, row: 2, kind: "external", label: { es: "Precios de proveedores", en: "Supplier pricing", fr: "Prix fournisseurs" }, sub: "CSV · Excel · API" },
          { id: "extract", col: 1, row: 1, kind: "worker", replicas: 3, tech: "Python", label: { es: "Trabajos de extracción", en: "Extraction jobs", fr: "Tâches d'extraction" }, sub: { es: "IfcOpenShell · en paralelo", en: "IfcOpenShell · parallel", fr: "IfcOpenShell · en parallèle" } },
          { id: "raw", col: 1, row: 2, kind: "storage", label: { es: "Almacenamiento de objetos", en: "Object storage", fr: "Stockage objet" }, sub: { es: "originales · versiones", en: "originals · versions", fr: "originaux · versions" } },
          { id: "orch", col: 2, row: 0, kind: "service", tech: "Python", icon: "clock", label: { es: "Orquestador", en: "Orchestrator", fr: "Orchestrateur" }, sub: { es: "planificación · reintentos · alertas", en: "schedules · retries · alerts", fr: "planification · reprises · alertes" } },
          { id: "quality", col: 3, row: 0, kind: "check", tech: "SQL", label: { es: "Puertas de calidad", en: "Quality gates", fr: "Portes de qualité" }, sub: { es: "pruebas · linaje · docs", en: "tests · lineage · docs", fr: "tests · lignage · docs" } },
          { id: "bronze", col: 2, row: 1, kind: "store", label: "Bronze", sub: { es: "crudo · solo anexar", en: "raw · append-only", fr: "brut · ajout seul" } },
          { id: "silver", col: 3, row: 1, kind: "store", primary: true, label: "Silver", sub: { es: "limpio · particionado por proyecto", en: "cleaned · partitioned by project", fr: "nettoyé · partitionné par projet" } },
          { id: "gold", col: 4, row: 1, kind: "store", label: "Gold", sub: { es: "marts de coste y carbono", en: "cost & carbon marts", fr: "marts coût et carbone" } },
          { id: "report", col: 5, row: 1, kind: "output", label: { es: "Análisis de coste y carbono", en: "Cost & carbon analysis", fr: "Analyse coût et carbone" }, sub: { es: "informes automáticos", en: "automated reports", fr: "rapports automatisés" } },
          { id: "replica", col: 4, row: 2, kind: "store", label: { es: "Réplica de lectura", en: "Read replica", fr: "Réplica en lecture" }, sub: { es: "consultas BI", en: "BI queries", fr: "requêtes BI" } },
          { id: "bi", col: 5, row: 0, kind: "output", label: "Power BI", sub: { es: "cuadros de mando", en: "dashboards", fr: "tableaux de bord" } },
          { id: "tools", col: 5, row: 2, kind: "output", icon: "wrench", label: { es: "Herramientas de ingeniería", en: "Engineering tools", fr: "Outils d'ingénierie" }, sub: "Python · VBA · Excel" }
        ],
        edges: [
          { from: "ifc", to: "extract", toPos: 0.25, kind: "async", label: { es: "nueva revisión", en: "new revision", fr: "nouvelle révision" } },
          { from: "vizcab", to: "extract", label: "REST" },
          { from: "prices", to: "extract", toPos: 0.75 },
          { from: "extract", to: "raw", sides: "bt", label: { es: "originales", en: "originals", fr: "originaux" } },
          { from: "extract", to: "bronze", label: { es: "anexar", en: "append", fr: "ajout" } },
          { from: "bronze", to: "silver", label: { es: "limpiar · modelar", en: "clean · model", fr: "nettoyer · modéliser" } },
          { from: "silver", to: "gold", label: { es: "agregar", en: "aggregate", fr: "agréger" } },
          { from: "orch", to: "extract", sides: "lt", dashed: true, label: { es: "planifica", en: "schedule", fr: "planifie" } },
          { from: "orch", to: "quality", label: { es: "ejecuta", en: "runs", fr: "exécute" } },
          { from: "quality", to: "silver", sides: "bt", dashed: true, label: { es: "puerta", en: "gate", fr: "porte" } },
          { from: "gold", to: "report", label: { es: "vistas SQL", en: "SQL views", fr: "vues SQL" } },
          { from: "gold", to: "replica", sides: "bt", kind: "repl", label: { es: "replicación", en: "replication", fr: "réplication" } },
          { from: "replica", to: "tools", label: { es: "solo lectura", en: "read-only", fr: "lecture seule" } },
          { from: "gold", to: "bi", sides: "tl", label: "DirectQuery" }
        ],
        pipeline: [
          { label: "Git", sub: { es: "SQL + Python · revisión de PR", en: "SQL + Python · PR review", fr: "SQL + Python · revue de PR" } },
          { label: "CI", sub: { es: "pruebas con datos de muestra", en: "tests on sample data", fr: "tests sur données d'exemple" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "trabajos · planificaciones", en: "jobs · schedules", fr: "tâches · planifications" } },
          { label: "Backfill", sub: { es: "reprocesar cualquier capa", en: "replay any layer", fr: "retraiter toute couche" } },
          { label: { es: "Supervisión", en: "Monitor", fr: "Supervision" }, sub: { es: "ejecuciones · frescura", en: "runs · freshness", fr: "exécutions · fraîcheur" } }
        ]
      }
    },
    {
      id: "moduo-platform",
      title: { es: "Plataforma interna de entrega y operación", en: "Internal delivery and operations platform", fr: "Plateforme interne de livraison et d'exploitation" },
      tagline: {
        es: "Un catálogo único que gobierna la CI/CD, los despliegues inmutables con rollback, las copias cifradas con restauración probada y las definiciones de supervisión de cada servicio alojado",
        en: "One catalogue that drives CI/CD, immutable deployments with rollback, encrypted backups with tested restores and the monitoring definitions of every hosted service",
        fr: "Un catalogue unique qui pilote la CI/CD, les déploiements immuables avec rollback, les sauvegardes chiffrées avec restauration testée et les définitions de supervision de chaque service hébergé"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "La capa de operación común a las aplicaciones alojadas de MODUO, que diseñé, construí y opero. Un catálogo legible por máquina describe cada servicio y gobierna los valores de despliegue, las copias, las comprobaciones de restauración, las definiciones de supervisión y la documentación. Cada release queda ligada a un commit, una puerta separada decide qué llega a producción y cada despliegue está condicionado a la salud, con rollback automático. La dirección está registrada en 13 decisiones de arquitectura (ADR, sept.–oct. 2026).",
        en: "The shared operations layer behind MODUO's hosted applications, which I designed, built and operate. One machine-readable catalogue describes every service and drives deployment values, backups, restore checks, monitor definitions and documentation. Every release is tied to a commit, a separate gate decides what reaches production, and each deploy is health-gated with automatic rollback. The direction is recorded in 13 architecture decision records (Sept–Oct 2026).",
        fr: "La couche d'exploitation commune aux applications hébergées de MODUO, que j'ai conçue, construite et que j'exploite. Un catalogue lisible par machine décrit chaque service et pilote les valeurs de déploiement, les sauvegardes, les contrôles de restauration, les définitions de supervision et la documentation. Chaque release est liée à un commit, une porte distincte décide de ce qui part en production, et chaque déploiement est conditionné à la santé, avec rollback automatique. L'orientation est consignée dans 13 registres de décisions d'architecture (sept.–oct. 2026)."
      },
      points: {
        es: [
          "Operación guiada por catálogo: un único archivo YAML, validado en CI, declara para cada servicio sus comprobaciones de salud, el tipo de base de datos, los archivos que copiar, la restauración de prueba, la retención y los valores de despliegue; incorporar una aplicación es una entrada más.",
          "Workflows reutilizables de GitHub Actions fijados por tag (Python/React, Go, Next.js, imagen, despliegue, rollback): fusionar en main construye una imagen inmutable etiquetada con el SHA, y una puerta de release comprueba la pull request, los checks obligatorios y la aprobación del responsable.",
          "Una librería de despliegue en el host: releases por SHA, volcado de la base antes de cada cambio, espera de salud (contenedor, local y pública), cambio atómico actual/anterior, tres releases conservadas y un rollback en un clic que nunca reconstruye.",
          "Integración y despliegue separados: la CI construye y prueba con límites de recursos y acciones de terceros fijadas por SHA, pero no puede desplegar; el despliegue es un paso aparte y controlado. Las aplicaciones anteriores adoptan los workflows una a una.",
          "Recuperabilidad: copias cifradas semanales de cada servicio del catálogo (PostgreSQL, MongoDB, SQLite y archivos), una restauración de prueba semanal automática en bases desechables y sin red, y un runbook de recuperación ante desastres con objetivos de RPO y RTO."
        ],
        en: [
          "Catalogue-driven operations: one YAML file, validated in CI, declares each service's health checks, database kind, files to back up, test restore, retention and deploy values; onboarding an application is one more entry.",
          "Reusable GitHub Actions workflows pinned by tag (Python/React, Go, Next.js, image, deploy, rollback): merging into main builds an immutable image tagged with its SHA, and a release gate checks the pull request, the required checks and the owner's approval.",
          "A host-side deployment library: per-SHA releases, a database dump before every switch, health waiting (container, local and public), an atomic current/previous switch, three releases kept and a one-click rollback that never rebuilds.",
          "Integration and deployment are separated: CI builds and tests with resource caps and third-party actions pinned by SHA, but cannot deploy; deployment is a separate, gated step. Older applications adopt the shared workflows one by one.",
          "Recoverability: weekly encrypted backups of every catalogued service (PostgreSQL, MongoDB, SQLite and files), an automated weekly test restore into disposable, network-isolated databases, and a disaster-recovery runbook with RPO and RTO targets."
        ],
        fr: [
          "Exploitation pilotée par catalogue : un fichier YAML unique, validé en CI, déclare pour chaque service ses contrôles de santé, le type de base, les fichiers à sauvegarder, la restauration de test, la rétention et les valeurs de déploiement ; intégrer une application, c'est une entrée de plus.",
          "Workflows GitHub Actions réutilisables épinglés par tag (Python/React, Go, Next.js, image, déploiement, rollback) : la fusion dans main construit une image immuable étiquetée par son SHA, et une porte de release vérifie la pull request, les checks obligatoires et l'approbation du responsable.",
          "Une bibliothèque de déploiement côté hôte : releases par SHA, dump de la base avant chaque bascule, attente de santé (conteneur, local et public), bascule atomique courante/précédente, trois releases conservées et un rollback en un clic sans reconstruction.",
          "Intégration et déploiement séparés : la CI construit et teste avec quotas de ressources et actions tierces épinglées par SHA, mais ne peut pas déployer ; le déploiement est une étape distincte et contrôlée. Les applications plus anciennes adoptent les workflows une à une.",
          "Récupérabilité : sauvegardes chiffrées hebdomadaires de chaque service du catalogue (PostgreSQL, MongoDB, SQLite et fichiers), restauration de test hebdomadaire automatique dans des bases jetables et sans réseau, et un runbook de reprise après sinistre avec objectifs de RPO et de RTO."
        ]
      },
      stack: ["GitHub Actions", "Docker", "Docker Compose", "Bash", "Python", "YAML", "systemd", "PostgreSQL", "MongoDB", "SQLite", "GnuPG", "Uptime Kuma", "shellcheck", "ADR"],
      qualities: [
        { key: "operability", text: { es: "Despliegues condicionados a la salud con rollback automático, bloqueo de operaciones, alertas y logs estructurados; un rollback reactiva una release conservada sin reconstruir.", en: "Health-gated deploys with automatic rollback, an operations lock, alerts and structured logs; a rollback reactivates a kept release without rebuilding.", fr: "Déploiements conditionnés à la santé avec rollback automatique, verrou d'exploitation, alertes et logs structurés ; un rollback réactive une release conservée sans reconstruction." } },
        { key: "availability", text: { es: "Copias cifradas semanales con restauración de prueba automática, archivos descartados si no se pueden releer y un runbook de recuperación con objetivos de RPO y RTO.", en: "Weekly encrypted backups with an automated test restore, archives discarded if they cannot be read back, and a recovery runbook with RPO and RTO targets.", fr: "Sauvegardes chiffrées hebdomadaires avec restauration de test automatique, archives écartées si elles ne se relisent pas et runbook de reprise avec objectifs de RPO et de RTO." } },
        { key: "reproducibility", text: { es: "Imágenes inmutables por commit con checksum y procedencia; la librería OIDC y el sistema de diseño compartidos se distribuyen como copias fijadas y verificadas por hash, sin registro de paquetes.", en: "Immutable per-commit images with checksum and provenance; the shared OIDC library and design system ship as pinned, hash-verified copies, with no package registry.", fr: "Images immuables par commit avec checksum et provenance ; la bibliothèque OIDC et le design system partagés sont distribués en copies épinglées et vérifiées par hash, sans registre de paquets." } },
        { key: "security", text: { es: "Ningún secreto en el repositorio de la plataforma; jobs de CI con límites de recursos y sin derechos de despliegue; el despliegue, un paso aparte y controlado; copias cifradas con GPG; supervisión sin exposición pública.", en: "No secrets in the platform repository; CI jobs with resource caps and no deployment rights; deployment as a separate, gated step; GPG-encrypted backups; monitoring not exposed publicly.", fr: "Aucun secret dans le dépôt de la plateforme ; jobs de CI avec quotas et sans droit de déploiement ; déploiement en étape distincte et contrôlée ; sauvegardes chiffrées GPG ; supervision non exposée publiquement." } },
        { key: "testability", text: { es: "10 suites de pruebas cubren la validación del catálogo, copia y restauración en Docker, la librería de despliegue con Docker simulado y real, las alertas, la política de fijación de workflows y la configuración de la CI.", en: "10 test suites cover catalogue validation, backup and restore in Docker, the deployment library with fake and real Docker, alerts, the workflow pinning policy and the CI configuration.", fr: "10 suites de tests couvrent la validation du catalogue, sauvegarde et restauration dans Docker, la bibliothèque de déploiement avec Docker simulé et réel, les alertes, la politique d'épinglage des workflows et la configuration de la CI." } }
      ],
      diagram: {
        cols: 6,
        rows: 3,
        style: { es: "Ingeniería de plataforma · operación guiada por catálogo", en: "Platform engineering · catalogue-driven operations", fr: "Ingénierie de plateforme · exploitation pilotée par catalogue" },
        styleIcon: "rocket",
        caption: {
          es: "Arriba, la CI sin derechos de despliegue produce imágenes inmutables y una puerta de release separada decide qué se despliega; en el centro, el catálogo y las librerías compartidas alimentan cada release; abajo, las copias cifradas con restauración de prueba semanal y las alertas.",
          en: "Top: CI without deployment rights produces immutable images, and a separate release gate decides what is deployed. Middle: the catalogue and the shared libraries feed every release. Bottom: encrypted backups with a weekly test restore, and alerting.",
          fr: "En haut, la CI sans droit de déploiement produit des images immuables et une porte de release distincte décide de ce qui est déployé ; au centre, le catalogue et les bibliothèques partagées alimentent chaque release ; en bas, les sauvegardes chiffrées avec restauration de test hebdomadaire et les alertes."
        },
        groups: [
          { col: 1, row: 0, colSpan: 2, rowSpan: 1, tone: "accent", icon: "gitBranch", label: { es: "CI · sin derechos de despliegue", en: "CI · no deploy rights", fr: "CI · sans droit de déploiement" } },
          { col: 3, row: 0, colSpan: 1, rowSpan: 2, tone: "primary", icon: "shield", label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" } },
          { col: 1, row: 1, colSpan: 2, rowSpan: 1, tone: "neutral", icon: "layers", label: { es: "Fuentes de verdad compartidas", en: "Shared sources of truth", fr: "Sources de vérité partagées" } },
          { col: 4, row: 1, colSpan: 2, rowSpan: 1, tone: "aqua", icon: "server", label: { es: "Producción", en: "Production", fr: "Production" } },
          { col: 2, row: 2, colSpan: 3, rowSpan: 1, tone: "violet", icon: "hardDrive", label: { es: "Recuperabilidad · semanal", en: "Recoverability · weekly", fr: "Récupérabilité · hebdomadaire" } }
        ],
        nodes: [
          { id: "repo", col: 0, row: 0, kind: "source", icon: "code", label: "Git · dev → main", sub: { es: "PR · revisión", en: "PR · review", fr: "PR · revue" } },
          { id: "ci", col: 1, row: 0, kind: "ci", label: { es: "CI", en: "CI", fr: "CI" }, sub: { es: "límites de recursos · sin despliegue", en: "resource caps · no deploy rights", fr: "quotas · sans droit de déploiement" } },
          { id: "image", col: 2, row: 0, kind: "storage", icon: "container", label: { es: "Imagen inmutable", en: "Immutable image", fr: "Image immuable" }, sub: { es: "etiqueta SHA · checksum", en: "SHA tag · checksum", fr: "tag SHA · checksum" } },
          { id: "gate", col: 3, row: 0, kind: "check", label: { es: "Puerta de release", en: "Release gate", fr: "Porte de release" }, sub: { es: "PR fusionada · checks en verde", en: "merged PR · green checks", fr: "PR fusionnée · checks au vert" } },
          { id: "owner", col: 4, row: 0, kind: "people", label: { es: "Responsable", en: "Owner", fr: "Responsable" }, sub: { es: "merge o aprobación", en: "merge or approval", fr: "merge ou approbation" } },
          { id: "libs", col: 1, row: 1, kind: "source", icon: "box", label: { es: "Librerías compartidas", en: "Shared libraries", fr: "Bibliothèques partagées" }, sub: { es: "auth OIDC · sistema de diseño", en: "OIDC auth · design system", fr: "auth OIDC · design system" } },
          { id: "catalogue", col: 2, row: 1, kind: "store", icon: "fileText", tech: "Python", label: { es: "Catálogo de servicios", en: "Service catalogue", fr: "Catalogue de services" }, sub: { es: "un YAML · validado en CI", en: "one YAML · validated in CI", fr: "un YAML · validé en CI" } },
          { id: "deploy", col: 3, row: 1, kind: "service", primary: true, tech: "Bash", label: { es: "Librería de despliegue", en: "Deployment library", fr: "Bibliothèque de déploiement" }, sub: { es: "dump · cambio atómico · rollback", en: "DB dump · atomic switch · rollback", fr: "dump · bascule atomique · rollback" } },
          { id: "apps", col: 4, row: 1, kind: "app", label: { es: "Servicios alojados", en: "Hosted services", fr: "Services hébergés" }, sub: { es: "aplicaciones + Moduo Connect", en: "business apps + Moduo Connect", fr: "applications + Moduo Connect" } },
          { id: "monitor", col: 5, row: 1, kind: "ops", label: { es: "Supervisión", en: "Monitoring", fr: "Supervision" }, sub: { es: "Uptime Kuma · sin exposición pública", en: "Uptime Kuma · not publicly exposed", fr: "Uptime Kuma · non exposé" } },
          { id: "backup", col: 2, row: 2, kind: "worker", label: { es: "Copias cifradas", en: "Encrypted backups", fr: "Sauvegardes chiffrées" }, sub: { es: "PostgreSQL · MongoDB · SQLite · archivos", en: "PostgreSQL · MongoDB · SQLite · files", fr: "PostgreSQL · MongoDB · SQLite · fichiers" } },
          { id: "archive", col: 3, row: 2, kind: "storage", label: { es: "Archivos por servicio", en: "Per-service archives", fr: "Archives par service" }, sub: { es: "ilegible = descartado", en: "unreadable = discarded", fr: "illisible = rejetée" } },
          { id: "restore", col: 4, row: 2, kind: "check", label: { es: "Restauración de prueba", en: "Test restore", fr: "Restauration de test" }, sub: { es: "BD desechables · sin red", en: "disposable DBs · no network", fr: "BD jetables · sans réseau" } },
          { id: "alerts", col: 5, row: 2, kind: "ops", label: { es: "Alertas", en: "Alerts", fr: "Alertes" }, sub: { es: "unidades fallidas · despliegues", en: "failed units · deploys", fr: "unités en échec · déploiements" } }
        ],
        edges: [
          { from: "repo", to: "ci", label: "PR" },
          { from: "ci", to: "image", label: { es: "pruebas · build", en: "tests · build", fr: "tests · build" } },
          { from: "image", to: "gate", label: { es: "artefacto", en: "artifact", fr: "artefact" } },
          { from: "owner", to: "gate", sides: "lr", dashed: true, label: { es: "aprobación", en: "approval", fr: "approbation" } },
          { from: "gate", to: "deploy", sides: "bt", label: { es: "commit exacto", en: "exact commit", fr: "commit exact" } },
          { from: "libs", to: "ci", sides: "tb" },
          { from: "catalogue", to: "deploy", label: { es: "valores", en: "values", fr: "valeurs" } },
          { from: "deploy", to: "apps", label: { es: "release por SHA", en: "per-SHA release", fr: "release par SHA" } },
          { from: "apps", to: "monitor", dashed: true, label: { es: "salud · TLS", en: "health · TLS", fr: "santé · TLS" } },
          { from: "catalogue", to: "backup", sides: "bt" },
          { from: "backup", to: "archive", label: "GPG · sha256" },
          { from: "archive", to: "restore", label: { es: "restaurar", en: "restore", fr: "restaurer" } },
          { from: "restore", to: "alerts", dashed: true, label: { es: "si falla", en: "on failure", fr: "si échec" } },
          { from: "monitor", to: "alerts", sides: "bt", label: { es: "alertas", en: "alerts", fr: "alertes" } }
        ],
        pipeline: [
          { label: "Git", sub: "dev → main · PR" },
          { label: "CI", sub: { es: "pruebas · actionlint · shellcheck", en: "tests · actionlint · shellcheck", fr: "tests · actionlint · shellcheck" } },
          { label: { es: "Imagen", en: "Image", fr: "Image" }, sub: { es: "por SHA · checksum", en: "per SHA · checksum", fr: "par SHA · checksum" } },
          { label: { es: "Puerta de release", en: "Release gate", fr: "Porte de release" }, sub: { es: "paso separado", en: "separate step", fr: "étape distincte" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "salud · rollback automático", en: "health · auto rollback", fr: "santé · rollback auto" } }
        ]
      }
    },
    {
      id: "ai-governance",
      title: { es: "Gobierno de la IA: Claude, MCP y agentes", en: "AI governance: Claude, MCP and agents", fr: "Gouvernance de l'IA : Claude, MCP et agents" },
      tagline: {
        es: "Cómo el equipo y las aplicaciones de MODUO usan modelos de IA, conectores MCP y agentes sin que la información salga de su perímetro autorizado",
        en: "How MODUO's team and applications use AI models, MCP connectors and agents without information leaving its authorised perimeter",
        fr: "Comment l'équipe et les applications de MODUO utilisent modèles d'IA, connecteurs MCP et agents sans que l'information sorte de son périmètre autorisé"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "Administro la organización Claude de MODUO: miembros, políticas, los conectores MCP que usa el equipo y nuestros propios servidores MCP, que dan acceso controlado a datos y herramientas internas. También dirijo los agentes de IA de desarrollo (subagentes de Claude Code) con permisos explícitos, para que la información del equipo siga siendo privada y segura. Una política de uso de IA con cuatro clases de sensibilidad decide qué proveedor puede procesar qué, en el equipo y en las aplicaciones.",
        en: "I administer MODUO's Claude organisation: members, policies, the MCP connectors the team uses and our own MCP servers, which give controlled access to internal data and tools. I also direct the AI coding agents (Claude Code subagents) with explicit permissions, so the team's information stays private and secure. An AI usage policy with four data-sensitivity classes decides which provider may process what, in the team and in the applications.",
        fr: "J'administre l'organisation Claude de MODUO : membres, politiques, connecteurs MCP utilisés par l'équipe et nos propres serveurs MCP, qui donnent un accès contrôlé aux données et outils internes. Je dirige aussi les agents d'IA de développement (sous-agents Claude Code) avec des permissions explicites, pour que l'information de l'équipe reste privée et sécurisée. Une politique d'usage de l'IA à quatre classes de sensibilité décide quel fournisseur peut traiter quoi, dans l'équipe comme dans les applications."
      },
      points: {
        es: [
          "Administración de la organización Claude para todo el equipo: miembros y roles, los conectores Model Context Protocol (MCP) que puede usar cada persona y una configuración alineada con la política de uso de IA.",
          "Servidores MCP propios que dan a Claude un acceso controlado a datos y aplicaciones internas de MODUO, sujeto a las mismas clases de datos que el resto de usos.",
          "Agentes de desarrollo dirigidos: subagentes propios de MODUO con roles explícitos (QA, DevOps), escritos a partir del código y revisados de forma adversarial, más un conjunto open source fijado a un commit; los commits, merges y acciones en producción los hago yo.",
          "Política de uso de IA con cuatro clases de sensibilidad: los datos personales o sensibles nunca van a un LLM externo. Piloto (ADR 0012): en Analyse ACV, Claude lee planos PDF solo si está activado y con consentimiento, con topes de coste, y los valores medidos por el código siempre prevalecen.",
          "Barreras en los repositorios: la CI rechaza secretos versionados y bloquea documentos de clientes nuevos. Planificado: una pasarela LLM compartida (ADR 0004) con claves y presupuestos por aplicación y registros de coste."
        ],
        en: [
          "Claude organisation administration for the whole team: members and roles, the Model Context Protocol (MCP) connectors each person can use, and settings aligned with the AI usage policy.",
          "Our own MCP servers give Claude controlled access to MODUO's internal data and applications, under the same data classes as every other use.",
          "Directed coding agents: custom MODUO subagents with explicit roles (QA, DevOps), written from the codebase and reviewed adversarially, plus a commit-pinned open-source set; commits, merges and production actions are mine.",
          "AI usage policy with four data-sensitivity classes: personal or sensitive data never goes to an external LLM. Pilot (ADR 0012): in Analyse ACV, Claude reads PDF plans only when enabled and consented, under cost ceilings, and code-measured values always prevail.",
          "Guardrails in the repositories: CI rejects committed secrets and blocks new client documents. Planned: a shared LLM gateway (ADR 0004) with per-application keys, budgets and cost logs."
        ],
        fr: [
          "Administration de l'organisation Claude pour toute l'équipe : membres et rôles, connecteurs Model Context Protocol (MCP) accessibles à chacun et réglages alignés sur la politique d'usage de l'IA.",
          "Nos propres serveurs MCP donnent à Claude un accès contrôlé aux données et applications internes de MODUO, sous les mêmes classes de données que tous les autres usages.",
          "Agents de développement dirigés : des sous-agents MODUO maison aux rôles explicites (QA, DevOps), rédigés à partir du code et relus de façon contradictoire, plus un ensemble open source épinglé à un commit ; commits, merges et actions en production restent les miens.",
          "Politique d'usage de l'IA à quatre classes de sensibilité : les données personnelles ou sensibles ne vont jamais à un LLM externe. Pilote (ADR 0012) : dans Analyse ACV, Claude ne lit des plans PDF que s'il est activé et avec consentement, sous plafonds de coût, et les valeurs mesurées par le code priment toujours.",
          "Garde-fous dans les dépôts : la CI refuse les secrets versionnés et bloque les nouveaux documents clients. Prévu : une passerelle LLM partagée (ADR 0004) avec clés, budgets et journaux de coût par application."
        ]
      },
      stack: ["Claude", "Claude Code", "Model Context Protocol (MCP)", "Claude API", "Python", "JSON Schema", "GitHub Actions", "ADR"],
      qualities: [
        { key: "security", text: { es: "Las clases de datos deciden qué proveedor puede ver qué; la organización, los conectores y los permisos de los agentes siguen la misma política; los commits, merges y acciones en producción los realizo yo, no los agentes.", en: "Data classes decide which provider may see what; the organisation, connectors and agent permissions follow the same policy; commits, merges and production actions are performed by me, not by agents.", fr: "Les classes de données décident quel fournisseur peut voir quoi ; l'organisation, les connecteurs et les permissions des agents suivent la même politique ; commits, merges et actions en production sont réalisés par moi, pas par les agents." } },
        { key: "observability", text: { es: "En el piloto de lectura de planos, un diario por llamada con modelo, tokens, coste y duración, sin contenido; la pasarela planificada lo extiende a todas las aplicaciones.", en: "In the plan-reading pilot, a per-call journal of model, tokens, cost and duration with no content; the planned gateway extends it to every application.", fr: "Dans le pilote de lecture de plans, un journal par appel avec modèle, tokens, coût et durée, sans contenu ; la passerelle prévue l'étend à toutes les applications." } },
        { key: "testability", text: { es: "Clientes de modelo sustituidos en las pruebas por dobles que reproducen respuestas ficticias, pruebas sin red y, en Analyse ACV, un arnés de regresión sobre 10 maquetas BIM reales antes de cambiar una regla.", en: "Model clients replaced in tests by doubles that replay fictitious answers, tests without network and, in Analyse ACV, a regression harness on 10 real BIM models before any rule change.", fr: "Clients de modèles remplacés en test par des doubles qui rejouent des réponses fictives, tests sans réseau et, dans Analyse ACV, un harnais de non-régression sur 10 maquettes BIM réelles avant tout changement de règle." } },
        { key: "maintainability", text: { es: "Los usos de IA quedan documentados por ADR, los prompts están versionados y la pasarela planificada convierte un cambio de proveedor en un cambio de alias.", en: "AI uses are documented by ADR, prompts are versioned, and the planned gateway turns a provider change into an alias change.", fr: "Les usages de l'IA sont documentés par ADR, les prompts sont versionnés, et la passerelle prévue ramène un changement de fournisseur à un changement d'alias." } }
      ],
      diagram: {
        cols: 5,
        rows: 3,
        style: { es: "Gobierno por políticas · IA con barreras", en: "Policy-driven governance · guarded AI", fr: "Gouvernance par politiques · IA encadrée" },
        styleIcon: "shield",
        caption: {
          es: "Arriba, la organización Claude que administro, con conectores MCP habilitados por persona y servidores MCP propios para las herramientas internas; en el centro, los subagentes dirigidos, cuyos cambios propuestos pasan por la CI y por mi revisión; abajo, las aplicaciones usan el proveedor que la política autoriza para cada clase de datos, y el piloto de lectura de planos pasa por consentimiento y topes de coste.",
          en: "Top: the Claude organisation I administer, with MCP connectors enabled per person and our own MCP servers for internal tools. Middle: directed subagents whose proposed changes go through CI and my review. Bottom: the applications use the provider the policy allows for each data class, and the plan-reading pilot goes through consent and cost ceilings.",
          fr: "En haut, l'organisation Claude que j'administre, avec des connecteurs MCP activés par personne et nos serveurs MCP pour les outils internes ; au centre, les sous-agents dirigés, dont les changements proposés passent par la CI et ma revue ; en bas, les applications utilisent le fournisseur que la politique autorise pour chaque classe de données, et le pilote de lecture de plans passe par consentement et plafonds de coût."
        },
        groups: [
          { col: 0, row: 0, colSpan: 5, rowSpan: 1, tone: "accent", icon: "users", label: { es: "Equipo · organización Claude y MCP", en: "Team · Claude organisation and MCP", fr: "Équipe · organisation Claude et MCP" } },
          { col: 1, row: 1, colSpan: 3, rowSpan: 1, tone: "primary", icon: "gitBranch", label: { es: "Desarrollo · agentes dirigidos", en: "Development · directed agents", fr: "Développement · agents dirigés" } },
          { col: 0, row: 2, colSpan: 5, rowSpan: 1, tone: "violet", icon: "cpu", label: { es: "Aplicaciones · llamadas a modelos bajo política", en: "Applications · model calls under policy", fr: "Applications · appels de modèles sous politique" } }
        ],
        nodes: [
          { id: "team", col: 0, row: 0, kind: "people", label: { es: "Equipo MODUO", en: "MODUO team", fr: "Équipe MODUO" }, sub: "Claude · Claude Code" },
          { id: "org", col: 1, row: 0, kind: "ops", icon: "keyRound", label: { es: "Organización Claude", en: "Claude organisation", fr: "Organisation Claude" }, sub: { es: "miembros · roles · ajustes", en: "members · roles · settings", fr: "membres · rôles · réglages" } },
          { id: "mcp", col: 2, row: 0, kind: "gateway", label: { es: "Conectores MCP", en: "MCP connectors", fr: "Connecteurs MCP" }, sub: { es: "habilitados por persona", en: "enabled per person", fr: "activés par personne" } },
          { id: "own", col: 3, row: 0, kind: "service", primary: true, icon: "server", label: { es: "Servidores MCP propios", en: "Own MCP servers", fr: "Serveurs MCP maison" }, sub: { es: "herramientas internas", en: "internal tools", fr: "outils internes" } },
          { id: "data", col: 4, row: 0, kind: "store", label: { es: "Datos y apps internas", en: "Internal data & apps", fr: "Données et apps internes" }, sub: { es: "mismas clases de datos", en: "same data classes", fr: "mêmes classes de données" } },
          { id: "policy", col: 0, row: 1, kind: "check", icon: "scale", label: { es: "Política de uso de IA", en: "AI usage policy", fr: "Politique d'usage de l'IA" }, sub: { es: "4 clases de sensibilidad", en: "4 data-sensitivity classes", fr: "4 classes de sensibilité" } },
          { id: "agents", col: 1, row: 1, kind: "worker", icon: "sparkles", label: { es: "Subagentes dirigidos", en: "Directed subagents", fr: "Sous-agents dirigés" }, sub: { es: "propios · permisos explícitos", en: "custom · explicit permissions", fr: "maison · permissions explicites" } },
          { id: "ci", col: 2, row: 1, kind: "check", label: { es: "Barreras en CI", en: "CI guardrails", fr: "Garde-fous CI" }, sub: { es: "secretos rechazados · pruebas", en: "secrets rejected · tests", fr: "secrets refusés · tests" } },
          { id: "owner", col: 3, row: 1, kind: "people", label: { es: "Mi revisión", en: "My review", fr: "Ma revue" }, sub: { es: "commit · merge · producción", en: "commit · merge · production", fr: "commit · merge · production" } },
          { id: "adr", col: 4, row: 1, kind: "output", icon: "fileText", label: { es: "Excepción documentada", en: "Documented exception", fr: "Exception documentée" }, sub: { es: "ADR 0012 · piloto", en: "ADR 0012 · pilot", fr: "ADR 0012 · pilote" } },
          { id: "apps", col: 0, row: 2, kind: "app", label: { es: "Aplicaciones MODUO", en: "MODUO applications", fr: "Applications MODUO" }, sub: { es: "IA solo donde aporta", en: "AI only where it helps", fr: "IA seulement où elle aide" } },
          { id: "provider", col: 1, row: 2, kind: "llm", label: { es: "Proveedor LLM aprobado", en: "Approved LLM provider", fr: "Fournisseur LLM approuvé" }, sub: { es: "según la clase de datos", en: "per data class", fr: "selon la classe de données" } },
          { id: "plans", col: 2, row: 2, kind: "app", label: { es: "Lectura de planos · ACV", en: "Plan reading · LCA", fr: "Lecture de plans · ACV" }, sub: { es: "piloto · desactivada por defecto", en: "pilot · off by default", fr: "pilote · désactivée par défaut" } },
          { id: "guard", col: 3, row: 2, kind: "service", tech: "Python", label: { es: "Guardia de llamadas", en: "Call guard", fr: "Garde des appels" }, sub: { es: "consentimiento · presupuesto · diario", en: "consent · budget · journal", fr: "consentement · budget · journal" } },
          { id: "claude", col: 4, row: 2, kind: "external", icon: "brain", label: "Claude API", sub: { es: "salida en listas cerradas", en: "closed-list output", fr: "sortie en listes fermées" } }
        ],
        edges: [
          { from: "team", to: "org", label: { es: "miembros", en: "members", fr: "membres" } },
          { from: "org", to: "mcp", label: { es: "por persona", en: "per person", fr: "par personne" } },
          { from: "mcp", to: "own", label: { es: "internos", en: "internal", fr: "internes" } },
          { from: "own", to: "data", label: { es: "acceso controlado", en: "controlled access", fr: "accès contrôlé" } },
          { from: "policy", to: "team", sides: "tb", dashed: true, label: { es: "clases de datos", en: "data classes", fr: "classes de données" } },
          { from: "policy", to: "agents", label: { es: "reglas", en: "rules", fr: "règles" } },
          { from: "policy", to: "apps", sides: "bt", dashed: true },
          { from: "agents", to: "ci", label: { es: "cambio propuesto", en: "proposed change", fr: "changement proposé" } },
          { from: "ci", to: "owner", label: { es: "checks en verde", en: "green checks", fr: "checks au vert" } },
          { from: "apps", to: "provider", label: { es: "por defecto", en: "default", fr: "par défaut" } },
          { from: "plans", to: "guard", label: { es: "permiso", en: "consent", fr: "accord" } },
          { from: "guard", to: "claude", label: { es: "tope por lectura", en: "per-reading cap", fr: "plafond par lecture" } },
          { from: "adr", to: "claude", sides: "bt", dashed: true, label: { es: "regula", en: "governs", fr: "encadre" } }
        ],
        pipeline: [
          { label: { es: "Tarea", en: "Task", fr: "Tâche" }, sub: { es: "dirigida · rol definido", en: "directed · defined role", fr: "dirigée · rôle défini" } },
          { label: "CI", sub: { es: "secretos · pruebas", en: "secrets · tests", fr: "secrets · tests" } },
          { label: { es: "Verificación", en: "Verification", fr: "Vérification" }, sub: { es: "QA · arnés de regresión", en: "QA · regression harness", fr: "QA · harnais de régression" } },
          { label: { es: "Revisión", en: "Review", fr: "Revue" }, sub: { es: "merge por el responsable", en: "owner merge", fr: "merge par le responsable" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "puerta de release", en: "release gate", fr: "porte de release" } }
        ]
      }
    },
    {
      id: "cctptype",
      title: "CCTPType",
      tagline: {
        es: "Un motor documental Word de ida y vuelta: biblioteca versionada de artículos, generación en servidor y depósito del Word completado sin perder formato",
        en: "A Word round-trip document engine: a versioned article library, server-side generation and deposit of the completed Word without losing formatting",
        fr: "Un moteur documentaire Word aller-retour : bibliothèque d'articles versionnée, génération côté serveur et dépôt du Word complété sans perte de mise en forme"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "La plataforma con la que los ingenieros de MODUO redactan el CCTP (pliego de prescripciones técnicas) de cada lote a partir de una biblioteca compartida y versionada de artículos Word. La diseñé como un monolito modular, un backend FastAPI que sirve una aplicación React, con un motor documental dividido en módulos pequeños de una sola responsabilidad. Los ingenieros pueden seguir trabajando en Word: la aplicación alinea cada archivo depositado con lo que envió y no guarda nada sin confirmación.",
        en: "The platform MODUO's engineers use to write the CCTP (technical specification) of each trade from a shared, versioned library of Word articles. I designed it as a modular monolith, a FastAPI backend serving a React app, with a document engine split into small single-purpose modules. Engineers can keep working in Word: the application aligns each deposited file with what it sent and saves nothing until the user confirms.",
        fr: "La plateforme avec laquelle les ingénieurs de MODUO rédigent le CCTP de chaque lot à partir d'une bibliothèque partagée et versionnée d'articles Word. Je l'ai conçue comme un monolithe modulaire, un backend FastAPI qui sert une application React, avec un moteur documentaire découpé en petits modules à responsabilité unique. Les ingénieurs peuvent continuer de travailler dans Word : l'application aligne chaque fichier déposé avec ce qu'elle a émis et n'écrit rien sans confirmation."
      },
      points: {
        es: [
          "Biblioteca y divisor: un CCTP Word o PDF se divide en artículos Word independientes, cada uno cortado de una copia del paquete OOXML original para conservar estilos, tablas y dibujos; los artículos están versionados y nunca se borran.",
          "Generación en un servidor Linux, que sustituyó a una herramienta solo para Windows que manejaba Word por COM: portada con los datos del proyecto, renumeración continua, referencias cruzadas fijadas y un control de integridad de cada .docx antes de la descarga.",
          "Fases Générale → PRO → DCE: cada paso congela la fase anterior, que queda en solo lectura y se regenera de forma idéntica; cada cambio entra en un diario con diferencias de texto y los pasajes por completar dan un porcentaje de avance por CCTP.",
          "Ida y vuelta con Word: cada descarga se archiva por sha256 con un manifiesto por párrafo; el archivo depositado se revisa, se analiza en un proceso hijo aislado, se alinea con los ids de párrafo de Word y se aplica a nivel de run, sin tocar el formato restante.",
          "Validado antes de construirlo: una prueba go/no-go en Word real trató 44 de 44 ediciones según lo previsto en 13 depósitos reales, y la ida y vuelta se publicó en producción por etapas detrás de un feature flag. Proyectos y equipos llegan de la API de referencia de ModuoCopil, de la que es el primer consumidor."
        ],
        en: [
          "Library and splitter: a Word or PDF CCTP is split into standalone Word articles, each cut from a copy of the original OOXML package so it keeps its styles, tables and drawings; articles are versioned and never deleted.",
          "Generation on a Linux server, replacing a Windows-only tool that drove Word through COM: cover page from project data, continuous renumbering, frozen cross-references and an integrity gate on every .docx before download.",
          "Phases Générale → PRO → DCE: each move freezes the previous phase, which stays read-only and regenerates identically; every change is journaled with text diffs, and passages still to complete give a completion percentage per CCTP.",
          "Word round trip: each download is archived by sha256 with a paragraph manifest; a deposited file is checked, analysed in a sandboxed child process, aligned through Word paragraph ids and patched at run level, leaving the rest of the formatting untouched.",
          "Validated before it was built: a go/no-go trial in real Word handled 44 of 44 edits as designed on 13 real deposits, and the round trip was released to production in stages behind a feature flag. Projects and teams come from ModuoCopil's reference API, which it was the first to consume."
        ],
        fr: [
          "Bibliothèque et découpeur : un CCTP Word ou PDF est découpé en articles Word autonomes, chacun taillé dans une copie du paquet OOXML d'origine pour garder styles, tableaux et dessins ; les articles sont versionnés et jamais supprimés.",
          "Génération sur un serveur Linux, en remplacement d'un outil réservé à Windows qui pilotait Word par COM : page de garde à partir des données du projet, renumérotation continue, renvois figés et contrôle d'intégrité de chaque .docx avant téléchargement.",
          "Phases Générale → PRO → DCE : chaque passage fige la phase précédente, qui reste en lecture seule et se régénère à l'identique ; chaque changement est journalisé avec diff texte, et les passages à compléter donnent un taux d'avancement par CCTP.",
          "Aller-retour Word : chaque téléchargement est archivé par sha256 avec un manifeste par paragraphe ; le fichier déposé est contrôlé, analysé dans un processus fils isolé, aligné grâce aux identifiants de paragraphe Word et réappliqué au niveau des runs, sans toucher au reste de la mise en forme.",
          "Validé avant d'être construit : un essai go/no-go dans Word a traité 44 modifications sur 44 comme prévu sur 13 dépôts réels, et l'aller-retour a été livré en production par étapes derrière un feature flag. Projets et équipes viennent de l'API Référentiel de ModuoCopil, dont il est le premier consommateur."
        ]
      },
      stack: ["Python", "FastAPI", "PostgreSQL", "python-docx", "docxcompose", "PyMuPDF", "React", "TypeScript", "Vite", "Playwright", "OIDC", "Docker", "GitHub Actions"],
      qualities: [
        { key: "reproducibility", text: { es: "Las fases congeladas se regeneran de forma idéntica gracias a una versión de maquetación fijada, y cada Word emitido se identifica por su contenido con sha256.", en: "Frozen phases regenerate identically through a pinned layout version, and every emitted Word is content-addressed by sha256.", fr: "Les phases figées se régénèrent à l'identique grâce à une version de mise en page épinglée, et chaque Word émis est adressé par son contenu (sha256)." } },
        { key: "testability", text: { es: "642 funciones de prueba, escenarios de extremo a extremo sobre PostgreSQL 16 real, documentos Word sintéticos generados en las propias pruebas y una puerta visual a 1366, 1520, 768 y 390 px.", en: "642 test functions, end-to-end scenarios on a real PostgreSQL 16, synthetic Word fixtures generated inside the tests and a visual gate at 1366, 1520, 768 and 390 px.", fr: "642 fonctions de test, scénarios de bout en bout sur un PostgreSQL 16 réel, documents Word synthétiques générés dans les tests et une porte visuelle à 1366, 1520, 768 et 390 px." } },
        { key: "maintainability", text: { es: "Módulos pequeños de una sola responsabilidad, módulos puros sin E/S cuando es posible y migraciones SQL aditivas e idempotentes; una prueba prohíbe el DDL destructivo.", en: "Small single-purpose modules, pure modules with no I/O where possible, and additive, idempotent SQL migrations; a test forbids destructive DDL.", fr: "Petits modules à responsabilité unique, modules purs sans E/S quand c'est possible, et migrations SQL additives et idempotentes ; un test interdit le DDL destructif." } },
        { key: "security", text: { es: "SSO con un grupo de acceso por aplicación, límite del cuerpo de la petición antes de cualquier análisis, controles contra bombas ZIP, macros y archivos cifrados, almacenamiento privado y logs sin texto de documentos, garantizado por una prueba.", en: "SSO with a per-app access group, a request-body cap before any parsing, checks against zip bombs, macros and encrypted files, private storage, and logs free of document text, enforced by a test.", fr: "SSO avec groupe d'accès par application, plafond du corps de requête avant toute analyse, contrôles contre les bombes ZIP, les macros et les fichiers chiffrés, stockage privé et journaux sans texte de document, garanti par un test." } },
        { key: "operability", text: { es: "Feature flags para un despliegue gradual, endpoints de salud, un comando que revisa la integridad de cada CCTP tras desplegar, volcado de la base antes de cada activación y un workflow de rollback.", en: "Feature flags for gradual rollout, health endpoints, a command that re-checks every CCTP's integrity after a deploy, a database dump before each activation and a rollback workflow.", fr: "Feature flags pour un déploiement progressif, endpoints de santé, une commande qui revérifie l'intégrité de chaque CCTP après déploiement, dump de la base avant chaque activation et workflow de rollback." } }
      ],
      diagram: {
        cols: 6,
        rows: 3,
        style: { es: "Monolito modular · motor documental de ida y vuelta", en: "Modular monolith · document round-trip engine", fr: "Monolithe modulaire · moteur documentaire aller-retour" },
        styleIcon: "doc",
        caption: {
          es: "Arriba, la biblioteca alimentada por el divisor; en el centro, la generación del Word con su control de integridad y su archivo de emisiones; abajo, de derecha a izquierda, el depósito del Word completado, analizado aparte, aplicado solo tras confirmación y verificado al regenerarlo.",
          en: "Top: the library fed by the splitter. Middle: Word generation with its integrity gate and emission archive. Bottom, right to left: the deposit of the completed Word, analysed in isolation, applied only after confirmation and verified by regenerating it.",
          fr: "En haut, la bibliothèque alimentée par le découpeur ; au centre, la génération du Word avec son contrôle d'intégrité et son archive des émissions ; en bas, de droite à gauche, le dépôt du Word complété, analysé à part, appliqué seulement après confirmation et vérifié en le régénérant."
        },
        groups: [
          { col: 0, row: 0, colSpan: 3, rowSpan: 1, tone: "neutral", icon: "layers", label: { es: "Biblioteca · artículos versionados", en: "Library · versioned articles", fr: "Bibliothèque · articles versionnés" } },
          { col: 1, row: 1, colSpan: 4, rowSpan: 1, tone: "primary", icon: "box", label: { es: "Generación · monolito FastAPI", en: "Generation · FastAPI monolith", fr: "Génération · monolithe FastAPI" } },
          { col: 2, row: 2, colSpan: 4, rowSpan: 1, tone: "accent", icon: "refresh", label: { es: "Depósito · nada se guarda sin confirmar", en: "Deposit · nothing saved unconfirmed", fr: "Dépôt · rien n'est écrit sans accord" } }
        ],
        nodes: [
          { id: "src", col: 0, row: 0, kind: "source", label: { es: "CCTP Word o PDF", en: "Word or PDF CCTP", fr: "CCTP Word ou PDF" }, sub: { es: "documento existente", en: "existing document", fr: "document existant" } },
          { id: "splitter", col: 1, row: 0, kind: "worker", tech: "Python", label: { es: "Divisor", en: "Splitter", fr: "Découpeur" }, sub: { es: "copia OOXML · estilos intactos", en: "OOXML copy · styles kept", fr: "copie OOXML · styles conservés" } },
          { id: "library", col: 2, row: 0, kind: "store", label: { es: "Biblioteca de artículos", en: "Article library", fr: "Bibliothèque d'articles" }, sub: { es: "versiones · nunca se borra", en: "versioned · never deleted", fr: "versionnée · jamais supprimée" } },
          { id: "ui", col: 0, row: 1, kind: "client", tech: "TypeScript", label: { es: "Editor web", en: "Web editor", fr: "Éditeur web" }, sub: { es: "React · fases · pasajes", en: "React · phases · passages", fr: "React · phases · passages" } },
          { id: "api", col: 1, row: 1, kind: "service", tech: "Python", label: "FastAPI", sub: { es: "96 rutas · derechos por proyecto", en: "96 routes · project rights", fr: "96 routes · droits par projet" } },
          { id: "generator", col: 2, row: 1, kind: "service", primary: true, tech: "Python", label: { es: "Generador de Word", en: "Word generator", fr: "Générateur Word" }, sub: { es: "portada · numeración · referencias", en: "cover · numbering · cross-refs", fr: "garde · numérotation · renvois" } },
          { id: "gate", col: 3, row: 1, kind: "check", label: { es: "Control de integridad", en: "Integrity gate", fr: "Contrôle d'intégrité" }, sub: { es: "campos · vínculos · imágenes", en: "fields · links · images", fr: "champs · liens · images" } },
          { id: "emission", col: 4, row: 1, kind: "storage", label: { es: "Archivo de emisiones", en: "Emission archive", fr: "Archive des émissions" }, sub: { es: "sha256 · manifiesto · identidad", en: "sha256 · manifest · identity", fr: "sha256 · manifeste · identité" } },
          { id: "word", col: 5, row: 1, kind: "people", label: { es: "Ingeniero en Word", en: "Engineer in Word", fr: "Ingénieur dans Word" }, sub: { es: "completa y guarda", en: "completes and saves", fr: "complète et enregistre" } },
          { id: "referentiel", col: 1, row: 2, kind: "external", icon: "network", label: { es: "API de referencia", en: "Reference API", fr: "API Référentiel" }, sub: { es: "ModuoCopil · token de servicio", en: "ModuoCopil · service token", fr: "ModuoCopil · jeton de service" } },
          { id: "patch", col: 2, row: 2, kind: "service", tech: "Python", label: { es: "Parche por run", en: "Run-level patch", fr: "Patch par run" }, sub: { es: "nuevas versiones · 409 · revertir", en: "new versions · 409 · revert", fr: "nouvelles versions · 409 · annuler" } },
          { id: "report", col: 3, row: 2, kind: "output", label: { es: "Informe de cambios", en: "Change report", fr: "Rapport des changements" }, sub: { es: "hecho · pendiente · a revisar", en: "done · remaining · to check", fr: "fait · restant · à vérifier" } },
          { id: "analysis", col: 4, row: 2, kind: "worker", tech: "Python", label: { es: "Análisis aislado", en: "Sandboxed analysis", fr: "Analyse isolée" }, sub: { es: "proceso hijo · tiempo · memoria", en: "child process · time · memory", fr: "processus fils · temps · mémoire" } },
          { id: "checks", col: 5, row: 2, kind: "check", label: { es: "Controles de entrada", en: "Intake checks", fr: "Contrôles d'entrée" }, sub: { es: "ZIP · macros · cifrado · tamaño", en: "ZIP · macros · encryption · size", fr: "ZIP · macros · chiffrement · taille" } }
        ],
        edges: [
          { from: "src", to: "splitter", label: { es: "dividir", en: "split", fr: "découper" } },
          { from: "splitter", to: "library", label: { es: "artículos .docx", en: ".docx articles", fr: "articles .docx" } },
          { from: "ui", to: "api", label: "REST" },
          { from: "api", to: "generator", label: { es: "generar", en: "generate", fr: "générer" } },
          { from: "library", to: "generator", sides: "bt", label: { es: "versiones actuales", en: "current versions", fr: "versions courantes" } },
          { from: "generator", to: "gate", label: { es: "docx + manifiesto", en: "docx + manifest", fr: "docx + manifeste" } },
          { from: "gate", to: "emission", label: { es: "emisión", en: "emission", fr: "émission" } },
          { from: "emission", to: "word", label: { es: "descarga", en: "download", fr: "fichier Word" } },
          { from: "word", to: "checks", sides: "bt", label: { es: "depósito", en: "deposit", fr: "dépôt" } },
          { from: "checks", to: "analysis", sides: "lr" },
          { from: "emission", to: "analysis", sides: "bt", dashed: true, label: { es: "manifiesto", en: "manifest", fr: "manifeste" } },
          { from: "analysis", to: "report", sides: "lr", label: { es: "alineación", en: "alignment", fr: "alignement" } },
          { from: "report", to: "patch", sides: "lr", label: { es: "confirmar", en: "confirm", fr: "confirmer" } },
          { from: "patch", to: "generator", sides: "tb", dashed: true },
          { from: "referentiel", to: "api", sides: "tb", label: { es: "proyectos · equipos", en: "projects · teams", fr: "projets · équipes" } }
        ],
        pipeline: [
          { label: "Git", sub: "dev → main · PR" },
          { label: "CI", sub: "pytest · PostgreSQL · build" },
          { label: { es: "Puerta visual", en: "Visual gate", fr: "Porte visuelle" }, sub: { es: "Playwright · 4 anchos", en: "Playwright · 4 widths", fr: "Playwright · 4 largeurs" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "commit exacto · dump BD", en: "exact commit · DB dump", fr: "commit exact · dump BD" } },
          { label: "Rollback", sub: { es: "release conservada", en: "retained release", fr: "release conservée" } }
        ]
      }
    },
    {
      id: "timelapse",
      title: "Timelapse",
      tagline: {
        es: "Cámaras de obra y fisurómetros: una aplicación PHP heredada reescrita como un solo ejecutable Rust, sin cambiar lo que los equipos instalados esperan del servidor",
        en: "Site cameras and crack meters: an inherited PHP application rewritten as a single Rust executable, without changing what the installed devices expect from the server",
        fr: "Caméras de chantier et fissuromètres : une application PHP héritée réécrite en un seul exécutable Rust, sans changer ce que les boîtiers installés attendent du serveur"
      },
      org: "MODUO Ingénierie",
      year: "2026",
      kind: "professional",
      summary: {
        es: "El seguimiento de obra de MODUO: cajas con cámara que fotografían una obra a intervalos regulares y fisurómetros que miden la apertura de una fisura. El servidor recibe fotos y medidas, las trata, alerta por correo y las presenta a los equipos y a los clientes. Retomé la aplicación Symfony original, hecha por un proveedor externo, y la reescribí por tramos: un servidor Rust (axum, sqlx) y una interfaz React, en producción desde diciembre de 2026. También retomé el software de las cajas, que funcionan con una Raspberry Pi, una placa de encendido de terceros y un módem 4G.",
        en: "MODUO's site monitoring: camera boxes that photograph a construction site at regular intervals and crack meters that measure how far a crack has opened. The server receives photos and readings, processes them, alerts by email and presents them to teams and clients. I took over the original Symfony application, built by an external provider, and rewrote it slice by slice: a Rust server (axum, sqlx) and a React interface, in production since December 2026. I also took over the software of the boxes, which run on a Raspberry Pi, a third-party wake-up board and a 4G modem.",
        fr: "Le suivi de chantier de MODUO : des boîtiers caméra qui photographient un chantier à intervalle régulier et des fissuromètres qui mesurent l'ouverture d'une fissure. Le serveur reçoit photos et relevés, les traite, alerte par courriel et les présente aux équipes et aux clients. J'ai repris l'application Symfony d'origine, réalisée par un prestataire externe, et je l'ai réécrite par tranches : un serveur Rust (axum, sqlx) et une interface React, en production depuis décembre 2026. J'ai aussi repris le logiciel des boîtiers, qui fonctionnent avec une Raspberry Pi, une carte de réveil tierce et un modem 4G."
      },
      points: {
        es: [
          "Punto de partida: una aplicación Symfony 5.4 con 59 rutas, unas 8.300 líneas de PHP y 44 plantillas Twig, una API para las cajas, tareas planificadas y un tratamiento de fotos en Python. Destino: un único ejecutable Rust que sirve la API y los archivos y cuyas subórdenes son las tareas planificadas, más una interfaz React y TypeScript.",
          "Reescritura por tramos con bancos de paridad: cada tramo solo se aceptó cuando el servidor Rust devolvía el mismo código HTTP, el mismo cuerpo exacto y las mismas filas en la base que la aplicación PHP en modo producción. 34 casos de cajas idénticos, 52 pruebas de cuentas, 36 de galería y exportaciones, y lecturas iguales para seis perfiles de cuenta (dic. 2026).",
          "Contrato con el terreno congelado: las cajas instaladas no se pueden actualizar a distancia, así que sus rutas se conservaron tal cual, fuera de la API versionada. Las pantallas usan una API nueva /api/v1 con un contrato OpenAPI generado a partir de las estructuras Rust; una prueba rechaza cualquier ruta que no figure en él.",
          "Lado embebido: la placa de terceros (ESP8266) despierta la caja, alimenta la Raspberry Pi y corta la corriente unos cuatro minutos después. Rehíce el script de la Raspberry para ese margen: hora tomada de la cabecera Date del servidor porque no hay reloj con pila, envío foto por foto empezando por las más antiguas, borrado solo tras el acuse y las fotos pendientes se conservan si la cámara falla o no hay red. Validado en seis escenarios con hardware simulado.",
          "Actualización sin acceso remoto: un kit prepara la tarjeta SD desde Windows escribiendo solo en la partición de arranque, y la Raspberry instala el nuevo script por sí misma en el siguiente arranque, una sola vez. El tratamiento de fotos original (corrección del objetivo y desenfoque de personas con YOLOv5) se conservó y lo invoca el servidor."
        ],
        en: [
          "Starting point: a Symfony 5.4 application with 59 routes, about 8,300 lines of PHP and 44 Twig templates, an API for the boxes, scheduled tasks and photo processing in Python. Target: a single Rust executable that serves the API and the files and whose subcommands are the scheduled tasks, plus a React and TypeScript interface.",
          "Slice-by-slice rewrite with parity benches: a slice was accepted only when the Rust server returned the same HTTP code, the same exact body and the same database rows as the PHP application in production mode. 34 identical device cases, 52 account tests, 36 gallery and export tests, and matching reads for six account profiles (Dec 2026).",
          "A frozen contract with the field: installed boxes cannot be updated remotely, so their routes were kept exactly as they were, outside the versioned API. The screens use a new /api/v1 API with an OpenAPI contract generated from the Rust structs; a test rejects any route missing from it.",
          "Embedded side: the third-party board (ESP8266) wakes the box, powers the Raspberry Pi and cuts the power about four minutes later. I reworked the Raspberry script for that window: time taken from the server's Date header because there is no battery-backed clock, photos sent one at a time starting with the oldest, deleted only after acknowledgement, and pending photos are kept when the camera fails or the network is down. Validated in six scenarios on simulated hardware.",
          "Updates without remote access: a kit prepares the SD card from Windows by writing only to the boot partition, and the Raspberry installs the new script by itself at the next boot, once. The original photo processing (lens correction and person blurring with YOLOv5) was kept and is called by the server."
        ],
        fr: [
          "Point de départ : une application Symfony 5.4 de 59 routes, environ 8 300 lignes de PHP et 44 gabarits Twig, une API pour les boîtiers, des tâches planifiées et un traitement des photos en Python. Cible : un seul exécutable Rust qui sert l'API et les fichiers et dont les sous-commandes sont les tâches planifiées, plus une interface React et TypeScript.",
          "Réécriture par tranches avec bancs de parité : une tranche n'a été acceptée que lorsque le serveur Rust rendait le même code HTTP, le même corps exact et les mêmes lignes en base que l'application PHP en mode production. 34 cas de boîtiers identiques, 52 essais de comptes, 36 de galerie et d'exports, et des lectures identiques pour six profils de compte (déc. 2026).",
          "Contrat figé avec le terrain : les boîtiers installés ne se mettent pas à jour à distance, leurs routes ont donc été gardées à l'identique, hors de l'API versionnée. Les écrans utilisent une nouvelle API /api/v1 dont le contrat OpenAPI est produit à partir des structures Rust ; un test refuse toute route qui n'y figure pas.",
          "Côté embarqué : la carte tierce (ESP8266) réveille le boîtier, alimente la Raspberry Pi et coupe le courant environ quatre minutes plus tard. J'ai repris le script de la Raspberry pour cette fenêtre : heure lue dans l'en-tête Date du serveur faute d'horloge à pile, envoi photo par photo en commençant par les plus anciennes, effacement seulement après accusé de réception, et les photos en attente sont gardées si la caméra tombe en panne ou si le réseau manque. Validé sur six scénarios avec matériel simulé.",
          "Mise à jour sans accès distant : un kit prépare la carte SD depuis Windows en n'écrivant que sur la partition de démarrage, et la Raspberry installe elle-même le nouveau script au démarrage suivant, une seule fois. Le traitement des photos d'origine (redressement de l'objectif et floutage des personnes avec YOLOv5) a été conservé et le serveur l'appelle."
        ]
      },
      stack: ["Rust", "axum", "sqlx", "tokio", "MariaDB", "React", "TypeScript", "Vite", "Python", "YOLOv5", "Raspberry Pi", "OpenAPI", "Docker", "GitHub Actions"],
      qualities: [
        { key: "testability", text: { es: "Bancos que reproducen las mismas llamadas en PHP y en Rust y comparan código HTTP, cuerpo y filas escritas; las exportaciones CSV se comparan byte por byte.", en: "Benches replay the same calls on PHP and on Rust and compare HTTP code, body and written rows; CSV exports are compared byte for byte.", fr: "Des bancs rejouent les mêmes appels sur PHP et sur Rust et comparent code HTTP, corps et lignes écrites ; les exports CSV sont comparés octet pour octet." } },
        { key: "availability", text: { es: "Las rutas de las cajas no cambian, y con el script rehecho una caja sin red o con la cámara averiada guarda sus fotos y las envía en el siguiente despertar.", en: "Device routes do not change, and with the reworked script a box with no network or a failed camera keeps its photos and sends them at the next wake-up.", fr: "Les routes des boîtiers ne changent pas, et avec le script repris un boîtier sans réseau ou à la caméra en panne garde ses photos et les envoie au réveil suivant." } },
        { key: "maintainability", text: { es: "Un ejecutable sustituye a PHP, Twig, Composer y Webpack; el contrato OpenAPI se genera del código y la CI comprueba que sigue al día.", en: "One executable replaces PHP, Twig, Composer and Webpack; the OpenAPI contract is generated from the code and CI checks it is up to date.", fr: "Un exécutable remplace PHP, Twig, Composer et Webpack ; le contrat OpenAPI est produit à partir du code et la CI vérifie qu'il est à jour." } },
        { key: "security", text: { es: "Una prueba recorre el enrutador completo: toda ruta /api/v1 rechaza una petición sin sesión salvo las declaradas públicas, así que una ruta nueva queda cubierta sin tocar la prueba.", en: "A test walks the full router: every /api/v1 route refuses a request without a session unless it is declared public, so a new route is covered without touching the test.", fr: "Un test parcourt le routeur complet : toute route /api/v1 refuse une requête sans session sauf celles déclarées publiques, une nouvelle route est donc couverte sans toucher au test." } },
        { key: "operability", text: { es: "Las contraseñas guardadas por un servidor abren sesión en el otro, lo que mantuvo posible la vuelta atrás durante la migración; la imagen solo se construye si pasan formato, lint, pruebas y tipos.", en: "Passwords stored by one server open a session on the other, which kept rollback possible during the migration; the image only builds if formatting, lint, tests and types pass.", fr: "Les mots de passe enregistrés par un serveur ouvrent une session chez l'autre, ce qui a gardé le retour arrière possible pendant la migration ; l'image ne se construit que si mise en forme, lint, tests et types passent." } }
      ],
      diagram: {
        cols: 6,
        rows: 3,
        style: { es: "Un ejecutable Rust · contrato de equipos congelado", en: "One Rust executable · frozen device contract", fr: "Un exécutable Rust · contrat des boîtiers figé" },
        styleIcon: "box",
        caption: {
          es: "A la izquierda, el terreno: cajas y fisurómetros llaman a rutas que no cambiaron. En el centro, el ejecutable Rust: rutas de equipos, API de las pantallas y tareas planificadas. Arriba a la izquierda, el banco que comparó cada tramo con la aplicación PHP original.",
          en: "Left: the field, where boxes and crack meters call routes that did not change. Centre: the Rust executable, with device routes, the screen API and scheduled tasks. Top left: the bench that compared each slice with the original PHP application.",
          fr: "À gauche, le terrain : boîtiers et fissuromètres appellent des routes qui n'ont pas changé. Au centre, l'exécutable Rust : routes des boîtiers, API des écrans et tâches planifiées. En haut à gauche, le banc qui a comparé chaque tranche à l'application PHP d'origine."
        },
        groups: [
          { col: 0, row: 0, colSpan: 2, rowSpan: 1, tone: "accent", icon: "refresh", label: { es: "Migración · paridad con PHP", en: "Migration · parity with PHP", fr: "Migration · parité avec PHP" } },
          { col: 0, row: 1, colSpan: 1, rowSpan: 2, tone: "neutral", icon: "layers", label: { es: "Terreno", en: "Field", fr: "Terrain" } },
          { col: 1, row: 1, colSpan: 3, rowSpan: 1, tone: "primary", icon: "box", label: { es: "Un ejecutable Rust", en: "One Rust executable", fr: "Un exécutable Rust" } }
        ],
        nodes: [
          { id: "php", col: 0, row: 0, kind: "external", label: { es: "App PHP original", en: "Original PHP app", fr: "Application PHP d'origine" }, sub: { es: "Symfony · referencia", en: "Symfony · reference", fr: "Symfony · référence" } },
          { id: "bench", col: 1, row: 0, kind: "check", tech: "Python", label: { es: "Banco de paridad", en: "Parity bench", fr: "Banc de parité" }, sub: { es: "código · cuerpo · filas", en: "code · body · rows", fr: "code · corps · lignes" } },
          { id: "ui", col: 2, row: 0, kind: "client", tech: "TypeScript", label: { es: "Interfaz React", en: "React interface", fr: "Interface React" }, sub: { es: "proyectos · cámaras · medidas", en: "projects · cameras · readings", fr: "projets · caméras · mesures" } },
          { id: "people", col: 3, row: 0, kind: "people", label: { es: "Equipos y clientes", en: "Teams and clients", fr: "Équipes et clients" }, sub: { es: "seguimiento de obra", en: "site monitoring", fr: "suivi de chantier" } },
          { id: "cam", col: 0, row: 1, kind: "worker", tech: "Python", label: { es: "Caja con cámara", en: "Camera box", fr: "Boîtier caméra" }, sub: { es: "Raspberry Pi · placa · 4G", en: "Raspberry Pi · board · 4G", fr: "Raspberry Pi · carte · 4G" } },
          { id: "routes", col: 1, row: 1, kind: "gateway", tech: "Rust", label: { es: "Rutas de equipos", en: "Device routes", fr: "Routes des boîtiers" }, sub: { es: "idénticas al original", en: "identical to the original", fr: "identiques à l'origine" } },
          { id: "server", col: 2, row: 1, kind: "service", primary: true, tech: "Rust", label: { es: "Servidor timelapse", en: "timelapse server", fr: "Serveur timelapse" }, sub: { es: "axum · sqlx · /api/v1", en: "axum · sqlx · /api/v1", fr: "axum · sqlx · /api/v1" } },
          { id: "tasks", col: 3, row: 1, kind: "worker", tech: "Rust", label: { es: "Tareas planificadas", en: "Scheduled tasks", fr: "Tâches planifiées" }, sub: { es: "batería · fotos · exportaciones", en: "battery · photos · exports", fr: "batterie · photos · exports" } },
          { id: "py", col: 4, row: 1, kind: "worker", tech: "Python", label: { es: "Tratamiento de fotos", en: "Photo processing", fr: "Traitement des photos" }, sub: { es: "objetivo · desenfoque YOLOv5", en: "lens · YOLOv5 blurring", fr: "objectif · floutage YOLOv5" } },
          { id: "files", col: 5, row: 1, kind: "storage", label: { es: "Fotos y exportaciones", en: "Photos and exports", fr: "Photos et exports" }, sub: { es: "galería · ZIP · CSV", en: "gallery · ZIP · CSV", fr: "galerie · ZIP · CSV" } },
          { id: "crack", col: 0, row: 2, kind: "ops", label: { es: "Fisurómetro", en: "Crack meter", fr: "Fissuromètre" }, sub: { es: "apertura de fisura", en: "crack opening", fr: "ouverture de fissure" } },
          { id: "db", col: 2, row: 2, kind: "store", label: "MariaDB", sub: { es: "esquema conservado", en: "schema kept", fr: "schéma conservé" } }
        ],
        edges: [
          { from: "bench", to: "php", sides: "lr", dashed: true, label: { es: "referencia", en: "reference", fr: "référence" } },
          { from: "bench", to: "routes", sides: "bt", dashed: true },
          { from: "people", to: "ui", sides: "lr" },
          { from: "ui", to: "server", sides: "bt", label: "REST · OpenAPI" },
          { from: "cam", to: "routes", label: { es: "ping · fotos", en: "ping · photos", fr: "ping · photos" } },
          { from: "crack", to: "routes", sides: "rb", label: { es: "medidas", en: "readings", fr: "relevés" } },
          { from: "routes", to: "server" },
          { from: "server", to: "db", sides: "bt", label: "sqlx" },
          { from: "server", to: "tasks", dashed: true, label: { es: "subórdenes", en: "subcommands", fr: "sous-commandes" } },
          { from: "tasks", to: "py", label: { es: "invoca", en: "calls", fr: "appelle" } },
          { from: "py", to: "files", label: { es: "fotos tratadas", en: "processed photos", fr: "photos traitées" } }
        ],
        pipeline: [
          { label: "Git", sub: "dev → main · PR" },
          { label: "Build", sub: "fmt · clippy · tests · tsc" },
          { label: { es: "Contrato", en: "Contract", fr: "Contrat" }, sub: { es: "OpenAPI al día", en: "OpenAPI up to date", fr: "OpenAPI à jour" } },
          { label: { es: "Integración", en: "Integration", fr: "Intégration" }, sub: { es: "MariaDB desechable", en: "throwaway MariaDB", fr: "MariaDB jetable" } },
          { label: { es: "Despliegue", en: "Deploy", fr: "Déploiement" }, sub: { es: "merge a main", en: "merge to main", fr: "merge vers main" } },
          { label: "Rollback", sub: { es: "workflow dedicado", en: "dedicated workflow", fr: "workflow dédié" } }
        ]
      }
    },
    {
      id: "unal-assistant",
      title: { es: "Asistente de servicios académicos UNAL", en: "UNAL academic-services assistant", fr: "Assistant des services académiques UNAL" },
      tagline: { es: "Una base de conocimiento curada y un bucle de evaluación con revisión humana, sobre tecnologías open source", en: "A curated knowledge base and an evaluation loop with human review, on open-source technologies", fr: "Une base de connaissances curée et une boucle d'évaluation avec revue humaine, sur des technologies open source" },
      org: "DNINFOA · Universidad Nacional de Colombia",
      year: "2024",
      kind: "professional",
      summary: {
        es: "Como Data Scientist, lideré el proyecto y un equipo de cuatro estudiantes de ingeniería. Llevé a la universidad lo aprendido en Siigo y lo fui más lejos: en lugar de un chatbot sobre un montón de archivos, construimos una base de conocimiento curada y versionada sobre la normativa y los servicios académicos, y un proceso de calidad en el que cada cambio se evalúa por lotes contra preguntas de referencia y el personal administrativo revisa las respuestas.",
        en: "As a Data Scientist, I led the project and a team of four engineering students. I brought what I had learned at Siigo to the university and took it further: instead of a chatbot over a pile of files, we built a curated, versioned knowledge base on academic regulations and services, and a quality process in which every change is batch-evaluated against reference questions and administrative staff review the answers.",
        fr: "En tant que Data Scientist, j'ai piloté le projet et une équipe de quatre étudiants ingénieurs. J'ai apporté à l'université ce que j'avais appris chez Siigo en allant plus loin : au lieu d'un chatbot sur une pile de fichiers, nous avons construit une base de connaissances curée et versionnée sur la réglementation et les services académiques, et un processus qualité où chaque changement est évalué par lots contre des questions de référence et où le personnel administratif relit les réponses."
      },
      points: {
        es: [
          "Base de conocimiento curada con el personal administrativo: reglamentos, manuales del portal y preguntas frecuentes sobre inscripción, pagos, calificaciones y solicitudes, con metadatos (oficina, vigencia, tipo de trámite) y publicada en versiones.",
          "Ingesta en Python (parsing, chunking, embeddings) y servicio RAG con recuperación filtrada por metadatos, prompt con citas y generación mediante modelos abiertos servidos con Ollama en la infraestructura de la universidad.",
          "API en Node.js/TypeScript con sesiones y roles, e interfaz React que muestra las referencias de cada respuesta y recoge feedback del usuario.",
          "Bucle de calidad: las conversaciones se muestrean cada semana, el personal las revisa, sus correcciones vuelven al corpus y sus preguntas amplían el conjunto de referencia; cada cambio se evalúa por lotes (groundedness, relevancia, latencia) y se compara con la ejecución anterior antes de publicarse.",
          "Coordinación bajo Scrum: planificación de sprints, distribución de tareas y revisión técnica, hasta entregar un piloto funcional al personal administrativo."
        ],
        en: [
          "Knowledge base curated with administrative staff: regulations, portal manuals and FAQs on enrolment, payments, grades and student requests, with metadata (office, validity, procedure type) and published in versions.",
          "Python ingestion (parsing, chunking, embeddings) and a RAG service with metadata-filtered retrieval, a citing prompt and generation through open-weight models served with Ollama on university infrastructure.",
          "Node.js/TypeScript API with sessions and roles, and a React interface that shows the references behind each answer and collects user feedback.",
          "Quality loop: conversations are sampled weekly, staff review them, their corrections go back into the corpus and their questions extend the reference set; every change is batch-evaluated (groundedness, relevance, latency) and compared with the previous run before release.",
          "Scrum coordination: sprint planning, task allocation and technical review, through delivery of a working pilot to administrative staff."
        ],
        fr: [
          "Base de connaissances curée avec le personnel administratif : règlements, manuels du portail et FAQ sur les inscriptions, paiements, notes et demandes étudiantes, avec métadonnées (service, validité, type de démarche) et publiée par versions.",
          "Ingestion Python (parsing, découpage, embeddings) et service RAG avec recherche filtrée par métadonnées, prompt avec citations et génération via des modèles ouverts servis par Ollama sur l'infrastructure de l'université.",
          "API Node.js/TypeScript avec sessions et rôles, et interface React qui affiche les références de chaque réponse et recueille les retours des utilisateurs.",
          "Boucle qualité : les conversations sont échantillonnées chaque semaine, le personnel les relit, ses corrections retournent dans le corpus et ses questions enrichissent le jeu de référence ; chaque changement est évalué par lots (groundedness, pertinence, latence) et comparé à l'exécution précédente avant publication.",
          "Coordination en Scrum : planification des sprints, répartition des tâches et revue technique, jusqu'à la livraison d'un pilote fonctionnel au personnel administratif."
        ]
      },
      stack: ["Python", "Node.js", "TypeScript", "React", "PostgreSQL", "Ollama", "RAG", "RAG Evaluation", "Docker", "Open Source", "Scrum"],
      qualities: [
        { key: "maintainability", text: { es: "Corpus versionado con metadatos, un servicio por lenguaje (API en TypeScript, RAG en Python) y contratos HTTP explícitos.", en: "Versioned corpus with metadata, one service per language (TypeScript API, Python RAG) and explicit HTTP contracts.", fr: "Corpus versionné avec métadonnées, un service par langage (API TypeScript, RAG Python) et contrats HTTP explicites." } },
        { key: "testability", text: { es: "Conjunto de referencia mantenido con el personal, evaluación por lotes en cada cambio y comparación entre ejecuciones.", en: "Reference set maintained with staff, batch evaluation on every change and run-to-run comparison.", fr: "Jeu de référence maintenu avec le personnel, évaluation par lots à chaque changement et comparaison entre exécutions." } },
        { key: "scalability", text: { es: "API y servicio RAG sin estado, índice separado de la aplicación y modelos servidos aparte.", en: "Stateless API and RAG service, index separated from the application and models served separately.", fr: "API et service RAG sans état, index séparé de l'application et modèles servis à part." } },
        { key: "security", text: { es: "Modelos y datos en la infraestructura de la universidad; sesiones y roles en la API.", en: "Models and data on university infrastructure; sessions and roles in the API.", fr: "Modèles et données sur l'infrastructure de l'université ; sessions et rôles dans l'API." } }
      ],
      diagram: {
        cols: 5,
        rows: 3,
        style: { es: "Orientado a servicios · bucle de calidad", en: "Service-oriented · quality loop", fr: "Orienté services · boucle qualité" },
        styleIcon: "refresh",
        caption: {
          es: "Arriba, la construcción de la base de conocimiento; en el centro, la ruta de una pregunta; abajo, el bucle de calidad que devuelve correcciones al corpus y nuevas preguntas de referencia a la evaluación.",
          en: "Top: building the knowledge base. Middle: the path of a question. Bottom: the quality loop that returns corrections to the corpus and new reference questions to the evaluation.",
          fr: "En haut, la construction de la base de connaissances ; au centre, le trajet d'une question ; en bas, la boucle qualité qui renvoie des corrections au corpus et de nouvelles questions de référence à l'évaluation."
        },
        groups: [
          { col: 0, row: 0, colSpan: 4, rowSpan: 1, tone: "accent", icon: "fileText", label: { es: "Base de conocimiento · corpus versionado", en: "Knowledge base · versioned corpus", fr: "Base de connaissances · corpus versionné" } },
          { col: 0, row: 1, colSpan: 5, rowSpan: 1, tone: "primary", icon: "container", label: { es: "Ruta de consulta · Docker on-prem", en: "Query path · Docker on-prem", fr: "Chemin de requête · Docker on-prem" } },
          { col: 0, row: 2, colSpan: 4, rowSpan: 1, tone: "aqua", icon: "listChecks", label: { es: "Bucle de calidad", en: "Quality loop", fr: "Boucle qualité" } }
        ],
        nodes: [
          { id: "sources", col: 0, row: 0, kind: "source", label: { es: "Normativa y guías", en: "Regulations & guides", fr: "Règlements et guides" }, sub: { es: "reglamentos · manuales · FAQ", en: "regulations · manuals · FAQs", fr: "règlements · manuels · FAQ" } },
          { id: "curate", col: 1, row: 0, kind: "people", label: { es: "Curación", en: "Curation", fr: "Curation" }, sub: { es: "personal · metadatos · versiones", en: "staff · metadata · versions", fr: "personnel · métadonnées · versions" } },
          { id: "ingest", col: 2, row: 0, kind: "worker", tech: "Python", label: { es: "Ingesta", en: "Ingestion", fr: "Ingestion" }, sub: "parsing · chunking · embeddings" },
          { id: "kb", col: 3, row: 0, kind: "store", primary: true, label: { es: "Base de conocimiento", en: "Knowledge base", fr: "Base de connaissances" }, sub: { es: "índice vectorial + metadatos", en: "vector index + metadata", fr: "index vectoriel + métadonnées" } },
          { id: "ui", col: 0, row: 1, kind: "client", tech: "TypeScript", label: { es: "Chat web", en: "Web chat", fr: "Chat web" }, sub: { es: "React · referencias · feedback", en: "React · references · feedback", fr: "React · références · retours" } },
          { id: "api", col: 1, row: 1, kind: "gateway", tech: "TypeScript", label: "API", sub: { es: "Node.js · sesiones · roles", en: "Node.js · sessions · roles", fr: "Node.js · sessions · rôles" } },
          { id: "rag", col: 2, row: 1, kind: "service", tech: "Python", label: { es: "Servicio RAG", en: "RAG service", fr: "Service RAG" }, sub: { es: "recuperación filtrada · citas", en: "filtered retrieval · citations", fr: "recherche filtrée · citations" } },
          { id: "llm", col: 4, row: 1, kind: "llm", label: "Ollama", sub: { es: "modelos abiertos · on-prem", en: "open-weight models · on-prem", fr: "modèles ouverts · on-prem" } },
          { id: "review", col: 0, row: 2, kind: "people", label: { es: "Revisión humana", en: "Human review", fr: "Revue humaine" }, sub: { es: "personal → correcciones al corpus", en: "staff → corpus corrections", fr: "personnel → corrections du corpus" } },
          { id: "hist", col: 1, row: 2, kind: "store", label: { es: "Conversaciones", en: "Conversations", fr: "Conversations" }, sub: "PostgreSQL · feedback" },
          { id: "eval", col: 2, row: 2, kind: "check", tech: "Python", label: { es: "Evaluación", en: "Evaluation", fr: "Évaluation" }, sub: { es: "golden set · por lotes", en: "golden set · batch runs", fr: "golden set · par lots" } },
          { id: "dash", col: 3, row: 2, kind: "output", label: { es: "Panel de calidad", en: "Quality dashboard", fr: "Tableau de qualité" }, sub: { es: "groundedness · relevancia · latencia", en: "groundedness · relevance · latency", fr: "groundedness · pertinence · latence" } }
        ],
        edges: [
          { from: "sources", to: "curate", label: { es: "selección", en: "selection", fr: "sélection" } },
          { from: "curate", to: "ingest", label: { es: "corpus vN", en: "corpus vN", fr: "corpus vN" } },
          { from: "ingest", to: "kb", label: { es: "embeddings · metadatos", en: "embeddings · metadata", fr: "embeddings · métadonnées" } },
          { from: "ui", to: "api", label: "REST" },
          { from: "api", to: "rag", label: "HTTP · JSON" },
          { from: "rag", to: "llm", label: { es: "genera", en: "generate", fr: "génère" } },
          { from: "kb", to: "rag", sides: "bl", toPos: 0.35, label: { es: "recupera", en: "retrieve", fr: "recherche" } },
          { from: "api", to: "hist", sides: "bt", label: { es: "historial", en: "history", fr: "historique" } },
          { from: "hist", to: "review", sides: "lr", label: { es: "muestreo semanal", en: "weekly sample", fr: "échantillon hebdo" } },
          { from: "hist", to: "eval", label: { es: "preguntas reales", en: "real questions", fr: "questions réelles" } },
          { from: "eval", to: "rag", sides: "tb", dashed: true, label: { es: "lotes de preguntas", en: "question batches", fr: "lots de questions" } },
          { from: "eval", to: "dash", label: { es: "métricas · comparación", en: "metrics · run comparison", fr: "métriques · comparaison" } },
          { from: "review", to: "curate", sides: "tb", dashed: true, via: [{ col: -0.5, row: 1.5 }, { col: -0.5, row: 0.5 }] }
        ],
        pipeline: [
          { label: "Git", sub: { es: "sprints · revisión", en: "sprints · review", fr: "sprints · revue" } },
          { label: "CI", sub: { es: "pruebas · lint", en: "tests · lint", fr: "tests · lint" } },
          { label: { es: "Evaluación", en: "Evaluation", fr: "Évaluation" }, sub: { es: "golden set · vs. ejecución anterior", en: "golden set · vs. previous run", fr: "golden set · vs exécution précédente" } },
          { label: { es: "Imágenes", en: "Images", fr: "Images" }, sub: "Docker" },
          { label: { es: "Piloto", en: "Pilot", fr: "Pilote" }, sub: { es: "on-prem · personal administrativo", en: "on-prem · administrative staff", fr: "on-prem · personnel administratif" } }
        ]
      }
    },
    {
      id: "datasmart-rag",
      title: { es: "DataSmart · Asistente RAG y evaluación", en: "DataSmart · RAG assistant and evaluation", fr: "DataSmart · Assistant RAG et évaluation" },
      tagline: { es: "Del catálogo de datos a respuestas con fuentes y pruebas reproducibles, en una aplicación cloud-native en Azure", en: "From the data catalogue to sourced answers and reproducible tests, in a cloud-native application on Azure", fr: "Du catalogue de données aux réponses sourcées et aux tests reproductibles, dans une application cloud-native sur Azure" },
      org: "Siigo",
      year: "2024",
      kind: "professional",
      summary: {
        es: "Desarrollé un asistente interno para consultar el catálogo de datos de Databricks: qué contiene cada tabla, para qué sirve y dónde encontrarla. Integré Azure OpenAI y Azure AI Search en una aplicación Flask y React empaquetada en Docker para Azure App Service, y construí el flujo de evaluación con RAG Commander y RAG AI Chat Evaluator.",
        en: "Developed an internal assistant for exploring the Databricks data catalogue: what each table contains, what it is for and where to find it. Integrated Azure OpenAI and Azure AI Search in a Flask and React application packaged with Docker for Azure App Service, and built the evaluation workflow with RAG Commander and RAG AI Chat Evaluator.",
        fr: "Développement d'un assistant interne pour explorer le catalogue de données Databricks : contenu, rôle et emplacement de chaque table. Intégration d'Azure OpenAI et d'Azure AI Search dans une application Flask et React conteneurisée avec Docker pour Azure App Service, et mise en place du flux d'évaluation avec RAG Commander et RAG AI Chat Evaluator."
      },
      points: {
        es: [
          "Base de conocimiento preparada en Databricks: transformación de documentación y metadatos a JSON, enriquecimiento de las tablas e indexación en Azure AI Search desde Blob Storage.",
          "Aplicación de chat adaptada sobre la base open source de Microsoft, con backend Flask, interfaz React/TypeScript, citas a las fuentes e historial de conversaciones en Azure Cosmos DB; prototipo adicional con FastAPI.",
          "RAG Commander: pruebas por lotes para revisar el comportamiento del asistente ante cambios de prompts y parámetros de recuperación.",
          "RAG AI Chat Evaluator: adaptación de ai-rag-chat-evaluator al índice de Siigo y preparación de más de 200 pares pregunta-respuesta de referencia; evaluación de groundedness, relevancia, coherencia y latencia, con comparación entre ejecuciones.",
          "Empaquetado en Docker con compilación multi-etapa de frontend y backend, imágenes en Azure Container Registry y despliegue en el entorno QA de DataSmart en Azure App Service."
        ],
        en: [
          "Knowledge base prepared in Databricks: documentation and metadata transformed into JSON, table enrichment, and Azure AI Search indexing from Blob Storage.",
          "Chat application adapted from Microsoft's open-source sample, with a Flask backend, React/TypeScript interface, source citations and Azure Cosmos DB conversation history; an additional prototype used FastAPI.",
          "RAG Commander: batch testing to review assistant behaviour when prompts and retrieval parameters change.",
          "RAG AI Chat Evaluator: adapted ai-rag-chat-evaluator to Siigo's index and prepared 200+ ground-truth question-answer pairs; evaluation of groundedness, relevance, coherence and latency, with run-to-run comparison.",
          "Multi-stage Docker packaging of frontend and backend, images in Azure Container Registry, and deployment to DataSmart's QA environment on Azure App Service."
        ],
        fr: [
          "Base de connaissances préparée dans Databricks : transformation de la documentation et des métadonnées en JSON, enrichissement des tables et indexation dans Azure AI Search depuis Blob Storage.",
          "Application de chat adaptée à partir du projet open source de Microsoft, avec backend Flask, interface React/TypeScript, citations des sources et historique dans Azure Cosmos DB ; un prototype complémentaire utilisait FastAPI.",
          "RAG Commander : tests par lots pour examiner le comportement de l'assistant lors de changements de prompts et de paramètres de recherche.",
          "RAG AI Chat Evaluator : adaptation d'ai-rag-chat-evaluator à l'index de Siigo et préparation de plus de 200 paires question-réponse de référence ; évaluation de la groundedness, de la pertinence, de la cohérence et de la latence, avec comparaison entre exécutions.",
          "Conteneurisation Docker multi-étapes du frontend et du backend, images dans Azure Container Registry et déploiement dans l'environnement QA de DataSmart sur Azure App Service."
        ]
      },
      stack: ["Python", "Flask", "React", "TypeScript", "Azure OpenAI", "Azure AI Search", "Databricks", "Blob Storage", "Azure Cosmos DB", "Azure App Service", "Docker", "RAG Commander", "RAG AI Chat Evaluator"],
      qualities: [
        { key: "scalability", text: { es: "App Service escala horizontalmente; el índice, el historial y los modelos son servicios gestionados separados de la aplicación.", en: "App Service scales out; the index, history and models are managed services separate from the application.", fr: "App Service monte en charge horizontalement ; l'index, l'historique et les modèles sont des services managés séparés de l'application." } },
        { key: "testability", text: { es: "Más de 200 pares de referencia, pruebas por lotes ante cada cambio de prompt o de recuperación y comparación entre ejecuciones.", en: "200+ reference pairs, batch tests on every prompt or retrieval change and run-to-run comparison.", fr: "Plus de 200 paires de référence, tests par lots à chaque changement de prompt ou de recherche et comparaison entre exécutions." } },
        { key: "availability", text: { es: "Servicios gestionados de Azure con varias instancias y despliegue por slots (QA antes de producción).", en: "Managed Azure services with several instances and slot-based deployment (QA before production).", fr: "Services managés Azure avec plusieurs instances et déploiement par slots (QA avant production)." } },
        { key: "maintainability", text: { es: "Base open source adaptada, configuración por entorno y un flujo de evaluación reproducible para cada cambio.", en: "Adapted open-source base, per-environment configuration and a reproducible evaluation workflow for every change.", fr: "Base open source adaptée, configuration par environnement et flux d'évaluation reproductible pour chaque changement." } },
        { key: "security", text: { es: "Identidades gestionadas y secretos fuera de las imágenes; datos y modelos dentro de la suscripción de Azure de la empresa.", en: "Managed identities and secrets kept out of the images; data and models inside the company's Azure subscription.", fr: "Identités managées et secrets hors des images ; données et modèles dans l'abonnement Azure de l'entreprise." } }
      ],
      diagram: {
        cols: 4,
        rows: 3,
        style: { es: "Cloud-native · servicios gestionados de Azure", en: "Cloud-native · Azure managed services", fr: "Cloud-native · services managés Azure" },
        styleIcon: "cloud",
        caption: { es: "Catálogo indexado, respuestas con fuentes en App Service y un flujo de evaluación por lotes que valida cada cambio.", en: "Indexed catalogue, sourced answers on App Service and a batch evaluation workflow that validates every change.", fr: "Catalogue indexé, réponses sourcées sur App Service et un flux d'évaluation par lots qui valide chaque changement." },
        groups: [
          { col: 0, row: 0, colSpan: 2, rowSpan: 1, tone: "accent", icon: "database", label: { es: "Base de conocimiento · Databricks", en: "Knowledge base build · Databricks", fr: "Base de connaissances · Databricks" } },
          { col: 1, row: 1, colSpan: 1, rowSpan: 1, tone: "primary", icon: "container", label: { es: "App Service · Docker", en: "App Service · Docker", fr: "App Service · Docker" } },
          { col: 2, row: 0, colSpan: 2, rowSpan: 3, tone: "violet", icon: "cloud", label: { es: "Servicios gestionados de Azure", en: "Azure managed services", fr: "Services managés Azure" } }
        ],
        nodes: [
          { id: "catalogue", col: 0, row: 0, kind: "source", label: "Databricks", sub: { es: "catálogo · docs · metadatos", en: "catalogue · docs · metadata", fr: "catalogue · docs · métadonnées" } },
          { id: "prep", col: 1, row: 0, kind: "worker", tech: "Python", label: { es: "Preparación", en: "Prep jobs", fr: "Préparation" }, sub: { es: "JSON · enriquecimiento", en: "JSON · enrichment", fr: "JSON · enrichissement" } },
          { id: "blob", col: 2, row: 0, kind: "storage", label: "Blob Storage", sub: { es: "documentos · JSON", en: "documents · JSON", fr: "documents · JSON" } },
          { id: "search", col: 3, row: 0, kind: "store", label: "Azure AI Search", sub: { es: "catálogo indexado", en: "indexed catalogue", fr: "catalogue indexé" } },
          { id: "ui", col: 0, row: 1, kind: "client", tech: "TypeScript", label: "React", sub: { es: "chat · citas", en: "chat · citations", fr: "chat · citations" } },
          { id: "api", col: 1, row: 1, kind: "service", primary: true, replicas: 2, tech: "Python", label: "Flask API", sub: { es: "asistente DataSmart", en: "DataSmart assistant", fr: "assistant DataSmart" } },
          { id: "llm", col: 3, row: 1, kind: "external", icon: "brain", label: "Azure OpenAI", sub: { es: "chat · embeddings", en: "chat · embeddings", fr: "chat · embeddings" } },
          { id: "eval", col: 0, row: 2, kind: "check", tech: "Python", label: { es: "Evaluación RAG", en: "RAG evaluation", fr: "Évaluation RAG" }, sub: "Commander · Chat Evaluator · 200+ QA" },
          { id: "history", col: 2, row: 2, kind: "store", label: "Azure Cosmos DB", sub: { es: "historial de chat", en: "chat history", fr: "historique du chat" } }
        ],
        edges: [
          { from: "catalogue", to: "prep", label: { es: "metadatos · docs", en: "metadata · docs", fr: "métadonnées · docs" } },
          { from: "prep", to: "blob", label: "JSON" },
          { from: "blob", to: "search", label: { es: "indexador", en: "indexer", fr: "indexeur" } },
          { from: "ui", to: "api", label: "REST" },
          { from: "api", to: "llm", label: { es: "completions", en: "completions", fr: "completions" } },
          { from: "api", to: "search", sides: "tb", fromPos: 0.7, label: { es: "búsqueda híbrida", en: "hybrid search", fr: "recherche hybride" } },
          { from: "api", to: "history", sides: "br", fromPos: 0.7, label: { es: "historial", en: "history", fr: "historique" } },
          { from: "eval", to: "api", sides: "rb", toPos: 0.3, dashed: true, label: { es: "evaluación por lotes", en: "batch evaluation", fr: "évaluation par lots" } }
        ],
        pipeline: [
          { label: "Git", sub: { es: "PR · revisión", en: "PR · review", fr: "PR · revue" } },
          { label: "CI", sub: { es: "pruebas · lint", en: "tests · lint", fr: "tests · lint" } },
          { label: "Docker", sub: { es: "build multi-etapa", en: "multi-stage build", fr: "build multi-étapes" } },
          { label: "ACR", sub: { es: "imágenes etiquetadas", en: "tagged images", fr: "images étiquetées" } },
          { label: "App Service", sub: { es: "slot QA → producción", en: "QA slot → production", fr: "slot QA → production" } }
        ]
      }
    },
    {
      id: "tiendaun",
      title: "TiendaUN",
      tagline: { es: "Microservicios políglotas detrás de un proxy inverso y un gateway GraphQL, una base de datos por servicio e interoperabilidad SOAP con otra aplicación", en: "Polyglot microservices behind a reverse proxy and a GraphQL gateway, one database per service and SOAP interoperability with another application", fr: "Microservices polyglottes derrière un proxy inverse et une gateway GraphQL, une base de données par service et interopérabilité SOAP avec une autre application" },
      org: "Universidad Nacional de Colombia",
      year: "2023",
      kind: "academic",
      summary: {
        es: "Plataforma de comercio electrónico desarrollada en equipo con servicios separados por dominio, cada uno en su propio lenguaje y con su propia base de datos. Desarrollé el microservicio de autenticación y gestión de usuarios y roles, integrado en una arquitectura con proxy inverso, API Gateway GraphQL y despliegue en Google Kubernetes Engine, e interoperable con la aplicación de otro equipo mediante una exposición SOAP.",
        en: "Team-built e-commerce platform with domain-oriented services, each in its own language and with its own database. Developed the authentication and user/role management microservice, integrated into an architecture with a reverse proxy, a GraphQL API Gateway and deployment on Google Kubernetes Engine, and interoperable with another team's application through a SOAP exposure.",
        fr: "Plateforme e-commerce développée en équipe avec des services séparés par domaine, chacun dans son langage et avec sa propre base de données. Développement du microservice d'authentification et de gestion des utilisateurs et rôles, intégré dans une architecture avec proxy inverse, API Gateway GraphQL et déploiement sur Google Kubernetes Engine, et interopérable avec l'application d'une autre équipe via une exposition SOAP."
      },
      points: {
        es: [
          "API REST de registro, inicio de sesión y gestión de usuarios y roles con TypeScript, Express, MongoDB/Mongoose, bcrypt y JWT, con autenticación de cuentas institucionales contra un directorio LDAP.",
          "Arquitectura políglota: usuarios (TypeScript), carrito (Python), pedidos (Go) y catálogo (Java), cada uno con su propia base de datos y un contrato explícito (REST, gRPC) unificado por un API Gateway GraphQL detrás de un proxy inverso.",
          "Interoperabilidad con la aplicación de otro equipo: un contenedor adaptador expone el catálogo como servicio SOAP (WSDL) a través del ingress y traduce cada operación a llamadas REST internas, de modo que la aplicación asociada consume el contrato sin conocer nuestros servicios.",
          "Despliegue con Docker y Kubernetes en Google Kubernetes Engine: réplicas por servicio, ingress con balanceo de carga, autoescalado y despliegues progresivos.",
          "Pruebas de rendimiento con JMeter sobre el gateway para evaluar el comportamiento bajo carga y dimensionar las réplicas."
        ],
        en: [
          "REST APIs for registration, sign-in and user/role management with TypeScript, Express, MongoDB/Mongoose, bcrypt and JWT, with institutional accounts authenticated against an LDAP directory.",
          "Polyglot architecture: users (TypeScript), cart (Python), orders (Go) and catalogue (Java), each with its own database and an explicit contract (REST, gRPC) unified by a GraphQL API Gateway behind a reverse proxy.",
          "Interoperability with another team's application: an adapter container exposes the catalogue as a SOAP service (WSDL) through the ingress and translates each operation into internal REST calls, so the partner application consumes the contract without knowing our services.",
          "Deployment with Docker and Kubernetes on Google Kubernetes Engine: replicas per service, ingress load balancing, autoscaling and rolling deployments.",
          "JMeter performance testing against the gateway to assess behaviour under load and size the replicas."
        ],
        fr: [
          "API REST d'inscription, de connexion et de gestion des utilisateurs et rôles avec TypeScript, Express, MongoDB/Mongoose, bcrypt et JWT, avec authentification des comptes institutionnels sur un annuaire LDAP.",
          "Architecture polyglotte : utilisateurs (TypeScript), panier (Python), commandes (Go) et catalogue (Java), chacun avec sa propre base de données et un contrat explicite (REST, gRPC) unifié par une API Gateway GraphQL derrière un proxy inverse.",
          "Interopérabilité avec l'application d'une autre équipe : un conteneur adaptateur expose le catalogue comme service SOAP (WSDL) via l'ingress et traduit chaque opération en appels REST internes, de sorte que l'application partenaire consomme le contrat sans connaître nos services.",
          "Déploiement avec Docker et Kubernetes sur Google Kubernetes Engine : réplicas par service, ingress avec équilibrage de charge, autoscaling et déploiements progressifs.",
          "Tests de performance JMeter sur la gateway pour évaluer le comportement sous charge et dimensionner les réplicas."
        ]
      },
      stack: ["TypeScript", "Node.js", "Express", "GraphQL", "MongoDB", "JWT", "LDAP", "Java", "Python", "Go", "gRPC", "SOAP", "WSDL", "Nginx", "Docker", "Kubernetes", "GKE", "JMeter"],
      qualities: [
        { key: "scalability", text: { es: "Réplicas por servicio con balanceo en Kubernetes; cada servicio escala y despliega por separado, con su propia base de datos.", en: "Replicas per service with Kubernetes load balancing; each service scales and deploys on its own, with its own database.", fr: "Réplicas par service avec équilibrage Kubernetes ; chaque service évolue et se déploie séparément, avec sa propre base de données." } },
        { key: "maintainability", text: { es: "Un dominio por servicio y por equipo, contratos explícitos (GraphQL, REST, gRPC) y un adaptador SOAP que aísla el contrato externo del interno.", en: "One domain per service and per team, explicit contracts (GraphQL, REST, gRPC) and a SOAP adapter that isolates the external contract from the internal one.", fr: "Un domaine par service et par équipe, contrats explicites (GraphQL, REST, gRPC) et un adaptateur SOAP qui isole le contrat externe du contrat interne." } },
        { key: "availability", text: { es: "Despliegues progresivos y réplicas: un servicio caído no tumba el resto de la plataforma.", en: "Rolling deployments and replicas: one failing service does not take the rest of the platform down.", fr: "Déploiements progressifs et réplicas : un service en panne n'entraîne pas le reste de la plateforme." } },
        { key: "testability", text: { es: "Pruebas de carga con JMeter sobre el gateway para dimensionar réplicas y detectar cuellos de botella.", en: "JMeter load tests against the gateway to size replicas and find bottlenecks.", fr: "Tests de charge JMeter sur la gateway pour dimensionner les réplicas et repérer les goulots d'étranglement." } },
        { key: "security", text: { es: "Proxy inverso con TLS, autenticación centralizada con JWT y LDAP, contraseñas con bcrypt y roles verificados en cada servicio.", en: "Reverse proxy with TLS, centralised JWT and LDAP authentication, bcrypt password hashing and roles checked in every service.", fr: "Proxy inverse avec TLS, authentification centralisée par JWT et LDAP, mots de passe hachés avec bcrypt et rôles vérifiés dans chaque service." } }
      ],
      diagram: {
        cols: 6,
        rows: 4,
        style: { es: "Microservicios políglotas · Kubernetes", en: "Polyglot microservices · Kubernetes", fr: "Microservices polyglottes · Kubernetes" },
        styleIcon: "container",
        caption: {
          es: "Arquitectura del equipo: proxy inverso y gateway GraphQL delante de cuatro servicios en cuatro lenguajes, cada uno con su base de datos, y un adaptador SOAP para interoperar con la aplicación de otro equipo; mi contribución principal fue el servicio de usuarios y autenticación.",
          en: "Team architecture: a reverse proxy and a GraphQL gateway in front of four services in four languages, each with its own database, and a SOAP adapter to interoperate with another team's application; my main contribution was the user and authentication service.",
          fr: "Architecture de l'équipe : proxy inverse et gateway GraphQL devant quatre services en quatre langages, chacun avec sa base de données, et un adaptateur SOAP pour interopérer avec l'application d'une autre équipe ; ma contribution principale était le service utilisateurs et authentification."
        },
        groups: [
          { col: 0, row: 1, colSpan: 5, rowSpan: 3, tone: "primary", icon: "container", label: { es: "Kubernetes · GKE · ingress · autoescalado", en: "Kubernetes · GKE · ingress · autoscaling", fr: "Kubernetes · GKE · ingress · autoscaling" } },
          { col: 0, row: 3, colSpan: 4, rowSpan: 1, tone: "violet", icon: "database", label: { es: "Una base de datos por servicio", en: "One database per service", fr: "Une base de données par service" } }
        ],
        nodes: [
          { id: "web", col: 0, row: 0, kind: "client", tech: "TypeScript", label: { es: "Aplicación web", en: "Web app", fr: "Application web" }, sub: "React" },
          { id: "proxy", col: 1, row: 0, kind: "proxy", label: { es: "Proxy inverso", en: "Reverse proxy", fr: "Proxy inverse" }, sub: "Nginx · TLS" },
          { id: "ldap", col: 3, row: 0, kind: "external", icon: "keyRound", label: "LDAP", sub: { es: "cuentas institucionales", en: "institutional accounts", fr: "comptes institutionnels" } },
          { id: "jmeter", col: 5, row: 0, kind: "check", label: "JMeter", sub: { es: "pruebas de carga", en: "load tests", fr: "tests de charge" } },
          { id: "gateway", col: 2, row: 1, kind: "gateway", replicas: 2, tech: "TypeScript", label: "API Gateway", sub: { es: "GraphQL · un esquema", en: "GraphQL · one schema", fr: "GraphQL · un schéma" } },
          { id: "partner", col: 5, row: 1, kind: "external", icon: "users", label: { es: "Aplicación asociada", en: "Partner application", fr: "Application partenaire" }, sub: { es: "otro equipo · cliente SOAP", en: "other team · SOAP client", fr: "autre équipe · client SOAP" } },
          { id: "users", col: 0, row: 2, kind: "service", primary: true, replicas: 2, tech: "TypeScript", label: { es: "Usuarios · Auth", en: "Users · Auth", fr: "Utilisateurs · Auth" }, sub: "REST · JWT · bcrypt" },
          { id: "cart", col: 1, row: 2, kind: "service", replicas: 2, tech: "Python", label: { es: "Carrito", en: "Cart", fr: "Panier" }, sub: "REST" },
          { id: "orders", col: 2, row: 2, kind: "service", replicas: 2, tech: "Go", label: { es: "Pedidos", en: "Orders", fr: "Commandes" }, sub: "gRPC · REST" },
          { id: "catalogue", col: 3, row: 2, kind: "service", replicas: 2, tech: "Java", label: { es: "Catálogo", en: "Catalogue", fr: "Catalogue" }, sub: "REST" },
          { id: "soap", col: 4, row: 2, kind: "service", icon: "arrowLeftRight", tech: "Java", label: { es: "Interfaz SOAP", en: "SOAP interface", fr: "Interface SOAP" }, sub: { es: "adaptador · WSDL", en: "adapter · WSDL", fr: "adaptateur · WSDL" } },
          { id: "mongo", col: 0, row: 3, kind: "store", label: "MongoDB", sub: { es: "usuarios · roles", en: "users · roles", fr: "utilisateurs · rôles" } },
          { id: "redis", col: 1, row: 3, kind: "cache", label: "Redis", sub: { es: "carritos · sesiones", en: "carts · sessions", fr: "paniers · sessions" } },
          { id: "mysql", col: 2, row: 3, kind: "store", label: "MySQL", sub: { es: "pedidos · pagos", en: "orders · payments", fr: "commandes · paiements" } },
          { id: "pg", col: 3, row: 3, kind: "store", label: "PostgreSQL", sub: { es: "productos", en: "products", fr: "produits" } }
        ],
        edges: [
          { from: "web", to: "proxy", label: "HTTPS" },
          { from: "proxy", to: "gateway", label: "GraphQL" },
          { from: "jmeter", to: "gateway", sides: "lr", toPos: 0.3, dashed: true, label: { es: "carga", en: "load", fr: "charge" } },
          { from: "gateway", to: "users", sides: "bt", fromPos: 0.1, toPos: 0.7, label: "REST" },
          { from: "gateway", to: "cart", sides: "bt", fromPos: 0.3, label: "REST" },
          { from: "gateway", to: "orders", sides: "bt", label: "gRPC" },
          { from: "gateway", to: "catalogue", sides: "bt", fromPos: 0.7, label: "REST" },
          { from: "ldap", to: "users", sides: "bt", toPos: 0.3, dashed: true, via: [{ col: -0.5, row: 0.5 }], label: "LDAP" },
          { from: "users", to: "mongo", sides: "bt" },
          { from: "cart", to: "redis", sides: "bt" },
          { from: "orders", to: "mysql", sides: "bt" },
          { from: "catalogue", to: "pg", sides: "bt" },
          { from: "partner", to: "soap", sides: "bl", label: "SOAP · WSDL" },
          { from: "soap", to: "catalogue", sides: "lr", label: "REST" }
        ],
        pipeline: [
          { label: "Git", sub: { es: "un repositorio por servicio", en: "one repo per service", fr: "un dépôt par service" } },
          { label: "CI", sub: { es: "pruebas · JMeter", en: "tests · JMeter", fr: "tests · JMeter" } },
          { label: { es: "Imágenes", en: "Images", fr: "Images" }, sub: { es: "Docker · por servicio", en: "Docker · per service", fr: "Docker · par service" } },
          { label: "GKE", sub: { es: "despliegue progresivo · HPA", en: "rolling deploy · HPA", fr: "déploiement progressif · HPA" } }
        ]
      }
    }
  ],

  education: [
    {
      id: "iren",
      icon: "cap",
      org: "Dauphine–PSL",
      logo: "assets/img/logos/dauphine-psl.webp",
      place: { es: "París, Francia", en: "Paris, France", fr: "Paris, France" },
      degree: { es: "Doble título M2 IREN", en: "M2 IREN Double Degree", fr: "Double diplôme M2 IREN" },
      dateLabel: { es: "Sept. 2025 – Sept. 2026", en: "Sept 2025 – Sept 2026", fr: "Sept. 2025 – Sept. 2026" },
      ongoing: false,
      bullets: {
        es: [
          "Doble título M2 IREN especializado en industrias de red y economía digital (competencia, regulación, plataformas digitales).",
          "Investigación (tutorat) sobre simulación social multiagente con LLM, aplicada a la Digital Markets Act de la UE.",
          "Econometría aplicada, con una propuesta de inferencia causal sobre el programa de bicicletas eléctricas Véligo.",
          "Cursos de fondo en economía de la propiedad intelectual, economía y gestión de la innovación, economía industrial, gestión estratégica y sistemas de información y organización.",
          "Especialización en economía digital: plataformas, transformación digital, regulación digital, medios digitales, descarbonización digital, regulación financiera y marketing de la innovación."
        ],
        en: [
          "M2 IREN double degree specializing in network industries and the digital economy (competition, regulation, digital platforms).",
          "Independent research (tutorat) on LLM-based multi-agent social simulation, applied to the EU Digital Markets Act.",
          "Applied econometrics, including a causal-inference proposal for the Véligo e-bike programme.",
          "Core coursework in intellectual property economics, innovation economics and management, industrial economics, strategic management, and information systems and organization.",
          "Digital-economy specialization: digital platforms, digital transformation, digital regulation, digital media, digital decarbonization, financial regulation, and innovation marketing."
        ],
        fr: [
          "Double diplôme M2 IREN, spécialisation industries de réseau et économie numérique (concurrence, régulation, plateformes numériques).",
          "Travail de recherche (tutorat) sur la simulation sociale multi-agents par LLM, appliquée au Digital Markets Act de l'UE.",
          "Économétrie appliquée, avec une proposition d'inférence causale sur le programme de vélos électriques Véligo.",
          "Cours fondamentaux en économie de la propriété intellectuelle, économie et gestion de l'innovation, économie industrielle, management stratégique et systèmes d'information et organisation.",
          "Spécialisation en économie numérique : plateformes numériques, transformation numérique, régulation numérique, médias numériques, décarbonation numérique, régulation financière et marketing de l'innovation."
        ]
      },
      tags: []
    },
    {
      id: "telecom",
      icon: "cap",
      org: "Télécom Paris",
      logo: "assets/img/logos/telecom-paris.webp",
      place: { es: "París, Francia", en: "Paris, France", fr: "Paris, France" },
      degree: { es: "Programa de Ingeniería — Data Science & MODS", en: "MSc in Engineering — Data Science & MODS", fr: "Diplôme d'ingénieur — Data Science & MODS" },
      dateLabel: { es: "Sept. 2024 – Sept. 2026", en: "Sept 2024 – Sept 2026", fr: "Sept. 2024 – Sept. 2026" },
      ongoing: false,
      bullets: {
        es: [
          "Especialización en Data Science (DS) y Markets, Organizations, Data, Strategies (MODS).",
          "Ciencia de datos: machine learning (SVM/PCA, clasificadores y autoencoders para MNIST), deep learning, minería de texto y de datos, graph learning (PageRank, Louvain), bases de datos y optimización aplicada.",
          "Economía y datos: econometría aplicada, economía de plataformas, finanzas digitales, microeconomía y organización industrial, con proyectos de recolección y visualización de datos.",
          "Formación complementaria en desarrollo web, teoría de colas, optimización numérica y propiedad intelectual para ingenieros digitales."
        ],
        en: [
          "Specialization in Data Science (DS) and Markets, Organizations, Data, Strategies (MODS).",
          "Data science coursework: machine learning (SVM/PCA, classifiers and autoencoders for MNIST), deep learning, text and data mining, graph learning (PageRank, Louvain), databases, and applied optimization.",
          "Economics and data: applied econometrics, platform economics, digital finance, microeconomics and industrial organization, with data collection and visualization projects.",
          "Broader coursework in web development, queueing theory, numerical optimization, and intellectual property for digital engineers."
        ],
        fr: [
          "Spécialisation Data Science (DS) et Markets, Organizations, Data, Strategies (MODS).",
          "Cours de data science : machine learning (SVM/ACP, classifieurs et autoencodeurs pour MNIST), deep learning, fouille de texte et de données, graph learning (PageRank, Louvain), bases de données et optimisation appliquée.",
          "Économie et données : économétrie appliquée, économie des plateformes, finance numérique, microéconomie et organisation industrielle, avec des projets de collecte et de visualisation de données.",
          "Formation complémentaire en développement web, files d'attente, optimisation numérique et propriété intellectuelle pour ingénieurs du numérique."
        ]
      },
      tags: []
    },
    {
      id: "unal",
      icon: "cap",
      org: "Universidad Nacional de Colombia",
      logo: "assets/img/logos/unal.jpg",
      place: { es: "Bogotá, D.C., Colombia", en: "Bogotá, D.C., Colombia", fr: "Bogotá, D.C., Colombie" },
      degree: { es: "Ingeniería de Sistemas y Computación", en: "Systems and Computer Engineering", fr: "Génie informatique" },
      dateLabel: { es: "Mar. 2020 – Ago. 2024", en: "Mar 2020 – Aug 2024", fr: "Mars 2020 – Août 2024" },
      ongoing: false,
      bullets: {
        es: [
          "Beca de excelencia académica completa.",
          "Base en algoritmos, infraestructura, desarrollo web, ingeniería de software, bases de datos y trabajo en equipos ágiles.",
          "Primeros proyectos de ciencia de datos y procesamiento del lenguaje natural, en paralelo con roles de investigación y desarrollo en DNINFOA y OPE-PRIG."
        ],
        en: [
          "Full academic-excellence scholarship.",
          "Foundations in algorithms, infrastructure, web development, software engineering, databases, and agile teamwork.",
          "First data-science and natural-language-processing projects, alongside research and development roles at DNINFOA and OPE-PRIG."
        ],
        fr: [
          "Bourse d'excellence académique complète.",
          "Bases en algorithmique, infrastructure, développement web, génie logiciel, bases de données et travail agile.",
          "Premiers projets en data science et traitement automatique du langage, parallèlement à des missions de recherche et développement chez DNINFOA et OPE-PRIG."
        ]
      },
      tags: []
    }
  ],

  experience: [
    {
      id: "moduo-ai-architect",
      icon: "briefcase",
      title: "AI Software Architect",
      org: "MODUO Ingénierie",
      logo: "assets/img/logos/moduo.webp",
      place: { es: "Francia", en: "France", fr: "France" },
      dateLabel: { es: "Desde sept. 2026", en: "Since Sept 2026", fr: "Depuis sept. 2026" },
      ongoing: true,
      bullets: {
        es: [
          "Fijé la dirección de arquitectura en 13 registros de decisión (ADR, sept.–oct. 2026): un monolito modular por dominio de negocio por defecto, servicios separados solo donde un dominio escala por sí mismo, cada uno con su base de datos y su cliente OIDC, integrados mediante APIs /api/v1 contract-first (OpenAPI 3.1).",
          "Construí la plataforma compartida de entrega y operación: un catálogo de servicios que gobierna despliegues, copias y definiciones de supervisión, workflows reutilizables de GitHub Actions, imágenes inmutables por commit, una puerta de release separada, despliegues condicionados a la salud con rollback automático y copias cifradas semanales con restauración de prueba automática.",
          "Gobierno el uso de la IA en el equipo: administro la organización Claude de MODUO, los conectores MCP que puede usar cada persona y nuestros propios servidores MCP, y dirijo los agentes de IA de desarrollo (subagentes de Claude Code) con permisos explícitos para que la información del equipo siga siendo privada y segura.",
          "Redacté la política de uso de IA (cuatro clases de sensibilidad que deciden qué proveedor puede procesar qué) y dirigí una auditoría en solo lectura de las 11 aplicaciones en producción con agentes en paralelo (sept. 2026), convertida en un plan de mejora priorizado.",
          "Amplié Moduo Connect a 12 aplicaciones (oct. 2026) con la identidad como código: un blueprint de Authentik validado en CI sobre una instancia desechable, un grupo de acceso por aplicación, tokens de servicio de corta duración, y una librería OIDC y un sistema de diseño compartidos, distribuidos como copias fijadas y verificadas por hash.",
          "Entregué motores de dominio con resultados verificables: la ida y vuelta Word de CCTPType (alineación por párrafo, parche a nivel de run, nada se guarda sin confirmar), Thermique en Go con procedencia por campo y Photovoltaïque, cuyo motor lee los parámetros reglamentarios vigentes en una fecha dada.",
          "Modernicé ModuoCopil (Django 5.2 LTS, imagen Docker inmutable con rollback, una guardia que bloquea las migraciones destructivas salvo que su sha256 esté aprobado) y llevé la nueva aplicación Tickets a su primera versión en unos dos días (oct. 2026)."
        ],
        en: [
          "Set the architecture direction in 13 architecture decision records (Sept–Oct 2026): one modular monolith per business domain by default, services split out only where a domain scales on its own, each with its own database and OIDC client, integrated through contract-first /api/v1 APIs (OpenAPI 3.1).",
          "Built the shared delivery and operations platform: a service catalogue that drives deployments, backups and monitor definitions, reusable GitHub Actions workflows, immutable per-commit images, a separate release gate, health-gated deploys with automatic rollback, and weekly encrypted backups with an automated test restore.",
          "Govern the team's use of AI: I administer MODUO's Claude organisation, the MCP connectors each person can use and our own MCP servers, and I direct the AI coding agents (Claude Code subagents) with explicit permissions so the team's information stays private and secure.",
          "Wrote the AI usage policy (four data-sensitivity classes that decide which provider may process what) and led a read-only audit of the 11 production applications with agents working in parallel (Sept 2026), turned into a prioritised improvement plan.",
          "Extended Moduo Connect to 12 applications (Oct 2026) with identity as code: an Authentik blueprint validated in CI on a disposable instance, one access group per application, short-lived service tokens, and a shared OIDC library and design system shipped as pinned, hash-verified copies.",
          "Shipped domain engines with verifiable results: the CCTPType Word round trip (paragraph alignment, run-level patching, nothing saved before confirmation), Thermique in Go with per-field provenance, and Photovoltaïque, whose engine reads the regulatory parameters in force at a given date.",
          "Modernised ModuoCopil (Django 5.2 LTS, an immutable Docker image with rollback, a guard that blocks destructive migrations unless their sha256 is approved) and took the new Tickets application to its first release in about two days (Oct 2026)."
        ],
        fr: [
          "Orientation d'architecture fixée dans 13 registres de décision (ADR, sept.–oct. 2026) : un monolithe modulaire par domaine métier par défaut, des services séparés seulement là où un domaine évolue seul, chacun avec sa base et son client OIDC, intégrés par des API /api/v1 contract-first (OpenAPI 3.1).",
          "Construction de la plateforme partagée de livraison et d'exploitation : un catalogue de services qui pilote déploiements, sauvegardes et définitions de supervision, des workflows GitHub Actions réutilisables, des images immuables par commit, une porte de release distincte, des déploiements conditionnés à la santé avec rollback automatique et des sauvegardes chiffrées hebdomadaires avec restauration de test automatique.",
          "Gouvernance de l'usage de l'IA dans l'équipe : j'administre l'organisation Claude de MODUO, les connecteurs MCP accessibles à chacun et nos propres serveurs MCP, et je dirige les agents d'IA de développement (sous-agents Claude Code) avec des permissions explicites, pour que l'information de l'équipe reste privée et sécurisée.",
          "Rédaction de la politique d'usage de l'IA (quatre classes de sensibilité qui décident quel fournisseur peut traiter quoi) et pilotage d'un audit en lecture seule des 11 applications en production avec des agents en parallèle (sept. 2026), transformé en plan d'amélioration priorisé.",
          "Extension de Moduo Connect à 12 applications (oct. 2026) avec l'identité en tant que code : un blueprint Authentik validé en CI sur une instance jetable, un groupe d'accès par application, des jetons de service de courte durée, et une bibliothèque OIDC et un design system partagés, distribués en copies épinglées et vérifiées par hash.",
          "Livraison de moteurs métier aux résultats vérifiables : l'aller-retour Word de CCTPType (alignement par paragraphe, patch au niveau des runs, rien n'est écrit sans confirmation), Thermique en Go avec provenance par champ et Photovoltaïque, dont le moteur lit les paramètres réglementaires en vigueur à une date donnée.",
          "Modernisation de ModuoCopil (Django 5.2 LTS, image Docker immuable avec rollback, garde qui bloque les migrations destructives sauf sha256 approuvé) et première version de la nouvelle application Tickets en deux jours environ (oct. 2026)."
        ]
      },
      tags: ["Software Architecture", "ADR", "REST / OpenAPI", "Platform Engineering", "GitHub Actions", "Docker", "OIDC", "Authentik", "Claude", "Model Context Protocol (MCP)", "AI Governance", "Python", "TypeScript", "Go", "PostgreSQL", "MongoDB", "Observability", "RAG"]
    },
    {
      id: "moduo",
      icon: "briefcase",
      title: { es: "AI Data Engineer Intern (antes IT Developer)", en: "AI Data Engineer Intern (previously IT Developer)", fr: "Stagiaire ingénieur Data & IA (auparavant développeur IT)" },
      org: "MODUO Ingénierie",
      logo: "assets/img/logos/moduo.webp",
      place: { es: "Francia", en: "France", fr: "France" },
      dateLabel: { es: "Feb. 2026 – Sept. 2026", en: "Feb 2026 – Sept 2026", fr: "Févr. 2026 – Sept. 2026" },
      ongoing: false,
      bullets: {
        es: [
          "Asumí el diseño y la implementación de la arquitectura de datos e IA de la empresa: un conjunto de servicios en contenedores —portal de proyectos, proveedor de identidad, ingesta documental, asistentes RAG y pipelines BIM— con inicio de sesión común, aislamiento de datos por proyecto y entornos de desarrollo y producción separados.",
          "Diseñé y desplegué Moduo Connect, el servicio central de identidad (OIDC sobre Authentik) que unifica el inicio de sesión de las aplicaciones internas (cinco al ponerse en marcha en sept. 2026, doce en oct. 2026), con una migración que conservó los hashes de contraseña existentes y aislamiento estricto de sesión por aplicación; incorporar una aplicación nueva es ahora una tarea de configuración.",
          "Retomé, hice evolucionar y mantuve ModuoCopil, el portal web en producción para la gestión de proyectos (Django, PostgreSQL, Tailwind CSS), con una arquitectura modular: tableros, administración y registro de horas.",
          "Diseñé una plataforma de asistentes RAG por proyecto sobre documentación BIM: ingesta con Apache Tika, chunking y embeddings en ChromaDB, y respuestas con fuentes generadas por el proveedor de modelos aprobado por la empresa.",
          "Diseñé un pipeline de datos BIM que integra extracción Revit/IFC (IfcOpenShell), precios de proveedores y datos de ciclo de vida (API de base de FDES, datos INIES) para automatizar el análisis de costes e impacto ambiental.",
          "Estructuré el data warehouse interno en capas bronze, silver y gold, con convenciones de nombres, control de accesos, trazabilidad, documentación y supervisión de los procesos.",
          "Entregas con Git y CI/CD, y herramientas de automatización en Python y VBA para los equipos de ingeniería."
        ],
        en: [
          "Took ownership of the design and implementation of the company's data and AI architecture: a set of containerized services — project portal, identity provider, document ingestion, RAG assistants and BIM pipelines — with shared sign-in, per-project data isolation, and separate development and production environments.",
          "Designed and deployed Moduo Connect, the central OIDC identity service (built on Authentik) providing single sign-on across MODUO's internal applications (five at go-live in Sept 2026, twelve by Oct 2026), with a migration that preserved existing password hashes and strict per-application session isolation; onboarding a new application is now a configuration task.",
          "Took over, evolved and maintained ModuoCopil, the production project-management web portal (Django, PostgreSQL, Tailwind CSS), with a modular architecture: dashboards, administration and time tracking.",
          "Designed a platform of per-project RAG assistants over BIM documentation: ingestion with Apache Tika, chunking and embeddings in ChromaDB, and sourced answers generated through the company's approved model provider.",
          "Designed a BIM data pipeline integrating Revit/IFC extraction (IfcOpenShell), supplier pricing and life-cycle data (EPD database API, INIES data) to automate cost and environmental-impact analysis.",
          "Structured the internal data warehouse in bronze, silver and gold layers, with naming conventions, access control, traceability, documentation and monitoring of the processing jobs.",
          "Releases through Git and CI/CD, plus Python and VBA automation tools for the engineering teams."
        ],
        fr: [
          "Prise en charge de la conception et de la mise en œuvre de l'architecture data et IA de l'entreprise : un ensemble de services conteneurisés — portail de projets, fournisseur d'identité, ingestion documentaire, assistants RAG et pipelines BIM — avec authentification commune, isolation des données par projet et environnements de développement et de production séparés.",
          "Conception et déploiement de Moduo Connect, le service d'identité central (OIDC via Authentik) assurant l'authentification unique des applications internes (cinq à la mise en service en sept. 2026, douze en oct. 2026), avec une migration préservant les hachages de mots de passe existants et un isolement strict des sessions par application ; intégrer une nouvelle application est désormais une tâche de configuration.",
          "Reprise, évolution et maintenance de ModuoCopil, le portail web de gestion de projets en production (Django, PostgreSQL, Tailwind CSS), avec une architecture modulaire : tableaux de bord, administration et suivi du temps.",
          "Conception d'une plateforme d'assistants RAG par projet sur la documentation BIM : ingestion avec Apache Tika, chunking et embeddings dans ChromaDB, et réponses sourcées générées via le fournisseur de modèles approuvé par l'entreprise.",
          "Conception d'un pipeline de données BIM intégrant l'extraction Revit/IFC (IfcOpenShell), les prix fournisseurs et les données de cycle de vie (API de base de FDES, données INIES) pour automatiser l'analyse des coûts et de l'impact environnemental.",
          "Structuration de l'entrepôt de données interne en couches bronze, silver et gold, avec conventions de nommage, contrôle des accès, traçabilité, documentation et supervision des traitements.",
          "Livraisons via Git et CI/CD, et outils d'automatisation en Python et VBA pour les équipes d'ingénierie."
        ]
      },
      tags: ["Python", "Django", "PostgreSQL", "Tailwind CSS", "OIDC", "Authentik", "SSO", "Docker", "CI/CD", "RAG", "Ollama", "ChromaDB", "Apache Tika", "BIM", "Revit", "IFC", "IfcOpenShell", "EPD API (INIES)", "Medallion Architecture", "Data Modeling", "VBA"]
    },
    {
      id: "dninfoa",
      icon: "briefcase",
      title: { es: "Científico de Datos", en: "Data Scientist", fr: "Data Scientist" },
      org: "DNINFOA · Universidad Nacional de Colombia",
      logo: "assets/img/logos/dninfoa.png",
      place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia", fr: "Bogotá, Colombie" },
      dateLabel: { es: "May. – Nov. 2024", en: "May – Nov 2024", fr: "Mai – Nov. 2024" },
      ongoing: false,
      bullets: {
        es: [
          "Lideré varios proyectos de Data Science en la DNINFOA y coordiné a cuatro estudiantes de ingeniería, con planificación Scrum, reparto de tareas y revisión técnica.",
          "Diseñé un asistente sobre normativa y servicios académicos, aplicando la experiencia de Siigo con tecnologías open source: Ollama, Node.js/TypeScript, Python y React.",
          "Construí con el personal administrativo una base de conocimiento curada y versionada sobre la normativa y los servicios académicos, y un bucle de calidad: evaluación por lotes contra preguntas de referencia, comparación entre ejecuciones y revisión humana de las respuestas.",
          "Entregué un prototipo funcional al personal administrativo y coordiné las iteraciones del equipo a partir de sus necesidades."
        ],
        en: [
          "Led several Data Science projects at DNINFOA and coordinated four engineering students through Scrum planning, task allocation and technical review.",
          "Designed an assistant for academic regulations and services, applying the experience gained at Siigo with open-source technologies: Ollama, Node.js/TypeScript, Python and React.",
          "Built, with administrative staff, a curated and versioned knowledge base on academic regulations and services, plus a quality loop: batch evaluation against reference questions, run-to-run comparison and human review of the answers.",
          "Delivered a working prototype to administrative staff and coordinated team iterations around their needs."
        ],
        fr: [
          "Pilotage de plusieurs projets de Data Science à la DNINFOA et encadrement de quatre étudiants ingénieurs : planification Scrum, répartition des tâches et revue technique.",
          "Conception d'un assistant sur la réglementation et les services académiques, en appliquant l'expérience de Siigo avec des technologies open source : Ollama, Node.js/TypeScript, Python et React.",
          "Construction, avec le personnel administratif, d'une base de connaissances curée et versionnée sur la réglementation et les services académiques, et d'une boucle qualité : évaluation par lots contre des questions de référence, comparaison entre exécutions et revue humaine des réponses.",
          "Livraison d'un prototype fonctionnel au personnel administratif et coordination des itérations de l'équipe selon ses besoins."
        ]
      },
      tags: ["Python", "Node.js", "TypeScript", "React", "Ollama", "RAG", "Open Source", "Technical Leadership", "Scrum"]
    },
    {
      id: "siigo",
      icon: "briefcase",
      title: { es: "Practicante de Análisis de Datos", en: "Data Analyst Intern", fr: "Stagiaire Data Analyst" },
      org: "Siigo S.A.S. · Data Engineering Team",
      logo: "assets/img/logos/siigo.png",
      place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia", fr: "Bogotá, Colombie" },
      dateLabel: { es: "Feb. – Jul. 2024", en: "Feb – Jul 2024", fr: "Févr. – Juil. 2024" },
      ongoing: false,
      bullets: {
        es: [
          "Desarrollé el asistente RAG de DataSmart sobre el catálogo de Databricks, integrando Azure OpenAI y Azure AI Search en una aplicación Flask y React/TypeScript con fuentes citadas.",
          "Preparé la base de conocimiento con documentación y metadatos de tablas, transformados a JSON e indexados para su recuperación semántica.",
          "Trabajé en RAG Commander para pruebas por lotes y adapté RAG AI Chat Evaluator al índice de Siigo, con más de 200 pares pregunta-respuesta de referencia y métricas de calidad y latencia.",
          "Integré historial de conversaciones con Azure Cosmos DB y preparé imágenes Docker multi-etapa para el entorno QA de DataSmart en Azure."
        ],
        en: [
          "Developed the DataSmart RAG assistant over the Databricks catalogue, integrating Azure OpenAI and Azure AI Search in a Flask and React/TypeScript application with source citations.",
          "Prepared the knowledge base from documentation and table metadata, transformed into JSON and indexed for semantic retrieval.",
          "Worked on RAG Commander for batch testing and adapted RAG AI Chat Evaluator to Siigo’s index, with 200+ ground-truth question-answer pairs and quality and latency metrics.",
          "Integrated Azure Cosmos DB conversation history and prepared multi-stage Docker images for DataSmart’s QA environment on Azure."
        ],
        fr: [
          "Développement de l'assistant RAG DataSmart sur le catalogue Databricks, avec Azure OpenAI et Azure AI Search dans une application Flask et React/TypeScript citant ses sources.",
          "Préparation de la base de connaissances à partir de documentation et de métadonnées de tables, transformées en JSON et indexées pour la recherche sémantique.",
          "Travail sur RAG Commander pour les tests par lots et adaptation de RAG AI Chat Evaluator à l'index de Siigo, avec plus de 200 paires question-réponse de référence et des métriques de qualité et de latence.",
          "Intégration de l'historique des conversations dans Azure Cosmos DB et préparation d'images Docker multi-étapes pour l'environnement QA de DataSmart sur Azure."
        ]
      },
      tags: ["Python", "Flask", "FastAPI", "React", "TypeScript", "Azure OpenAI", "Azure AI Search", "Databricks", "Azure Cosmos DB", "Blob Storage", "Docker", "RAG Commander", "RAG AI Chat Evaluator"]
    },
    {
      id: "prig",
      icon: "briefcase",
      title: { es: "Gestor de Datos", en: "Data Manager", fr: "Data Manager" },
      org: "OPE – PRIG · Universidad Nacional de Colombia",
      logo: "assets/img/logos/prig.png",
      logoBg: "dark",
      place: { es: "Bogotá, Colombia", en: "Bogotá, Colombia", fr: "Bogotá, Colombie" },
      dateLabel: { es: "Sept. 2023 – Ene. 2024", en: "Sept 2023 – Jan 2024", fr: "Sept. 2023 – Janv. 2024" },
      ongoing: false,
      bullets: {
        es: [
          "Diseñé y mantuve flujos ETL para procesar datos de investigación del proyecto PRIG, garantizando calidad y accesibilidad de los datos.",
          "Configuré un entorno de almacenamiento en la nube en AWS S3 integrado con scripts de Python y Excel para la ingestión y gestión automatizada de datos."
        ],
        en: [
          "Designed and maintained ETL workflows to process research data for the PRIG project, ensuring data quality and accessibility.",
          "Set up an AWS S3 cloud-storage environment integrated with Python and Excel scripts for automated data ingestion and management."
        ],
        fr: [
          "Conception et maintenance de flux ETL pour traiter les données de recherche du projet PRIG, garantissant leur qualité et leur accessibilité.",
          "Mise en place d'un environnement de stockage cloud AWS S3 intégré à des scripts Python et Excel pour l'ingestion et la gestion automatisées des données."
        ]
      },
      tags: ["AWS S3", "Python", "Excel", "ETL", "Tableau", "Power BI"]
    },
    {
      id: "kawsay-role",
      icon: "heart",
      title: { es: "Cofundador y Co-propietario", en: "Co-Founder & Co-Owner", fr: "Cofondateur et copropriétaire" },
      org: "Fundación Kawsay S.A.S.",
      place: { es: "Nariño, Colombia", en: "Nariño, Colombia", fr: "Nariño, Colombie" },
      dateLabel: { es: "Desde mar. 2022", en: "Since Mar 2022", fr: "Depuis mars 2022" },
      ongoing: true,
      bullets: {
        es: ["A cargo de la gestión de datos de la fundación con Oracle DB, SQL, Excel y Python.", "El proyecto más grande de la fundación, en 2023, se realizó en cooperación con la Alcaldía de Túquerres, beneficiando a más de 200 familias."],
        en: ["Responsible for the foundation's data management using Oracle DB, SQL, Excel and Python.", "The foundation's largest project, in 2023, ran in partnership with Túquerres City Hall, benefiting more than 200 families."],
        fr: [
          "Responsable de la gestion des données de la fondation avec Oracle DB, SQL, Excel et Python.",
          "Le plus grand projet de la fondation, en 2023, a été mené en partenariat avec la mairie de Túquerres, au bénéfice de plus de 200 familles."
        ]
      },
      tags: ["Oracle DB", "SQL", "Excel", "Python"]
    }
  ],

  projectCatalog: [
    {
      id: "personal",
      institution: "GitHub · Manuelma4",
      title: { es: "Proyectos personales", en: "Personal projects", fr: "Projets personnels" },
      icon: "github",
      open: false,
      description: {
        es: "Proyectos que desarrollo por mi cuenta: plataformas de datos, IA aplicada, finanzas y seguridad. Reutilizan los patrones que aplico en el trabajo: capas medallion, contratos versionados, evaluación de la IA y seguridad desde el diseño.",
        en: "Projects I build on my own: data platforms, applied AI, finance and security. They reuse the patterns I apply at work: medallion layers, versioned contracts, AI evaluation and security by design.",
        fr: "Projets que je développe de mon côté : plateformes de données, IA appliquée, finance et sécurité. Ils reprennent les patterns que j'applique au travail : couches médaillon, contrats versionnés, évaluation de l'IA et sécurité dès la conception."
      },
      courses: [
        {
          name: { es: "Datos financieros y mercados", en: "Financial data and markets", fr: "Données financières et marchés" },
          items: [
            {
              id: "eu-disclosure-atlas",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto personal · open source", en: "Personal project · open source", fr: "Projet personnel · open source" },
              title: "EU Disclosure Atlas",
              dateLabel: "2026",
              intro: {
                es: "Datos abiertos, unificados y de calidad de investigación sobre operaciones de directivos (MAR art. 19) y posiciones cortas (SSR) en los mercados europeos: web, API pública y datos versionados.",
                en: "Open, unified, research-grade data on insider trading (MAR Art. 19) and short selling (SSR) across European markets: a website, a public API and versioned open data.",
                fr: "Données ouvertes, unifiées et de qualité recherche sur les transactions des dirigeants (MAR art. 19) et les positions courtes (SSR) sur les marchés européens : site web, API publique et données versionnées."
              },
              stats: [
                { num: "9", label: { es: "Países con datos", en: "Countries covered", fr: "Pays couverts" } },
                { num: "4", label: { es: "Idiomas de la web", en: "Website languages", fr: "Langues du site" } },
                { num: "~0.7%", label: { es: "Reacción a compras · Suecia", en: "Reaction to buys · Sweden", fr: "Réaction aux achats · Suède" } }
              ],
              bullets: {
                es: [
                  "Conectores por regulador hacia un lakehouse medallion en DuckLake (bronze, silver, gold) orquestado con Dagster; API REST /v1 en FastAPI (OpenAPI 3.1), flujo en vivo por SSE desde Kafka con un gateway en Go y una web en Next.js.",
                  "Extracción asistida por IA de las fuentes que solo publican PDF, con una puerta de evaluación; servidor MCP con SQL de solo lectura para agentes; estudios de eventos reproducibles con un comando; los directivos solo aparecen como seudónimos."
                ],
                en: [
                  "Per-regulator connectors feed a medallion lakehouse on DuckLake (bronze, silver, gold) orchestrated by Dagster; a FastAPI REST API /v1 (OpenAPI 3.1), a live SSE stream fanned out from Kafka by a Go gateway, and a Next.js website.",
                  "AI-assisted extraction of PDF-only sources behind an evaluation gate; an MCP server with read-only SQL for agents; event studies reproducible with one command; managers appear only as pseudonyms."
                ],
                fr: [
                  "Des connecteurs par régulateur alimentent un lakehouse médaillon sur DuckLake (bronze, silver, gold) orchestré par Dagster ; API REST /v1 en FastAPI (OpenAPI 3.1), flux temps réel SSE diffusé depuis Kafka par une gateway Go, et site web en Next.js.",
                  "Extraction assistée par IA des sources publiées uniquement en PDF, derrière une porte d'évaluation ; serveur MCP avec SQL en lecture seule pour les agents ; études d'événements reproductibles en une commande ; les dirigeants n'apparaissent que sous pseudonyme."
                ]
              },
              tags: ["Python", "FastAPI", "DuckDB", "DuckLake", "Dagster", "Kafka", "Go", "Next.js", "Kubernetes", "MCP", "Econometrics"],
              links: [
                { href: "https://github.com/Manuelma4/eu-disclosure-atlas", label: { es: "Código en GitHub", en: "Code on GitHub", fr: "Code sur GitHub" } }
              ]
            }
          ]
        },
        {
          name: { es: "Lakehouse e IA para el análisis deportivo", en: "Lakehouse and AI for sports research", fr: "Lakehouse et IA pour l'analyse sportive" },
          items: [
            {
              id: "arena-lakehouse",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto personal", en: "Personal project", fr: "Projet personnel" },
              title: "Arena Lakehouse",
              dateLabel: "2026",
              intro: {
                es: "Plataforma de datos versionada para investigar fútbol y VALORANT: conserva observaciones que llegan desordenadas, corregidas o duplicadas y publica datasets inmutables.",
                en: "A versioned data platform for football and VALORANT research: it keeps observations that arrive out of order, corrected or duplicated, and publishes immutable datasets.",
                fr: "Plateforme de données versionnée pour la recherche sur le football et VALORANT : elle conserve les observations arrivées en désordre, corrigées ou en double, et publie des jeux de données immuables."
              },
              stats: [
                { num: "2,831", label: { es: "Partidos abiertos (CC0)", en: "Open matches (CC0)", fr: "Matchs ouverts (CC0)" } },
                { num: "331", label: { es: "Pruebas offline", en: "Offline tests", fr: "Tests hors ligne" } },
                { num: "104", label: { es: "Partidos del Mundial 2026", en: "World Cup 2026 matches", fr: "Matchs du Mondial 2026" } }
              ],
              bullets: {
                es: [
                  "Bronze conserva las observaciones, silver reconstruye los partidos y su historial de revisiones y gold sirve resultados y agregados por equipo con un contrato de publicación versionado; Spark 4.1 y Delta Lake 4.4 con streaming AvailableNow, MERGE y Change Data Feed.",
                  "Un registro persistente de etapas recupera las ejecuciones incompletas, que nunca publican snapshots, y una reconstrucción independiente en Python verifica el estado; incluye un perfil para Databricks (Auto Loader, Lakeflow) pendiente de ejecutar en un espacio gestionado."
                ],
                en: [
                  "Bronze keeps the observations, silver rebuilds the matches and their revision history, and gold serves results and team aggregates through a versioned publication contract; Spark 4.1 and Delta Lake 4.4 with AvailableNow streaming, MERGE and Change Data Feed.",
                  "A persistent stage ledger recovers incomplete runs, which never publish snapshots, and an independent Python reconstruction checks the state; a Databricks profile (Auto Loader, Lakeflow) is ready, with managed-workspace execution still pending."
                ],
                fr: [
                  "Bronze conserve les observations, silver reconstruit les matchs et leur historique de révisions, et gold sert résultats et agrégats par équipe via un contrat de publication versionné ; Spark 4.1 et Delta Lake 4.4 avec streaming AvailableNow, MERGE et Change Data Feed.",
                  "Un registre persistant des étapes reprend les exécutions incomplètes, qui ne publient jamais de snapshot, et une reconstruction Python indépendante vérifie l'état ; un profil Databricks (Auto Loader, Lakeflow) est prêt, son exécution sur un espace managé restant à faire."
                ]
              },
              tags: ["Python", "PySpark", "Delta Lake", "Change Data Feed", "Databricks", "Lakeflow", "SQLite", "Parquet", "GitHub Actions"]
            },
            {
              id: "arena-copilot",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto personal", en: "Personal project", fr: "Projet personnel" },
              title: "Arena Copilot",
              dateLabel: "2026",
              intro: {
                es: "Espacio de investigación de partidos de fútbol y VALORANT sobre los datasets inmutables de Arena Lakehouse, con un asistente local que cita sus fuentes.",
                en: "A football and VALORANT match research workspace over Arena Lakehouse's immutable datasets, with a local assistant that cites its sources.",
                fr: "Espace de recherche sur les matchs de football et de VALORANT, construit sur les jeux de données immuables d'Arena Lakehouse, avec un assistant local qui cite ses sources."
              },
              stats: [
                { num: "2,132", label: { es: "Partidos de fútbol · local", en: "Football matches · local", fr: "Matchs de football · local" } },
                { num: "106", label: { es: "Partidos de VALORANT", en: "VALORANT matches", fr: "Matchs de VALORANT" } },
                { num: "120", label: { es: "Casos de evaluación (borrador)", en: "Evaluation cases (draft)", fr: "Cas d'évaluation (brouillon)" } }
              ],
              bullets: {
                es: [
                  "React y TypeScript en el frontend; Python valida los contratos, ejecuta las consultas analíticas y el flujo del agente. Recuperación híbrida (búsqueda léxica en SQLite y vectores Nomic con Reciprocal Rank Fusion) y Qwen servido con Ollama, sin API de pago.",
                  "Herramientas de solo lectura acotadas, plazo por petición y checkpoints persistentes; cada respuesta lleva citas, evidencia de las herramientas, la huella del snapshot y un ID de traza, con trazas opcionales en MLflow."
                ],
                en: [
                  "React and TypeScript in the frontend; Python validates contracts and runs the analytical queries and the agent workflow. Hybrid retrieval (SQLite lexical search and Nomic vectors with Reciprocal Rank Fusion) and Qwen served by Ollama, with no paid API.",
                  "Bounded read-only tools, a request deadline and persisted checkpoints; every answer carries citations, tool evidence, the snapshot fingerprint and a trace ID, with optional MLflow traces."
                ],
                fr: [
                  "React et TypeScript côté frontend ; Python valide les contrats, exécute les requêtes analytiques et le workflow de l'agent. Recherche hybride (recherche lexicale SQLite et vecteurs Nomic avec Reciprocal Rank Fusion) et Qwen servi par Ollama, sans API payante.",
                  "Outils en lecture seule bornés, délai par requête et checkpoints persistants ; chaque réponse porte citations, preuves des outils, empreinte du snapshot et ID de trace, avec des traces MLflow optionnelles."
                ]
              },
              tags: ["React", "TypeScript", "Python", "FastAPI", "RAG", "Ollama", "SQLite", "MLflow", "AI Agents"]
            }
          ]
        },
        {
          name: { es: "Seguridad de software heredado", en: "Legacy software security", fr: "Sécurité des logiciels hérités" },
          items: [
            {
              id: "alcazar",
              area: "software",
              level: "featured",
              kind: { es: "Proyecto personal · open source", en: "Personal project · open source", fr: "Projet personnel · open source" },
              title: "Alcazar",
              dateLabel: "2026",
              intro: {
                es: "Kit de seguridad para COBOL y Fortran heredados que se exponen a la web: librerías endurecidas, un analizador estático con salida SARIF, una pasarela endurecida y un panel.",
                en: "A security toolkit for legacy COBOL and Fortran exposed to the web: hardened runtime libraries, a static analyzer with SARIF output, a hardened gateway and a dashboard.",
                fr: "Boîte à outils de sécurité pour du COBOL et du Fortran hérités exposés au web : bibliothèques durcies, analyseur statique avec sortie SARIF, passerelle durcie et tableau de bord."
              },
              stats: [
                { num: "29", label: { es: "Ataques contenidos en CI", en: "Attacks contained in CI", fr: "Attaques contenues en CI" } },
                { num: "34", label: { es: "Reglas del analizador", en: "Analyzer rules", fr: "Règles de l'analyseur" } },
                { num: "0", label: { es: "Dependencias npm", en: "npm dependencies", fr: "Dépendances npm" } }
              ],
              bullets: {
                es: [
                  "Librerías en COBOL y Fortran 2018 que validan IBAN, tarjetas e importes y aportan SHA-256, HMAC y comparación en tiempo constante tras una ABI en C; cada decisión se encadena con HMAC-SHA256 y un ancla firmada con Ed25519, verificada dos veces (COBOL y Fortran, y OpenSSL).",
                  "Una pasarela en Node.js ejecuta los programas sin shell, con entorno en lista blanca y límites de recursos; el analizador detecta vulnerabilidades propias de COBOL y Fortran y genera SARIF 2.1.0 para GitHub code scanning."
                ],
                en: [
                  "COBOL and Fortran 2018 libraries validate IBANs, cards and amounts and provide SHA-256, HMAC and constant-time comparison behind a C ABI; every decision is chained with HMAC-SHA256 and an Ed25519-signed anchor, verified twice (COBOL and Fortran, and OpenSSL).",
                  "A Node.js gateway runs the legacy programs without a shell, with an allow-listed environment and resource limits; the analyzer finds COBOL- and Fortran-specific vulnerabilities and emits SARIF 2.1.0 for GitHub code scanning."
                ],
                fr: [
                  "Des bibliothèques COBOL et Fortran 2018 valident IBAN, cartes et montants et fournissent SHA-256, HMAC et comparaison en temps constant derrière une ABI C ; chaque décision est chaînée par HMAC-SHA256 avec une ancre signée Ed25519, vérifiée deux fois (COBOL et Fortran, et OpenSSL).",
                  "Une passerelle Node.js exécute les programmes sans shell, avec un environnement en liste blanche et des limites de ressources ; l'analyseur détecte les vulnérabilités propres au COBOL et au Fortran et produit du SARIF 2.1.0 pour GitHub code scanning."
                ]
              },
              tags: ["COBOL", "Fortran", "Node.js", "JavaScript", "C", "SARIF", "HMAC", "Ed25519", "Docker", "Threat Modeling"],
              links: [
                { href: "https://github.com/Manuelma4/alcazar", label: { es: "Código en GitHub", en: "Code on GitHub", fr: "Code sur GitHub" } }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "telecom-paris",
      institution: "Télécom Paris",
      photo: "assets/img/institutions/telecom-paris.jpg",
      description: {
        es: "Proyectos y laboratorios de los itinerarios Data Science y MODS. Se presentan como trabajo académico y se mantienen separados de la experiencia profesional.",
        en: "Projects and labs from the Data Science and MODS tracks. They are presented as academic work and kept separate from professional experience.",
        fr: "Projets et TP des parcours Data Science et MODS. Ils sont présentés comme travaux académiques, séparément de l'expérience professionnelle."
      },
      courses: [
        {
          name: "Machine Learning for Text Mining · 4AI12",
          items: [
            {
              id: "text-classification-pytorch",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto individual", en: "Individual project", fr: "Projet individuel" },
              title: { es: "Clasificación de texto: de TF-IDF a PyTorch", en: "Text Classification: From TF-IDF to PyTorch", fr: "Classification de texte : de TF-IDF à PyTorch" },
              dateLabel: { es: "Abr. 2025", en: "Apr 2025", fr: "Avr. 2025" },
              intro: {
                es: "Comparación reproducible de representaciones simbólicas, densas y neuronales sobre seis categorías de 20 Newsgroups.",
                en: "A reproducible comparison of symbolic, dense, and neural representations across six 20 Newsgroups categories.",
                fr: "Comparaison reproductible de représentations symboliques, denses et neuronales sur six catégories de 20 Newsgroups."
              },
              stats: [
                {
                  num: "80.12%",
                  label: { es: "Accuracy test", en: "Test accuracy", fr: "Accuracy test" }
                },
                {
                  num: "8,000",
                  label: { es: "Tokens", en: "Tokens", fr: "Tokens" }
                },
                {
                  num: "6",
                  label: { es: "Categorías", en: "Categories", fr: "Catégories" }
                }
              ],
              bullets: {
                es: [
                  "Comparé BoW, TF-IDF, SVD/LSA, LDA, PPMI, Word2Vec y GloVe con regresión logística y diagnóstico por clase.",
                  "Implementé Dataset/DataLoader y clasificadores de promediado en PyTorch; el fine-tuning de GloVe logró el mejor resultado de prueba."
                ],
                en: [
                  "Compared BoW, TF-IDF, SVD/LSA, LDA, PPMI, Word2Vec, and GloVe with logistic regression and class-level diagnostics.",
                  "Implemented Dataset/DataLoader components and averaging classifiers in PyTorch; fine-tuned GloVe delivered the best held-out result."
                ],
                fr: [
                  "Comparaison de BoW, TF-IDF, SVD/LSA, LDA, PPMI, Word2Vec et GloVe avec régression logistique et diagnostic par classe.",
                  "Implémentation de Dataset/DataLoader et de classifieurs par moyenne sous PyTorch ; le fine-tuning de GloVe obtient le meilleur résultat de test."
                ]
              },
              tags: ["Python", "PyTorch", "Scikit-learn", "TF-IDF", "Word2Vec", "GloVe"]
            }
          ]
        },
        {
          name: { es: "Economía aplicada · MODS", en: "Applied Economics · MODS", fr: "Économie appliquée · MODS" },
          items: [
            {
              id: "switch-2-competition",
              area: "econ",
              level: "featured",
              kind: { es: "Proyecto individual · Modelo estilizado", en: "Individual project · Stylized model", fr: "Projet individuel · Modèle stylisé" },
              title: { es: "Switch 2 y competencia en el mercado de consolas", en: "Switch 2 and Competition in the Console Market", fr: "Switch 2 et concurrence sur le marché des consoles" },
              dateLabel: { es: "Sept. 2025", en: "Sept 2025", fr: "Sept. 2025" },
              intro: {
                es: "Modelo de Hotelling, demanda nested-logit y dinámica de adopción para explorar cómo la entrada de Switch 2 puede reconfigurar un oligopolio de plataformas.",
                en: "A Hotelling model, nested-logit demand, and adoption dynamics used to explore how the Switch 2 launch may reshape a platform oligopoly.",
                fr: "Modèle de Hotelling, demande nested logit et dynamique d'adoption pour explorer la manière dont l'arrivée de la Switch 2 peut reconfigurer un oligopole de plateformes."
              },
              stats: [
                {
                  num: "200k",
                  label: { es: "Simulaciones", en: "Simulations", fr: "Simulations" }
                },
                {
                  num: "40.2→47.5%",
                  label: { es: "Nintendo · escenario", en: "Nintendo · scenario", fr: "Nintendo · scénario" }
                },
                {
                  num: "52",
                  label: { es: "Páginas", en: "Pages", fr: "Pages" }
                }
              ],
              bullets: {
                es: [
                  "Integra diferenciación horizontal, efectos de red, precios de Bertrand y sensibilidad Monte Carlo.",
                  "Los resultados son escenarios sintéticos calibrados con órdenes de magnitud públicos; no son cuotas observadas, pronósticos ni estimaciones causales."
                ],
                en: [
                  "Combines horizontal differentiation, network effects, Bertrand pricing, and Monte Carlo sensitivity analysis.",
                  "Results are synthetic scenarios calibrated to public orders of magnitude; they are not observed shares, forecasts, or causal estimates."
                ],
                fr: [
                  "Combine différenciation horizontale, effets de réseau, tarification de Bertrand et analyse de sensibilité Monte Carlo.",
                  "Les résultats sont des scénarios synthétiques calibrés sur des ordres de grandeur publics, et non des parts observées, des prévisions ou des estimations causales."
                ]
              },
              documents: [
                {
                  href: "assets/files/projects/telecom/applied-economics/switch-2-console-competition.pdf",
                  label: { es: "Informe final", en: "Final report", fr: "Rapport final" }
                }
              ],
              tags: ["Hotelling", "Nested Logit", "Monte Carlo", "Platform Economics", "Python"]
            }
          ]
        },
        {
          name: "Applied Projects · MODS",
          items: [
            {
              id: "us-protectionism",
              area: "econ",
              level: "standard",
              kind: { es: "Proyecto en equipo · con Iba Demesy", en: "Team project · with Iba Demesy", fr: "Projet en équipe · avec Iba Demesy" },
              title: { es: "Proteccionismo estadounidense: impactos y respuestas globales", en: "U.S. Protectionism: Impacts and Global Responses", fr: "Protectionnisme américain : impacts et réponses mondiales" },
              dateLabel: { es: "Jun. 2025", en: "Jun 2025", fr: "Juin 2025" },
              intro: {
                es: "Revisión histórico-teórica de los efectos sobre empresas y cadenas globales, junto con las respuestas de China, UE, Francia, Canadá, India y Japón.",
                en: "A historical and theoretical review of effects on firms and global value chains, alongside responses from China, the EU, France, Canada, India, and Japan.",
                fr: "Revue historique et théorique des effets sur les entreprises et les chaînes de valeur mondiales, ainsi que des réponses de la Chine, de l'UE, de la France, du Canada, de l'Inde et du Japon."
              },
              note: {
                es: "Análisis documental y comparativo; no es una estimación econométrica o causal.",
                en: "Documentary and comparative analysis; not an econometric or causal estimate.",
                fr: "Analyse documentaire et comparative ; il ne s'agit pas d'une estimation économétrique ou causale."
              },
              documents: [
                {
                  href: "assets/files/projects/us-protectionism-global-responses.pdf",
                  label: { es: "Informe coautor", en: "Co-authored report", fr: "Rapport coécrit" }
                }
              ],
              tags: ["Digital Economics", "Policy Analysis", "Global Value Chains"]
            }
          ]
        },
        {
          name: "Graph Learning",
          items: [
            {
              id: "graph-learning-labs",
              area: "ml",
              level: "standard",
              kind: { es: "Serie de laboratorios guiados", en: "Guided lab series", fr: "Série de TP encadrés" },
              title: { es: "Ranking, difusión, embeddings y redes neuronales sobre grafos", en: "Ranking, Diffusion, Embeddings, and Graph Neural Networks", fr: "Ranking, diffusion, embeddings et réseaux de neurones sur graphes" },
              dateLabel: { es: "Jun. 2025", en: "Jun 2025", fr: "Juin 2025" },
              intro: {
                es: "Recorrido práctico desde PageRank y Louvain hasta difusión de etiquetas, embeddings espectrales y GNN sobre grafos reales y sintéticos.",
                en: "A practical progression from PageRank and Louvain to label diffusion, spectral embeddings, and GNNs on real and synthetic graphs.",
                fr: "Parcours pratique de PageRank et Louvain jusqu'à la diffusion d'étiquettes, aux embeddings spectraux et aux GNN sur des graphes réels et synthétiques."
              },
              stats: [
                {
                  num: "89.88%",
                  label: { es: "Difusión · texto", en: "Diffusion · text", fr: "Diffusion · texte" }
                },
                {
                  num: "82.95%",
                  label: { es: "GNN · WikiVitals", en: "GNN · WikiVitals", fr: "GNN · WikiVitals" }
                }
              ],
              note: {
                es: "Se incluyen únicamente los notebooks ejecutados y sin errores; no se publican como proyectos independientes.",
                en: "Only executed, error-free notebooks inform this summary; the guided labs are not presented as independent projects.",
                fr: "Seuls les notebooks exécutés sans erreur alimentent cette synthèse ; les TP encadrés ne sont pas présentés comme projets indépendants."
              },
              tags: ["PageRank", "Louvain", "Diffusion", "Spectral Embedding", "GNN", "Python"]
            }
          ]
        },
        {
          name: "Optimization for Machine Learning",
          items: [
            {
              id: "mnist-sgd-optimization",
              area: "ml",
              level: "compact",
              kind: { es: "Laboratorio individual", en: "Individual lab", fr: "TP individuel" },
              title: { es: "Descenso de gradiente estocástico sobre MNIST", en: "Stochastic Gradient Descent on MNIST", fr: "Descente de gradient stochastique sur MNIST" },
              dateLabel: { es: "2025", en: "2025", fr: "2025" },
              intro: {
                es: "Implementación y comparación de SGD propio y Keras; la mejor configuración registrada alcanzó 95,39 % de accuracy de prueba.",
                en: "Implementation and comparison of a custom SGD routine and Keras; the best recorded configuration reached 95.39% test accuracy.",
                fr: "Implémentation et comparaison d'un SGD personnalisé et de Keras ; la meilleure configuration enregistrée atteint 95,39 % d'accuracy test."
              },
              tags: ["Python", "SGD", "Keras", "MNIST"]
            }
          ]
        },
        {
          name: "Machine Learning",
          items: [
            {
              id: "svm-pca",
              area: "ml",
              level: "compact",
              kind: { es: "Laboratorio individual", en: "Individual lab", fr: "TP individuel" },
              title: { es: "SVM: kernels, sobreajuste y PCA", en: "SVMs: Kernels, Overfitting, and PCA", fr: "SVM : noyaux, surapprentissage et ACP" },
              dateLabel: { es: "Mar. 2025", en: "Mar 2025", fr: "Mars 2025" },
              intro: {
                es: "Comparación de SVM lineal/RBF, regularización y curvas de aprendizaje; en LFW, PCA mantuvo 93,4 % de accuracy y redujo el ajuste de 307,7 s a 2,48 s.",
                en: "Comparison of linear/RBF SVMs, regularization, and learning curves; on LFW, PCA retained 93.4% accuracy while reducing fit time from 307.7 s to 2.48 s.",
                fr: "Comparaison de SVM linéaires/RBF, régularisation et courbes d'apprentissage ; sur LFW, l'ACP conserve 93,4 % d'accuracy en réduisant l'ajustement de 307,7 s à 2,48 s."
              },
              tags: ["Scikit-learn", "SVM", "PCA"]
            },
            {
              id: "mnist-autoencoders",
              area: "ml",
              level: "compact",
              kind: { es: "Laboratorio individual", en: "Individual lab", fr: "TP individuel" },
              title: { es: "MNIST: clasificador lineal y autoencoders", en: "MNIST: Linear Classifier and Autoencoders", fr: "MNIST : classifieur linéaire et autoencodeurs" },
              dateLabel: { es: "Abr. 2025", en: "Apr 2025", fr: "Avr. 2025" },
              intro: {
                es: "Clasificador softmax en NumPy con 88,42 % de accuracy de prueba, seguido de PCA, autoencoders y denoising autoencoders en Keras.",
                en: "A NumPy softmax classifier with 88.42% test accuracy, followed by PCA, autoencoders, and denoising autoencoders in Keras.",
                fr: "Classifieur softmax en NumPy avec 88,42 % d'accuracy test, suivi d'expériences avec ACP, autoencodeurs et autoencodeurs débruiteurs sous Keras."
              },
              tags: ["NumPy", "Keras", "Autoencoders", "MNIST"]
            }
          ]
        }
      ]
    },
    {
      id: "dauphine-iren",
      institution: "Dauphine–PSL",
      photo: "assets/img/institutions/dauphine-psl.jpg",
      description: {
        es: "Proyectos de economía digital, regulación, plataformas y ciencia de datos realizados en el doble diploma M2 IREN.",
        en: "Digital economics, regulation, platform, and data-science projects completed in the M2 IREN double-degree track.",
        fr: "Projets d'économie numérique, de régulation, de plateformes et de data science réalisés dans le double diplôme M2 IREN."
      },
      courses: [
        {
          name: "Tutorat FL_02 · LLM Social Simulation",
          items: [
            {
              id: "dma-multi-agent-simulation",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto individual · Simulación heurística", en: "Individual project · Heuristic simulation", fr: "Projet individuel · Simulation heuristique" },
              title: { es: "Simulación multiagente del Digital Markets Act", en: "Multi-Agent Simulation of the Digital Markets Act", fr: "Simulation multi-agents du Digital Markets Act" },
              dateLabel: { es: "Mar. 2026", en: "Mar 2026", fr: "Mars 2026" },
              intro: {
                es: "Arquitectura compatible con AG2/AutoGen para explorar deliberación regulatoria con cinco stakeholders, un moderador, cuatro rondas y análisis de sensibilidad Monte Carlo.",
                en: "An AG2/AutoGen-compatible architecture for exploring regulatory deliberation with five stakeholders, one moderator, four rounds, and Monte Carlo sensitivity analysis.",
                fr: "Architecture compatible AG2/AutoGen pour explorer la délibération réglementaire avec cinq parties prenantes, un modérateur, quatre tours et une analyse de sensibilité Monte Carlo."
              },
              stats: [
                {
                  num: "3.62→4.07",
                  label: { es: "Soporte medio", en: "Mean support", fr: "Soutien moyen" }
                },
                {
                  num: "1.05→0.82",
                  label: { es: "Dispersión", en: "Dispersion", fr: "Dispersion" }
                },
                {
                  num: "12",
                  label: { es: "Papers revisados", en: "Papers reviewed", fr: "Articles étudiés" }
                }
              ],
              bullets: {
                es: [
                  "El informe define roles, turnos, scoring y descomposición; la revisión adjunta cubre arquitectura, escala, validación, interpretabilidad y gobernanza.",
                  "Los cambios de actitud son resultados sintéticos del piloto: sirven para estudiar el método, no para inferir efectos reales del DMA."
                ],
                en: [
                  "The report defines roles, turns, scoring, and decomposition; the attached review covers architecture, scale, validation, interpretability, and governance.",
                  "Attitude shifts are synthetic pilot outputs: they inform the method, not real-world DMA effects."
                ],
                fr: [
                  "Le rapport définit rôles, tours, scoring et décomposition ; la revue jointe couvre architecture, passage à l'échelle, validation, interprétabilité et gouvernance.",
                  "Les évolutions d'attitude sont des résultats synthétiques du pilote : elles éclairent la méthode, pas les effets réels du DMA."
                ]
              },
              documents: [
                {
                  href: "assets/files/projects/dauphine/llm-social-simulation/dma-multi-agent-simulation-report.pdf",
                  label: { es: "Informe de simulación", en: "Simulation report", fr: "Rapport de simulation" }
                },
                {
                  href: "assets/files/projects/dauphine/llm-social-simulation/llm-social-simulation-literature-review.pdf",
                  label: { es: "Revisión de literatura", en: "Literature review", fr: "Revue de littérature" }
                }
              ],
              tags: ["Python", "AG2 / AutoGen", "LLM", "Multi-Agent Systems", "Monte Carlo", "DMA"]
            }
          ]
        },
        {
          name: "Advanced Data Science",
          items: [
            {
              id: "loan-default-risk",
              area: "ml",
              level: "featured",
              kind: { es: "Proyecto individual · Diagnóstico reproducible", en: "Individual project · Reproducible diagnosis", fr: "Projet individuel · Diagnostic reproductible" },
              title: { es: "Riesgo de impago: señal, leakage y calibración", en: "Loan Default Risk: Signal, Leakage, and Calibration", fr: "Risque de défaut : signal, fuite de données et calibration" },
              dateLabel: { es: "Ene. 2026", en: "Jan 2026", fr: "Janv. 2026" },
              intro: {
                es: "Evaluación honesta de un problema con señal predictiva moderada, centrada en evitar leakage, calibrar probabilidades y comparar contra la prevalencia base.",
                en: "An honest assessment of a moderate-signal prediction problem, focused on leakage prevention, probability calibration, and comparison against base prevalence.",
                fr: "Évaluation transparente d'un problème à signal prédictif modéré, centrée sur la prévention des fuites, la calibration des probabilités et la comparaison à la prévalence de base."
              },
              stats: [
                {
                  num: "96,376",
                  label: { es: "Filas · train + test", en: "Rows · train + test", fr: "Lignes · train + test" }
                },
                {
                  num: "0.63",
                  label: { es: "ROC-AUC SAFE", en: "SAFE ROC-AUC", fr: "ROC-AUC SAFE" }
                },
                {
                  num: "0.17",
                  label: { es: "PR-AUC", en: "PR-AUC", fr: "PR-AUC" }
                }
              ],
              note: {
                es: "El valor del estudio es diagnosticar las limitaciones de señal; no se presenta como un modelo productivo de alto rendimiento.",
                en: "The study's value is diagnosing signal limitations; it is not presented as a high-performing production model.",
                fr: "L'intérêt de l'étude est le diagnostic des limites du signal ; elle n'est pas présentée comme un modèle de production performant."
              },
              tags: ["Scikit-learn", "CatBoost", "Calibration", "Leakage Control", "ROC / PR"]
            }
          ]
        },
        {
          name: "Information Systems & Organization",
          items: [
            {
              id: "vinted-agentic-ai",
              area: "econ",
              level: "standard",
              kind: { es: "Proyecto en equipo · con Perla Aouad", en: "Team project · with Perla Aouad", fr: "Projet en équipe · avec Perla Aouad" },
              title: { es: "Vinted 2030: IA agéntica, confianza y gobernanza", en: "Vinted 2030: Agentic AI, Trust, and Governance", fr: "Vinted 2030 : IA agentique, confiance et gouvernance" },
              dateLabel: { es: "Ene. 2026", en: "Jan 2026", fr: "Janv. 2026" },
              intro: {
                es: "Diagnóstico de plataforma, matriz 2×2 de escenarios y análisis regulatorio europeo para proponer una apertura controlada a agentes certificados.",
                en: "Platform diagnosis, a 2×2 scenario matrix, and EU regulatory analysis supporting controlled access for certified agents.",
                fr: "Diagnostic de plateforme, matrice de scénarios 2×2 et analyse de la réglementation européenne en faveur d'une ouverture contrôlée aux agents certifiés."
              },
              note: {
                es: "Análisis estratégico cualitativo; no contiene métricas originales de impacto.",
                en: "Qualitative strategy analysis; it contains no original impact metrics.",
                fr: "Analyse stratégique qualitative ; elle ne contient pas de métriques d'impact originales."
              },
              documents: [
                {
                  href: "assets/files/projects/dauphine/information-systems/vinted-agentic-ai-platform-strategy.pdf",
                  label: { es: "Informe coautor", en: "Co-authored report", fr: "Rapport coécrit" }
                }
              ],
              tags: ["Platform Strategy", "Agentic AI", "EU Regulation", "Governance"]
            }
          ]
        },
        {
          name: { es: "Economía política de las instituciones y la regulación", en: "Political Economy of Institutions and Regulation", fr: "Économie politique des institutions et de la régulation" },
          items: [
            {
              id: "telecom-regulation-europe",
              area: "econ",
              level: "standard",
              kind: { es: "Proyecto en equipo · con Perla Aouad", en: "Team project · with Perla Aouad", fr: "Projet en équipe · avec Perla Aouad" },
              title: { es: "Regulación de comunicaciones electrónicas en Europa", en: "Electronic Communications Regulation in Europe", fr: "Régulation des communications électroniques en Europe" },
              dateLabel: { es: "Mar. 2026", en: "Mar 2026", fr: "Mars 2026" },
              intro: {
                es: "Comparación institucional de Alemania, Italia y España basada en reguladores, Comisión Europea y OCDE: organización, inversión, despliegue y competencia.",
                en: "An institutional comparison of Germany, Italy, and Spain using regulators, the European Commission, and OECD sources: organization, investment, deployment, and competition.",
                fr: "Comparaison institutionnelle de l'Allemagne, de l'Italie et de l'Espagne à partir des régulateurs, de la Commission européenne et de l'OCDE : organisation, investissement, déploiement et concurrence."
              },
              note: {
                es: "Los indicadores son descriptivos y provienen de fuentes externas; no son estimaciones propias.",
                en: "Indicators are descriptive and sourced externally; they are not original estimates.",
                fr: "Les indicateurs sont descriptifs et issus de sources externes ; ce ne sont pas des estimations originales."
              },
              documents: [
                {
                  href: "assets/files/projects/dauphine/institutions-regulation/electronic-communications-regulation-europe.pdf",
                  label: { es: "Estudio comparativo", en: "Comparative study", fr: "Étude comparative" }
                }
              ],
              tags: ["Telecom Regulation", "OECD", "Comparative Analysis", "EU"]
            }
          ]
        },
        {
          name: { es: "Sistemas nacionales de innovación · IPE", en: "National Innovation Systems · IPE", fr: "Systèmes nationaux d'innovation · IPE" },
          items: [
            {
              id: "biotech-innovation-systems",
              area: "econ",
              level: "compact",
              kind: { es: "Proyecto en equipo · con Perla Aouad", en: "Team project · with Perla Aouad", fr: "Projet en équipe · avec Perla Aouad" },
              title: { es: "Biotecnología: sistemas de innovación de Dinamarca y Suiza", en: "Biotech Innovation Systems: Denmark and Switzerland", fr: "Biotechnologie : systèmes d'innovation du Danemark et de la Suisse" },
              dateLabel: { es: "Dic. 2025", en: "Dec 2025", fr: "Déc. 2025" },
              intro: {
                es: "Comparación documental con el marco Lundvall–Nelson: modelo danés concentrado y especializado frente a un sistema suizo más diversificado.",
                en: "A documentary comparison using the Lundvall–Nelson framework: a concentrated, specialized Danish model versus a more diversified Swiss system.",
                fr: "Comparaison documentaire selon le cadre Lundvall–Nelson : modèle danois concentré et spécialisé face à un système suisse plus diversifié."
              },
              documents: [
                {
                  href: "assets/files/projects/dauphine/innovation-systems/biotech-innovation-denmark-switzerland.pdf",
                  label: { es: "Informe coautor", en: "Co-authored report", fr: "Rapport coécrit" }
                }
              ],
              tags: ["Innovation Systems", "Biotechnology", "Comparative Analysis"]
            }
          ]
        },
        {
          name: { es: "Econometría", en: "Econometrics", fr: "Économétrie" },
          items: [
            {
              id: "veligo-research-proposal",
              area: "econ",
              level: "compact",
              kind: { es: "Propuesta de investigación · No ejecutada", en: "Research proposal · Not executed", fr: "Proposition de recherche · Non exécutée" },
              title: { es: "Evaluación causal propuesta para el programa Véligo", en: "Proposed Causal Evaluation of the Véligo Programme", fr: "Proposition d'évaluation causale du programme Véligo" },
              dateLabel: { es: "Ene. 2026", en: "Jan 2026", fr: "Janv. 2026" },
              intro: {
                es: "Diseño individual con diferencias-en-diferencias, efectos fijos, event study y placebos. Define datos y estrategia, pero todavía no contiene estimaciones ni resultados.",
                en: "An individual design using difference-in-differences, fixed effects, an event study, and placebos. It defines data and strategy but contains no estimates or results yet.",
                fr: "Protocole individuel avec différences de différences, effets fixes, event study et placebos. Il définit les données et la stratégie, mais ne contient pas encore d'estimations ni de résultats."
              },
              documents: [
                {
                  href: "assets/files/projects/veligo-causal-research-proposal.pdf",
                  label: { es: "Propuesta", en: "Proposal", fr: "Proposition" }
                }
              ],
              tags: ["Difference-in-Differences", "Event Study", "Causal Inference"]
            }
          ]
        }
      ]
    },
    {
      id: "unal",
      institution: "Universidad Nacional de Colombia",
      photo: "assets/img/institutions/unal.jpg?v=2",
      description: {
        es: "Proyectos de pregrado en lenguajes, ingeniería y arquitectura de software, con contribuciones y autorías claramente delimitadas.",
        en: "Undergraduate projects in programming languages, software engineering, and architecture, with contributions and authorship clearly scoped.",
        fr: "Projets de premier cycle en langages, ingénierie et architecture logicielle, avec des contributions et des attributions clairement délimitées."
      },
      courses: [
        {
          name: { es: "Arquitectura de Software", en: "Software Architecture", fr: "Architecture logicielle" },
          items: [
            {
              id: "tiendaun-microservices",
              area: "software",
              level: "featured",
              kind: { es: "Proyecto académico en equipo", en: "Academic team project", fr: "Projet académique en équipe" },
              title: { es: "TiendaUN: comercio electrónico basado en microservicios", en: "TiendaUN: Microservices-Based E-commerce", fr: "TiendaUN : e-commerce fondé sur des microservices" },
              dateLabel: { es: "2023", en: "2023", fr: "2023" },
              intro: {
                es: "Plataforma de comercio electrónico desarrollada en equipo con servicios separados por dominio. Desarrollé el microservicio de autenticación y gestión de usuarios y roles, integrado en una arquitectura con API Gateway GraphQL y despliegue en Google Cloud.",
                en: "Team-built e-commerce platform with domain-oriented services. Developed the authentication and user/role management microservice, integrated into an architecture with a GraphQL API Gateway and deployment on Google Cloud.",
                fr: "Plateforme e-commerce développée en équipe avec des services séparés par domaine. Développement du microservice d'authentification et de gestion des utilisateurs et rôles, intégré dans une architecture avec API Gateway GraphQL et déploiement sur Google Cloud."
              },
              bullets: {
                es: [
                  "API REST de registro, inicio de sesión y gestión de usuarios y roles con TypeScript, Express, MongoDB/Mongoose, bcrypt y JWT.",
                  "Integración del equipo mediante un API Gateway GraphQL para conectar la interfaz web con los servicios de usuarios, catálogo y carrito.",
                  "Arquitectura de despliegue con Docker y Kubernetes en Google Kubernetes Engine: réplicas de servicios y balanceo para el escalado horizontal."
                ],
                en: [
                  "REST APIs for registration, sign-in and user/role management with TypeScript, Express, MongoDB/Mongoose, bcrypt and JWT.",
                  "Team integration through a GraphQL API Gateway connecting the web interface to user, catalogue and cart services.",
                  "Deployment architecture with Docker and Kubernetes on Google Kubernetes Engine: service replicas and load balancing for horizontal scaling."
                ],
                fr: [
                  "API REST d'inscription, de connexion et de gestion des utilisateurs et rôles avec TypeScript, Express, MongoDB/Mongoose, bcrypt et JWT.",
                  "Intégration en équipe via une API Gateway GraphQL reliant l'interface web aux services utilisateurs, catalogue et panier.",
                  "Architecture de déploiement avec Docker et Kubernetes sur Google Kubernetes Engine : réplication des services et équilibrage de charge pour la montée en charge horizontale."
                ]
              },
              links: [
                {
                  href: "https://github.com/orgs/Arquitectura-de-Software-2023i/repositories",
                  label: { es: "Repositorios del equipo", en: "Team repositories", fr: "Dépôts de l'équipe" }
                }
              ],
              tags: ["TypeScript", "Node.js", "Express", "GraphQL", "MongoDB", "JWT", "Microservices", "Docker", "Kubernetes", "GKE", "JMeter"]
            }
          ]
        },
        {
          name: { es: "Lenguajes de Programación", en: "Programming Languages", fr: "Langages de programmation" },
          items: [
            {
              id: "small-basic-python-translator",
              area: "software",
              level: "standard",
              kind: { es: "Prototipo académico en equipo · con Ángel Peñarredonda y Nicol Guerrero", en: "Academic team prototype · with Ángel Peñarredonda and Nicol Guerrero", fr: "Prototype académique en équipe · avec Ángel Peñarredonda et Nicol Guerrero" },
              title: { es: "Traductor de Small Basic a Python", en: "Small Basic-to-Python Translator", fr: "Traducteur de Small Basic vers Python" },
              dateLabel: { es: "May. 2023", en: "May 2023", fr: "Mai 2023" },
              intro: {
                es: "Prototipo que traduce un subconjunto de Small Basic a Python mediante una gramática ANTLR y un recorrido del árbol sintáctico implementado en Java.",
                en: "A prototype that translates a subset of Small Basic into Python through an ANTLR grammar and a Java parse-tree traversal.",
                fr: "Prototype traduisant un sous-ensemble de Small Basic vers Python grâce à une grammaire ANTLR et au parcours de l’arbre syntaxique en Java."
              },
              bullets: {
                es: [
                  "Contribuí al desarrollo de la gramática léxica y sintáctica y de la capa de generación de código.",
                  "El equipo cubrió asignaciones, expresiones, condicionales, bucles, subrutinas, arreglos y operaciones seleccionadas de TextWindow y Stack."
                ],
                en: ["Contributed to the lexical and syntactic grammar and to the code-generation layer.", "The team covered assignments, expressions, conditionals, loops, subroutines, arrays, and selected TextWindow and Stack operations."],
                fr: [
                  "Contribution à la grammaire lexicale et syntaxique ainsi qu’à la couche de génération de code.",
                  "L’équipe a couvert les affectations, expressions, conditions, boucles, sous-routines, tableaux et certaines opérations TextWindow et Stack."
                ]
              },
              note: {
                es: "Prototipo de curso con cobertura parcial: requiere JDK y ANTLR, no incluye pruebas automatizadas ni un build reproducible y no se presenta como listo para producción.",
                en: "Course prototype with partial coverage: it requires the JDK and ANTLR, has no automated test suite or reproducible build, and is not presented as production-ready.",
                fr: "Prototype de cours à couverture partielle : il nécessite le JDK et ANTLR, ne dispose ni de tests automatisés ni d’un build reproductible, et n’est pas présenté comme prêt pour la production."
              },
              tags: ["Java", "ANTLR 4", "Parsing", "Compilers", "Python"]
            }
          ]
        },
        {
          name: { es: "Ingeniería de Software II", en: "Software Engineering II", fr: "Génie logiciel II" },
          items: [
            {
              id: "payphone-supermarket-platform",
              area: "software",
              level: "standard",
              kind: { es: "Prototipo académico · equipo de 4", en: "Academic prototype · team of 4", fr: "Prototype académique · équipe de 4" },
              title: { es: "PayPhone: comparación y compra en supermercados", en: "PayPhone: Supermarket Comparison and Shopping", fr: "PayPhone : comparaison et achat en supermarché" },
              dateLabel: { es: "2022-II", en: "2022-II", fr: "2022-II" },
              intro: {
                es: "Aplicación web full-stack para explorar productos por supermercado, administrar cuentas y ventas y completar un flujo de compra.",
                en: "A full-stack web application for exploring products by supermarket, managing accounts and sales, and completing a purchase flow.",
                fr: "Application web full-stack permettant d’explorer les produits par supermarché, de gérer les comptes et les ventes et de finaliser un parcours d’achat."
              },
              bullets: {
                es: [
                  "Contribuí a autenticación y registro, vistas administrativas, navegación, selección de supermercado, ventas e integración del flujo de PayPal.",
                  "El equipo conectó un frontend React con una API Node/Express y persistencia MySQL/Sequelize; también integró Google OAuth y correo transaccional."
                ],
                en: [
                  "Contributed to authentication and registration, admin views, navigation, supermarket selection, sales, and the PayPal flow.",
                  "The team connected a React frontend to a Node/Express API and MySQL/Sequelize persistence, with Google OAuth and transactional email integrations."
                ],
                fr: [
                  "Contribution à l’authentification et l’inscription, aux vues d’administration, à la navigation, au choix du supermarché, aux ventes et au parcours PayPal.",
                  "L’équipe a relié un frontend React à une API Node/Express et à MySQL/Sequelize, avec Google OAuth et l’envoi d’e-mails transactionnels."
                ]
              },
              note: {
                es: "Trabajo con Nicol Guerrero, Diego Rubiano y Maicol Peña. No se enlaza el código porque el prototipo conserva configuración sensible y no se presenta como listo para producción.",
                en: "Built with Nicol Guerrero, Diego Rubiano, and Maicol Peña. The code is not linked because the prototype retains sensitive configuration and is not presented as production-ready.",
                fr: "Réalisé avec Nicol Guerrero, Diego Rubiano et Maicol Peña. Le code n’est pas lié, car le prototype conserve une configuration sensible et n’est pas présenté comme prêt pour la production."
              },
              tags: ["React", "Node.js", "Express", "MySQL", "Sequelize", "JWT", "PayPal"]
            }
          ]
        },
        {
          name: { es: "Ingeniería de Software I", en: "Software Engineering I", fr: "Génie logiciel I" },
          items: [
            {
              id: "home-health-care-requirements",
              area: "software",
              level: "compact",
              kind: { es: "Proyecto Scrum en equipo · contribución en requisitos", en: "Team Scrum project · requirements contribution", fr: "Projet Scrum en équipe · contribution aux exigences" },
              title: { es: "Home Health Care: agenda de atención médica", en: "Home Health Care: Medical Appointment Scheduling", fr: "Home Health Care : gestion des rendez-vous médicaux" },
              dateLabel: { es: "2021-II · Feb. 2022", en: "2021-II · Feb 2022", fr: "2021-II · Févr. 2022" },
              intro: {
                es: "Proyecto de gestión clínica desarrollado por un equipo de cinco personas. Mi aporte verificable se concentró en requisitos y casos de uso del módulo de agendas médicas.",
                en: "A clinical-management project developed by a five-person team. My verifiable contribution focused on requirements and use cases for the medical scheduling module.",
                fr: "Projet de gestion clinique réalisé par une équipe de cinq personnes. Ma contribution vérifiable porte sur les exigences et cas d’usage du module de planification médicale."
              },
              bullets: {
                es: [
                  "Participé en la definición del alcance funcional de creación, cancelación y reprogramación de citas dentro del proceso Scrum.",
                  "El sistema del equipo incluyó roles, historias clínicas y paneles con Spring Boot, Thymeleaf, JPA y PostgreSQL."
                ],
                en: [
                  "Participated in defining the functional scope for creating, canceling, and rescheduling appointments within the Scrum process.",
                  "The team system included roles, clinical records, and dashboards built with Spring Boot, Thymeleaf, JPA, and PostgreSQL."
                ],
                fr: [
                  "Participation à la définition du périmètre fonctionnel de création, annulation et reprogrammation des rendez-vous dans le processus Scrum.",
                  "Le système de l’équipe comprenait rôles, dossiers médicaux et tableaux de bord avec Spring Boot, Thymeleaf, JPA et PostgreSQL."
                ]
              },
              note: {
                es: "Trabajo con Brayan Aponte, Daniel Echeverri, Juan Sánchez y Maicol Peña. La implementación full-stack se acredita al equipo, no como desarrollo individual.",
                en: "Built with Brayan Aponte, Daniel Echeverri, Juan Sánchez, and Maicol Peña. Full-stack implementation is credited to the team, not claimed as individual development.",
                fr: "Réalisé avec Brayan Aponte, Daniel Echeverri, Juan Sánchez et Maicol Peña. L’implémentation full-stack est attribuée à l’équipe, pas revendiquée comme développement individuel."
              },
              tags: ["Requirements", "Scrum", "UML", "Spring Boot", "PostgreSQL"]
            }
          ]
        }
      ]
    }
  ],

  skills: [
    {
      icon: "code",
      name: { es: "Lenguajes de programación", en: "Programming Languages", fr: "Langages de programmation" },
      items: ["Python", "TypeScript", "JavaScript", "SQL", "Go", "Bash", "Java", "C"],
      familiar: ["Scala", "C#", "C++", "Rust", "R"]
    },
    {
      icon: "server",
      name: { es: "Backend, web y APIs", en: "Backend, Web & APIs", fr: "Backend, web et API" },
      items: ["Django", "FastAPI", "Flask", "Node.js", "Express", "Spring Boot", "React", "Tailwind CSS", "REST", "OpenAPI", "GraphQL", "gRPC", "SOAP", "API Gateway", "OIDC / SSO", "OAuth 2.0 / PKCE", "Authentik", "JWT", "LDAP", "HTTP/HTTPS"]
    },
    {
      icon: "layers",
      name: { es: "Ingeniería de datos", en: "Data Engineering", fr: "Data engineering" },
      items: ["Databricks Lakehouse", "Delta Lake", "Lakeflow", "Databricks Workflows", "PySpark", "Apache Kafka", "RabbitMQ", "ETL", "Medallion Architecture", "Pandas", "NumPy"],
      familiar: ["Spark Streaming", "Hue"]
    },
    {
      icon: "brain",
      name: { es: "IA y machine learning", en: "AI & Machine Learning", fr: "IA et machine learning" },
      items: ["RAG", "AI Agents", "Model Context Protocol (MCP)", "Claude", "Claude Code", "Azure OpenAI Service", "Azure AI Search", "Ollama", "ChromaDB", "RAG Evaluation", "Hybrid Retrieval", "PyTorch", "Hugging Face", "CUDA", "Scikit-learn"],
      familiar: ["Qdrant", "TensorFlow"]
    },
    {
      icon: "database",
      name: { es: "Bases de datos", en: "Databases", fr: "Bases de données" },
      items: ["PostgreSQL", "MySQL", "Oracle DB", "MongoDB", "SQLite", "Azure Cosmos DB"]
    },
    {
      icon: "cloud",
      name: { es: "Nube y plataformas", en: "Cloud & Platforms", fr: "Cloud et plateformes" },
      items: ["Microsoft Azure", "Google Cloud", "AWS", "Databricks", "Azure AI", "AWS S3", "Blob Storage", "Cloud Run", "Cloud Storage", "Google Kubernetes Engine"]
    },
    {
      icon: "wrench",
      name: { es: "DevOps y herramientas", en: "DevOps & Tools", fr: "DevOps et outils" },
      items: ["Docker", "Docker Compose", "Kubernetes", "CI/CD", "GitHub Actions", "Git", "Linux", "systemd", "Uptime Kuma", "Playwright", "pytest", "Apache Tika", "JMeter"],
      familiar: ["Virtualization", "Selenium", "Fuzzing"]
    },
    {
      icon: "chart",
      name: { es: "BI y visualización", en: "BI & Visualization", fr: "BI et visualisation" },
      items: ["Power BI", "Tableau"],
      familiar: ["Azure Synapse Analytics"]
    },
    {
      icon: "users",
      name: { es: "Prácticas de ingeniería", en: "Engineering Practices", fr: "Pratiques d'ingénierie" },
      items: ["Software Architecture", "Architecture Decision Records (ADR)", "Platform Engineering", "AI Governance", "Microservices", "Distributed Systems", "Design Patterns", "Automated Testing", "Observability", "Disaster Recovery", "Scalability", "Technical Documentation", "Scrum", "Jira"]
    },
    {
      icon: "box",
      name: { es: "Ingeniería de la construcción y BIM", en: "Building engineering & BIM", fr: "Ingénierie du bâtiment et BIM" },
      items: ["BIM", "IFC", "IfcOpenShell", "Revit", "DWG / DXF", "RE2020", "xeokit", "python-docx", "openpyxl", "PyMuPDF"]
    }
  ],

  certifications: {
    linkedinUrl: "https://www.linkedin.com/in/manueldmaya/",
    groups: [
      {
        issuer: "Databricks",
        icon: "database",
        items: [
          { title: "Databricks Certified Generative AI Engineer Associate", image: "assets/img/certifications/23f548a6-b452-408d-8073-2356ef1a4813.png", date: { y: 2026, m: 10, d: 18 }, expires: { y: 2028, m: 10, d: 18 }, id: "23f548a6-b452-408d-8073-2356ef1a4813", url: "https://credentials.databricks.com/23f548a6-b452-408d-8073-2356ef1a4813", skills: ["Generative AI", "RAG Applications"], more: 4, type: "certification" },
          { title: "Building Agentic Applications on Databricks", image: "assets/img/certifications/6b065df3-75c2-476d-a4b3-d87bffc5fd24.png", date: { y: 2026, m: 10, d: 13 }, id: "6b065df3-75c2-476d-a4b3-d87bffc5fd24", url: "https://credentials.databricks.com/6b065df3-75c2-476d-a4b3-d87bffc5fd24", skills: ["AI Agents", "Model Context Protocol (MCP)"], more: 3, type: "knowledge" },
          { title: "Deploying and Monitoring Agent Applications on Databricks", image: "assets/img/certifications/8dc82bba-b0b5-46d1-b820-eb9b79f60eaa.png", date: { y: 2026, m: 10, d: 13 }, id: "8dc82bba-b0b5-46d1-b820-eb9b79f60eaa", url: "https://credentials.databricks.com/8dc82bba-b0b5-46d1-b820-eb9b79f60eaa", skills: ["Agent Deployment", "MLflow Tracing"], more: 3, type: "knowledge" },
          { title: "Agent Evaluation on Databricks", image: "assets/img/certifications/a03f49ce-4640-4687-80e2-a9b936b50a02.png", date: { y: 2026, m: 10, d: 13 }, id: "a03f49ce-4640-4687-80e2-a9b936b50a02", url: "https://credentials.databricks.com/a03f49ce-4640-4687-80e2-a9b936b50a02", skills: ["Agent Evaluation", "LLM Judges"], more: 2, type: "knowledge" },
          { title: "Building RAG Agents with Agent Bricks", image: "assets/img/certifications/317d7555-8035-4071-83a7-d8daf30807b0.png", date: { y: 2026, m: 10, d: 6 }, id: "317d7555-8035-4071-83a7-d8daf30807b0", url: "https://credentials.databricks.com/317d7555-8035-4071-83a7-d8daf30807b0", skills: ["Agent Bricks", "Vector Search"], more: 2, type: "knowledge" },
          { title: "SQL Programming and Procedural Logic", image: "assets/img/certifications/114655b7-9efe-4409-af7e-087469b34727.png", date: { y: 2026, m: 7, d: 3 }, id: "114655b7-9efe-4409-af7e-087469b34727", url: "https://credentials.databricks.com/114655b7-9efe-4409-af7e-087469b34727#acc.6xX8T4uG", skills: ["SQL", "Procedural Logic"], more: 3, type: "knowledge" },
          { title: "Data Modeling Strategies", image: "assets/img/certifications/9b2ce181-f0c0-4cf0-ac5f-451a8e49c4a3.png", date: { y: 2026, m: 7, d: 3 }, id: "9b2ce181-f0c0-4cf0-ac5f-451a8e49c4a3", url: "https://credentials.databricks.com/9b2ce181-f0c0-4cf0-ac5f-451a8e49c4a3#acc.1bSHqWf7", skills: ["Data Modeling", "Databricks Lakehouse"], more: 3, type: "knowledge" },
          { title: "SQL Analytics on Databricks", image: "assets/img/certifications/354cc497-d8d8-4b93-969a-9d5844f6d3d6.png", date: { y: 2026, m: 6, d: 30 }, id: "354cc497-d8d8-4b93-969a-9d5844f6d3d6", url: "https://credentials.databricks.com/354cc497-d8d8-4b93-969a-9d5844f6d3d6#acc.3ZDBMp4i", skills: ["Data Analytics", "SQL"], more: 2, type: "knowledge" },
          { title: "AI/BI for Data Analysts", image: "assets/img/certifications/0bc96eac-b205-4fc9-9708-a46feb37d0e8.png", date: { y: 2026, m: 6, d: 22 }, id: "0bc96eac-b205-4fc9-9708-a46feb37d0e8", url: "https://credentials.databricks.com/0bc96eac-b205-4fc9-9708-a46feb37d0e8#acc.1BaIqtSN", skills: ["Data Analysis", "Dashboards"], more: 3, type: "knowledge" },
          { title: "Advanced Techniques with Spark Declarative Pipeline", image: "assets/img/certifications/2dc6c100-66ba-4c32-8336-ef714a39aeee.png", date: { y: 2026, m: 5, d: 28 }, id: "2dc6c100-66ba-4c32-8336-ef714a39aeee", url: "https://credentials.databricks.com/2dc6c100-66ba-4c32-8336-ef714a39aeee#acc.UZDW0eLS", skills: ["Data Ingestion", "Change Data Capture"], more: 3, type: "knowledge" },
          { title: "DevOps Essentials for Data Engineering", image: "assets/img/certifications/85084cc6-3680-41d9-ae9b-8816537b438e.png", date: { y: 2026, m: 5, d: 25 }, id: "85084cc6-3680-41d9-ae9b-8816537b438e", url: "https://credentials.databricks.com/85084cc6-3680-41d9-ae9b-8816537b438e#acc.hN2ygt6I", skills: ["Code Quality", "Version Control"], more: 3, type: "knowledge" },
          { title: "Build Data Pipelines with Lakeflow Spark Declarative Pipelines", image: "assets/img/certifications/073feb06-c9a6-47a6-80b1-4d0a9e091225.png", date: { y: 2026, m: 5, d: 20 }, id: "073feb06-c9a6-47a6-80b1-4d0a9e091225", url: "https://credentials.databricks.com/073feb06-c9a6-47a6-80b1-4d0a9e091225#acc.8YsUEZh3", skills: ["Data Pipeline Development", "Incremental Processing"], more: 3, type: "knowledge" },
          { title: "Deploy Workloads with Lakeflow Jobs", image: "assets/img/certifications/1725cc92-c4d4-4979-8cf5-18db72f3d579.png", date: { y: 2026, m: 5, d: 12 }, id: "1725cc92-c4d4-4979-8cf5-18db72f3d579", url: "https://credentials.databricks.com/1725cc92-c4d4-4979-8cf5-18db72f3d579#acc.Sn1JxDBZ", skills: ["Data Workflow Orchestration", "Directed Acyclic Graphs (DAGs)"], more: 3, type: "knowledge" },
          { title: "Data Ingestion with Lakeflow Connect", image: "assets/img/certifications/15f63aa7-68df-4357-a75b-7f5f3110522a.png", date: { y: 2026, m: 4, d: 23 }, id: "15f63aa7-68df-4357-a75b-7f5f3110522a", url: "https://credentials.databricks.com/15f63aa7-68df-4357-a75b-7f5f3110522a#acc.HnzS7hyi", skills: ["Data Ingestion", "Batch Processing"], more: 3, type: "knowledge" },
          { title: "Databricks Fundamentals", image: "assets/img/certifications/a771c437-6f8c-4f1e-aaba-0e619149f339.png", date: { y: 2026, m: 4, d: 22 }, id: "a771c437-6f8c-4f1e-aaba-0e619149f339", url: "https://credentials.databricks.com/a771c437-6f8c-4f1e-aaba-0e619149f339#acc.P3Q1bIMv", skills: ["Databricks Products", "Data Intelligence Platform"], more: 1, type: "knowledge" }
        ]
      },
      {
        issuer: "Google Cloud Skills Boost",
        icon: "cloud",
        items: [
          { title: "Deploy Multi-Agent Architectures", image: "assets/img/certifications/daef43b2-a398-4cbb-a286-42c7536c7e5a.png", date: { y: 2026, m: 6, d: 1 }, id: "daef43b2-a398-4cbb-a286-42c7536c7e5a", url: "https://www.credly.com/badges/daef43b2-a398-4cbb-a286-42c7536c7e5a/public_url", skills: ["AI Agents", "Authentication Protocols"], more: 2, type: "micro" },
          { title: "Build a Data Mesh with Dataplex", image: "assets/img/certifications/2be5d2be-1584-49ba-a831-72ddb22ef5c8.png", date: { y: 2026, m: 6, d: 1 }, id: "2be5d2be-1584-49ba-a831-72ddb22ef5c8", url: "https://www.credly.com/badges/2be5d2be-1584-49ba-a831-72ddb22ef5c8/public_url", skills: ["Data Governance", "Data Security"], more: 2, type: "micro" },
          { title: "Build Infrastructure with Terraform on Google Cloud", image: "assets/img/certifications/2f7449ce-a5a4-481f-9b68-b1b69b432314.png", date: { y: 2026, m: 5, d: 29 }, id: "2f7449ce-a5a4-481f-9b68-b1b69b432314", url: "https://www.credly.com/badges/2f7449ce-a5a4-481f-9b68-b1b69b432314/public_url", skills: ["Google Cloud Platform (GCP)", "Infrastructure as Code (IaC)"], more: 1, type: "micro" },
          { title: "Build a Data Warehouse with BigQuery", image: "assets/img/certifications/23c64912-0e53-4e1c-a10e-0acacf2b245b.png", date: { y: 2026, m: 5, d: 29 }, id: "23c64912-0e53-4e1c-a10e-0acacf2b245b", url: "https://www.credly.com/badges/23c64912-0e53-4e1c-a10e-0acacf2b245b/public_url", skills: ["Data Ingestion", "Google BigQuery"], more: 2, type: "micro" }
        ]
      },
      {
        issuer: "Amazon Web Services",
        icon: "layers",
        items: [
          { title: "AWS Knowledge: Events and Workflows", image: "assets/img/certifications/2164b5fb-3039-4144-b774-44e15b46616d.png", date: { y: 2026, m: 6, d: 2 }, id: "2164b5fb-3039-4144-b774-44e15b46616d", url: "https://www.credly.com/badges/2164b5fb-3039-4144-b774-44e15b46616d/public_url", skills: ["Amazon Web Services (AWS)", "Amazon Simple Notification Service (SNS)"], more: 5, type: "knowledge" },
          { title: "AWS Data Streaming Demonstrated", image: "assets/img/certifications/aaee56f9-279f-4536-bf48-f86186a41f00.png", date: { y: 2026, m: 8 }, expires: { y: 2027, m: 8 }, id: "aaee56f9-279f-4536-bf48-f86186a41f00", url: "https://www.credly.com/badges/aaee56f9-279f-4536-bf48-f86186a41f00/public_url", skills: ["Data Streaming", "Data Analytics"], more: 5, type: "micro" },
          { title: "AWS Application Networking Demonstrated", image: "assets/img/certifications/7de83ced-bc4d-4d0a-9914-9a5c1d5d2619.png", date: { y: 2026, m: 8 }, expires: { y: 2027, m: 8 }, id: "7de83ced-bc4d-4d0a-9914-9a5c1d5d2619", url: "https://www.credly.com/badges/7de83ced-bc4d-4d0a-9914-9a5c1d5d2619/public_url", skills: ["Application Deployment", "Application Planning"], more: 8, type: "micro" },
          { title: "AWS Data Lakehouse Demonstrated", image: "assets/img/certifications/9714fc7c-2b08-47fa-b6f6-01a1240f5526.png", date: { y: 2026, m: 8 }, expires: { y: 2027, m: 8 }, id: "9714fc7c-2b08-47fa-b6f6-01a1240f5526", url: "https://www.credly.com/badges/9714fc7c-2b08-47fa-b6f6-01a1240f5526/public_url", skills: ["Amazon Web Services (AWS)", "Business Simulation"], more: 4, type: "micro" },
          { title: "AWS Serverless Demonstrated", image: "assets/img/certifications/0ff238fc-3873-49c0-8f63-84d0fc849289.png", date: { y: 2026, m: 6, d: 2 }, expires: { y: 2027, m: 6, d: 2 }, id: "0ff238fc-3873-49c0-8f63-84d0fc849289", url: "https://www.credly.com/badges/0ff238fc-3873-49c0-8f63-84d0fc849289/public_url", skills: ["Serverless Architecture", "Amazon Web Services (AWS)"], more: 10, type: "micro" }
        ]
      },
      {
        issuer: "Microsoft",
        icon: "wrench",
        items: [
          { title: "Microsoft Certified: Azure Databricks Data Engineer Associate", image: "assets/img/certifications/7876D68B7A1A1662-associate.png", date: { y: 2026, m: 8, d: 8 }, expires: { y: 2027, m: 8, d: 9 }, id: "7876D68B7A1A1662", number: "V999C6-2F54E2", url: "https://learn.microsoft.com/api/credentials/share/en-us/ManuelDavidMayaRosero-0838/7876D68B7A1A1662?sharingId=FCD4C3BA1908034B", skills: ["Azure Databricks", "Data Engineering"], more: 0, type: "certification" },
          { title: "Implement a Real-Time Intelligence solution with Microsoft Fabric", image: "assets/img/certifications/2BA2378B50BBFAD6-enhanced.png", date: { y: 2026, m: 6 }, id: "2BA2378B50BBFAD6", url: "https://learn.microsoft.com/api/credentials/share/en-us/ManuelDavidMayaRosero-0838/2BA2378B50BBFAD6?sharingId=FCD4C3BA1908034B", skills: ["Microsoft Fabric", "Data Streaming"], more: 3, type: "applied" }
        ]
      },
      {
        issuer: "Cognitive Class",
        icon: "code",
        items: [
          { title: "Data Visualization with Python", image: "assets/img/certifications/53f53dae04674ad4ac3e741edc44d0d7.png", date: { y: 2022, m: 9, d: 4 }, id: "53f53dae04674ad4ac3e741edc44d0d7", url: "https://courses.cognitiveclass.ai/certificates/53f53dae04674ad4ac3e741edc44d0d7", skills: ["Python", "Data Visualization"], more: 0, type: "knowledge" },
          { title: "Data Analysis with Python", image: "assets/img/certifications/35f212d48511469e956f4140b937e380.png", date: { y: 2022, m: 9 }, id: "35f212d48511469e956f4140b937e380", url: "https://courses.cognitiveclass.ai/certificates/35f212d48511469e956f4140b937e380", skills: ["Python", "Data Analysis"], more: 0, type: "knowledge" },
          { title: "Python for Data Science", image: "assets/img/certifications/ee33a8cf64f54cae8db02705747e0b0b.png", date: { y: 2022, m: 9 }, id: "ee33a8cf64f54cae8db02705747e0b0b", url: "https://courses.cognitiveclass.ai/certificates/ee33a8cf64f54cae8db02705747e0b0b", skills: ["Python", "Data Science"], more: 0, type: "knowledge" }
        ]
      }
    ]
  },

  languages: [
    { name: { es: "Español", en: "Spanish", fr: "Espagnol" }, level: { es: "Nativo", en: "Native", fr: "Natif" }, fill: 5 },
    { name: { es: "Inglés", en: "English", fr: "Anglais" }, level: { es: "C1", en: "C1", fr: "C1" }, fill: 4 },
    { name: { es: "Francés", en: "French", fr: "Français" }, level: { es: "C1", en: "C1", fr: "C1" }, fill: 4 }
  ]
};
