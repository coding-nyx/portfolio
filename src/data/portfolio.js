// Authoritative public facts shared by the approved chapters and Rook.
export const RESUME_URL = '/resume-modern.pdf';

const coreFrameworks = [
  ['core-animation', 'Core Animation'],
  ['core-data', 'Core Data'],
  ['core-graphics', 'Core Graphics'],
  ['core-text', 'Core Text'],
];
const coreFrameworkScope = 'Zoho iOS apps and reusable components';
const coreFrameworkNames = coreFrameworks.map(([, name]) => name);

export const achievementsData = [
  {
    id: 'devils-circuit',
    title: 'Devils Circuit',
    category: 'Personal',
    event: 'Obstacle course race',
    year: '2022',
    status: 'Finisher',
    description: 'Completed Devils Circuit in 2022.',
    imageUrl: '/personal/devils-circuit.webp',
    imageAlt: "Devils Circuit medal photo in front of the event's finisher backdrop",
  },
  {
    id: 'wild-warrior',
    title: 'Wild Warrior',
    category: 'Personal',
    event: 'Obstacle course race',
    year: '2023',
    status: 'Finisher',
    description: 'Completed Wild Warrior in 2023.',
    imageUrl: '/personal/wild-warrior.webp',
    imageAlt:
      'Wild Warrior finisher holding a medal with a raised fist and mud-covered race clothes',
  },
];

export const awardsData = [
  {
    name: 'Smart India Hackathon',
    issuer: 'Participant',
    date: 'Aug 2020',
    description: 'Worked with a team to build a prototype during the Smart India Hackathon.',
  },
];

export const certificationsData = [
  {
    name: 'Model Context Protocol: Advanced topics',
    issuer: 'Anthropic (Claude Academy)',
    date: 'Nov 2026',
    credentialUrl: 'https://academy.claude.com/badges/4c2f2e63-48ea-41d9-aad9-738291465959',
  },
  {
    name: 'The AI-native SDLC playbook',
    issuer: 'Anthropic (Claude Academy)',
    date: 'Nov 2026',
  },
  {
    name: 'AI Capabilities and Limitations',
    issuer: 'Anthropic (Claude Academy)',
    date: 'Nov 2026',
    credentialUrl: 'https://academy.claude.com/badges/2520b8e1-c4ef-40ff-b5c1-f48a42569734',
  },
  {
    name: 'AI Fluency for builders',
    issuer: 'Anthropic (Claude Academy)',
    date: 'Nov 2026',
    credentialUrl: 'https://academy.claude.com/badges/baaaec90-f909-4f9f-ad94-e3f04b4b176a',
  },
  {
    name: 'Play Store Listing Certificate',
    issuer: 'Google (Play Academy)',
    date: 'Nov 2026',
    credentialUrl: 'https://www.credential.net/3ca83074-b7aa-45e3-b669-ece4629b6a4c',
  },
  {
    name: 'Programming for everybody (Getting started with python)',
    issuer: 'Coursera',
    date: 'Jul 2020',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/KYC47RL4MWRX',
  },
  {
    name: 'The Sustainable Development Goals – A global, transdisciplinary vision for the future',
    issuer: 'Coursera',
    date: 'Jul 2020',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/X3U4Y9FM3D2W',
  },
  {
    name: 'Step into Robotic process automation',
    issuer: 'GUVI Geek Networks, IITM Research Park',
    date: 'Jun 2020',
    credentialUrl: 'https://www.guvi.in/verify-certificate?id=L60K9a3H209160515l',
  },
  {
    name: 'Cybersecurity Essentials',
    issuer: 'Cisco',
    date: 'May 2020',
    credentialUrl: '',
  },
  {
    name: 'Entrepreneurship',
    issuer: 'Cisco',
    date: 'May 2020',
    credentialUrl: '',
  },
  {
    name: 'IT Academy: Network Virtualization Concepts',
    issuer: 'VMware',
    date: 'May 2020',
    credentialUrl: 'https://www.youracclaim.com/badges/bad87375-c32e-4daa-8dd1-c295373d0c91',
  },
  {
    name: 'IT Academy: Software Defined Storage Concepts',
    issuer: 'VMware',
    date: 'May 2020',
    credentialUrl: 'https://www.youracclaim.com/badges/25e83b93-d84d-4110-8718-ea597e5c88d5',
  },
  {
    name: 'Introduction to IoT',
    issuer: 'Cisco',
    date: 'May 2020',
    credentialUrl: '',
  },
  {
    name: 'Introduction to Packet Tracer',
    issuer: 'Cisco',
    date: 'May 2020',
    credentialUrl: '',
  },
  {
    name: 'Machine Learning for All',
    issuer: 'Coursera',
    date: 'May 2020',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/2F477P28WVLY',
  },
  {
    name: 'Predict Future Product Prices Using Facebook Prophet',
    issuer: 'Coursera',
    date: 'May 2020',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/TURLH426RU69',
  },
];

