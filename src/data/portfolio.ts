import { IEF_REPO_URL } from './site';

export type Locale = 'en' | 'es';

export type ProofMediaTab =
  | {
      id: string;
      label: string;
      kind: 'video';
      src: string;
      posterSrc?: string;
      alt: string;
      caption: string;
    }
  | {
      id: string;
      label: string;
      kind: 'gif' | 'image';
      src: string;
      posterSrc?: string;
      alt: string;
      caption: string;
      contain?: boolean;
    }
  | {
      id: string;
      label: string;
      kind: 'diagram';
      diagram: string;
      caption: string;
    };

export interface CaseStudyItem {
  id: string;
  title: string;
  context: string;
  problem: string;
  outcome: string;
  architecture: string;
  decisions: string[];
  repoUrl?: string;
  repoLabel?: string;
  tabs: ProofMediaTab[];
}

export interface ProductionLogItem {
  id: string;
  system: string;
  problem: string;
  result: string;
  proofImage?: {
    src: string;
    alt: string;
    caption: string;
    toggleLabel: string;
  };
}

export interface OwnershipPillar {
  title: string;
  body: string;
}

export interface BackgroundItem {
  label: string;
  value: string;
}

export interface PortfolioContent {
  metaTitle: string;
  skipToContent: string;
  role: string;
  nav: {
    work: string;
    log: string;
    approach: string;
    contact: string;
  };
  actions: {
    readCases: string;
    copyEmail: string;
    copied: string;
    copiedToast: string;
    emailMe: string;
    github: string;
    llmsDossier: string;
    switchToLight: string;
    switchToDark: string;
    backToTop: string;
    pauseMotion: string;
    playMotion: string;
    architectureNotes: string;
  };
  hero: {
    headline: string;
    subhead: string;
  };
  sections: {
    workTitle: string;
    logTitle: string;
    logHeaders: {
      system: string;
      problem: string;
      result: string;
    };
    approachTitle: string;
    backgroundTitle: string;
    contactTitle: string;
    contactLead: string;
  };
  cases: CaseStudyItem[];
  productionLog: ProductionLogItem[];
  ownership: OwnershipPillar[];
  background: BackgroundItem[];
}

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  en: {
    metaTitle: 'Santiago Zapata, Software Engineer',
    skipToContent: 'Skip to content',
    role: 'Software Engineer',
    nav: {
      work: 'Work',
      log: 'Production log',
      approach: 'How I work',
      contact: 'Contact',
    },
    actions: {
      readCases: 'Read selected work',
      copyEmail: 'Copy email',
      copied: 'Copied',
      copiedToast: 'Email copied to clipboard',
      emailMe: 'Email Santiago',
      github: 'GitHub',
      llmsDossier: 'llms.txt',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      backToTop: 'Back to top',
      pauseMotion: 'Pause',
      playMotion: 'Play',
      architectureNotes: 'Architecture notes and technical decisions',
    },
    hero: {
      headline:
        'Software engineer designing production integrations, commerce platforms, and reliable enterprise systems.',
      subhead:
        'I own complex systems end to end, from client discovery and architecture decisions to implementation, documentation, and long-term production quality across healthcare gateways, loyalty and review platforms, composable storefronts, SAP/ERP syncs, and AI-assisted tooling.',
    },
    sections: {
      workTitle: 'Selected production systems',
      logTitle: 'Production fixes and engineering tooling',
      logHeaders: {
        system: 'System',
        problem: 'Context and bottleneck',
        result: 'Engineering fix and outcome',
      },
      approachTitle: 'End-to-end ownership',
      backgroundTitle: 'Background',
      contactTitle: 'Contact',
      contactLead:
        'Available for software engineering roles, integration architecture, and technical consulting.',
    },
    cases: [
      {
        id: 'prescription-authorization-engine',
        title: 'Healthcare Prescription Authorization Engine',
        context: 'Laboratorios Andrómaco and IMED (ADESFA SOAP 1.1)',
        problem:
          'Multi-item pharmacy checkouts silently dropped prescription authorization tokens under Rhino session string limits, while legacy XML stubs failed strict ADESFA CDATA validation and concurrent cart edits caused stale totals.',
        outcome:
          'Eliminated silent session drops on large multi-item carts and aligned the storefront with strict vendor protocol validation, backed by formal architecture decisions and automated unit and end-to-end coverage.',
        architecture:
          'Decoupled volatile cart state from user sessions into compact typed JSON stored on the basket, with masked audit logs saved on placed orders. Added a persistent 6-digit atomic message counter in Custom Objects with automated retry on vendor collision codes, hooked recalculation into raw list-price baselines for coupon exclusivity, and added trailing-edge debouncing with double-click guards on cart mutations.',
        decisions: [
          'Non-destructive consultation during cart and checkout browsing; authoritative voucher burn exclusively on order placement, with automated rollback on cancellation.',
          'Service factory separating offline deterministic stubs from live SOAP 1.1 CDATA envelopes.',
          'Masked patient credentials and voucher numbers across logs to protect healthcare privacy and prevent log buffer exhaustion.',
        ],
        tabs: [
          {
            id: 'imed-selector',
            label: 'Benefit selector',
            kind: 'video',
            src: 'assets/projects/andromaco/benefit-selector-live.mp4',
            posterSrc: 'assets/projects/andromaco/benefit-selector-poster.webp',
            alt: 'Live recording of the unified checkout discount selector handling promo codes, IMED medical vouchers, and Andromaco loyalty benefits',
            caption:
              'Live capture of the current checkout selector unifying promo codes, IMED SOAP/XML medical vouchers, and loyalty benefits.',
          },
          {
            id: 'imed-address',
            label: 'Guided address',
            kind: 'video',
            src: 'assets/projects/andromaco/address-morph-hd.mp4',
            posterSrc: 'assets/projects/andromaco/address-morph-before-after-poster.png',
            alt: 'Before and after storefront capture of the simplified checkout address entry flow',
            caption:
              'Before and after capture streamlining checkout address entry into a clearer reusable flow.',
          },
          {
            id: 'imed-flow',
            label: 'Flow',
            kind: 'diagram',
            diagram: `Checkout Cart (debounced re-validation + race guard)
  -> Integration Middleware + Atomic 6-Digit IdMsj Counter (collision retry)
  -> SOAP 1.1 CDATA Envelope -> IMED ADESFA Gateway
  -> Compact Typed Basket State -> Idempotent List-Price Recalculation
  -> Authoritative Burn on PlaceOrder + Automated Rollback on Cancel`,
            caption:
              'End-to-end authorization lifecycle keeping volatile preview state out of user sessions and isolating burn semantics.',
          },
        ],
      },
      {
        id: 'reviews-loyalty-platform',
        title: 'In-House Product Reviews and Loyalty Platform',
        context: 'Laboratorios Andrómaco (Storefront, Business Manager, Service Cloud)',
        problem:
          'Adding verified customer reviews and a customer loyalty program via external commercial SaaS meant high recurring licensing overhead, heavy third-party storefront scripts, and customer engagement data trapped in separate vendor silos.',
        outcome:
          'Led the Buy vs. Build evaluation and delivered a native commerce platform connecting Product Reviews and Loyalty end to end, rolled out through 1-to-many client demos, moderator runbooks, team training, and automated multi-layer tests.',
        architecture:
          'Kept shopper threads completely free of outbound CRM calls by persisting submissions locally and draining them asynchronously via chunked batch sync with exponential backoff and quarantine. Served product detail page ratings in O(1) time from write-through product aggregates behind a dedicated cache evicted on moderation, paired with nightly self-healing recomputation, a keyboard-driven moderation console with an undo buffer, and synchronized loyalty point hooks.',
        decisions: [
          'Server-side verified purchase gate checking order ownership, eligible delivery status, and parent-kit rules so bundle components cannot be reviewed separately.',
          'Shared event and sync model aligning approved customer interactions with loyalty eligibility and Service Cloud records.',
          'Native Business Manager role-based access control and a structured rejection taxonomy covering pharmacovigilance, logistics, and PII.',
        ],
        tabs: [
          {
            id: 'loyalty-live',
            label: 'Loyalty',
            kind: 'video',
            src: 'assets/projects/andromaco/loyalty-live.mp4',
            posterSrc: 'assets/projects/andromaco/loyalty-poster.webp',
            alt: 'Live recording of the Andromaco loyalty selector modal, combinable point redemptions, undo toast, and multi-brand points dashboard',
            caption:
              'Live capture of the loyalty redemption modal in cart (combinable tiers with instant undo) and the multi-brand points dashboard.',
          },
          {
            id: 'reviews-moderation',
            label: 'Moderation',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-moderation.png',
            alt: 'Sanitized Business Manager moderation console with split view, keyboard shortcuts, verified buyer state, and Core sync indicator',
            caption:
              'Keyboard-driven moderation workstation (split view, J/K navigation, fast approve/reject, and structured rejection tags).',
            contain: true,
          },
          {
            id: 'reviews-pdp',
            label: 'Storefront',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-product-page.png',
            alt: 'Storefront product detail page showing star rating histogram, filters, and privacy-masked verified buyer names',
            caption:
              'Storefront rating histogram and star filters served from precomputed aggregates with privacy-masked buyer initials.',
            contain: true,
          },
          {
            id: 'reviews-core',
            label: 'CRM',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-core-report.png',
            alt: 'Sanitized Salesforce Service Cloud report showing asynchronously synced storefront reviews by rating',
            caption:
              'Reviews drained asynchronously to Salesforce Service Cloud for cross-cloud reporting and loyalty alignment.',
            contain: true,
          },
          {
            id: 'reviews-flow',
            label: 'Flow',
            kind: 'diagram',
            diagram: `Shopper PDP Read -> Precomputed Product Aggregates + Dedicated Cache (O(1), no remote HTTP)
Post-Delivery Review -> Verified Purchase & Kit Gate -> Local Custom Object
  -> Keyboard Moderation Workstation (undo buffer, taxonomy) -> Cache Invalidation
  -> Chunked Async Batch Sync (backoff + quarantine) -> Service Cloud + Loyalty`,
            caption:
              'Zero-outbound-HTTP shopper path paired with cached reads, keyboard moderation, and asynchronous Service Cloud and Loyalty synchronization.',
          },
        ],
      },
      {
        id: 'composable-storefront-ownership',
        title: 'Multi-Brand Composable Storefront Architecture',
        context: 'Multi-Location Food and Retail E-Commerce (Storefront Next, React 19, SCAPI)',
        problem:
          'Modern composable storefronts often drift out of sync with Business Manager catalogs, Page Designer layouts, multi-location store availability, and order management workflows across environments.',
        outcome:
          'Hold full technical ownership of the commerce storefront side, spanning React 19 and React Router 7 architecture on Managed Runtime, SCAPI integration, Page Designer editorial templates, and repeatable Business Manager environment seeding.',
        architecture:
          'Structured the storefront around React Router 7 data loaders wired cleanly to SCAPI proxies, modular Page Designer regions for category and product editorial flows, and automated seed scripts hydrating stores, catalogs, pricebooks, and Page Designer payloads so fresh sandboxes boot ready for QA and client review.',
        decisions: [
          'Repeatable Business Manager seed pipelines eliminate manual sandbox configuration drift across environments.',
          'Store-aware catalog and fulfillment boundaries designed for pickup, table-QR, and delivery channels.',
          'Direct technical ownership of releases, storefront performance, and alignment with downstream OMS and brand preferences.',
        ],
        tabs: [
          {
            id: 'composable-home',
            label: 'Storefront',
            kind: 'image',
            src: 'assets/showreel/composable-home.webp',
            alt: 'Sanitized Storefront Next composable home experience running on React 19, React Router 7, and SCAPI',
            caption:
              'Sanitized capture of the React 19 and React Router 7 storefront running on Managed Runtime with SCAPI and multi-location store selection.',
          },
          {
            id: 'composable-pdp',
            label: 'Catalog',
            kind: 'image',
            src: 'assets/showreel/composable-pdp.webp',
            alt: 'Sanitized Storefront Next catalog and Page Designer category carousel',
            caption:
              'Page Designer editorial regions, category rails, and catalog hydration driven from repeatable Business Manager seeds.',
          },
          {
            id: 'composable-arch',
            label: 'Architecture',
            kind: 'diagram',
            diagram: `React 19 + React Router 7 Storefront (Managed Runtime)
  -> Route Loaders & SCAPI Proxies (catalog, store selection, basket, checkout)
  -> Page Designer Editorial Regions & Variation Masters
  -> Automated Business Manager Seed Hydration (stores, catalogs, pricebooks, JSON)
  -> Multi-Channel Fulfillment Alignment (pickup, delivery, OMS)`,
            caption:
              'Composable storefront architecture aligning React 19 frontend delivery with SCAPI contracts and repeatable Business Manager state.',
          },
        ],
      },
      {
        id: 'enterprise-sync-observability',
        title: 'Enterprise Sync Resilience (SAP, ERP) and Observability',
        context: 'Bidirectional ERP/SAP Syncs, Open-Source 2GP Framework, and MCP Triage Workbench',
        problem:
          'Shared circuit breakers let one stale store endpoint stall healthy ERP syncs, conventional Apex logging hardcoded severity rules requiring code deploys to stop looping jobs, and raw post-deploy logs buried regressions under deprecation noise.',
        outcome:
          'Isolated failing ERP branches to protect healthy store syncs, published an open-source Salesforce 2GP observability framework monitoring SAP and middleware transports with a zero-deploy kill switch, and built an AI-assisted MCP workbench for post-deploy log triage.',
        architecture:
          'For multi-store ERP syncs (Zetti), gated OAuth token refreshes strictly on genuine 401 responses and built dry-run reconciliation jobs with CSV diagnostics. For cross-system observability, Integration Events Framework decouples raw Platform Event emission from Custom Metadata severity routing and live kill switches across SAP and middleware transports. SFCC Log Center pairs engineers with AI triage using fingerprint grouping, shared negation filters, and local git suspect mapping.',
        decisions: [
          'Per-store failure isolation and 401-gated OAuth refresh prevent single-branch timeouts from cascading into retry storms.',
          'Decoupling raw event emission from Custom Metadata severity rules lets operators silence looping SAP or middleware jobs without a deployment.',
          'Shared negation filters and watchlists prevent both engineers and AI agents from re-triaging known deprecation noise after releases.',
        ],
        repoUrl: IEF_REPO_URL,
        repoLabel: 'View Integration Events Framework on GitHub',
        tabs: [
          {
            id: 'ief-sap',
            label: 'SAP & ERP',
            kind: 'image',
            src: 'assets/projects/ief/summaries-detailed.png',
            alt: 'Integration Events Framework grouped summaries across inbound and outbound SAP and MongoDB transports',
            caption:
              'Open-source 2GP package monitoring inbound and outbound SAP and middleware transports in real time.',
            contain: true,
          },
          {
            id: 'ief-admin',
            label: 'Kill Switch',
            kind: 'image',
            src: 'assets/projects/ief/admin-panel.png',
            alt: 'Integration Events Framework Admin Registry and zero-code kill switch controls',
            caption:
              'Zero-redeploy kill switch: disable looping or noisy enterprise integrations directly from Custom Metadata.',
            contain: true,
          },
          {
            id: 'logs-reel',
            label: 'Log Center',
            kind: 'video',
            src: 'assets/showreel/sfcc-logs-reel.mp4',
            posterSrc: 'assets/showreel/sfcc-logs-poster.webp',
            alt: 'Interactive recording of SFCC Log Center switching across Incidents, Watchlist, and Compare views',
            caption:
              'Live capture of the MCP App using synthetic staging data across Incidents, Watchlist rules, and baseline Compare views.',
          },
          {
            id: 'logs-incidents',
            label: 'Triage',
            kind: 'image',
            src: 'assets/showreel/sfcc-logs-incidents.webp',
            alt: 'SFCC Log Center incident triage view showing verdict, active negations, and fingerprint suspects',
            caption:
              'Fingerprint grouping, active negation filters, local git suspect mapping, and release verdicts.',
          },
        ],
      },
    ],
    productionLog: [
      {
        id: 'core-soql-profiling',
        system: 'Salesforce Core Trigger Profiling',
        problem:
          'Deep trigger cascades and active production flows hit hard SOQL governor limits during multi-object Case saves.',
        result:
          'Built a non-destructive Database.setSavepoint() profiling harness in production, replaced static trigger sets with context-aware recursion guards, and cached repeated metadata lookups.',
      },
      {
        id: 'crm-webhook-mirror',
        system: 'Service Cloud to Storefront Mirror',
        problem:
          'Customer portal views ran synchronous outbound SOQL queries on every page load, coupling storefront latency to CRM availability.',
        result:
          'Replaced synchronous read polling with authenticated push webhooks updating an indexed local Custom Object mirror, eliminating outbound reads on standard order history views.',
      },
      {
        id: 'andreani-logistics',
        system: 'Andreani Logistics Gateway',
        problem:
          'Alphanumeric postal codes and lightweight promotional samples with zero recorded volume caused silent shipping quote drops at checkout.',
        result:
          'Added regex postal normalization, a minimum physical envelope volume guard for sample items, and sliding-TTL carrier rate caching.',
      },
      {
        id: 'jiratimeflow-system-ai',
        system: 'JiraTimeFlow and System-AI (Go / Electron / MCP)',
        problem:
          'Tracking project hours across client engagements forced end-of-day guesswork, while coding agent sessions started without current ticket or repository context.',
        result:
          'Built a personal local-first Electron and React 19 tracker (atomic weekly JSON persistence, encrypted secrets, explicit Jira sync) paired with a resident Go systemd daemon (Unix socket event bus, policy engine, deterministic fast path) and persistent MCP memory.',
        proofImage: {
          src: 'assets/projects/jtf-weekly-review.png',
          alt: 'JiraTimeFlow weekly review interface showing logged sessions and confirmable Jira worklog sync',
          caption:
            'Local-first weekly review timeline with explicit, confirmable Jira REST API worklog synchronization.',
          toggleLabel: 'View JiraTimeFlow capture',
        },
      },
    ],
    ownership: [
      {
        title: 'Discovery and client alignment',
        body: 'Lead 1-to-many stakeholder sessions to turn ambiguous requests into concrete scope and run grounded Buy vs. Build evaluations.',
      },
      {
        title: 'Architecture under real constraints',
        body: 'Document design decisions before coding, isolate failure domains with circuit breakers and async queues, and respect platform limits early.',
      },
      {
        title: 'Verified multi-system delivery',
        body: 'Ship across backend APIs, storefronts, admin workstations, and Go/CLI tooling backed by automated unit tests and release drift checks.',
      },
      {
        title: 'Long-term quality and handoff',
        body: 'Run live client demos, write operational runbooks and training manuals, and own production support and reliability well after launch.',
      },
    ],
    background: [
      {
        label: 'Current role',
        value:
          'Software and Commerce Engineer at ProContacto (March 2025 to present). Full ownership of production support, quality, and new platform modules for enterprise clients.',
      },
      {
        label: 'Education',
        value:
          'Computer Engineering (Ingeniería en Informática), Universidad Nacional de La Matanza (UNLaM), 2022 to present.',
      },
      {
        label: 'Credentials',
        value: 'Salesforce Trailhead Ranger and Agentblazer Champion 2026.',
      },
      {
        label: 'Languages',
        value:
          'Spanish (native) and English (working proficiency for specs, PR reviews, and live client calls).',
      },
    ],
  },
  es: {
    metaTitle: 'Santiago Zapata, Ingeniero de Software',
    skipToContent: 'Ir al contenido',
    role: 'Ingeniero de Software',
    nav: {
      work: 'Proyectos',
      log: 'Registro productivo',
      approach: 'Cómo trabajo',
      contact: 'Contacto',
    },
    actions: {
      readCases: 'Ver sistemas en producción',
      copyEmail: 'Copiar email',
      copied: 'Copiado',
      copiedToast: 'Email copiado al portapapeles',
      emailMe: 'Escribir email',
      github: 'GitHub',
      llmsDossier: 'llms.txt',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      backToTop: 'Volver arriba',
      pauseMotion: 'Pausar',
      playMotion: 'Reproducir',
      architectureNotes: 'Notas de arquitectura y decisiones técnicas',
    },
    hero: {
      headline:
        'Ingeniero de software especializado en integraciones críticas, plataformas de comercio y sistemas enterprise en producción.',
      subhead:
        'Tomo ownership completo de punta a punta, desde relevamiento con clientes y decisiones de arquitectura hasta implementación, documentación y calidad productiva a largo plazo en gateways de salud, plataformas de reseñas y fidelidad, storefronts composable, sincronizaciones SAP/ERP y tooling con IA.',
    },
    sections: {
      workTitle: 'Sistemas seleccionados en producción',
      logTitle: 'Mejoras productivas y tooling propio',
      logHeaders: {
        system: 'Sistema',
        problem: 'Contexto y cuello de botella',
        result: 'Solución e impacto',
      },
      approachTitle: 'Ownership de punta a punta',
      backgroundTitle: 'Trayectoria',
      contactTitle: 'Contacto',
      contactLead:
        'Disponible para roles de ingeniería de software, arquitectura de integraciones y consultoría técnica.',
    },
    cases: [
      {
        id: 'prescription-authorization-engine',
        title: 'Motor de Autorización de Recetas Médicas',
        context: 'Laboratorios Andrómaco e IMED (Protocolo ADESFA SOAP 1.1)',
        problem:
          'En carritos con múltiples ítems el checkout perdía silenciosamente tokens de autorización por límites de string en sesión de Rhino, mientras los stubs XML previos fallaban ante la validación CDATA estricta de ADESFA y las ediciones rápidas generaban totales desfasados.',
        outcome:
          'Se eliminaron las pérdidas de sesión en carritos grandes y se alineó la tienda al protocolo estricto del gateway, respaldado por decisiones de arquitectura documentadas y cobertura automatizada unitaria y end-to-end.',
        architecture:
          'Desacoplé el estado volátil del carrito fuera de la sesión hacia JSON tipado compacto en el basket, dejando auditoría enmascarada en la orden confirmada. Implementé un contador atómico persistente de 6 dígitos en Custom Objects con reintento ante colisiones, conecté el recálculo sobre precio de lista base para exclusividad con cupones y agregué debounce con protección contra doble clic en frontend.',
        decisions: [
          'Consulta no destructiva durante navegación de carrito y checkout; consumo autoritativo del bono únicamente al confirmar orden, con reversión automática ante cancelación.',
          'Service factory que separa stubs deterministas offline de envoltorios SOAP 1.1 CDATA reales.',
          'Enmascaramiento de credenciales y números de bono en logs para privacidad sanitaria y control de buffer.',
        ],
        tabs: [
          {
            id: 'imed-selector',
            label: 'Selector de beneficios',
            kind: 'video',
            src: 'assets/projects/andromaco/benefit-selector-live.mp4',
            posterSrc: 'assets/projects/andromaco/benefit-selector-poster.webp',
            alt: 'Grabación en vivo del selector unificado de descuentos en checkout con códigos promocionales, bonos médicos IMED y fidelidad',
            caption:
              'Captura en vivo del selector actual en checkout unificando códigos promocionales, bonos médicos SOAP/XML de IMED y beneficios de fidelidad.',
          },
          {
            id: 'imed-address',
            label: 'Dirección guiada',
            kind: 'video',
            src: 'assets/projects/andromaco/address-morph-hd.mp4',
            posterSrc: 'assets/projects/andromaco/address-morph-before-after-poster.png',
            alt: 'Captura antes y después del flujo guiado de direcciones en checkout',
            caption:
              'Antes y después simplificando el formulario de direcciones del checkout en un flujo claro y reutilizable.',
          },
          {
            id: 'imed-flow',
            label: 'Flujo',
            kind: 'diagram',
            diagram: `Carrito / Checkout (re-consulta con debounce y guarda de carrera)
  -> Middleware de Integración + Contador Atómico IdMsj (reintento ante colisión)
  -> Envoltorio SOAP 1.1 CDATA -> Gateway ADESFA IMED
  -> Estado Compacto en Basket -> Recálculo Idempotente sobre Precio Lista
  -> Consumo Autoritativo en Orden + Reversión Automática ante Cancelación`,
            caption:
              'Ciclo completo de autorización manteniendo el estado volátil fuera de sesión y aislando el consumo real.',
          },
        ],
      },
      {
        id: 'reviews-loyalty-platform',
        title: 'Plataforma Propia de Reseñas y Fidelidad',
        context: 'Laboratorios Andrómaco (Storefront, Business Manager y Service Cloud)',
        problem:
          'Incorporar reseñas verificadas y un programa de fidelidad mediante un SaaS comercial externo implicaba licencias recurrentes altas, scripts pesados de terceros en storefront y datos de clientes fragmentados en silos externos.',
        outcome:
          'Lideré la evaluación Buy vs. Build y construí una plataforma nativa que conecta Reseñas y Fidelidad de punta a punta, entregada con demos en vivo 1-a-muchos, manuales operativos, capacitación al equipo y suite automatizada multi-capa.',
        architecture:
          'Mantuve el hilo del comprador libre de llamadas HTTP hacia CRM persistiendo envíos localmente y drenándolos de forma asíncrona por lotes con backoff exponencial y cuarentena. Las páginas de producto leen promedios en tiempo O(1) desde agregados precalculados con caché dedicada invalidada al moderar, reconciliación nocturna, consola de moderación por teclado con buffer de deshacer y sincronización con el módulo de fidelidad.',
        decisions: [
          'Validación server-side de compra verificada controlando titularidad de orden, estado entregado y regla de kits para evitar reseñas sobre componentes individuales.',
          'Modelo compartido de eventos y sincronización alineando interacciones aprobadas con elegibilidad de fidelidad y registros en Service Cloud.',
          'Control de permisos nativo de Business Manager y taxonomía estructurada de rechazo cubriendo farmacovigilancia, logística y privacidad.',
        ],
        tabs: [
          {
            id: 'loyalty-live',
            label: 'Fidelidad',
            kind: 'video',
            src: 'assets/projects/andromaco/loyalty-live.mp4',
            posterSrc: 'assets/projects/andromaco/loyalty-poster.webp',
            alt: 'Grabación en vivo del modal de beneficios Andrómaco, canje combinable de puntos, aviso deshacer y panel multi-marca de puntos',
            caption:
              'Captura en vivo del modal de fidelidad en carrito (beneficios combinables con deshacer inmediato) y panel multi-marca de puntos.',
          },
          {
            id: 'reviews-moderation',
            label: 'Moderación',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-moderation.png',
            alt: 'Consola anonimizada de moderación de reseñas en Business Manager con vista dividida, atajos de teclado y estado de sincronización en Core',
            caption:
              'Consola de moderación por teclado (vista dividida, navegación J/K, aprobación/rechazo rápido y motivos estructurados).',
            contain: true,
          },
          {
            id: 'reviews-pdp',
            label: 'PDP',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-product-page.png',
            alt: 'Página de producto mostrando histograma de estrellas, filtros y nombres de compradores enmascarados',
            caption:
              'Histograma de calificaciones y filtros en página de producto servidos desde agregados precalculados con nombres enmascarados.',
            contain: true,
          },
          {
            id: 'reviews-core',
            label: 'CRM',
            kind: 'image',
            src: 'assets/projects/andromaco/reviews-core-report.png',
            alt: 'Reporte anonimizado en Salesforce Service Cloud mostrando reseñas sincronizadas por puntuación',
            caption:
              'Reseñas drenadas de forma asíncrona hacia Salesforce Service Cloud para análisis y sincronización con fidelidad.',
            contain: true,
          },
          {
            id: 'reviews-flow',
            label: 'Flujo',
            kind: 'diagram',
            diagram: `Lectura en PDP -> Agregados Precalculados + Caché Dedicada (O(1), sin HTTP remoto)
Envío Post-Entrega -> Validación de Compra y Kits -> Custom Object Local
  -> Consola de Moderación por Teclado (deshacer y taxonomía) -> Invalidación Caché
  -> Sync Asíncrono por Lotes (backoff + cuarentena) -> Service Cloud + Fidelidad`,
            caption:
              'Camino de compra sin HTTP saliente, lecturas cacheadas, moderación por teclado y sincronización asíncrona con Service Cloud y Fidelidad.',
          },
        ],
      },
      {
        id: 'composable-storefront-ownership',
        title: 'Arquitectura Composable y Ownership Storefront Multi-Marca',
        context: 'E-Commerce Gastronómico y Retail Multi-Local (Storefront Next, React 19, SCAPI)',
        problem:
          'Los storefronts composable suelen desalinearse rápido entre catálogos de Business Manager, layouts de Page Designer, disponibilidad por sucursal y flujos de OMS entre entornos.',
        outcome:
          'Llevo el ownership técnico completo del lado Commerce, abarcando arquitectura en React 19 y React Router 7 sobre Managed Runtime, integración con SCAPI, regiones editoriales de Page Designer y seeding automatizado de entornos.',
        architecture:
          'Estructuré el storefront sobre loaders de React Router 7 conectados a proxies SCAPI, regiones modulares de Page Designer para flujos de carta y producto, y scripts de seed automatizados que hidratan locales, catálogos, listas de precios y JSON editorial para levantar sandboxes listos para QA y demos.',
        decisions: [
          'Pipelines repetibles de seeding en Business Manager eliminan el drift manual de configuración entre entornos.',
          'Límites de catálogo y disponibilidad por sucursal preparados para retiro en local, QR en mesa y delivery.',
          'Ownership técnico directo de despliegues, performance de storefront y alineación con OMS y preferencias de marca.',
        ],
        tabs: [
          {
            id: 'composable-home',
            label: 'Storefront',
            kind: 'image',
            src: 'assets/showreel/composable-home.webp',
            alt: 'Captura anonimizada del storefront composable en Storefront Next corriendo sobre React 19, React Router 7 y SCAPI',
            caption:
              'Captura anonimizada del storefront en React 19 y React Router 7 sobre Managed Runtime con SCAPI y selector multi-local.',
          },
          {
            id: 'composable-pdp',
            label: 'Catálogo',
            kind: 'image',
            src: 'assets/showreel/composable-pdp.webp',
            alt: 'Captura anonimizada del catálogo y carrusel de Page Designer en Storefront Next',
            caption:
              'Regiones editoriales de Page Designer, carriles de categorías e hidratación de catálogo desde seeds repetibles de Business Manager.',
          },
          {
            id: 'composable-arch',
            label: 'Arquitectura',
            kind: 'diagram',
            diagram: `Storefront React 19 + React Router 7 (Managed Runtime)
  -> Route Loaders y Proxies SCAPI (catálogo, selección de local, carrito, checkout)
  -> Regiones Editoriales Page Designer y Variation Masters
  -> Hidratación Automatizada de Business Manager (locales, catálogos, precios, JSON)
  -> Alineación Multi-Canal (retiro en local, delivery, OMS)`,
            caption:
              'Arquitectura composable alineando entregas frontend en React 19 con contratos SCAPI y estado reproducible en Business Manager.',
          },
        ],
      },
      {
        id: 'enterprise-sync-observability',
        title: 'Resiliencia de Sincronizaciones Enterprise (SAP, ERP) y Observabilidad',
        context: 'Sincronizaciones ERP/SAP, Framework Open Source 2GP y Workbench MCP',
        problem:
          'Circuit breakers compartidos dejaban que una sucursal vencida frenara integraciones ERP sanas, el logging tradicional en Apex requería deploy para frenar loops y los logs crudos escondían regresiones tras cada despliegue.',
        outcome:
          'Aislé fallos por sucursal para proteger sincronizaciones ERP sanas, publiqué un framework open source 2GP en GitHub que monitorea transportes SAP y middleware con kill switch sin deploy, y construí un workbench MCP con IA para triage post-deploy.',
        architecture:
          'En integraciones ERP multi-sucursal (Zetti), restringí el refresh de OAuth únicamente a respuestas 401 reales y creé jobs de reconciliación con dry-run y reportes CSV. En observabilidad cross-system, Integration Events Framework desacopla Platform Events en Apex de reglas de severidad y kill switches en Custom Metadata para transportes SAP y middleware. SFCC Log Center suma triage asistido por IA con agrupación por fingerprint, exclusiones compartidas y mapeo a commits sospechosos.',
        decisions: [
          'Aislamiento por sucursal y refresh OAuth condicionado a 401 evitan tormentas de reintentos ante timeouts puntuales.',
          'Separar la emisión cruda de las reglas de severidad en Custom Metadata permite apagar jobs ruidosos de SAP o middleware sin redeploy.',
          'Exclusiones y watchlists compartidas evitan que humanos y agentes re-analicen ruido de deprecaciones conocido.',
        ],
        repoUrl: IEF_REPO_URL,
        repoLabel: 'Ver Integration Events Framework en GitHub',
        tabs: [
          {
            id: 'ief-sap',
            label: 'SAP y ERP',
            kind: 'image',
            src: 'assets/projects/ief/summaries-detailed.png',
            alt: 'Resúmenes agrupados de Integration Events Framework mostrando transportes entrantes y salientes de SAP y MongoDB',
            caption:
              'Paquete open source 2GP monitoreando transportes entrantes y salientes de SAP y middleware en tiempo real.',
            contain: true,
          },
          {
            id: 'ief-admin',
            label: 'Kill Switch',
            kind: 'image',
            src: 'assets/projects/ief/admin-panel.png',
            alt: 'Panel de registro administrativo y kill switch de Integration Events Framework',
            caption:
              'Kill switch sin redeploy: desactiva integraciones enterprise ruidosas directamente desde Custom Metadata.',
            contain: true,
          },
          {
            id: 'logs-reel',
            label: 'Log Center',
            kind: 'video',
            src: 'assets/showreel/sfcc-logs-reel.mp4',
            posterSrc: 'assets/showreel/sfcc-logs-poster.webp',
            alt: 'Grabación interactiva de SFCC Log Center recorriendo vistas de Incidentes, Watchlist y Comparación',
            caption:
              'Captura en vivo de la MCP App con datos sintéticos de staging: Incidentes, Watchlist y Comparación de línea base.',
          },
          {
            id: 'logs-incidents',
            label: 'Triage',
            kind: 'image',
            src: 'assets/showreel/sfcc-logs-incidents.webp',
            alt: 'Vista de triage de incidentes en SFCC Log Center mostrando veredicto, exclusiones y sospechosos',
            caption:
              'Agrupación por fingerprint, exclusiones activas, mapeo a commits sospechosos y veredicto de despliegue.',
          },
        ],
      },
    ],
    productionLog: [
      {
        id: 'core-soql-profiling',
        system: 'Profiling de Triggers en Salesforce Core',
        problem:
          'Cascadas de triggers y flows activos en producción alcanzaban el límite duro de consultas SOQL al guardar Casos complejos.',
        result:
          'Armé un harness no destructivo con Database.setSavepoint() en producción, reemplacé sets estáticos por guardas de recursión por contexto y cacheé consultas repetidas de metadata.',
      },
      {
        id: 'crm-webhook-mirror',
        system: 'Espejo Push de Service Cloud hacia Storefront',
        problem:
          'El portal de clientes ejecutaba consultas SOQL salientes en cada vista, acoplando la latencia de la tienda a la disponibilidad del CRM.',
        result:
          'Reemplacé el polling síncrono por webhooks push autenticados hacia un espejo local indexado en Custom Objects, eliminando lecturas salientes en el historial de órdenes.',
      },
      {
        id: 'andreani-logistics',
        system: 'Integración Logística (Andreani)',
        problem:
          'Códigos postales alfanuméricos y muestras promocionales livianas con volumen cero hacían caer silenciosamente cotizaciones de envío en checkout.',
        result:
          'Agregué normalización por regex de códigos postales, guarda volumétrica mínima para muestras y caché deslizante de tarifas del operador.',
      },
      {
        id: 'jiratimeflow-system-ai',
        system: 'JiraTimeFlow y System-AI (Go / Electron / MCP)',
        problem:
          'Imputar horas entre proyectos de clientes obligaba a reconstruir la jornada de memoria, mientras las sesiones con agentes de IA arrancaban sin contexto de ticket ni repositorio.',
        result:
          'Construí un tracker personal local-first en Electron y React 19 (persistencia JSON semanal atómica, secretos cifrados y sync explícito a Jira) junto a un daemon residente en Go bajo systemd (bus Unix socket, motor de políticas, fast-path determinista) y memoria MCP.',
        proofImage: {
          src: 'assets/projects/jtf-weekly-review.png',
          alt: 'Interfaz de revisión semanal de JiraTimeFlow con cola confirmable de sincronización hacia Jira',
          caption:
            'Revisión semanal local-first con sincronización explícita y confirmable hacia la API REST de Jira.',
          toggleLabel: 'Ver captura de JiraTimeFlow',
        },
      },
    ],
    ownership: [
      {
        title: 'Relevamiento y alineación directa',
        body: 'Conduzco sesiones 1-a-muchos con clientes para bajar pedidos ambiguos a alcance concreto y evaluar Buy vs. Build con criterio técnico.',
      },
      {
        title: 'Arquitectura bajo restricciones reales',
        body: 'Documento decisiones antes de codear, aíslo dominios de falla con circuit breakers y colas asíncronas, y diseño respetando límites de plataforma.',
      },
      {
        title: 'Entrega verificada multi-sistema',
        body: 'Desarrollo entre APIs backend, storefronts, consolas internas y tooling en Go/CLI con tests automatizados y controles de drift en CI.',
      },
      {
        title: 'Calidad y soporte a largo plazo',
        body: 'Presento demos en vivo, escribo manuales operativos, capacito equipos de negocio y sostengo la confiabilidad en producción.',
      },
    ],
    background: [
      {
        label: 'Rol actual',
        value:
          'Ingeniero de Software y Commerce en ProContacto (marzo 2025 a la actualidad). Ownership completo de soporte productivo, calidad y módulos nuevos para clientes enterprise.',
      },
      {
        label: 'Formación',
        value:
          'Ingeniería en Informática, Universidad Nacional de La Matanza (UNLaM), 2022 a la actualidad.',
      },
      {
        label: 'Credenciales',
        value: 'Salesforce Trailhead Ranger y Agentblazer Champion 2026.',
      },
      {
        label: 'Idiomas',
        value:
          'Español (nativo) e Inglés (uso profesional para especificaciones, code reviews y reuniones con clientes).',
      },
    ],
  },
};
