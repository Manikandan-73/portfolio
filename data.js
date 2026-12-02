/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO DATA — Manikandan B
   Single source of truth preserving 100% of real portfolio & resume data
═══════════════════════════════════════════════════════════════ */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Manikandan B',
    fullName: 'Manikandan Baskar',
    role: 'Full Stack · AI Developer',
    degreeBadge: "B.Tech IT '28",
    status: 'AVAILABLE FOR WORK',
    statusAlt: 'OPEN TO OPPORTUNITIES',
    location: 'Coimbatore, India',
    email: 'bmanikandan066@gmail.com',
    phone: '+91 9840447577',
    github: 'https://github.com/Manikandan-73',
    githubRepos: 'https://github.com/Manikandan-73?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/manikandan-baskar-40ba8a327/',
    avatar: 'profile_bg.png',
    headline: 'I build things that think.',
    shortIntro:
      'B.Tech Information Technology student at KPRIET specializing in data structures, algorithms, and multi-threaded systems. Proven track record in designing secure application infrastructure and full-stack AI solutions.',
    aboutParagraphs: [
      "I'm Manikandan B — an Information Technology undergraduate at KPR Institute of Engineering and Technology (Class of 2028, CGPA 8.45). I specialize in core data structures, algorithms, and multi-threaded systems development.",
      'My passion lies in architecting secure application backends and high-performance full-stack solutions. Whether resolving critical race conditions in IoT telemetry services during my software internship at SGVL, enforcing ACID consistency with row-level locks in fintech payment engines (PayBuddy), or deploying Google Gemini AI platforms with Firestore tenant isolation (BizPilot), I ground my projects in rock-solid computer science fundamentals.',
      'I actively hone my problem-solving skills across LeetCode, HackerRank, and CodeChef, and build competition-grade systems in 24-hour hackathons.'
    ],
    focusAreas: [
      { icon: '⚡', text: 'Multi-threaded programming & concurrency control' },
      { icon: '🤖', text: 'Google Gemini AI financial intelligence & agents' },
      { icon: '🔒', text: 'Data integrity, ACID transactions & row-level locking' },
      { icon: '🏆', text: 'Algorithmic problem solving & hackathon builds' }
    ],
    codingProfiles: [
      { name: 'LeetCode', focus: 'DSA & Algorithms', icon: '⚡' },
      { name: 'HackerRank', focus: 'Problem Solving & SQL', icon: '◆' },
      { name: 'CodeChef', focus: 'Competitive Programming', icon: '★' }
    ]
  },

  routes: [
    { index: 0, id: 'overview',     num: '01', path: '/',             label: 'Overview',       hudTitle: '01 // OVERVIEW' },
    { index: 1, id: 'skills',       num: '02', path: '/skills',       label: 'Skills & Tools', hudTitle: '02 // SKILLS & TOOLS' },
    { index: 2, id: 'projects',     num: '03', path: '/projects',     label: 'Projects',       hudTitle: '03 // PROJECTS' },
    { index: 3, id: 'achievements', num: '04', path: '/achievements', label: 'Achievements',   hudTitle: '04 // ACHIEVEMENTS' },
    { index: 4, id: 'education',    num: '05', path: '/education',    label: 'Education',      hudTitle: '05 // EDUCATION' },
    { index: 5, id: 'contact',      num: '06', path: '/contact',      label: 'Contact',        hudTitle: '06 // CONTACT' }
  ],

  projects: [
    {
      num: '01',
      slug: 'bizpilot-ai',
      title: 'BizPilot AI',
      subtitle: 'AI-Powered MSME Financial Intelligence Platform',
      featured: true,
      planetTheme: 'amber',
      planetSize: 66,
      category: 'Full Stack · Generative AI',
      year: '2026',
      summary:
        'A comprehensive MSME financial intelligence platform featuring cash-flow forecasting, funding readiness, Credit Passport, Growth Intelligence reports, Google Gemini AI Business Assistant & Advisor, Firestore tenant isolation, and Razorpay subscriptions.',
      overview:
        'BizPilot AI empowers MSMEs to transform raw operational and ledger data into actionable financial strategy. Built with React 18, TypeScript, Firebase, and the Google Gemini API, it combines real-time analytics with an interactive Decision Lab supporting both English and Tamil.',
      highlights: [
        'Developed MSME financial intelligence workflows covering financial health analysis, cash-flow forecasting, funding readiness scoring, Credit Passport generation, and Growth Intelligence reports.',
        'Integrated Google Gemini AI for both a conversational Business Assistant and a Professional-only AI Advisor, paired with Firebase Authentication and strict Firestore organization-level data isolation.',
        'Implemented Razorpay Test Mode subscription workflows with server-side payment verification.',
        'Built a Decision Lab for financial scenario simulations powered by a centralized financial analysis engine with English/Tamil localization and dark/light themes.'
      ],
      tech: [
        'Google Gemini AI',
        'React 18',
        'TypeScript',
        'Firebase',
        'Firestore',
        'Razorpay',
        'Tailwind CSS',
        'Vite'
      ],
      skillIds: ['gemini', 'react', 'typescript', 'firebase', 'razorpay', 'tailwind', 'vite', 'js', 'vercel'],
      liveUrl: 'https://bizpilot-pi.vercel.app',
      githubUrl: 'https://github.com/Manikandan-73/BizPilot',
      previewModules: [
        { label: 'AI Engine', value: 'Google Gemini Business & Advisor' },
        { label: 'Multi-Tenancy', value: 'Firestore Org-Level Isolation' },
        { label: 'Payments', value: 'Razorpay Server-Verified Flow' },
        { label: 'Decision Lab', value: 'Bilingual (EN / TA) Simulations' }
      ]
    },
    {
      num: '02',
      slug: 'paybuddy',
      title: 'PayBuddy',
      subtitle: 'Digital Wallet & P2P Payment Gateway',
      featured: false,
      planetTheme: 'cyan',
      planetSize: 56,
      category: 'Backend · Distributed Systems',
      year: '2026',
      summary:
        'Production-inspired P2P digital wallet utilizing ACID compliance, deterministic row-level locking (SELECT ... FOR UPDATE), SHA-256 idempotency verification, and double-entry ledger bookkeeping.',
      overview:
        'PayBuddy is a full-stack digital wallet and peer-to-peer payment platform engineered to demonstrate rigorous financial consistency, deadlock-free concurrency control, and layered Node.js/MySQL backend architecture.',
      highlights: [
        'Engineered full-stack P2P wallet utilizing ACID compliance and deterministic row-level locking (SELECT ... FOR UPDATE ordered by wallet ID) to prevent reciprocal transfer deadlocks under high concurrency.',
        'Architected a double-entry immutable ledger where wallet balances act as fast snapshots and the ledger serves as the authoritative source of truth using exact DECIMAL(15,4) precision.',
        'Developed scalable RESTful APIs with Node.js, Express, and MySQL 8 (InnoDB), implementing short-lived JWT authentication and bcrypt password hashing.',
        'Implemented database-backed SHA-256 idempotency mechanisms (x-idempotency-key) to safely handle distributed network retries and eliminate duplicate transaction risks, containerized with Docker.'
      ],
      tech: [
        'Node.js',
        'Express.js',
        'MySQL 8 (InnoDB)',
        'Row-Level Locking',
        'ACID Transactions',
        'Idempotency',
        'Docker',
        'JWT',
        'JavaScript'
      ],
      skillIds: ['nodejs', 'express', 'mysql', 'dbms', 'concurrency', 'acid', 'idempotency', 'docker', 'js', 'rest', 'networks', 'git'],
      liveUrl: null,
      githubUrl: 'https://github.com/Manikandan-73/Pay_buddy',
      previewModules: [
        { label: 'Consistency', value: 'Double-Entry Ledger + ACID' },
        { label: 'Lock Strategy', value: 'Deterministic SELECT ... FOR UPDATE' },
        { label: 'Retry Safety', value: 'SHA-256 x-idempotency-key' },
        { label: 'Deployment', value: 'Docker + MySQL 8 InnoDB' }
      ]
    },
    {
      num: '03',
      slug: 'nist-data-sanitizer',
      title: 'NIST SP 800-88 Data Sanitizer',
      subtitle: 'Cross-Platform Storage Wiping & QR Certification',
      featured: false,
      planetTheme: 'teal',
      planetSize: 52,
      category: 'Systems · Hardware Security',
      year: '2025',
      summary:
        "Cross-platform, production-ready storage sanitization tool compliant with NIST SP 800-88 standards for HDDs, SSDs, and NVMe drives with tamper-proof QR certification (TRIXATHON '25).",
      overview:
        "Built during TRIXATHON '25 at Sengunthar College, this utility addresses enterprise e-waste and secure decommissioning by performing verifiable NIST SP 800-88 compliant media sanitization across heterogeneous storage drives.",
      highlights: [
        'Developed a cross-platform, production-ready data wiping tool compliant with NIST SP 800-88 Clear and Purge standards across HDDs, SSDs, and NVMe drives.',
        'Implemented tamper-proof QR certification generation providing verifiable cryptographic proof of media sanitization and audit trails.',
        'Engineered low-level OS storage interface routines ensuring reliable block-level verification and hardware safety.'
      ],
      tech: ['NIST SP 800-88', 'C', 'Python', 'Operating Systems', 'QR Cryptography', "TRIXATHON '25"],
      skillIds: ['c', 'python', 'os', 'git'],
      liveUrl: null,
      githubUrl: null,
      internalRef: '/experience',
      previewModules: [
        { label: 'Standard', value: 'NIST SP 800-88 Compliant' },
        { label: 'Hardware Scope', value: 'HDD / SSD / NVMe Drives' },
        { label: 'Verification', value: 'Tamper-Proof QR Certificate' },
        { label: 'Origin', value: "TRIXATHON '25 — Sengunthar College" }
      ]
    },
    {
      num: '04',
      slug: 'berc',
      title: 'BERC ML Pipeline',
      subtitle: 'Business Entity Resolution Machine Learning Pipeline',
      featured: false,
      planetTheme: 'amber',
      planetSize: 54,
      category: 'Machine Learning · Data Engineering',
      year: '2026',
      summary:
        'Multi-source business entity resolution system resolving noisy enterprise records using multi-stage blocking, non-linear string similarity features, and LightGBM optimized for macro F0.5.',
      overview:
        'Designed for the Business Entity Resolution Challenge, BERC deduplicates and aligns noisy business records across three independent enterprise data sources into a single verified reference dataset.',
      highlights: [
        'Implemented multi-stage blocking combining country filtering, prefix indexing, phonetic encoding, and RapidFuzz candidate retrieval to prune pairwise comparisons cleanly.',
        'Engineered rich pairwise similarity features across normalized legal names, addresses, and Jaccard token overlaps.',
        'Trained an entity-split LightGBM classification engine with threshold optimization tuned specifically for the precision-heavy macro F0.5 evaluation metric.'
      ],
      tech: ['Python', 'LightGBM', 'RapidFuzz', 'Scikit-learn', 'Pandas', 'Feature Engineering'],
      skillIds: ['python', 'lightgbm', 'dsa', 'git'],
      liveUrl: null,
      githubUrl: 'https://github.com/Manikandan-73/BERC',
      previewModules: [
        { label: 'Blocking', value: 'Phonetic + Prefix + RapidFuzz' },
        { label: 'Model', value: 'Entity-Split LightGBM' },
        { label: 'Metric Target', value: 'Precision-Focused Macro F0.5' },
        { label: 'Pipeline', value: 'Preprocess → Block → Features → Predict' }
      ]
    },
    {
      num: '05',
      slug: 'career-ai',
      title: 'Career AI Advisor',
      subtitle: 'Advisory Chatbot & Skills Assessment Platform',
      featured: false,
      planetTheme: 'cyan',
      planetSize: 48,
      category: 'AI Applications · Hackathon',
      year: '2025',
      summary:
        '24-hour BIT Hackathon platform combining an AI-driven career advisor chatbot, interactive skill assessment modules, and learning roadmap generation — achieving 85% user satisfaction across 20+ testers.',
      overview:
        'Created during a 24-hour sprint at the BIT Hackathon (Bannari Amman Institute), Career AI guides students from skill gap evaluation to personalized career tracks via conversational AI and structured assessments.',
      highlights: [
        'Built an end-to-end AI career advisor chatbot and Express.js API proxy within a 24-hour hackathon sprint.',
        'Created dedicated interactive assessment, resource library, and advisor interfaces in responsive HTML/CSS/JavaScript.',
        'Validated with 20+ live student testers, achieving an 85% user satisfaction rating on career suggestion accuracy.'
      ],
      tech: ['Node.js', 'Express.js', 'JavaScript', 'HTML5 & CSS3', 'AI Chat API', 'BIT Hackathon'],
      skillIds: ['nodejs', 'express', 'js', 'html-css', 'rest'],
      liveUrl: null,
      githubUrl: 'https://github.com/Manikandan-73/chatbot',
      previewModules: [
        { label: 'Sprint Window', value: '24-Hour BIT Hackathon' },
        { label: 'Validation', value: '20+ Live Student Testers' },
        { label: 'Accuracy Score', value: '85% User Satisfaction' },
        { label: 'Modules', value: 'Advisor · Assessment · Resources' }
      ]
    },
    {
      num: '06',
      slug: 'web-intelligence',
      title: 'Web Intelligence Suite',
      subtitle: 'Automated Extraction & Visualisation Pipeline',
      featured: false,
      planetTheme: 'teal',
      planetSize: 46,
      category: 'Automation · Data Extraction',
      year: '2025',
      summary:
        'Automated web data extraction toolkit pairing headless Selenium for JS-rendered web applications with high-throughput BeautifulSoup parsing and exploratory visual analytics.',
      overview:
        'A modular Python scraping and visualization suite built to capture structured records from both static HTML endpoints and dynamic browser-rendered portals, followed by automated chart generation.',
      highlights: [
        'Built headless Selenium drivers to navigate dynamic JavaScript-rendered workflows and extract structured records reliably.',
        'Implemented fast BeautifulSoup HTML parsing pipelines for static and semi-structured pages.',
        'Developed exploratory data visualization scripts to transform scraped datasets into clear analytical insights.'
      ],
      tech: ['Python', 'Selenium', 'BeautifulSoup', 'Data Visualisation', 'Automation'],
      skillIds: ['python', 'selenium', 'git', 'vscode'],
      liveUrl: null,
      githubUrl: 'https://github.com/Manikandan-73/web-scrapping',
      previewModules: [
        { label: 'Dynamic Engine', value: 'Headless Selenium WebDriver' },
        { label: 'Static Parser', value: 'BeautifulSoup4 DOM Pipeline' },
        { label: 'Output Layer', value: 'Exploratory Visual Analytics' },
        { label: 'Language', value: 'Python 3' }
      ]
    }
  ],

  skillsTree: {
    core: {
      id: 'core-hub',
      label: 'CS Core & Engineering',
      summary: 'Foundational B.Tech IT discipline powering every system, algorithm, and application.'
    },
    branches: [
      {
        id: 'core-cs',
        label: 'Languages & Core CS',
        color: '#F59E0B',
        nodes: [
          { id: 'java', label: 'Java', level: 'Core', detail: 'Object-oriented systems, collections, and multithreaded programming.' },
          { id: 'python', label: 'Python', level: 'Core', detail: 'ML pipelines, data engineering, automation, and security tooling.' },
          { id: 'c', label: 'C', level: 'Core', detail: 'Low-level systems programming, memory models, and OS storage utilities.' },
          { id: 'js', label: 'JavaScript (ES6+)', level: 'Core', detail: 'Full-stack async programming across Node.js services and interactive UIs.' },
          { id: 'dsa', label: 'DSA', level: 'Core', detail: 'Data Structures & Algorithms practiced on LeetCode, HackerRank & CodeChef.' },
          { id: 'oop', label: 'OOP', level: 'Core', detail: 'Clean modular class architecture used in IoT-EdTech telemetry services.' },
          { id: 'os', label: 'Operating Systems', level: 'Core', detail: 'Process synchronization, threads, storage I/O, and memory management.' },
          { id: 'dbms', label: 'DBMS & SQL', level: 'Core', detail: 'Relational schema design, indexing, InnoDB locking, and SQL queries.' },
          { id: 'networks', label: 'Computer Networks', level: 'Core', detail: 'HTTP/REST protocols, concurrent socket connections, and retry semantics.' }
        ]
      },
      {
        id: 'frontend',
        label: 'Frontend',
        color: '#38BDF8',
        nodes: [
          { id: 'react', label: 'React 18', level: 'Production', detail: 'Component architectures, stateful dashboards, and Gemini AI workflows.' },
          { id: 'typescript', label: 'TypeScript', level: 'Production', detail: 'Type-safe frontend models and financial simulation engines.' },
          { id: 'tailwind', label: 'Tailwind CSS', level: 'Production', detail: 'Responsive utility styling with dark/light theme support.' },
          { id: 'vite', label: 'Vite', level: 'Production', detail: 'Fast build tooling and modern ES module bundling.' },
          { id: 'html-css', label: 'HTML5 & CSS3', level: 'Production', detail: 'Semantic markup, responsive CSS Grid/Flexbox, and SVG/Canvas motion.' }
        ]
      },
      {
        id: 'backend',
        label: 'Backend & AI',
        color: '#2DD4BF',
        nodes: [
          { id: 'concurrency', label: 'Concurrency & Threads', level: 'Specialty', detail: 'Race condition elimination, deterministic lock ordering, and thread safety.' },
          { id: 'acid', label: 'ACID & Row Locking', level: 'Specialty', detail: 'Pessimistic SELECT ... FOR UPDATE locking and double-entry ledgers.' },
          { id: 'idempotency', label: 'Idempotency', level: 'Specialty', detail: 'SHA-256 request verification preventing duplicate distributed retries.' },
          { id: 'nodejs', label: 'Node.js', level: 'Production', detail: 'Scalable async backend runtimes and layered service architectures.' },
          { id: 'express', label: 'Express.js', level: 'Production', detail: 'RESTful APIs, middleware pipelines, JWT auth, and bcrypt security.' },
          { id: 'rest', label: 'RESTful APIs', level: 'Production', detail: 'Structured Route → Controller → Service → Repository APIs.' },
          { id: 'gemini', label: 'Google Gemini AI', level: 'Production', detail: 'Conversational business copilots and domain-specific AI advisors.' },
          { id: 'lightgbm', label: 'LightGBM & ML', level: 'Applied', detail: 'Feature engineering, RapidFuzz blocking, and macro F0.5 tuning.' }
        ]
      },
      {
        id: 'tools',
        label: 'Tools & Infra',
        color: '#A78BFA',
        nodes: [
          { id: 'git', label: 'Git & GitHub', level: 'Daily', detail: 'Version control, branching workflows, and open-source collaboration.' },
          { id: 'vscode', label: 'VS Code', level: 'Daily', detail: 'Primary IDE with debugging, linting, and multi-language tooling.' },
          { id: 'mysql', label: 'MySQL 8 (InnoDB)', level: 'Production', detail: 'ACID transactional relational database with DECIMAL precision.' },
          { id: 'firebase', label: 'Firebase / Firestore', level: 'Production', detail: 'Authentication, organization-level security rules, and real-time storage.' },
          { id: 'docker', label: 'Docker', level: 'Production', detail: 'Containerized application microservices and reproducible environments.' },
          { id: 'razorpay', label: 'Razorpay', level: 'Applied', detail: 'Subscription checkout workflows with server-side payment verification.' },
          { id: 'selenium', label: 'Selenium & BS4', level: 'Applied', detail: 'Automated extraction across dynamic JS apps and static HTML.' },
          { id: 'vercel', label: 'Vercel & Linux', level: 'Production', detail: 'Cloud deployments, shell scripting, and production hosting.' }
        ]
      }
    ]
  },

  experienceWaypoints: [
    {
      id: 'sgvl',
      year: 'Dec 2025 – Jan 2026',
      type: 'Internship',
      title: 'Software Intern',
      org: 'SGVL',
      location: 'Remote / India',
      status: 'CURRENT / LATEST',
      summary:
        'Engineered backend telemetry architecture for an IoT-EdTech platform and eliminated concurrency race conditions.',
      achievements: [
        'Architected backend modules for an IoT-EdTech platform, implementing clean object-oriented design patterns to manage real-time device telemetry data.',
        'Debugged critical race conditions during concurrent server connections, improving system deployment reliability by 15%.'
      ],
      tools: ['OOP', 'Backend Modules', 'Concurrency Control', 'Race Condition Debugging', 'IoT Telemetry']
    },
    {
      id: 'trixathon',
      year: '2025',
      type: 'Hackathon',
      title: "TRIXATHON '25 — Participant",
      org: 'Sengunthar College',
      location: 'Tamil Nadu, India',
      status: 'ACHIEVEMENT',
      summary:
        'Built a production-ready NIST SP 800-88 storage sanitization utility with cryptographic QR verification.',
      achievements: [
        'Developed a cross-platform, production-ready NIST SP 800-88 compliant data wiping tool for HDDs, SSDs, and NVMe drives.',
        'Implemented tamper-proof QR certification generation for verifiable proof of media erasure.'
      ],
      tools: ['NIST SP 800-88', 'C / Python', 'QR Certification', 'Storage Security'],
      projectSlug: 'nist-data-sanitizer'
    },
    {
      id: 'bithack',
      year: '2025',
      type: 'Hackathon',
      title: 'BIT Hackathon — Participant',
      org: 'Bannari Amman Institute',
      location: 'Sathyamangalam, India',
      status: 'ACHIEVEMENT',
      summary:
        'Delivered an AI-driven career advisory chatbot validated live by student testers in a 24-hour sprint.',
      achievements: [
        'Created an AI career advisor chatbot serving 20+ student testers during a 24-hour hackathon.',
        'Achieved 85% user satisfaction on career suggestion accuracy with interactive skill assessment flows.'
      ],
      tools: ['Node.js', 'Express.js', 'AI Chat API', 'JavaScript', 'HTML/CSS'],
      projectSlug: 'career-ai'
    },
    {
      id: 'kpriet',
      year: '2024 – 2028',
      type: 'Education',
      title: 'B.Tech in Information Technology',
      org: 'KPR Institute of Engineering and Technology',
      location: 'Coimbatore, India',
      status: 'CGPA: 8.45',
      summary:
        'Undergraduate engineering degree focusing on Data Structures, Algorithms, OS, DBMS, Computer Networks, and multi-threaded systems.',
      achievements: [
        'Maintaining a current CGPA of 8.45 across core computer science and IT engineering coursework.',
        'Active algorithmic problem solver across LeetCode, HackerRank, and CodeChef.'
      ],
      tools: ['Java', 'Python', 'C', 'DSA', 'OS', 'DBMS', 'Computer Networks', 'SQL']
    },
    {
      id: 'jayarani',
      year: 'Pre-2024',
      type: 'Education',
      title: 'Higher & Senior Secondary',
      org: 'Jayarani Matric Higher Secondary School',
      location: 'India',
      status: '96% / 91%',
      summary:
        'Strong academic foundation in mathematics, physics, and computer science.',
      achievements: [
        'Higher Secondary (Class 12): 96%',
        'Senior Secondary (Class 10): 91%'
      ],
      tools: ['Mathematics', 'Computer Science', 'Analytical Foundations']
    }
  ],

  infoOrbs: [
    { id: 'orb-cgpa', label: 'KPRIET · B.Tech IT (2024–2028)', highlight: 'Current CGPA: 8.45 · Specializing in DSA & Multi-threaded Systems' },
    { id: 'orb-bizpilot', label: 'BizPilot AI · Live on Vercel', highlight: 'Gemini Business Assistant + Bilingual EN/TA Financial Decision Lab' },
    { id: 'orb-paybuddy', label: 'PayBuddy · Concurrency Control', highlight: 'Deterministic SELECT ... FOR UPDATE Locking & SHA-256 Idempotency' },
    { id: 'orb-sgvl', label: 'SGVL · Software Intern', highlight: 'Eliminated race conditions in IoT telemetry · +15% deployment reliability' },
    { id: 'orb-hackathons', label: 'Hackathons · Real-World Builds', highlight: 'BIT Hackathon (85% AI accuracy) & TRIXATHON ’25 (NIST SP 800-88 QR)' },
    { id: 'orb-academics', label: 'Academic Foundations', highlight: 'Jayarani Matric School: 96% (12th) & 91% (10th) · LeetCode / CodeChef' }
  ]
};
