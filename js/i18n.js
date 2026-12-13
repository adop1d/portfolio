const SITE = {
  url: 'https://pchportfolio.netlify.app/',
  ogImage: 'https://pchportfolio.netlify.app/assets/images/og-cover.svg',
};

const I18N = {
  defaultLang: 'en',
  currentLang: 'en',
  storageKey: 'portfolio-lang',

  strings: {
    es: {
      'meta.title': 'Kelvin Puche - Desarrollador de Software',
      'meta.description': 'Portfolio de Kelvin Puche, desarrollador. GCP, Spring Boot, Vert.x, Temporal.io, React.js, Kubernetes, SQL, y más.',
      'nav.home': 'inicio',
      'nav.certificates': 'certificados',
      'nav.certificatesShort': 'certif.',
      'nav.projects': 'proyectos',
      'nav.projectsShort': 'proyectos',
      'nav.skills': 'habilidades',
      'nav.skillsShort': 'stack',
      'nav.contact': 'contacto',
      'hero.availability': 'disponible',
      'hero.role': 'desarrollador de software',
      'hero.cta.projects': 'Ver proyectos',
      'hero.cta.contact': 'Contacto',
      'hero.masthead.issue': 'VOL. 01 · 2026',
      'hero.masthead.tag': 'KELVIN PUCHE · DEV',
      'hero.features': 'Stack',
      'hero.featuresText': 'quarkus/vert.x · springboot · react.js · docker · k8s · temporal.io · vercel · supabase · postgresql',
      'hero.spec.status': 'estado',
      'hero.description': 'Perfil',
      'hero.aboutHeading': '— Acerca de Kelvin Puche —',
      'hero.aboutText': 'Desarrollador de Software. Construyo APIs durables, microservicios y SPAs con, Spring Boot, Vert.x, Temporal.io, React, SQL y cloud.',
      'about.title': 'Certificación',
      'about.subtitle': 'Formación destacada',
      'about.moreCerts': 'También tengo certificados en Cisco Python Essentials I + II y más.',
      'about.viewAll': 'Ver todas',
      'cert.oracle.title': 'OCI AI Foundations',
      'cert.oracle.summary': 'Fundamentos de IA moderna (ML, DL, LLMs) y herramientas OCI.',
      'cert.kubernetes.title': 'Kubernetes',
      'cert.kubernetes.summary': 'Orquestación de contenedores, deployments, services e ingress.',
      'cert.gcp.title': 'Google Cloud Developer',
      'cert.gcp.summary': 'Certificación profesional GCP: cómputo, almacenamiento, despliegue y servicios de Google Cloud.',
      'cert.temporal.title': 'Temporal + Spring',
      'cert.temporal.summary': 'Workflows durables con Temporal y Spring Boot.',
      'cert.english.title': 'Inglés B2',
      'cert.english.summary': 'Upper Intermediate verificado por EF SET.',
      'cert.java.title': 'Java desde Cero',
      'cert.java.summary': 'Mi primer lenguaje de programación. Muy completo y útil para todo tipo de tareas.',
      'cert.analytics.title': 'Data Analytics',
      'cert.analytics.summary': 'Certificado en Data Analytics, con herramientas como SQL, Excel y Tableau.',
      'cert.vertx.title': 'Eclipse Vert.x/Quarkus',
      'cert.vertx.summary': 'Programación reactiva y no bloqueante en la JVM con Vert.x.',
      'cert.sdd.title': 'Spec Driven Development + IA',
      'cert.sdd.summary': 'Desarrollo guiado por especificaciones con agentes de IA.',
      'about.grateful': 'También quisiera destacar y agradecer los cursos de Pildorasinformaticas, SergieCode, MitoCode, Fazt, Jey Code y entre otros por ofrecer sus servicios y brindar aprendizaje de manera gratuita.',
      'projects.title': 'Proyectos',
      'projects.subtitle': 'Selección reciente',
      'projects.githubHint': 'Hay más en mi perfil de GitHub.',
      'projects.githubLink': 'Ver perfil',
      'projects.moreTitle': 'Otros proyectos',
      'projects.badge.live': 'En vivo',
      'projects.badge.repo': 'Repo',
      'project.vitre.summary': 'Blog estilo red social con posts, comentarios, chat en tiempo real y perfiles. React, Supabase y Vercel.',
      'project.ktm.summary': 'Gestor de todo.txt compatible con tuxedo: Multitenant, servidor MCP con doce herramientas, sincronización SSE y editor con atajos.',
      'project.editor.summary': 'Editor de texto de escritorio en Java con JSwing.',
      'project.hangman.summary': 'Juego del ahorcado en consola. Práctica de Java orientada a objetos.',
-      'project.notification.summary': 'Planificador de notificaciones con entrega duradera mediante workflows de Temporal y WebSockets. Stack: Java 21, Vert.x, Temporal.io, Pub/Sub, React, Docker, Kubernetes, GCP y Terraform. Preparado para notificación por email y Web Push; observabilidad con OpenTelemetry, Prometheus y Grafana.',
      'skills.title': 'Habilidades',
      'skills.subtitle': 'Tecnologías que manejo',
      'skills.aboutTitle': 'Sobre las herramientas',
      'skills.aboutText': 'Diseño y despliego sistemas distribuidos con Spring Boot, Vert.x y Temporal sobre Google Cloud y Kubernetes. Conecto todo con React y TypeScript en el frontend, datos en PostgreSQL y Supabase, y comunicación en tiempo real con Redis y WebSockets. Me enfoco en APIs resilientes, observabilidad con OpenTelemetry y flujos duraderos que no fallan bajo carga.',
      'img.fallback': 'imagen no disponible',
      'lang.switch': 'Idioma',
      'footer.statement': '<3',
      'footer.copyright': '© 2026'
    },
    en: {
      'meta.title': 'Kelvin Puche - Software Developer',
      'meta.description': 'Kelvin Puche portfolio - developer. GCP, Spring Boot, Vert.x, Temporal.io, React.js, SQL, Cloud and more.',
      'nav.home': 'home',
      'nav.certificates': 'certificates',
      'nav.certificatesShort': 'certs',
      'nav.projects': 'projects',
      'nav.projectsShort': 'work',
      'nav.skills': 'skills',
      'nav.skillsShort': 'stack',
      'nav.contact': 'contact',
      'hero.availability': 'available',
      'hero.role': 'software developer',
      'hero.cta.projects': 'View projects',
      'hero.cta.contact': 'Contact',
      'hero.masthead.issue': 'VOL. 01 · 2026',
      'hero.masthead.tag': 'KELVIN PUCHE · DEV',
      'hero.features': 'Stack',
      'hero.featuresText': 'quarkus/vert.x · springboot · react.js · docker · k8s · temporal.io · vercel · supabase · postgresql',
      'hero.spec.status': 'status',
      'hero.description': 'Profile',
      'hero.aboutHeading': '— About Kelvin Puche —',
      'hero.aboutText': 'software developer building durable REST APIs with Temporal.io, microservices, and SPAs with, Spring Boot, React, SQL and cloud.',
      'about.title': 'Certification',
      'about.subtitle': 'Featured credentials',
      'about.moreCerts': 'I also hold credentials in Cisco: Python Essentials I + II and more.',
      'about.viewAll': 'View all',
      'cert.oracle.title': 'OCI AI Foundations',
      'cert.oracle.summary': 'Modern AI fundamentals (ML, DL, LLMs) and OCI tooling.',
      'cert.kubernetes.title': 'Kubernetes',
      'cert.kubernetes.summary': 'Container orchestration, deployments, services, and ingress.',
      'cert.gcp.title': 'Google Cloud Developer',
      'cert.gcp.summary': 'GCP professional certification: compute, storage, deployment, and Google Cloud services.',
      'cert.temporal.title': 'Temporal + Spring',
      'cert.temporal.summary': 'Durable workflows with Temporal and Spring Boot.',
      'cert.english.title': 'English B2',
      'cert.english.summary': 'Upper Intermediate verified by EF SET.',
      'cert.java.title': 'Java From Scratch',
      'cert.java.summary': 'My first programming language. Very complete and useful for all kinds of tasks.',
      'cert.analytics.title': 'Data Analytics',
      'cert.analytics.summary': 'Certified in Data Analytics with tools such as SQL, Excel, and Tableau.',
      'cert.vertx.title': 'Eclipse Vert.x/Quarkus',
      'cert.vertx.summary': 'Reactive, non-blocking programming on the JVM with Vert.x.',
      'cert.sdd.title': 'Spec Driven Development + AI',
      'cert.sdd.summary': 'Spec-first development with AI agents.',
      'about.grateful': 'I\'d also like to highlight and thank Pildorasinformaticas, SergieCode, MitoCode, Fazt, Jey Code, and others for offering their services and providing free learning resources.',
      'projects.title': 'Projects',
      'projects.subtitle': 'Selected work',
      'projects.githubHint': 'More repos on my GitHub profile.',
      'projects.githubLink': 'View profile',
      'projects.moreTitle': 'Other projects',
      'projects.badge.live': 'Live',
      'projects.badge.repo': 'Repo',
      'project.vitre.summary': 'Social platform-like blog with posts, comments, realtime chat, and profiles. React, Supabase, and Vercel.',
      'project.ktm.summary': 'A todo.txt manager compatible with tuxedo: Multitenant, a twelve-tool MCP server, SSE sync, and a terminal-key line editor.',
      'project.editor.summary': 'Desktop text editor in Java with JSwing.',
      'project.hangman.summary': 'Console hangman game. Java OOP practice project.',
-      'project.notification.summary': 'Notification scheduler with durable delivery via Temporal workflows and WebSockets. Stack: Java 21, Vert.x, Temporal.io, Pub/Sub, React, Docker, Kubernetes, GCP, and Terraform. Prepared for email and Web Push delivery; observability with OpenTelemetry, Prometheus, and Grafana.',
      'skills.title': 'Skills',
      'skills.subtitle': 'Technologies I work with',
      'skills.aboutTitle': 'About the tools',
      'skills.aboutText': 'I design and deploy distributed systems with Spring Boot, Vert.x, and Temporal on Google Cloud and Kubernetes. I connect everything with React and TypeScript on the frontend, data in PostgreSQL and Supabase, and real-time communication with Redis and WebSockets. I focus on resilient APIs, OpenTelemetry observability, and durable workflows that hold under load.',
      'img.fallback': 'image unavailable',
      'lang.switch': 'Language',
      'footer.statement': '<3',
      'footer.copyright': '© 2026'
    }
  },

  t(key) {
    const lang = this.strings[this.currentLang] || this.strings[this.defaultLang];
    return lang[key] ?? this.strings[this.defaultLang][key] ?? key;
  },

  detectLang() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored === 'es' || stored === 'en') return stored;
    return this.defaultLang;
  },

  setLang(lang) {
    if (lang !== 'es' && lang !== 'en') return;
    this.currentLang = lang;
    localStorage.setItem(this.storageKey, lang);
    this.apply();
  },

  apply() {
    document.documentElement.lang = this.currentLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });

    document.title = this.t('meta.title');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', this.t('meta.description'));

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', this.t('meta.title'));

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', this.t('meta.description'));

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', this.t('meta.title'));

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', this.t('meta.description'));

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', SITE.url);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', SITE.url);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', SITE.ogImage);

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.setAttribute('content', SITE.ogImage);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', this.currentLang === 'es' ? 'es_ES' : 'en_US');

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isActive = btn.dataset.lang === this.currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (typeof renderSkills === 'function') renderSkills();
  },

  init() {
    this.currentLang = this.detectLang();
    this.apply();

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setLang(btn.dataset.lang));
    });
  }
};

document.addEventListener('DOMContentLoaded', () => I18N.init());
