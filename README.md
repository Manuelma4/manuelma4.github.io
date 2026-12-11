# Manuel David Maya Rosero

### AI Software Engineer · Data Engineering, Backend, AI

[Portafolio](https://manuelma4.github.io/) · [LinkedIn](https://www.linkedin.com/in/manueldmaya/) · [GitHub](https://github.com/Manuelma4) · [CV in English](assets/files/CV_ManuelDavid_MAYAROSERO_Engineering.pdf) · [CV en français](assets/files/CV_Manuel_David_MAYAROSERO_FR.pdf) · [Email](mailto:manueldmaya@gmail.com)

## Español

Soy un ingeniero de software colombiano radicado en París. Construyo software de punta a punta: servicios backend y plataformas internas, los pipelines de datos que los alimentan y funciones de IA cuando de verdad aportan.

Estudié Ingeniería de Sistemas y Computación en la Universidad Nacional de Colombia para construir una base sólida en infraestructura, desarrollo web, bases de datos y trabajo en equipos ágiles. Allí también tuve mis primeros acercamientos a la ciencia de datos y al procesamiento del lenguaje natural.

Después profundicé en Data Science y MODS Markets, Organizations, Data, Strategies  en Télécom Paris. Elegí además el doble diploma M2 IREN en Université Paris Dauphine–PSL para complementar mi perfil técnico con economía digital, industrias de red, competencia, regulación y estrategia.

Desde septiembre de 2026 soy AI Software Architect en MODUO Ingénierie, donde me ocupo de la arquitectura de las aplicaciones internas y de la plataforma de datos e IA: monolitos modulares y microservicios según el caso, contratos GraphQL y REST, escalado de bases de datos, CI/CD, copias de seguridad y observabilidad, con las decisiones registradas en ADR. También gobierno el uso de la IA: administro la organización Claude de MODUO, los conectores MCP del equipo y nuestros propios servidores MCP, y dirijo los agentes de IA de desarrollo para que la información de la empresa siga siendo privada y segura. Llegué a la empresa como AI Data Engineer Intern: hice evolucionar el portal interno de gestión de proyectos (Django, PostgreSQL), diseñé un servicio central de identidad OIDC que hoy da acceso a doce aplicaciones internas y construí pipelines de datos BIM y asistentes RAG.

## English

I am a Colombian software engineer based in Paris. I build software end to end: backend services and internal platforms, the data pipelines that feed them, and AI features where they genuinely help.

I studied Systems and Computer Engineering at Universidad Nacional de Colombia, building strong foundations in infrastructure, web development, databases, and agile teamwork, while gaining my first experience in data science and natural language processing.

I then specialized in Data Science and MODS Markets, Organizations, Data, Strategies  at Télécom Paris. I also pursued the M2 IREN double degree at Université Paris Dauphine–PSL to complement my technical background with digital economics, network industries, competition, regulation, and strategy.

Since September 2026 I am the AI Software Architect at MODUO Ingénierie, where I own the architecture of the internal applications and of the data and AI platform: modular monoliths and microservices as each case requires, GraphQL and REST contracts, database scaling, CI/CD, backups and observability, with the decisions recorded in ADRs. I also govern how AI is used: I administer MODUO's Claude organisation, the team's MCP connectors and our own MCP servers, and I direct the AI coding agents so that company information stays private and secure. I joined the company as an AI Data Engineer Intern: I evolved the internal project-management portal (Django, PostgreSQL), designed a central OIDC identity service that now serves twelve internal applications, and built BIM data pipelines and RAG assistants.

## Français

Je suis un ingénieur logiciel colombien basé à Paris. Je construis du logiciel de bout en bout : services backend et plateformes internes, pipelines de données qui les alimentent, et fonctionnalités d'IA là où elles sont vraiment utiles.

J'ai étudié ingénierie informatique à l'Universidad Nacional de Colombia, où j'ai acquis de solides bases en infrastructure, développement web, bases de données et travail en équipe agile, ainsi que mes premières expériences en data science et en traitement automatique du langage naturel.

J'ai ensuite approfondi la Data Science et MODS Markets, Organizations, Data, Strategies à Télécom Paris. J'ai également choisi le double diplôme M2 IREN à l'Université Paris Dauphine–PSL afin de compléter mon profil technique par une compréhension de l'économie numérique, des industries de réseau, de la concurrence, de la régulation et de la stratégie.

Depuis septembre 2026, je suis AI Software Architect chez MODUO Ingénierie, où je suis responsable de l'architecture des applications internes et de la plateforme data et IA : monolithes modulaires et microservices selon les cas, contrats GraphQL et REST, montée en charge des bases de données, CI/CD, sauvegardes et observabilité, avec des décisions consignées dans des ADR. Je gouverne aussi l'usage de l'IA : j'administre l'organisation Claude de MODUO, les connecteurs MCP de l'équipe et nos propres serveurs MCP, et je dirige les agents d'IA de développement afin que l'information de l'entreprise reste privée et sécurisée. J'ai rejoint l'entreprise comme stagiaire ingénieur Data & IA : j'ai fait évoluer le portail interne de gestion de projets (Django, PostgreSQL), conçu un service d'identité OIDC central qui sert aujourd'hui douze applications internes et construit des pipelines de données BIM et des assistants RAG.

## How this site is built

The site is a static page with no build step: HTML, CSS and plain JavaScript, served as they are by GitHub Pages. On top of the CV it behaves like a small desktop: the profile is a window, and a dock opens a terminal, a file explorer, two games and the settings.

| Where | What |
| --- | --- |
| `index.html` | The page. `<main>` is generated from the content, so the whole CV is readable without JavaScript. |
| `assets/js/content.js` | Every text of the site, in Spanish, English and French. |
| `assets/js/app.js` | Renders the sections, the language and theme switches, the diagrams and the command palette. |
| `assets/js/desktop.js` | The windows: drag, resize, snap to the edges, full screen, keyboard shortcuts, the right-click menu, the wallpapers and the stickers. |
| `assets/js/shell.js` | The terminal: the site as a file tree, read with `ls`, `cd`, `cat`, `grep`, `open` and `man`. It only reads; nothing is executed. |
| `assets/js/apps.js` | Files, settings and the certificate viewer. Loaded the first time one of them is opened. |
| `assets/js/bs48.js`, `pipeline.js` | The two games, each in its own window. |
| `assets/js/globe.js` | The Earth of the sky wallpaper, turned by hand. Loaded only with that wallpaper; it draws nothing while it is still. |
| `tools/prerender.js` | Writes the rendered content into `index.html`. Run it after editing `content.js`. |
| `tools/check.js` | Checks local links, icons and the weight of the page. |
| `tests/` | End-to-end and accessibility tests (Playwright and axe). |

Some choices behind it:

- **Readable first.** The first card is in the HTML in the three languages and is painted before any script arrives. Without JavaScript the page is still the full CV.
- **Light.** A first visit downloads about 230 KB of page, style and scripts (compressed, December 2026), and `tools/check.js` fails a pull request that goes over the budget. The heavier parts are fetched only when they are used.
- **Private.** The site has no server, no analytics and no cookies. What it remembers (theme, language, wallpaper, where the windows and stickers are, game scores) is kept in the visitor's own browser and never sent anywhere.
- **Accessible.** Every window can be used with the keyboard, reduced motion is respected, and axe checks the page and each window in both themes.

To run it locally:

```sh
npm ci
npm run serve        # http://localhost:4173
npm run check        # links, icons and page weight
npx playwright install chromium
npm test             # end-to-end and accessibility tests
```

Every pull request runs the same checks.

## Contact

- Email: [manueldmaya@gmail.com](mailto:manueldmaya@gmail.com)
- LinkedIn: [linkedin.com/in/manueldmaya](https://www.linkedin.com/in/manueldmaya/)
- Portfolio: [manuelma4.github.io](https://manuelma4.github.io/)
