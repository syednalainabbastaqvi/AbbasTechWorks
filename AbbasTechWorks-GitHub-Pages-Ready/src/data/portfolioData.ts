import type {
  ContactProfile,
  ProjectItem,
  ServiceItem,
  SkillGroup,
} from '../types/portfolio';

const BASE_URL = import.meta.env.BASE_URL;

export const BRAND = {
  name: 'AbbasTechWorks',
  owner: 'Abbas',
  title: 'Computer Engineer | Web Developer | PCB Designer',
  heroImage: `${BASE_URL}src/assets/images/abbas_hero_portrait_1797708037942.jpg`,
  heroImageAlt: 'Studio portrait of Abbas, Computer Engineer, Web Developer, and PCB Designer',
  tagline:
    'I engineer reliable systems from circuit board to browser — pairing modern web development with C++, Python, AVR Assembly, and custom PCB design.',
  aboutLead:
    'AbbasTechWorks is the engineering studio and personal portfolio of Abbas, focused on bridging physical hardware and clean, responsive software.',
  aboutBody: [
    'My work spans the full computing stack: designing multi-layer printed circuit boards and low-level AVR Assembly firmware on one end, and crafting fast, maintainable web applications with HTML, CSS, and JavaScript on the other.',
    'Whether building a custom microcontroller carrier board, automating workflows in Python and C++, or launching a crisp portfolio website, I prioritize clarity, predictable performance, and clean documentation over unnecessary complexity.',
  ],
};

/**
 * Update these links directly to point to your live accounts and preferred inbox.
 */
const WHATSAPP_DEFAULT_MESSAGE =
  'Hello! I visited your portfolio and would like to discuss a project with you.';

export const CONTACT_PROFILE: ContactProfile = {
  email: 'nalainsha512@gmail.com',
  phone: '03198276212',
  phoneHref: 'tel:03198276212',
  whatsappNumber: '+923198276212',
  whatsappUrl: 'https://wa.me/923198276212',
  whatsappLabel: '+923198276212',
  whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,
  whatsappQueryUrl: `https://wa.me/923198276212?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`,
  linkedinUrl: 'https://www.linkedin.com/in/syednalainabbastaqvi',
  linkedinLabel: 'linkedin.com/in/syednalainabbastaqvi',
  githubUrl: 'https://github.com/syednalainabbastaqvi',
  githubLabel: 'github.com/syednalainabbastaqvi',
  instagramUrl: 'https://www.instagram.com/syednalainabbastaqvi',
  instagramLabel: 'instagram.com/syednalainabbastaqvi',
  facebookUrl: 'https://www.facebook.com/syednalainabbastaqvi',
  facebookLabel: 'facebook.com/syednalainabbastaqvi',
};