export const experienceData = [
  {
    company: 'Zoho',
    role: 'iOS Product Engineer',
    startDate: '2022-05',
    dates: 'May 2022 - Present',
    type: 'Full-time',
    description:
      'I work on iOS apps, reusable components and platform libraries at Zoho. My work spans requirements, prototyping, implementation and integration support. I’ve also contributed to app features and led UI and navigation redesign for a major app revamp.',
    frameworkExperience: `Used ${coreFrameworkNames.slice(0, -1).join(', ')} and ${coreFrameworkNames.at(-1)} in ${coreFrameworkScope}.`,
    uiWork: {
      title: 'UI layout and performance',
      summary: 'Adaptive navigation, spreadsheet scrolling and Kanban layout.',
      intro: 'Three layout problems from Zoho’s apps and reusable components.',
      examples: [
        {
          title: 'Adaptive product navigation',
          contextLabel: 'Scope',
          context:
            'App-wide UI redesign and navigation improvements as part of a major iOS app revamp.',
          analysisLabel: 'Adaptive layout',
          analysis:
            'Implemented a reusable three-panel split view for phone, landscape and iPad layouts. Switched between rail navigation and a tab bar based on available size and traitCollection.',
          changeLabel: 'Module integration',
          change:
            'Modules could plug directly into the layout and declare actions such as Add, Filter and Search. The parent layout supplied the navigation items and callbacks, keeping modules from duplicating navigation setup.',
          reasoningLabel: 'Ownership',
          reasoning:
            'Implemented the shared navigation layout, contributed to revamp planning, and led the UI and navigation redesign.',
        },
        {
          title: 'Spreadsheet scrolling',
          context:
            'Row scrolling started to stutter as the number of spreadsheet columns increased.',
          analysis:
            'Used Xcode Instruments to investigate the scrolling path. Collection-view layout-item creation accounted for the largest share of the profile, with repeated work in the layout.',
          change:
            'Cached layout attributes locally within UICollectionViewLayout to avoid repeatedly reindexing all cells. Measuring the sheet at 1,000 × 200 cells on two physical iPads put the median frame time at 16.67 ms, the 60 fps budget, on both; p99 frames measured 78 ms on the newer iPad and 607 ms on the older one during large column jumps.',
          reasoning:
            'Reuse layout information rather than recreate it on each pass. The cache stayed within the layout, where that information was needed.',
        },
        {
          title: 'Kanban column backgrounds',
          context:
            'Each column needed a background that followed both the number of cards and their varying heights.',
          analysis:
            'Sizing one background for the entire column would require knowing the full content height. The aim was to avoid measuring all the cards separately up front.',
          change:
            'Split the column background across the cells and the refresh-control background.',
          reasoning:
            "Compose the column's appearance from backgrounds that follow the existing layout, rather than calculate a separate full-column background size.",
        },
      ],
    },
    projects: [
      {
        id: 'reusable-product-ui',
        name: 'Shared iOS components',
        desc: 'Built reusable interface and data-visualization components used across Zoho product teams, and helped teams integrate them into their apps.',
        resumeSummary:
          'Built shared Kanban, spreadsheet and navigation components used by multiple product teams. Integrating a component takes about a day versus an estimated one to two months to build it from scratch.',
      },
      {
        id: 'platform-library-integration',
        name: 'iOS Platform Libraries and Feature Integration',
        desc: 'Building iOS libraries that make features like Contacts, Speech, Vision and Continuity easy for product teams to add, through one consistent interface instead of each team integrating the Apple frameworks itself. The feature pipelines behind them combine native capabilities, Zoho R&D libraries, custom models and external libraries or APIs, with bring-your-own-key support where applicable.',
        displayDesc:
          'Build shared libraries that give product teams a consistent way to integrate capabilities such as Contacts, Speech, Vision and Continuity.',
        resumeSummary:
          'Build shared iOS libraries so product teams can add Contacts, Speech, Vision and Continuity through a common API.',
      },
      {
        id: 'release-and-quality',
        name: 'Releases, code review and onboarding',
        desc: 'Ship iOS releases through the App Store and TestFlight, review code for iOS teams and have onboarded two interns.',
        resumeSummary:
          'Shipped iOS releases via the App Store and TestFlight. Review iOS code and onboarded two interns.',
      },
      {
        id: 'production-app-revamp',
        name: 'iOS App Revamp',
        desc: 'Contributed to revamp planning and led UI redesign and navigation improvements. Integrated updated web APIs and translated their responses for the mobile app. Also worked on feature additions, bug fixes, minor releases and minor backend API changes.',
        resumeSummary:
          'Led the UI and navigation redesign for a major iOS app revamp. Built an adaptive three-panel layout for iPhone and iPad and integrated updated web APIs.',
      },
      {
        id: 'adaptive-navigation-layout',
        name: 'Adaptive navigation layout',
        desc: 'Implemented a reusable three-panel split view for phone, landscape and iPad, switching between rail navigation and a tab bar based on size and traitCollection. Modules declared actions such as Add, Filter and Search; the parent layout supplied navigation items and callbacks.',
      },
      {
        id: 'spreadsheet-layout-performance',
        name: 'Spreadsheet scrolling',
        desc: 'Used Xcode Instruments to investigate spreadsheet scrolling stutter and repeated layout-item creation, then cached layout attributes in UICollectionViewLayout to avoid repeated reindexing as columns increased. Measured the sheet at 1,000 × 200 cells on two physical iPads: median frame time held at 16.67 ms, the 60 fps budget, on both, while p99 frames measured 78 ms on the newer iPad and 607 ms on the older one during large column jumps.',
        resumeSummary:
          'Traced spreadsheet stutter in Instruments to repeated layout work and cached UICollectionViewLayout attributes. On a 200,000-cell sheet, both iPads measured a 16.67 ms median frame time; p99 during large column jumps was 78 ms on the newer iPad and 607 ms on the older one.',
      },
      {
        id: 'kanban-column-layout',
        name: 'Kanban backgrounds',
        desc: 'Used cell and refresh-control backgrounds to handle Kanban columns with variable card counts and heights, avoiding separate measurement of the full column.',
      },
      {
        id: 'component-integration-support',
        name: 'Component Integration Support',
        desc: 'Shared components with product teams and helped them integrate the components into their apps.',
      },
      {
        id: 'component-integration-mcp',
        name: 'Component Integration MCP',
        desc: 'Built a Model Context Protocol (MCP) tool that gives developers access to component APIs and documentation. A product team uses it; in one integration, it reduced the time from about a day to under an hour.',
        resumeSummary:
          'Built an MCP tool for component APIs and docs; one integration took under an hour instead of about a day.',
      },
      {
        id: 'ai-sdlc-prototype',
        name: 'AI SDLC for UI components',
        desc: 'Implemented a prototype that plans component features and tests from a written spec, then generates component code and UI automation. Supports versioned updates and feature additions.',
        details: {
          intro:
            'The component spec carries the feature requirements and implementation decisions through planning, code generation and UI testing. The aim is to keep the implementation and its test expectations tied to the same requirements.',
          steps: [
            {
              title: 'Start with the component spec',
              body: 'The input describes the features the component needs and the implementation decisions it should follow.',
            },
            {
              title: 'Define the work and checks before code',
              body: 'The framework analyses the spec and produces development tasks, test cases and accessibility identifiers for UI automation. Testing is planned alongside the feature work from the start.',
            },
            {
              title: 'Prepare a plan for each platform',
              body: 'It creates implementation plans for the platforms where the component library is needed, targeting iOS and Android.',
            },
            {
              title: 'Generate implementation and UI automation',
              body: 'Component code and UI automation tests are generated alongside each other, so the workflow covers both building the UI and preparing checks for its behaviour.',
            },
          ],
          updates:
            'For a new version or feature addition, the workflow can start from the updated spec and prepare the corresponding implementation and testing work.',
        },
      },
    ],
  },
  {
    company: 'Zoho',
    role: 'Project Trainee',
    dates: 'Sep 2021 - May 2022',
    type: 'Trainee',
    description:
      'Worked with the mobile team on architecture, bug fixes and small feature updates.',
  },
  {
    company: 'Zoho',
    role: 'Intern',
    dates: 'Apr 2021 - Jun 2021',
    type: 'Internship',
    description: 'Learned Swift and the team’s iOS development workflow.',
  },
  {
    id: 'college-startup-work',
    company: 'Freelance · Startup projects',
    role: 'Android & React development',
    dates: '',
    timeline: false,
    description:
      'Built Android applications and React web apps for startups through freelance projects.',
  },
  {
    id: 'servion-internship',
    company: 'Servion Global Solutions',
    role: 'Intern',
    dates: 'Nov 2019 - Dec 2019',
    type: 'Internship',
    description: 'Web development with an enterprise software team.',
  },
];

export const interestsData = [
  'Obstacle Course Races',
  'Linux Customization',
  'System Architecture',
  'Retro Gaming',
  'Volunteering',
];

export const profileData = {
  volunteeringInterest: 'Interested in volunteering opportunities.',
  availability: {
    headline: 'Open to full-time roles and freelance projects',
    description:
      'Full-time mobile development roles and freelance software development across mobile, web and developer tooling.',
  },
  name: 'Raj Kumar S',
  roleTitle: 'iOS Product Engineer',
  bio: {
    preferredName: 'Rajkumar',
    primaryStack: ['Swift', 'UIKit', 'SwiftUI', 'SPM'],
    paragraphs: [
      'I’m an iOS engineer in Chennai who enjoys building thoughtful, reliable software. I work across the full development process—from exploring a problem and shaping the design to implementation, performance and delivery.',
      'I like the work that makes apps easier to use and easier to build on. That might mean rethinking how navigation works on a tablet, figuring out why a screen stutters, or turning a UI pattern into a component other developers can reuse.',
      'Outside work, I’ve built an Android client for self-hosted agents, a finance tracker for my own accounts, and a Linux image for a board I couldn’t find a reproducible build for. Away from the keyboard, I’m probably playing something retro or covered in mud at an obstacle course race.',
    ],
    personalLinkLabel: 'Race photos and other interests',
  },
  heroSummary:
    'I build iOS and Android apps, full-stack web apps and the reusable components other developers build on.',
  deliverySummary:
    'Contributed to iOS app features, fixes and releases at Zoho. For a major app revamp, integrated updated web APIs, contributed to planning, and led UI redesign and navigation improvements.',
  headline: 'Mobile and software engineer | iOS, Android and web development',
  location: 'Chennai, India',
  profileImage: '/profile.jpg',
  summary:
    'iOS engineer at Zoho since May 2022, working on apps, reusable UI components, platform libraries and developer tooling. Also builds Android and web software through personal and freelance projects.',
  resumeSummary:
    'iOS engineer experienced in app development, reusable components, performance and production delivery.',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/raj-kumar-s',
    email: 'hello@iamnyx.dev',
    github: 'https://github.com/coding-nyx',
  },
};