export const DISCIPLINE_PILLARS = [
  {
    index: '01',
    label: 'Web Engineering',
    detail: 'Responsive interfaces with HTML, CSS, and JavaScript',
  },
  {
    index: '02',
    label: 'Embedded & Systems',
    detail: 'Deterministic C++, Python tooling, and AVR Assembly',
  },
  {
    index: '03',
    label: 'PCB Layout & Hardware',
    detail: 'Schematic capture, routing, and fabrication-ready files',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web',
    index: '01',
    title: 'Web Development',
    summary: 'Clean, accessible, responsive frontends engineered for speed and clarity.',
    skills: [
      {
        name: 'HTML',
        scope: 'Semantic structure, accessibility, SEO markup, and clean document outlines.',
        focus: 'Markup & SEO',
      },
      {
        name: 'CSS',
        scope: 'Responsive layouts with Grid, Flexbox, fluid typography, and smooth motion.',
        focus: 'Layout & UI',
      },
      {
        name: 'JavaScript',
        scope: 'Interactive interfaces, DOM state management, REST integrations, and modular code.',
        focus: 'Client Logic',
      },
    ],
  },
  {
    id: 'systems',
    index: '02',
    title: 'Software & Firmware',
    summary: 'Structured programming from high-level automation down to bare-metal registers.',
    skills: [
      {
        name: 'C++',
        scope: 'Object-oriented systems code, data structures, algorithms, and microcontroller firmware.',
        focus: 'Systems Code',
      },
      {
        name: 'Python',
        scope: 'Scripting, hardware test automation, data parsing, and utility tooling.',
        focus: 'Automation',
      },
      {
        name: 'AVR Assembly',
        scope: 'Register-level programming, hardware timers, interrupts, GPIO, and PWM timing.',
        focus: 'Low-Level',
      },
    ],
  },
  {
    id: 'hardware',
    index: '03',
    title: 'Hardware Engineering',
    summary: 'Practical circuit boards designed with manufacturability and signal integrity in mind.',
    skills: [
      {
        name: 'PCB Design',
        scope: 'Schematic capture, component footprints, multi-layer routing, DRC, and Gerber exports.',
        focus: 'Board Layout',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'soc-carrier-pcb',
    title: 'Multi-Layer SoC Controller PCB',
    category: 'pcb',
    categoryLabel: 'PCB Design',
    year: '2026',
    summary:
      'Custom four-layer matte-black controller board with USB-C power delivery, matched signal routing, and ENIG edge pads.',
    details:
      'A fabrication-ready four-layer printed circuit board concept engineered for compact embedded control applications. The layout separates analog and high-speed digital return paths over continuous ground planes, integrates ESD protection at the USB-C port, and exposes clean breakout pads for bench debugging.',
    highlights: [
      '4-layer stackup with solid internal ground and power reference planes',
      'USB-C receptacle with TVS protection and decoupled power rails',
      'Length-matched signal routing and clear silkscreen test-point labeling',
      'Full DRC check with fabrication-ready Gerber and BOM outputs',
    ],
    stack: ['PCB Design', 'Schematic Capture', '4-Layer Layout', 'USB-C'],
    image: `${BASE_URL}src/assets/images/project_pcb_controller_1797708038878.jpg`,
    imageAlt: 'Macro photograph of a custom matte-black four-layer microcontroller PCB with gold pads and USB-C connector',
    featured: true,
    repoUrl: 'https://github.com/syednalainabbastaqvi',
  },
  {
    id: 'avr-timing-bench',
    title: 'AVR Precision Timing & Logic Lab',
    category: 'embedded',
    categoryLabel: 'Embedded & Firmware',
    year: '2026',
    summary:
      'Cycle-accurate AVR Assembly routines verified against logic analyzer traces and dual-channel oscilloscope waveforms.',
    details:
      'Low-level microcontroller firmware written directly in AVR Assembly and C++ for deterministic pulse generation, hardware interrupt handling, and serial protocol debugging. Signal timing budgets are validated directly on the bench with logic probing and waveform inspection.',
    highlights: [
      'Zero-overhead timer/counter ISRs crafted in AVR Assembly',
      'Configurable PWM duty-cycle control via register manipulation',
      'UART diagnostic loop for real-time parameter inspection',
      'Logic analyzer verification across timing edge cases',
    ],
    stack: ['AVR Assembly', 'C++', 'Hardware Timers', 'Logic Analysis'],
    image: `${BASE_URL}src/assets/images/project_avr_embedded_1797708039742.jpg`,
    imageAlt: 'Embedded engineering bench with logic analyzer probes connected to a dark microcontroller board and oscilloscope waveforms',
    repoUrl: 'https://github.com/syednalainabbastaqvi',
  },
  {
    id: 'abbastechworks-web',
    title: 'AbbasTechWorks Portfolio Architecture',
    category: 'web',
    categoryLabel: 'Web Development',
    year: '2026',
    summary:
      'Fast, SEO-structured dark portfolio engineered with modular components, responsive layouts, and smooth compositor motion.',
    details:
      'A production-ready personal engineering site built to present both hardware and software work without visual clutter. Engineered with semantic HTML, responsive fluid grids, clean JavaScript interactivity, structured Schema.org metadata, and persistent local editing for career updates.',
    highlights: [
      'Responsive grid architecture tuned for mobile, tablet, and desktop',
      'Semantic HTML, OpenGraph cards, and Schema.org JSON-LD metadata',
      'Client-side filterable project gallery with lightbox inspection',
      'Editable Experience and Education records saved in browser storage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    image: `${BASE_URL}src/assets/images/project_web_platform_1797708039722.jpg`,
    imageAlt: 'Minimalist dark engineering studio monitor showing a structured web interface with subtle blue-purple ambient lighting',
    liveUrl: '#home',
    repoUrl: 'https://github.com/syednalainabbastaqvi',
  },
  {
    id: 'enclosed-sensor-node',
    title: 'Enclosed Sensor Acquisition Node',
    category: 'pcb',
    categoryLabel: 'Hardware & Python',
    year: '2026',
    summary:
      'Compact aluminum-housed sensor interface paired with C++ firmware and Python desktop data-logging scripts.',
    details:
      'An integrated hardware-software build pairing a compact PCB and shielded aluminum housing with host-side Python automation. C++ firmware handles reliable packet framing while Python utilities parse, validate, and archive captured sensor readings.',
    highlights: [
      'Compact PCB footprint designed around CNC enclosure mounting points',
      'Shielded coaxial interface for clean signal acquisition',
      'Checksummed C++ serial framing for robust host communication',
      'Python automation scripts for CSV capture and quick plotting',
    ],
    stack: ['PCB Design', 'C++', 'Python', 'Serial Telemetry'],
    image: `${BASE_URL}src/assets/images/project_sensor_gateway_1797708041401.jpg`,
    imageAlt: 'Open matte-black CNC aluminum enclosure beside a compact sensor PCB and braided blue coaxial cable',
    repoUrl: 'https://github.com/syednalainabbastaqvi',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Development',
    description:
      'Custom, responsive websites and front-end web applications built with clean HTML, CSS, and JavaScript—structured for speed, accessibility, and easy maintenance.',
    deliverables: ['Responsive UI', 'Clean Architecture', 'SEO Basics', 'Performance Tuning'],
  },
  {
    id: 'portfolio-websites',
    index: '02',
    title: 'Portfolio Websites',
    description:
      'Tailored personal and studio portfolios for engineers, developers, and creators that showcase projects, skills, and services with clarity and authority.',
    deliverables: ['Custom Design', 'Project Showcases', 'Mobile Optimization', 'Contact Setup'],
  },
  {
    id: 'pcb-design',
    index: '03',
    title: 'PCB Design',
    description:
      'Schematic capture and printed circuit board layouts for microcontroller projects, prototypes, and custom electronics with clean routing and verified outputs.',
    deliverables: ['Schematics', '2–4 Layer Routing', 'DRC Verification', 'Gerber & BOM'],
  },
  {
    id: 'technical-solutions',
    index: '04',
    title: 'Technical Solutions',
    description:
      'Focused engineering help across C++ programming, Python automation scripts, AVR Assembly debugging, and bridging hardware devices with web tools.',
    deliverables: ['C++ & Python Tools', 'AVR Firmware', 'Code Debugging', 'System Integration'],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'pcb', label: 'PCB Design' },
  { id: 'embedded', label: 'Embedded & C++' },
  { id: 'web', label: 'Web Development' },
] as const;