export const projects = [
  {
    id: 'hermes-companion',
    name: 'Hermes Companion',
    cardSummary:
      'Chat with self-hosted Hermes agents from Android or the web. The Android app handles pairing, device controls and notification forwarding.',
    featured: true,
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Tailscale', 'TypeScript', 'Web'],
    description:
      'Android app and TypeScript web client for Hermes, the self-hosted AI agent runtime. Both clients connect to the same agent fleet for pairing, chat, device control and notification forwarding.',
    resumeSummary:
      'Built a Kotlin and Jetpack Compose client for Hermes, a self-hosted AI agent runtime, with Tailscale pairing, chat, connection recovery and notification forwarding.',
    imageUrl: '/projects/hermes-companion-chat.webp',
    liveUrl: 'https://github.com/coding-nyx/hermes-companion-app/releases',
    repoUrl: 'https://github.com/coding-nyx/hermes-companion-app',
    status: 'Android releases available',
    scope: 'Personal project',
    relatedProjectId: 'hands',
    linkLabel: 'Releases / Download APK',
    availability: 'live',
    caseStudy: {
      problem:
        'Hermes is the self-hosted AI agent runtime; Companion provides Android and web clients for connecting to its agent fleet. The clients need a shared experience for pairing, chat and device control.',
      approach:
        'Built a Kotlin/Jetpack Compose Android app with Tailscale pairing, accessibility automation and connection recovery, alongside a TypeScript web client for pairing, chat, device control and notification forwarding.',
      scope: 'One personal project with Android and web clients.',
      evidence: 'Public Android source repository and published Android APK releases.',
      limitations:
        'Personal project with public source and Android releases. No usage or adoption figures are published.',
    },
    sourceLinks: [
      {
        label: 'Android source',
        url: 'https://github.com/coding-nyx/hermes-companion-app',
      },
    ],
    platforms: [
      {
        name: 'Android app',
        language: 'Kotlin',
        uiFramework: 'Jetpack Compose',
      },
      {
        name: 'Web client',
        language: 'TypeScript',
      },
    ],
  },
  {
    id: 'hands',
    name: 'Hands',
    aliases: ['Hermes Hands'],
    cardSummary:
      'An Android service that lets authorized agents use the phone screen or, on supported devices, a separate virtual display.',
    featured: true,
    tags: ['Android', 'Kotlin', 'Accessibility', 'Shizuku', 'MCP'],
    description:
      'Hands lets authorized agents operate Android apps on my phone or, on supported devices, a separate virtual display. It provides an authenticated API and an optional MCP adapter.',
    imageUrl: '/projects/hands-galaxy-s22.webp',
    imageAlt: 'Hands on Galaxy S22 showing the available work screens and control engines',
    imageCaption: 'Galaxy S22 demo · Hands control screen',
    imageLayout: 'portrait',
    resumeSummary:
      'Built a Kotlin service with Android Accessibility for the phone screen and a Shizuku-backed virtual display on supported Android 14+ devices. Ran Android Settings on the virtual display on a Galaxy S22.',
    status: 'Personal Android project',
    scope: 'Standalone Android automation engine',
    relatedProjectId: 'hermes-companion',
    caseStudy: {
      evidence:
        'On a Galaxy S22, I launched Android Settings and captured it on the agent’s virtual display while the physical screen was asleep. The screenshot shows the Hands controls used to select a work screen and control engine.',
      problem:
        'I wanted to let agents operate Android apps on my own phone without tying device control to a single agent runtime or occupying the physical screen during every task.',
      approach:
        'Built an Android service with two control paths. The user enables Android Accessibility for phone-screen interaction without ADB or root. On supported devices, Shizuku can run apps on a separate virtual display. An authenticated API gives clients a common interface, with an optional MCP adapter.',
      scope:
        'I built the Android app and service, the control backends and the MCP adapter. A client can connect independently of Hermes Companion.',
      limitations:
        'The separate virtual display requires Shizuku and a compatible Android 14+ device. The Galaxy S22 demo covers Android Settings, and support varies by device and app.',
    },
  },
  {
    id: 'tally',
    name: 'Tally',
    cardSummary:
      'Track accounts and budgets, review imported statements and keep separate INR and USD ledgers.',
    featured: false,
    tags: ['React', 'TypeScript', 'Local Storage', 'CSV / PDF', 'MCP'],
    description:
      'A personal finance tracker for multiple accounts, credit cards, loans and monthly budgets, with statement import and review, separate INR/USD ledgers and backup recovery. Includes MCP access for compatible AI clients through a stdio bridge and shared-ledger service.',
    resumeSummary:
      'Open-source React/TypeScript finance tracker for multiple accounts, credit cards, loans and budgets, with statement imports, recovery and REST/stdio MCP tools.',
    architecture: {
      title: 'Tally tool connection',
      note: 'Deployed application with shared-ledger tools and a stdio MCP bridge',
      steps: [
        { name: 'Compatible AI client', detail: 'Hermes, ChatGPT and other compatible clients' },
        { name: 'Local stdio MCP bridge', detail: 'Discovers tools and forwards typed calls' },
        { name: 'Private HTTPS REST service', detail: 'Shared-ledger operations' },
      ],
      branchesTitle: 'Tool groups',
      branches: [
        'Transactions',
        'Statements / imports',
        'Budgets / summaries',
        'Exports / recovery',
      ],
      foundations: [
        { name: 'PostgreSQL ledger', detail: 'Persistent shared workspace' },
        {
          name: 'Operation safeguards',
          detail: 'Revision checks, idempotent retries and frozen previews',
        },
      ],
    },
    imageUrl: '/projects/tally-dashboard.webp',
    imageAlt: 'Tally budget dashboard showing synthetic sample records',
    imageCaption: 'Budget dashboard · sample data',
    liveUrl: null,
    repoUrl: 'https://github.com/coding-nyx/tally',
    sourceLinks: [{ label: 'Source', url: 'https://github.com/coding-nyx/tally' }],
    status: 'Deployed · open source',
    scope: 'Personal web application',
    linksUnavailableReason: null,
    caseStudy: {
      problem:
        'Track multiple accounts, credit cards, loans and monthly budgets, turn transaction files into reviewed records, and make financial data accessible through a shared tool interface for AI clients.',
      approach:
        'Implemented a React/TypeScript personal finance tracker with multiple-account tracking, credit-card tracking, loan tracking and category budgets. Browser-local persistence supports separate INR/USD ledgers and integer minor-unit amounts. CSV and text-PDF imports include column mapping, date review and duplicate detection before confirmation. JSON backup, restore and migration support data recovery.',
      integration:
        'Implemented a stdio MCP bridge backed by a shared-ledger REST service for transaction entry and retrieval, statement upload/import, summaries and exports. Supports compatible AI clients, including Hermes and ChatGPT workflows.',
      scope:
        'Deployed personal web application with browser-local budgeting, a persistent private shared ledger and REST/MCP tooling. Browser-local and shared data are separate modes.',
      evidence:
        'Repository implementation includes import-review UI and tests for parsing, duplicate detection, date ambiguity and currency conflicts. Live read-only discovery verified 95 advertised tools, and service status reported persistent storage ready with statement features enabled.',
      limitations:
        'Text-PDF extraction is best effort; scanned and password-protected statements are unsupported. Browser-local records require backups. No public demo or usage figures are published.',
    },
  },
  {
    id: 'worktracker',
    name: 'WorkTracker',
    cardSummary: 'A Kanban board for coordinating agent tasks through the web UI, REST API or MCP.',
    featured: false,
    tags: ['TypeScript', 'Firebase', 'Next.js', 'MCP', 'Kanban'],
    description:
      'A shared task board for coordinating AI agents, with multiple Kanban boards, live updates, REST and MCP access, a command queue, and connector plugins.',
    imageUrl: '/projects/worktracker-kanban.webp',
    liveUrl: null,
    linksUnavailableReason:
      'The published deployment is currently unavailable. The public source repository remains available.',
    repoUrl: 'https://github.com/coding-nyx/worktracker',
    status: 'Open source',
  },
  {
    id: 'agent-os',
    name: 'Ara → Agent OS',
    aliases: ['Ara', 'Agent OS'],
    cardSummary:
      'A workspace in development that keeps personal data separate from the agents that use it. It follows the earlier Ara prototype.',
    featured: false,
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'MCP'],
    description:
      'Ara is deprecated and is being rebuilt as Agent OS. The successor is in development, bringing specialist agents, persistent personal data and coordinated workflows into a local-first workspace built on a pinned Hermes runtime.',
    resumeSummary:
      'In development: a local-first workspace for specialist AI agents, with a React/TypeScript dashboard, Python/FastAPI backend, PostgreSQL data library and Hermes-backed agent execution.',
    architecture: {
      title: 'Agent OS architecture',
      note: 'Successor in development; the earlier Ara prototype is deprecated.',
      steps: [
        { name: 'React / TypeScript dashboard' },
        { name: 'FastAPI service', detail: 'Profiles, data permissions and task coordination' },
        { name: 'Pinned Hermes runtime', detail: 'Native agent sessions and worker execution' },
      ],
      branchesTitle: 'Specialist profiles',
      branches: ['Ara', 'Scout', 'Titan', 'Ledger', 'Agnes', 'Atlas'],
      foundations: [
        {
          name: 'PostgreSQL data library',
          detail: 'Persistent datasets with explicit per-profile access',
        },
        {
          name: 'Durable execution',
          detail: 'Task receipts, isolated coding worktrees and node synchronization',
        },
      ],
      capabilities: [
        'MCP data access',
        'Coordinated agent teams',
        'Guarded computer-control integration',
      ],
    },
    imageUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/coding-nyx/agent-os',
    sourceLinks: [
      { label: 'Agent OS source', url: 'https://github.com/coding-nyx/agent-os' },
      { label: 'Earlier Ara prototype (deprecated)', url: 'https://agent-agnes-ai.web.app/' },
    ],
    status: 'In development · open source',
    developmentStatus: 'in-progress',
    scope: 'Personal open-source project',
    linksUnavailableReason:
      'Agent OS source is public; development is in progress. The earlier Ara prototype is deprecated and its source remains private. Its hosted interface last reviewed displayed the Nexus name; sign-in and agent functionality were not verified. This earlier preview is not an Agent OS demo.',
    caseStudy: {
      problem:
        'Evolve the earlier Ara multi-agent prototype into a local-first workspace where personal data persists independently of individual agents and access is granted explicitly.',
      approach:
        'Agent OS combines a React/TypeScript dashboard, Python/FastAPI backend and PostgreSQL data library with a pinned Hermes runtime. The implementation includes specialist profiles, scoped MCP data access, staged multi-agent execution with isolated coding worktrees, durable task receipts and node synchronization. Computer control uses explicit grants and operator approvals. The earlier Ara work included implementing specialist agents, orchestration, indexed Firestore memory retrieval and context compression, plus image analysis and web scraping.',
      scope:
        'Personal open-source successor project in development. Agent OS supplies the workspace, data services, coordination and integration; the pinned Hermes runtime supplies native agent execution. The deprecated Ara implementation was a separate React Native/Firestore prototype.',
      evidence:
        'Public Agent OS repository with implementation, regression tests and technical verification notes. The reviewed revision passed its GitHub validation workflow. This source review did not independently run Agent OS or validate physical-device control.',
      limitations:
        'Agent OS is in development, not a completed replacement or hosted demo. Physical-device control, remote desktop routing and broad platform support remain unverified; no high-frame-rate streaming or latency benchmark is claimed. Local-first storage does not imply all model inference runs locally. For the earlier Ara prototype, model context limits still apply and no published evaluation of persona consistency, retrieval quality or image-analysis accuracy is available.',
    },
  },
  {
    id: 'a0090-meta',
    name: 'RK3588 Linux Distribution',
    aliases: ['a0090-meta', 'a0090-meta (hub-11 OS)', 'hub-11 OS'],
    cardSummary:
      'A bootable Linux build for an RK3588 board, with a custom device tree and documented steps to reproduce the image.',
    featured: false,
    tags: ['Linux Kernel', 'RK3588', 'Device Tree', 'C'],
    description:
      'Linux OS distribution for an RK3588 NVR demo board, with a custom device-tree source and reproducible build steps.',
    imageUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/coding-nyx/a0090-meta',
    status: 'Open source · board bring-up',
    scope: 'Personal / open-source project',
    linksUnavailableReason: 'No hosted demo deployment; source repository only.',
    caseStudy: {
      problem:
        'An unsupported RK3588 NVR demo board needed a bootable, maintainable Linux distribution rather than a vendor image that could not be reproduced.',
      approach:
        'Produced a board device-tree source, assembled a FIT boot image, integrated kernel drivers against mainline Linux 6.18, and documented the build, flash and verification steps so the result is reproducible.',
      scope: 'Personal and open-source board enablement.',
      evidence:
        'Public repository containing a substantial board DTS plus kernel, config, patch, FIT, rootfs and recovery layout, with documented build and flash verification steps. The README also documents an unresolved Wi-Fi/AP limitation.',
      limitations:
        'Wi-Fi/AP support is an open limitation documented in the repository. No upstream merge is claimed.',
    },
  },
];

export const mobileTestingSkills = [
  { id: 'xcuitest', name: 'XCUITest', evidence: 'iOS UI test automation.' },
  { id: 'unit-testing', name: 'Unit testing', evidence: 'Testing individual units of code.' },
  { id: 'uiautomator', name: 'UI Automator', evidence: 'Android UI test automation.' },
  { id: 'appium', name: 'Appium', evidence: 'Cross-platform mobile UI test automation.' },
];

export const skillsData = [
  ...mobileTestingSkills.map((skill) => ({ ...skill, category: 'Testing' })),
  {
    id: 'concurrency',
    name: 'Concurrency',
    category: 'General',
    evidence: 'Experience managing concurrency across iOS and web development.',
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'Mobile',
    evidence:
      'Developed reusable UI and data-visualization components, including Kanban boards, spreadsheets and navigation, for Zoho iOS apps, from requirements analysis to product-team integration support.',
  },
  {
    id: 'uikit',
    name: 'UIKit',
    category: 'Mobile',
    evidence:
      'Prototyped collection views, table views and custom compositional layouts. Used Instruments to investigate spreadsheet scrolling and cached layout attributes locally within UICollectionViewLayout.',
  },
  {
    id: 'swiftui',
    name: 'SwiftUI',
    category: 'Mobile',
    evidence:
      'Explored List, LazyVStack, LazyHStack and hybrid UIKit/SwiftUI approaches while prototyping native product components.',
  },
  ...coreFrameworks.map(([id, name]) => ({
    id,
    name,
    category: 'Mobile',
    evidence: `Used ${name} in ${coreFrameworkScope}.`,
    experience: 'zoho-ios',
  })),
  {
    id: 'spm',
    name: 'SPM / packages',
    category: 'Mobile',
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Mobile',
  },
  {
    id: 'android-compose',
    name: 'Android / Compose',
    category: 'Mobile',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
  },
  {
    id: 'react-next',
    name: 'React / Next.js',
    category: 'Frontend',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Backend',
  },
  {
    id: 'catalyst',
    name: 'Zoho Catalyst',
    category: 'Backend',
    evidence:
      'Used Zoho Catalyst for MCP hosting, internal documentation hosting and issue-tracking tooling.',
  },
  {
    id: 'mcp',
    name: 'MCP / agent tooling',
    category: 'AI',
    evidence:
      'Developed a component integration MCP exposing APIs and documentation, currently used by a product team. Also built an AI SDLC prototype that takes a component spec through feature and test planning, platform plans, component generation and UI automation generation. The Experience section explains the workflow and versioned feature support.',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'OS',
  },
];
