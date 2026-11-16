import { GitJourney, GitCommitRef, ContributorRef, getGitJourneyForProject } from './gitJourneys';
export type { GitJourney, GitCommitRef, ContributorRef };

export interface ProjectMilestone {
  phase: string;
  date: string;
  title: string;
  narrative: string;
  architecturalBreakthrough: string;
}

export interface Project {
  id: string;
  name: string;
  domain: string;
  category: 'AI & Observability' | 'Developer Tools & AST' | 'Distributed & Platforms' | 'Computer Vision & Edge' | 'Civic Tech & EdTech' | 'Hackathon Victors' | 'Foundational Systems';
  tagline: string;
  inceptionPrompt: string;
  originYear: string;
  currentStage: 'Production Hardened' | 'Active Evolution' | 'Hackathon Victor' | 'Open Source Platform' | 'Research Prototype';
  summary: string;
  
  inception: {
    problemSpace: string;
    theSpark: string;
    initialExperiment: string;
  };
  theHurdle: {
    bottleneck: string;
    thePivot: string;
  };
  theSystem: {
    coreArchitecture: string;
    deliverables: string[];
    technologies: string[];
  };
  whereItIsToday: {
    liveState: string;
    metrics: { label: string; value: string }[];
    futureHorizon: string;
  };

  stars: number;
  forks: number;
  githubUrl: string;
  accentColor: string;
  cardArtworkType: string;
  milestones: ProjectMilestone[];
  gitJourney: GitJourney;
}

const RAW_PROJECTS: Omit<Project, 'gitJourney'>[] = [
  // --- FLAGSHIP 1: MIMIR ---
  {
    id: 'mimir',
    name: 'MIMIR',
    domain: 'AI & Observability Systems',
    category: 'AI & Observability',
    tagline: 'Observation-driven behavioral intelligence',
    inceptionPrompt: 'What if an AI assistant never required you to write prompts, but observed your system traces to infer your next move?',
    originYear: '2025',
    currentStage: 'Active Evolution',
    summary: 'Autonomous pattern recognition engine that infers developer context from real-world telemetry and generates predictive micro-workflows.',
    inception: {
      problemSpace: 'Developers spend 40% of their workday context-switching between IDE tabs, terminals, and documentation. Chatbots create friction by demanding manual prompts for every single query.',
      theSpark: 'While debugging a complex distributed pipeline, Arin realized: all the required context is already present in terminal exit codes, active git branches, and modified AST nodes. The AI should read the room, not wait for questions.',
      initialExperiment: 'A Python daemon listening to bash history hooks and active editor focus to build a sliding window of developer intention.'
    },
    theHurdle: {
      bottleneck: 'Raw telemetry streams generated 10,000+ noisy event signals per hour, causing excessive token costs and context thrashing in large language models.',
      thePivot: 'Shifted from brute-force LLM querying to a lightweight localized vector embedding store with attention-weighted filtering. MIMIR now runs on-device inference in <18ms without cloud exfiltration.'
    },
    theSystem: {
      coreArchitecture: 'Hybrid localized event listener linked to an attention-filtered sliding memory horizon, vector similarity caching, and zero-exfiltration background inference.',
      deliverables: [
        'Local Vector Embedding Store running on device',
        'Noise-filtering attention telemetry pipeline',
        'Sub-18ms context lookup cache',
        'IDE & Terminal background event listener'
      ],
      technologies: ['Python', 'FastAPI', 'PyTorch', 'Vector Embeddings', 'Redis', 'Docker']
    },
    whereItIsToday: {
      liveState: 'Operating as a daily-driver autonomous background assistant capable of 48-hour continuous context retention with zero cloud data leakage.',
      metrics: [
        { label: 'Inference Latency', value: '< 18ms' },
        { label: 'Pattern Accuracy', value: '94.6%' },
        { label: 'Telemetry Throughput', value: '5k events/min' }
      ],
      futureHorizon: 'Multi-agent collaborative memory where multiple engineers working on the same repository share privacy-preserving contextual heatmaps.'
    },
    stars: 14,
    forks: 3,
    githubUrl: 'https://github.com/arin-gupta06/MIMIR',
    accentColor: '#8355F7',
    cardArtworkType: 'mimir',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Mid 2025',
        title: 'The Silent Daemon Hypothesis',
        narrative: 'Began as a 200-line Python script capturing terminal stdout and git diff snapshots.',
        architecturalBreakthrough: 'Discovered that 80% of debugging queries can be anticipated from last exit codes and modified function signatures.'
      },
      {
        phase: 'Phase 02 · The Pivot',
        date: 'Late 2025',
        title: 'Local Vector Store & Latency Crushing',
        narrative: 'Scrapped cloud LLM reliance in favor of local quantized embedding models.',
        architecturalBreakthrough: 'Cut inference latency from 1,200ms to 18ms.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'Autonomous Observability Suite',
        narrative: 'Evolved into a full multi-modal engine tracking IDE focus, git rebases, and test execution traces.',
        architecturalBreakthrough: 'Zero-data exfiltration architecture.'
      }
    ]
  },

  // --- FLAGSHIP 2: RepoLens (RepoFetcher) ---
  {
    id: 'repolens',
    name: 'RepoLens (RepoFetcher)',
    domain: 'Developer Tools & AST Intelligence',
    category: 'Developer Tools & AST',
    tagline: 'Architecture intelligence for code repositories',
    inceptionPrompt: 'How can an engineering team visually diagnose architectural debt and circular dependencies before merging a PR?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Deep code cartography and AST structural decomposition tool providing semantic insights into massive multi-tier codebases.',
    inception: {
      problemSpace: 'Entering complex legacy codebases feels like walking blindfolded through an architectural maze. Folder structures tell you where files sit, not how they conceptually breathe together.',
      theSpark: 'Arin spent days tracking down a circular import in a 50-file TypeScript project. The realization: code is an abstract syntax graph that should be visualized like a circuit board.',
      initialExperiment: 'Built RepoFetcher to recursively ingest GitHub repositories and parse import/export trees into raw adjacency matrices.'
    },
    theHurdle: {
      bottleneck: 'Rendering 50,000+ dependency nodes in a web browser caused frame rates to plunge to 4 FPS due to DOM layout recalculations.',
      thePivot: 'Pivoted to a WebGL canvas graph renderer paired with Graphology clustering algorithms, offloading layout physics to Web Workers.'
    },
    theSystem: {
      coreArchitecture: 'Multi-language AST visitor pipeline that extracts imports, cyclomatic complexity scores, and coupling metrics into a real-time hardware-accelerated visual graph.',
      deliverables: [
        'Multi-language AST parser for JS, TS, Python, & Rust',
        'Automated Pull Request architectural drift scorer',
        'Hardware-accelerated WebGL dependency visualizer',
        'Dead-code & circular import radar'
      ],
      technologies: ['TypeScript', 'Python', 'Jupyter', 'AST Traversal', 'Graphology', 'Next.js']
    },
    whereItIsToday: {
      liveState: 'Capable of parsing 100,000 lines of code in 1.2 seconds, rendering interactive zoomable maps with circular dependency alerts.',
      metrics: [
        { label: 'Parse Speed', value: '1.2s / 100k LOC' },
        { label: 'Max Graph Nodes', value: '50,000+' },
        { label: 'Drift Scoring', value: 'Zero Latency' }
      ],
      futureHorizon: 'Autonomous PR bot that flags architectural regressions directly inside GitHub Pull Request review comments.'
    },
    stars: 19,
    forks: 5,
    githubUrl: 'https://github.com/arin-gupta06/RepoFetcher',
    accentColor: '#06B6D4',
    cardArtworkType: 'repolens',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Early 2025',
        title: 'The Parser Prototype',
        narrative: 'Wrote AST scrapers in Jupyter notebooks to analyze dependencies across open-source GitHub repositories.',
        architecturalBreakthrough: 'Formalized cyclomatic complexity weighting to highlight the top 5% most fragile modules.'
      },
      {
        phase: 'Phase 02 · The Rebuild',
        date: 'Late 2025',
        title: 'WebGL Graphology Engine',
        narrative: 'Moved from static SVG charts to full 60 FPS WebGL rendering across 50,000 interconnected symbols.',
        architecturalBreakthrough: 'Force-directed graph physics computed asynchronously on background Web Workers.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'Production Cartography System',
        narrative: 'Used as an intelligence engine for codebase audits, identifying refactoring targets in seconds.',
        architecturalBreakthrough: 'Real-time architectural drift scoring comparing local git branches against master.'
      }
    ]
  },

  // --- FLAGSHIP 3: AlgoFight Arena ---
  {
    id: 'algofight',
    name: 'AlgoFight Arena',
    domain: 'Competitive Platforms & Distributed Sandboxes',
    category: 'Distributed & Platforms',
    tagline: 'Real-time 1v1 developer combat platform',
    inceptionPrompt: 'Why is competitive coding a solitary text editor experience instead of an adrenaline-fueled arena battle with real-time spectator physics?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'High-throughput 1v1 developer combat platform with synchronized real-time code execution, WebSockets, and low-latency sandboxing.',
    inception: {
      problemSpace: 'Platforms like LeetCode and HackerRank are asynchronous and isolated. You submit code and wait for a spinner, lacking the thrill of real-time head-to-head combat.',
      theSpark: 'Watching two friends race to solve an algorithm on whiteboards, Arin asked: why not engineer a competitive multiplayer arena where code keystrokes stream live and duels are decided in sub-seconds?',
      initialExperiment: 'A WebSocket server broadcasting raw character inputs between two terminal windows.'
    },
    theHurdle: {
      bottleneck: 'Security vulnerability: running arbitrary untrusted user code on the backend could trigger infinite loops, fork bombs, or host filesystem destruction.',
      thePivot: 'Architected ephemeral, isolated Docker runner containers with hard memory (64MB) and CPU quotas, tearing down and recycling instances in sub-millisecond execution cycles.'
    },
    theSystem: {
      coreArchitecture: 'Distributed WebSocket gateway backed by Redis pub/sub, an Elo matchmaking engine, and isolated ephemeral runner sandboxes.',
      deliverables: [
        'Sub-12ms dual-client WebSocket state synchronization',
        'Hardened Docker sandbox runners with strict cgroups quotas',
        'Live syntax-stream spectator mode with dynamic audio commentary',
        'Competitive Elo ladder with seasonal rating tiers'
      ],
      technologies: ['Node.js', 'Express', 'WebSockets', 'Docker', 'Redis', 'MongoDB', 'React']
    },
    whereItIsToday: {
      liveState: 'Production-ready battle engine capable of orchestrating 500+ concurrent duels with sub-12ms sync and zero host compromise.',
      metrics: [
        { label: 'Sync Latency', value: '12ms' },
        { label: 'Container Spinup', value: '< 90ms' },
        { label: 'Concurrent Duels', value: '500+' }
      ],
      futureHorizon: 'Autonomous AI spectator commentary using speech synthesis to narrate duel strategies as they unfold.'
    },
    stars: 27,
    forks: 8,
    githubUrl: 'https://github.com/arin-gupta06/AlgoFight-New-Backend-',
    accentColor: '#F43F5E',
    cardArtworkType: 'algofight',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Mid 2025',
        title: 'The Real-Time Duel Prototype',
        narrative: 'Built a lightweight Node.js WebSocket gateway allowing two coders to see each other typing with syntax highlighting.',
        architecturalBreakthrough: 'Optimized operational transformation diffs to reduce bandwidth overhead by 90% during rapid typing.'
      },
      {
        phase: 'Phase 02 · Hardening',
        date: 'Late 2025',
        title: 'Docker Sandbox Architecture',
        narrative: 'Rewrote the backend execution pipeline to run tests inside hardened containers with strict CPU time-caps.',
        architecturalBreakthrough: 'Zero-trust sandbox execution preventing fork bombs and memory leaks.'
      },
      {
        phase: 'Phase 03 · Production Stage',
        date: '2026',
        title: 'AlgoFight-New-Backend Release',
        narrative: 'Deployed production grade backend with Redis matchmaking queues and spectator streaming.',
        architecturalBreakthrough: 'Sub-12ms state sync across dual clients and spectator rooms.'
      }
    ]
  },

  // --- FLAGSHIP 4: CampusGate ---
  {
    id: 'campusgate',
    name: 'CampusGate',
    domain: 'Computer Vision & Edge Security',
    category: 'Computer Vision & Edge',
    tagline: 'Multi-camera vehicle identification & perimeter auditing',
    inceptionPrompt: 'How can university gates automate vehicle access and security audits without manual bottlenecks or expensive proprietary hardware?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Autonomous security surveillance system integrating edge computer vision, automated license plate recognition, and real-time gate telemetry.',
    inception: {
      problemSpace: 'University entry gates experience massive vehicular logjams during peak hours, relying on manual security guard clipboards and prone to unlogged unauthorized entries.',
      theSpark: 'Watching guards struggle to manually inspect decals in rain and darkness inspired Arin to build an edge camera system capable of automated plate extraction and gate triggers.',
      initialExperiment: 'Connected a single USB webcam to OpenCV contour filtering on a laptop to test plate character recognition.'
    },
    theHurdle: {
      bottleneck: 'Variations in angle, severe vehicle headlight glare, and high speeds at dusk caused initial OCR models to fail over 40% of the time.',
      thePivot: 'Retrained YOLOv8 specifically on localized license plate geometry and paired it with PaddleOCR pre-processed with contrast normalization, pushing accuracy to 98.2% even in torrential rain.'
    },
    theSystem: {
      coreArchitecture: 'Edge RTSP stream ingestion pipeline with YOLOv8 bounding box localization, contrast-normalized character extraction, and hardware barrier relay control.',
      deliverables: [
        'Multi-RTSP simultaneous camera stream ingestion',
        'Sub-45ms plate OCR recognition pipeline',
        'Tamper-evident audit ledger for campus security',
        'Hardware relay trigger for automated barrier gates'
      ],
      technologies: ['Python', 'OpenCV', 'YOLOv8', 'PaddleOCR', 'FastAPI', 'Node.js', 'PostgreSQL']
    },
    whereItIsToday: {
      liveState: 'Operating at 60 FPS edge throughput with 98.2% plate recognition precision and an automated vehicle ledger.',
      metrics: [
        { label: 'Plate Accuracy', value: '98.2%' },
        { label: 'Edge FPS', value: '60 FPS' },
        { label: 'Query Latency', value: '45ms' }
      ],
      futureHorizon: 'Vehicle model and color anomaly detection to catch fraudulent plate swaps in real-time.'
    },
    stars: 12,
    forks: 4,
    githubUrl: 'https://github.com/arin-gupta06/CampusGate',
    accentColor: '#10B981',
    cardArtworkType: 'campusgate',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Late 2025',
        title: 'The Webcam Prototype',
        narrative: 'Tested basic contour detection and Tesseract OCR on static parking photos with poor reliability under low-light.',
        architecturalBreakthrough: 'Recognized that traditional heuristics fail; deep neural bounding boxes were mandatory.'
      },
      {
        phase: 'Phase 02 · YOLOv8 Pipeline',
        date: 'Late 2025',
        title: 'Edge Computer Vision Shift',
        narrative: 'Trained YOLOv8 on diverse campus camera angles and introduced CLAHE contrast equalization.',
        architecturalBreakthrough: 'Jumped accuracy from 58% to 98.2% and lowered inference time to 45ms.'
      },
      {
        phase: 'Phase 03 · Hardened Deployment',
        date: '2026',
        title: 'CampusGate Production Audit System',
        narrative: 'Built full PostgreSQL audit logging, multi-stream camera synchronizers, and barrier relay controllers.',
        architecturalBreakthrough: 'Automated barrier opening latency of under 300ms from vehicle approach.'
      }
    ]
  },

  // --- FLAGSHIP 5: CBCT (CodeBase Cartographic Tool) ---
  {
    id: 'cbct',
    name: 'CBCT 3D Visualizer',
    domain: '3D Graphics & Codebase Cartography',
    category: 'Hackathon Victors',
    tagline: 'Codebase cartography and 3D topographical visualization',
    inceptionPrompt: 'Can we convert abstract software architectures into topographical terrain maps that developers can explore like mountains and valleys?',
    originYear: '2025',
    currentStage: 'Hackathon Victor',
    summary: 'Interactive spatial topography tool rendering codebase architecture into intuitive three-dimensional terrain maps.',
    inception: {
      problemSpace: 'Text-based module trees fail to convey the "density" and accumulated weight of code. Developers have no spatial intuition for software geometry.',
      theSpark: 'Conceived during the LakeCity Hackathon: what if files were elevation peaks, commits were geological layers, and imports were connecting suspension bridges?',
      initialExperiment: 'Mapped folder depths to 3D cylinder heights in Three.js over an intense 36-hour hackathon sprint.'
    },
    theHurdle: {
      bottleneck: 'Generating 3D polygonal terrain meshes from non-linear git commit graphs in real time caused browser WebGL buffer overflows.',
      thePivot: 'Developed an incremental procedural mesh tessellation algorithm that clusters files by functional module before generating terrain vertices.'
    },
    theSystem: {
      coreArchitecture: 'Procedural WebGL terrain generator driven by AST file metrics, commit frequency history, and dependency relationship physics.',
      deliverables: [
        'Procedural 3D topographical terrain generated from codebase complexity',
        'Git commit timeline slider with historical terrain growth',
        'Visualized dependency bridges connecting isolated micro-modules',
        'Exportable high-resolution architecture blueprints'
      ],
      technologies: ['JavaScript', 'Three.js', 'WebGL', 'D3.js', 'Git API', 'Tailwind CSS']
    },
    whereItIsToday: {
      liveState: 'Hackathon finalist prototype demonstrating interactive spatial visualization across repositories with 10,000+ commits.',
      metrics: [
        { label: 'Award', value: 'LakeCity Finalist' },
        { label: 'Commits Parsed', value: '10,000+' },
        { label: 'Render Canvas', value: '60 FPS WebGL' }
      ],
      futureHorizon: 'VR/WebXR exploration mode where engineering leaders can conduct architectural reviews inside spatial 3D terrains.'
    },
    stars: 22,
    forks: 6,
    githubUrl: 'https://github.com/arin-gupta06/CodeBase-CartoGraphic-Tool-CBCT-',
    accentColor: '#8355F7',
    cardArtworkType: 'cbct',
    milestones: [
      {
        phase: 'Phase 01 · 36-Hour Sprint',
        date: 'March 2025',
        title: 'LakeCity Hackathon Genesis',
        narrative: 'Built from zero in a 36-hour sprint, transforming Git trees into interactive WebGL terrain maps.',
        architecturalBreakthrough: 'Created procedural height algorithms based on cyclomatic complexity and file size.'
      },
      {
        phase: 'Phase 02 · Finalist Showcase',
        date: 'April 2025',
        title: 'Timeline Playback Engine',
        narrative: 'Added a time-travel slider showing a repository grow from a tiny plain into a sprawling mountain range.',
        architecturalBreakthrough: 'Differential commit playback rendering changes without rebuilding entire 3D geometry.'
      },
      {
        phase: 'Phase 03 · Arin Version Fork',
        date: '2026',
        title: 'Refactored Cartography Core',
        narrative: 'Extracted the core cartography pipeline into a standalone visualizer tool for engineering auditing.',
        architecturalBreakthrough: 'Dynamic shader glow indicating code hotspots with frequent recent edits.'
      }
    ]
  },

  // --- FLAGSHIP 6: AetherOS ---
  {
    id: 'aetheros',
    name: 'AetherOS',
    domain: 'Distributed Systems & Chaos Modeling',
    category: 'Distributed & Platforms',
    tagline: 'System modeling & intelligent architecture simulator',
    inceptionPrompt: 'How can architects simulate cascading microservice failures and network partitions before provisioning infrastructure?',
    originYear: '2025',
    currentStage: 'Active Evolution',
    summary: 'Cloud-native distributed system modeling framework for simulating microservice topologies, cascading fault propagation, and resilient failover.',
    inception: {
      problemSpace: 'Testing resilience on live cloud clusters is dangerous and expensive. Most architectural flaws are only discovered during catastrophic production outages.',
      theSpark: 'Inspired by distributed consensus research, Arin set out to build a discrete-event simulator that models latency, queue overflows, and partition chaos.',
      initialExperiment: 'Modeled a simple 3-node token ring with probabilistic message drops in TypeScript.'
    },
    theHurdle: {
      bottleneck: 'Simulating 10,000 concurrent network queues in JavaScript ran into single-threaded event loop starvation.',
      thePivot: 'Abstracted the discrete-event queueing engine into lightweight WebAssembly modules, allowing sub-second simulation of thousands of nodes.'
    },
    theSystem: {
      coreArchitecture: 'High-performance discrete-event queueing kernel with configurable chaos engineering matrices and automated bottleneck detection.',
      deliverables: [
        'Simulation kernel supporting 10,000+ interconnected microservice nodes',
        '24 configurable chaos engineering fault injection scenarios',
        'Automated cascading failure and blast radius predictor',
        'Interactive service topology visualizer'
      ],
      technologies: ['TypeScript', 'Node.js', 'Go', 'gRPC', 'Distributed State', 'WebAssembly']
    },
    whereItIsToday: {
      liveState: 'Simulating complex cloud topologies with 91% predictive accuracy in identifying cascading failure trigger nodes.',
      metrics: [
        { label: 'Topology Capacity', value: '10k Nodes' },
        { label: 'Failure Prediction', value: '91% Accuracy' },
        { label: 'Chaos Scenarios', value: '24 Presets' }
      ],
      futureHorizon: 'Automatic Terraform and Kubernetes manifest generation based on verified resilient topology models.'
    },
    stars: 16,
    forks: 3,
    githubUrl: 'https://github.com/arin-gupta06/AetherOS',
    accentColor: '#3B82F6',
    cardArtworkType: 'aetheros',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Late 2025',
        title: 'The Discrete Event Core',
        narrative: 'Formulated the mathematical model for packet arrival queues and simulated retry amplification loops.',
        architecturalBreakthrough: 'Proved mathematically why naive retry storms guarantee total system collapse.'
      },
      {
        phase: 'Phase 02 · WebAssembly Upgrade',
        date: 'Early 2026',
        title: 'High-Throughput Simulation',
        narrative: 'Re-implemented the packet queue scheduler in Go/Wasm, boosting node capacity by 50x.',
        architecturalBreakthrough: 'Zero-downtime reconfiguration of simulated topology links during active chaos runs.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'Autonomous Blast Radius Predictor',
        narrative: 'Integrated automated sensitivity analysis that flags the top 3 single points of failure in any microservice graph.',
        architecturalBreakthrough: '91% predictive match against real-world chaos engineering benchmarks.'
      }
    ]
  },

  // --- PROJECT 7: GearGuard ---
  {
    id: 'gearguard',
    name: 'GearGuard',
    domain: 'Enterprise IoT & Predictive Maintenance',
    category: 'Hackathon Victors',
    tagline: 'Predictive equipment maintenance & lifecycle tracking',
    inceptionPrompt: 'Can machine telemetry predict industrial equipment breakdown before catastrophic failure occurs?',
    originYear: '2025',
    currentStage: 'Hackathon Victor',
    summary: 'Award-submitted hardware maintenance tracker engineered during the Odoo Hackathon to prevent machinery downtime.',
    inception: {
      problemSpace: 'Industrial manufacturing facilities lose millions every year to unplanned machinery stoppages caused by obsolete paper maintenance logs.',
      theSpark: 'During the Odoo Hackathon, Arin proposed an end-to-end telemetry ingestion engine calculating MTBF and auto-dispatching replacement parts.',
      initialExperiment: 'Simulated sensor telemetry streams pumping vibration and temperature data into automated thresholds.'
    },
    theHurdle: {
      bottleneck: 'Building full ERP data models, predictive algorithms, and responsive UI in under 36 hours.',
      thePivot: 'Rapidly integrated Odoo REST APIs with reactive client-side telemetry dashboards, establishing automated maintenance work orders.'
    },
    theSystem: {
      coreArchitecture: 'IoT telemetry ingestion pipeline linked to predictive wear formulas and automated Odoo ERP procurement dispatch.',
      deliverables: [
        'Visual timeline of machinery health degradation scores',
        'Automated dispatch alerts for threshold exceedances',
        'Seamless inventory tracking and replacement parts forecasting',
        'Odoo ERP bidirectional API integration'
      ],
      technologies: ['TypeScript', 'React', 'Odoo API', 'Node.js', 'Chart.js', 'Tailwind CSS']
    },
    whereItIsToday: {
      liveState: 'Completed hackathon prototype demonstrating a simulated 38% reduction in machinery downtime.',
      metrics: [
        { label: 'Hackathon', value: 'Odoo 2025' },
        { label: 'Downtime Reduction', value: '38% Simulated' },
        { label: 'Alert Latency', value: '< 100ms' }
      ],
      futureHorizon: 'Edge sensor firmware integration connecting directly to ESP32 vibration and acoustic sensors.'
    },
    stars: 9,
    forks: 2,
    githubUrl: 'https://github.com/arin-gupta06/GearGuard-The-Ultimate-Maintenance-Tracker',
    accentColor: '#14B8A6',
    cardArtworkType: 'gearguard',
    milestones: [
      {
        phase: 'Phase 01 · Hackathon Sprint',
        date: 'Dec 2025',
        title: 'Odoo Hackathon Engineering',
        narrative: 'Designed and deployed GearGuard under continuous 36-hour hackathon deadlines.',
        architecturalBreakthrough: 'Bidirectional sync between sensor telemetry thresholds and Odoo maintenance work orders.'
      },
      {
        phase: 'Phase 02 · Present State',
        date: '2026',
        title: 'Predictive Analytics Suite',
        narrative: 'Expanded telemetry formulas to include environmental humidity and temperature drift.',
        architecturalBreakthrough: 'Real-time MTBF computation pipeline.'
      }
    ]
  },

  // --- PROJECT 8: ChronOS ---
  {
    id: 'chronos',
    name: 'ChronOS RTI Assistant',
    domain: 'Civic Tech & Legal AI',
    category: 'Civic Tech & EdTech',
    tagline: 'Democratizing citizen legal literacy with AI',
    inceptionPrompt: 'How can citizens cut through government bureaucracy and draft legally sound RTI applications without expensive lawyers?',
    originYear: '2025',
    currentStage: 'Open Source Platform',
    summary: 'Civic empowerment platform utilizing NLP to help citizens draft legally robust public complaints and RTI applications.',
    inception: {
      problemSpace: 'Right to Information (RTI) is a constitutional power, yet 70% of citizen applications are rejected due to technical jargon and improper statutory formatting.',
      theSpark: 'Seeing ordinary citizens struggle to demand accountability for potholes and public funds inspired Arin to build an AI that understands RTI legal frameworks.',
      initialExperiment: 'Prompting LLMs with official government gazette RTI application templates and test grievance letters.'
    },
    theHurdle: {
      bottleneck: 'Generic AI models hallucinated non-existent legal acts and cited incorrect state government jurisdictions.',
      thePivot: 'Implemented a strict Retrieval-Augmented Generation (RAG) pipeline with ChromaDB indexing actual RTI statutory acts and state department circulars.'
    },
    theSystem: {
      coreArchitecture: 'RAG pipeline querying verified legal statutes to formulate structured, legally binding RTI petition documents.',
      deliverables: [
        'Automated RTI format selection based on public jurisdiction',
        'Statute cross-referencing and relevant legal section citing',
        'Instant one-click PDF generation with official stamp layouts',
        'Step-by-step citizen submission guidelines'
      ],
      technologies: ['Python', 'FastAPI', 'LangChain', 'OpenAI API', 'React', 'ChromaDB']
    },
    whereItIsToday: {
      liveState: 'Open-source civic assistant with 96% legal formatting accuracy, reducing drafting time from hours to under 3 minutes.',
      metrics: [
        { label: 'Legal Accuracy', value: '96%' },
        { label: 'Time Saved', value: '85%' },
        { label: 'Drafting Time', value: '< 3 mins' }
      ],
      futureHorizon: 'Multi-lingual voice interface enabling citizens to dictate complaints in regional vernacular languages.'
    },
    stars: 15,
    forks: 4,
    githubUrl: 'https://github.com/arin-gupta06/ChronOS-Arin',
    accentColor: '#F59E0B',
    cardArtworkType: 'chronos',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Early 2025',
        title: 'The Civic Grievance Idea',
        narrative: 'Initiated as an open-source civic experiment to help local residents file infrastructure complaints.',
        architecturalBreakthrough: 'Structured question-and-answer flow that extracts facts without legal jargon.'
      },
      {
        phase: 'Phase 02 · RAG Integration',
        date: 'Mid 2025',
        title: 'Statutory Verification Pipeline',
        narrative: 'Indexed state RTI rules into ChromaDB vector databases to eliminate hallucinations.',
        architecturalBreakthrough: 'Zero-hallucination citation engine linking every generated paragraph to a real statute.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'Open Source Civic Tool',
        narrative: 'Deployed with instant PDF export and jurisdictional routing instructions.',
        architecturalBreakthrough: 'Automated document formatting matching official government standards.'
      }
    ]
  },

  // --- PROJECT 9: FlowForge ---
  {
    id: 'flowforge',
    name: 'FlowForge',
    domain: 'Developer Platforms & Collaboration Mesh',
    category: 'Distributed & Platforms',
    tagline: 'Collaborative development & team activity mesh',
    inceptionPrompt: 'Why do software teams need 5 fragmented tools for tasks, chat, and git activity instead of one unified real-time mesh?',
    originYear: '2025',
    currentStage: 'Active Evolution',
    summary: 'Modern developer collaboration platform combining unified task management, real-time sync, and workspace telemetry.',
    inception: {
      problemSpace: 'Developer context fragmentation: tasks sit in Jira, conversations happen in Slack, and code lives on GitHub.',
      theSpark: 'Working on a hackathon team, Arin was frustrated having to manually paste pull request links into group chats to get reviews.',
      initialExperiment: 'A WebSocket chat room that automatically listened to GitHub repo webhook payloads.'
    },
    theHurdle: {
      bottleneck: 'Managing bidirectional state sync between multiple developers moving Kanban cards and typing simultaneously without state collisions.',
      thePivot: 'Implemented an optimistic UI update model backed by PostgreSQL transactional locks and sub-20ms WebSocket broadcasts.'
    },
    theSystem: {
      coreArchitecture: 'Real-time WebSocket event mesh synchronizing Kanban board cards, developer online presence, and GitHub webhook streams.',
      deliverables: [
        'Kanban board synchronized with Git pull requests',
        'Integrated developer presence and live status broadcasting',
        'Granular team permission models and webhook integrations',
        'Activity telemetry heatmaps'
      ],
      technologies: ['TypeScript', 'React', 'Node.js', 'WebSockets', 'PostgreSQL', 'Tailwind CSS']
    },
    whereItIsToday: {
      liveState: 'Operating with sub-20ms update broadcast latency and seamless bidirectional GitHub sync.',
      metrics: [
        { label: 'Update Latency', value: '< 20ms' },
        { label: 'Data Sync', value: 'Bidirectional' },
        { label: 'Webhook Processing', value: '< 30ms' }
      ],
      futureHorizon: 'Integrated ephemeral code review sandboxes embedded directly into task conversation threads.'
    },
    stars: 8,
    forks: 2,
    githubUrl: 'https://github.com/arin-gupta06/FlowForgeArin',
    accentColor: '#38BDF8',
    cardArtworkType: 'flowforge',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'May 2025',
        title: 'The Webhook Bridge',
        narrative: 'Built a lightweight webhook listener broadcasting PR statuses into team channels.',
        architecturalBreakthrough: 'Real-time presence indication based on active Git commit authorship.'
      },
      {
        phase: 'Phase 02 · Full Platform',
        date: 'Late 2025',
        title: 'Kanban Synchronization',
        narrative: 'Added dynamic Kanban task boards that auto-advance when PRs are merged.',
        architecturalBreakthrough: 'Optimistic UI state updates with rollback protection on network drops.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'FlowForge Collaboration Mesh',
        narrative: 'Complete developer platform unifying sprint planning and live communication.',
        architecturalBreakthrough: 'Sub-20ms broadcast sync across team members.'
      }
    ]
  },

  // --- PROJECT 10: SkillSphere AI ---
  {
    id: 'skillsphere',
    name: 'SkillSphere AI',
    domain: 'EdTech & Career Intelligence',
    category: 'Civic Tech & EdTech',
    tagline: 'Autonomous career readiness & interactive mentorship',
    inceptionPrompt: 'Can AI bridge the gap between student education and employment through resume matching and mock interviews?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Full-stack AI platform bridging the gap between student education and employment through resume matching and mock interviews.',
    inception: {
      problemSpace: 'Students apply blindly to hundreds of jobs without understanding why automated ATS systems reject them.',
      theSpark: 'Arin saw classmates getting auto-rejected despite having strong engineering skills because their resumes lacked semantic keyword alignment.',
      initialExperiment: 'A spaCy NLP script computing cosine similarity between resume PDFs and job descriptions.'
    },
    theHurdle: {
      bottleneck: 'Basic keyword matching penalized students who used synonyms or described real projects without exact corporate buzzwords.',
      thePivot: 'Adopted HuggingFace Transformer embeddings for semantic skill understanding, followed by building dynamic WebRTC mock audio-video interviews.'
    },
    theSystem: {
      coreArchitecture: 'Semantic embedding pipeline analyzing resume-to-job fit paired with dynamic AI interviewer adapting questions in real-time.',
      deliverables: [
        'Semantic ATS resume scoring against actual job descriptions',
        'Dynamic AI interviewer adapting questions to candidate responses',
        'Curated personalized learning roadmaps based on skill deficits',
        'Live peer class hosting and mentoring channels'
      ],
      technologies: ['Next.js', 'Python', 'FastAPI', 'HuggingFace', 'Tailwind CSS', 'WebRTC']
    },
    whereItIsToday: {
      liveState: 'Full platform offering 45+ specialized interview modules with 92% semantic precision in skill gap identification.',
      metrics: [
        { label: 'Match Precision', value: '92%' },
        { label: 'Interview Modules', value: '45+' },
        { label: 'Analysis Speed', value: '4.2s' }
      ],
      futureHorizon: 'Real-time coding sandbox integration during mock interviews to evaluate technical problem-solving on the fly.'
    },
    stars: 11,
    forks: 3,
    githubUrl: 'https://github.com/arin-gupta06/SkillsSphere-AI-',
    accentColor: '#EC4899',
    cardArtworkType: 'skillsphere',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Early 2025',
        title: 'The Semantic Matcher',
        narrative: 'Engineered resume parsing tools comparing student portfolios against live tech job postings.',
        architecturalBreakthrough: 'Semantic embedding models outperforming traditional regex ATS keyword checkers.'
      },
      {
        phase: 'Phase 02 · Full Platform',
        date: 'Mid 2025',
        title: 'Interactive Mock Interviewer',
        narrative: 'Added speech-to-text and adaptive question generation mimicking technical interviewers.',
        architecturalBreakthrough: 'Dynamic prompt chaining adapting follow-up questions to candidate answers.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'SkillSphere AI Platform',
        narrative: 'Complete full-stack educational portal supporting mock sessions, job readiness scores, and tutor classes.',
        architecturalBreakthrough: 'Actionable feedback reports pinpointing specific missing project architectures.'
      }
    ]
  },

  // --- PROJECT 11: GuardianAI ---
  {
    id: 'guardianai',
    name: 'GuardianAI',
    domain: 'Cybersecurity & Browser Heuristics',
    category: 'Computer Vision & Edge',
    tagline: 'Client-side malicious pattern detection extension',
    inceptionPrompt: 'Can client-side on-device models detect zero-day phishing sites before credentials are intercepted?',
    originYear: '2025',
    currentStage: 'Active Evolution',
    summary: 'Proactive browser security companion identifying deceptive phishing URLs and client-side credential spoofing in real-time.',
    inception: {
      problemSpace: 'Modern spear-phishing sites spin up ephemeral domains that live for only minutes, evading centralized URL blocklists.',
      theSpark: 'A student in Arin\'s college fell victim to a deceptive portal lookalike. Arin realized: the URL may be unknown, but the DOM structure and input field behaviors are dead giveaways.',
      initialExperiment: 'A Chrome Extension inspecting DOM input fields for password attributes on non-HTTPS or anomalous origins.'
    },
    theHurdle: {
      bottleneck: 'Heavy ML inference in the browser thread slowed down web page loading, causing severe stutter and user frustration.',
      thePivot: 'Engineered an ultra-lightweight client-side heuristic engine combined with a quantized TensorFlow.js model running asynchronously in a Web Worker (<2ms overhead).'
    },
    theSystem: {
      coreArchitecture: 'Manifest v3 extension architecture monitoring DOM mutations, script injection vectors, and lookalike Unicode domains.',
      deliverables: [
        'Zero-latency URL reputation checking against threat heuristics',
        'DOM mutation monitoring for unauthorized credential fields',
        'Visual danger badges and automated tab isolation',
        'Privacy-preserving local inference without history logging'
      ],
      technologies: ['JavaScript', 'WebExtensions API', 'TensorFlow.js', 'HTML5', 'CSS3']
    },
    whereItIsToday: {
      liveState: 'Operating with 99.1% phishing intercept precision with less than 2ms runtime execution overhead.',
      metrics: [
        { label: 'Phishing Intercept', value: '99.1%' },
        { label: 'Runtime Overhead', value: '< 2ms' },
        { label: 'Memory Footprint', value: '14MB' }
      ],
      futureHorizon: 'Deep neural detection of dark patterns and hidden tracking pixel scripts.'
    },
    stars: 7,
    forks: 2,
    githubUrl: 'https://github.com/arin-gupta06/GuardianAI-Arin',
    accentColor: '#EF4444',
    cardArtworkType: 'guardianai',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Early 2025',
        title: 'DOM Mutation Observer',
        narrative: 'Built initial extension prototype detecting fake login modal popups injected into legitimate sites.',
        architecturalBreakthrough: 'Zeroed in on input field attribute manipulation as the primary credential harvesting vector.'
      },
      {
        phase: 'Phase 02 · Web Worker Inference',
        date: 'Late 2025',
        title: 'Quantized Heuristic Engine',
        narrative: 'Offloaded DOM feature extraction to background workers to preserve 60 FPS page scrolling.',
        architecturalBreakthrough: 'Cut execution latency to <2ms per page load.'
      },
      {
        phase: 'Phase 03 · Present State',
        date: '2026',
        title: 'GuardianAI Hackathon Extension',
        narrative: 'Deployed with automated tab isolation and danger warnings for deceptive login portals.',
        architecturalBreakthrough: '99.1% intercept rate across known zero-day spear phishing datasets.'
      }
    ]
  },

  // --- PROJECT 12: 404Error Marathon App ---
  {
    id: '404error',
    name: '404Error Marathon App',
    domain: 'Mobile & P2P Mesh Resilience',
    category: 'Hackathon Victors',
    tagline: 'High-velocity collaborative event resilience app',
    inceptionPrompt: 'How can teams collaborate and receive emergency alerts during hackathons and marathons when cell towers completely collapse?',
    originYear: '2025',
    currentStage: 'Hackathon Victor',
    summary: 'Offline-first event companion engineered in Kotlin during a 36-hour hackathon marathon.',
    inception: {
      problemSpace: 'At large 1,000+ person hackathons and stadium marathons, cellular networks invariably choke and fail, stranding participants without critical schedule updates or safety alerts.',
      theSpark: 'During a hackathon where Wi-Fi died for 4 hours, Arin and his team envisioned an offline-first app that relays announcements peer-to-peer via Bluetooth & Wi-Fi Direct.',
      initialExperiment: 'Engineered a Kotlin Android prototype using Wi-Fi Direct p2p sockets to pass JSON tokens between two phones.'
    },
    theHurdle: {
      bottleneck: 'P2P network discovery latency and battery drain when keeping radios actively scanning in a crowded auditorium.',
      thePivot: 'Implemented an intermittent beaconing protocol using Room database local SQLite caching with cryptographic hash verification to deduplicate relayed messages.'
    },
    theSystem: {
      coreArchitecture: 'Offline-first P2P mesh relay architecture built in Kotlin, utilizing Android Jetpack, Room DB, and reactive Flow pipelines.',
      deliverables: [
        'Peer-to-peer local event updates when cell networks fail',
        'Reactive architecture using Kotlin Flow and Jetpack Compose',
        'Instant emergency alert broadcasting across campus geofences',
        'Offline-first SQLite synchronized cache'
      ],
      technologies: ['Kotlin', 'Android Jetpack', 'Coroutines', 'Room DB', 'Firebase']
    },
    whereItIsToday: {
      liveState: 'Award-winning hackathon prototype built in 36 sleepless hours, demonstrating robust offline synchronization.',
      metrics: [
        { label: 'Sprint Duration', value: '36 Hours' },
        { label: 'Offline Sync', value: 'P2P Mesh' },
        { label: 'Battery Overhead', value: '< 4%/hr' }
      ],
      futureHorizon: 'Decentralized disaster response mesh for wilderness rescue teams operating beyond cellular reach.'
    },
    stars: 6,
    forks: 3,
    githubUrl: 'https://github.com/arin-gupta06/404Error',
    accentColor: '#84CC16',
    cardArtworkType: '404error',
    milestones: [
      {
        phase: 'Phase 01 · 36-Hour Genesis',
        date: 'Nov 2025',
        title: 'Hackathon Marathon Inception',
        narrative: 'Conceived and engineered in 36 continuous hours during a hackathon marathon.',
        architecturalBreakthrough: 'Designed an offline-first cache using Room DB and Kotlin Coroutines.'
      },
      {
        phase: 'Phase 02 · P2P Mesh Relay',
        date: 'Nov 2025',
        title: 'Peer-to-Peer Packet Relay',
        narrative: 'Demonstrated live announcement relaying across 5 phones without any active Internet connection.',
        architecturalBreakthrough: 'Cryptographic hash deduplication preventing broadcast storm loops.'
      },
      {
        phase: 'Phase 03 · Hackathon Winner',
        date: '2026',
        title: 'Award-Winning Mobile System',
        narrative: 'Awarded top honors for real-world resilience engineering under extreme constraints.',
        architecturalBreakthrough: 'Seamless sync transition when cellular connectivity is intermittently restored.'
      }
    ]
  },

  // --- PROJECT 13: Smart Resume Job Fit Analyzer ---
  {
    id: 'smart-resume',
    name: 'Smart Resume Job Fit Analyzer',
    domain: 'NLP & Talent Analytics',
    category: 'Civic Tech & EdTech',
    tagline: 'Semantic candidate-job alignment engine',
    inceptionPrompt: 'Can vector embeddings identify skill gaps between candidate resumes and job descriptions without brute-force keyword matching?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Semantic similarity and ATS parsing model evaluating candidate resumes against live job specifications.',
    inception: {
      problemSpace: 'Traditional keyword parsers miss qualified candidates who use different synonyms for core technical competencies.',
      theSpark: 'Arin experimented with TF-IDF and transformer embeddings to measure true semantic overlap between experience bullet points and required responsibilities.',
      initialExperiment: 'A Python notebook parsing PDF resumes using pdfplumber and computing vector distances.'
    },
    theHurdle: {
      bottleneck: 'Complex multi-column PDF layouts broke document reading order, corrupting extracted text tokens.',
      thePivot: 'Engineered a spatial layout parser that reconstructs semantic reading blocks before tokenization.'
    },
    theSystem: {
      coreArchitecture: 'Spatial PDF parsing pipeline feeding into HuggingFace transformer embeddings for semantic skill alignment.',
      deliverables: [
        'Multi-column PDF layout reconstruction',
        'Semantic competency distance scoring',
        'Actionable keyword gap recommendation engine'
      ],
      technologies: ['Python', 'spaCy', 'HuggingFace', 'FastAPI', 'Streamlit']
    },
    whereItIsToday: {
      liveState: 'Deployed analytical model providing deep skill alignment feedback in under 4 seconds.',
      metrics: [
        { label: 'Parse Accuracy', value: '94%' },
        { label: 'Latency', value: '3.8s' }
      ],
      futureHorizon: 'Autonomous resume bullet point rewriter optimizing for ATS clarity.'
    },
    stars: 5,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/Smart-Resume---Job-Fit-Analyzer-A',
    accentColor: '#38BDF8',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Feb 2026',
        title: 'Semantic Alignment Experiment',
        narrative: 'Tested cosine similarity across engineering job descriptions.',
        architecturalBreakthrough: 'Proved semantic embeddings outperform literal keyword counts.'
      }
    ]
  },

  // --- PROJECT 14: CIVISM Civic Management System ---
  {
    id: 'civism',
    name: 'CIVISM Civic Management System',
    domain: 'Civic Tech & Urban Operations',
    category: 'Civic Tech & EdTech',
    tagline: 'Decentralized municipal issue tracking and citizen resolution',
    inceptionPrompt: 'Can municipal complaint lifecycles be made transparent and accountable through open civic ledgers?',
    originYear: '2025',
    currentStage: 'Open Source Platform',
    summary: 'Civic infrastructure platform allowing citizens to report urban issues and track municipal resolution SLAs.',
    inception: {
      problemSpace: 'Municipal complaints disappear into bureaucratic black boxes without visibility on assigned officers or deadlines.',
      theSpark: 'Arin created CIVISM to bring open tracking and public accountability to city maintenance workflows.',
      initialExperiment: 'Geotagged complaint submission prototype with automated status routing.'
    },
    theHurdle: {
      bottleneck: 'Duplicate complaints for the same road potholes cluttered officer queues.',
      thePivot: 'Introduced spatial geofence clustering that merges nearby incident reports into single master work orders.'
    },
    theSystem: {
      coreArchitecture: 'Spatial database indexing incident reports with automated department routing and citizen escalation timers.',
      deliverables: [
        'Geofenced incident deduplication engine',
        'Departmental SLA escalation triggers',
        'Public resolution transparency dashboard'
      ],
      technologies: ['JavaScript', 'Node.js', 'PostgreSQL', 'PostGIS', 'React']
    },
    whereItIsToday: {
      liveState: 'Open-source municipal management system with automated geofenced routing.',
      metrics: [
        { label: 'Deduplication', value: '88%' },
        { label: 'Routing Time', value: '< 1s' }
      ],
      futureHorizon: 'Computer vision integration to auto-classify road damage from citizen photos.'
    },
    stars: 8,
    forks: 2,
    githubUrl: 'https://github.com/arin-gupta06/CIVISM-Civic-management-system-Arin',
    accentColor: '#F59E0B',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Feb 2026',
        title: 'Civic Ledger Prototype',
        narrative: 'Built spatial tracking dashboard for citizen infrastructure grievances.',
        architecturalBreakthrough: 'PostGIS spatial clustering merging duplicate reports.'
      }
    ]
  },

  // --- PROJECT 15: StudyOS Workspace ---
  {
    id: 'studyos',
    name: 'StudyOS Student Workspace',
    domain: 'Productivity Systems & Knowledge Graphs',
    category: 'Developer Tools & AST',
    tagline: 'All-in-one student operating system & focus environment',
    inceptionPrompt: 'Can a single workspace consolidate lecture notes, revision flashcards, and deep-work timers?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Comprehensive academic productivity suite unifying spaced repetition flashcards, note linking, and focused study timers.',
    inception: {
      problemSpace: 'Students alternate between Notion, Anki, and Pomodoro timers, scattering study context.',
      theSpark: 'Arin collaborated to build an integrated browser environment combining spaced repetition algorithms with bidirectional note linking.',
      initialExperiment: 'A browser workspace implementing the SuperMemo-2 algorithm inside interactive markdown notes.'
    },
    theHurdle: {
      bottleneck: 'Offline synchronization of notes across devices without conflicting edits.',
      thePivot: 'Used IndexedDB client storage with conflict-free vector clocks for local-first reliability.'
    },
    theSystem: {
      coreArchitecture: 'Local-first architecture storing markdown knowledge graphs with SM-2 spaced repetition calculation loops.',
      deliverables: [
        'SM-2 flashcard review schedule calculator',
        'Bidirectional markdown note link graph',
        'Integrated ambient focus timer'
      ],
      technologies: ['JavaScript', 'React', 'IndexedDB', 'Tailwind CSS', 'Vite']
    },
    whereItIsToday: {
      liveState: 'Daily academic study driver with zero-latency local-first search and active spaced repetition schedules.',
      metrics: [
        { label: 'Retention Boost', value: '45%' },
        { label: 'Offline Sync', value: 'Local-First' }
      ],
      futureHorizon: 'AI-generated flashcards extracted directly from uploaded PDF lecture slides.'
    },
    stars: 7,
    forks: 2,
    githubUrl: 'https://github.com/arin-gupta06/StudyOS_Vivek-Arin_Version',
    accentColor: '#A855F7',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'March 2026',
        title: 'Integrated Study Environment',
        narrative: 'Combined Anki algorithms with rich note linking in a lightweight local-first app.',
        architecturalBreakthrough: 'Implemented client-side SM-2 spaced repetition interval calculator.'
      }
    ]
  },

  // --- PROJECT 16: CortexFlow ---
  {
    id: 'cortexflow',
    name: 'CortexFlow AI Pipeline',
    domain: 'AI Orchestration & Directed Acyclic Graphs',
    category: 'AI & Observability',
    tagline: 'Visual AI workflow builder and DAG execution engine',
    inceptionPrompt: 'How can complex multi-step AI agent workflows be constructed visually and executed with deterministic node guarantees?',
    originYear: '2025',
    currentStage: 'Active Evolution',
    summary: 'Node-based visual workflow orchestrator for chaining LLM prompts, API webhooks, and data transformation scripts.',
    inception: {
      problemSpace: 'Scripting multi-step AI chains in code makes debugging failure modes and prompt drift cumbersome.',
      theSpark: 'Arin engineered CortexFlow to give developers a visual canvas to wire prompts, conditional branches, and fallbacks.',
      initialExperiment: 'A canvas DAG runner evaluating node dependencies in topological sort order.'
    },
    theHurdle: {
      bottleneck: 'Handling async rate limits and intermittent API failures in middle pipeline nodes.',
      thePivot: 'Engineered an exponential backoff retry queue with state checkpointing at each completed node.'
    },
    theSystem: {
      coreArchitecture: 'Topological DAG execution engine with state snapshotting and visual node-wire canvas interface.',
      deliverables: [
        'Topological dependency execution engine',
        'Visual drag-and-drop workflow canvas',
        'State snapshotting and fault recovery'
      ],
      technologies: ['JavaScript', 'React Flow', 'Node.js', 'FastAPI', 'Tailwind CSS']
    },
    whereItIsToday: {
      liveState: 'Visual pipeline builder capable of orchestrating 20+ chained reasoning nodes with automatic retries.',
      metrics: [
        { label: 'Execution Engine', value: 'Topological DAG' },
        { label: 'Recovery Latency', value: '< 200ms' }
      ],
      futureHorizon: 'Multi-agent consensus loops where competing LLM nodes debate outputs before triggering downstream actions.'
    },
    stars: 6,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/CortexFlow-Arin',
    accentColor: '#6366F1',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'May 2026',
        title: 'DAG Orchestration Engine',
        narrative: 'Engineered node graph runner evaluating multi-step AI chains.',
        architecturalBreakthrough: 'Checkpoint state serialization allowing paused workflows to resume instantly.'
      }
    ]
  },

  // --- PROJECT 17: MusicMeniaApp ---
  {
    id: 'musicmenia',
    name: 'MusicMenia Web Audio Platform',
    domain: 'Web Audio API & Interactive Streaming',
    category: 'Distributed & Platforms',
    tagline: 'High-fidelity browser audio player & waveform visualizer',
    inceptionPrompt: 'Can a browser audio player achieve desktop-grade real-time frequency visualization and spatial EQ?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Interactive web audio streaming application featuring real-time frequency spectrum analysis and custom audio EQ filters.',
    inception: {
      problemSpace: 'Web audio players typically offer basic play/pause controls without audio processing or visual frequency feedback.',
      theSpark: 'Arin explored Web Audio API gain and biquad filter nodes to build an audio player with real-time spectrum visualizers.',
      initialExperiment: 'Connected HTML5 Audio elements to AnalyserNode FFT arrays rendered on an HTML5 canvas.'
    },
    theHurdle: {
      bottleneck: '60 FPS canvas FFT rendering causing CPU spikes during audio playback.',
      thePivot: 'Optimized rendering using typed Float32 arrays and requestAnimationFrame scheduling.'
    },
    theSystem: {
      coreArchitecture: 'Web Audio API node routing graph (Source ➔ BiquadFilter ➔ Gain ➔ Analyser ➔ Destination) with canvas visualizer.',
      deliverables: [
        'Real-time frequency FFT spectrum visualizer',
        'Custom multi-band parametric equalizer',
        'Low-latency track streaming buffer'
      ],
      technologies: ['JavaScript', 'Web Audio API', 'HTML5 Canvas', 'CSS3']
    },
    whereItIsToday: {
      liveState: 'Operating with 60 FPS frequency spectrum visualizer and responsive audio equalizer controls.',
      metrics: [
        { label: 'Visualizer FPS', value: '60 FPS' },
        { label: 'Audio Latency', value: '< 10ms' }
      ],
      futureHorizon: 'Spatial 3D audio panning simulation for immersive headphone listening.'
    },
    stars: 5,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/MusicMeniaApp-A',
    accentColor: '#D946EF',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'May 2026',
        title: 'Web Audio FFT Exploration',
        narrative: 'Built audio node pipeline extracting frequency bins for real-time visualization.',
        architecturalBreakthrough: 'Sub-millisecond audio buffer scheduling via AudioContext.'
      }
    ]
  },

  // --- PROJECT 18: KeroWeen Game ---
  {
    id: 'keroween',
    name: 'KeroWeen Interactive Physics Game',
    domain: 'Game Physics & Canvas Animation',
    category: 'Foundational Systems',
    tagline: 'Physics-based seasonal game engine & sprite dynamics',
    inceptionPrompt: 'How can 2D arcade physics and particle collision effects be implemented from scratch without heavy game engines?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Lightweight 2D browser arcade game engine featuring custom particle collision mechanics and sprite animation physics.',
    inception: {
      problemSpace: 'Modern web games often bundle megabytes of heavyweight engines for simple 2D mechanics.',
      theSpark: 'Arin created KeroWeen to build a 2D physics loop, collision resolution, and particle bursts using vanilla HTML5 Canvas.',
      initialExperiment: 'An arcade game loop running at 60 FPS tracking obstacle bounding boxes.'
    },
    theHurdle: {
      bottleneck: 'Tunneling effect: fast-moving sprites occasionally passed through obstacles between animation frames.',
      thePivot: 'Implemented continuous swept-AABB collision detection to prevent fast-moving collision glitches.'
    },
    theSystem: {
      coreArchitecture: 'Fixed-timestep game loop with swept-AABB collision detection and modular particle burst emitters.',
      deliverables: [
        'Swept-AABB continuous collision detection',
        'Custom particle explosion emitter',
        'Sprite sheet animation state machine'
      ],
      technologies: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Web Audio API']
    },
    whereItIsToday: {
      liveState: 'Fast, lightweight browser game operating at a locked 60 FPS with zero external dependencies.',
      metrics: [
        { label: 'Bundle Size', value: '< 50KB' },
        { label: 'Frame Rate', value: '60 FPS' }
      ],
      futureHorizon: 'Multiplayer local leaderboard synchronization using WebSockets.'
    },
    stars: 4,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/KeroWeen-',
    accentColor: '#EA580C',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Oct 2026',
        title: 'Vanilla Game Engine',
        narrative: 'Engineered arcade collision loops from mathematical first-principles.',
        architecturalBreakthrough: 'Swept-AABB collision math eliminating sprite tunneling.'
      }
    ]
  },

  // --- PROJECT 19: IARIS Autonomous Reconnaissance ---
  {
    id: 'iaris',
    name: 'IARIS Autonomous Reconnaissance',
    domain: 'Robotics & Autonomous Navigation',
    category: 'Computer Vision & Edge',
    tagline: 'Intelligent autonomous reconnaissance & inspection system',
    inceptionPrompt: 'Can edge vision algorithms guide unmanned rovers to detect hazards in GPS-denied environments?',
    originYear: '2025',
    currentStage: 'Research Prototype',
    summary: 'Autonomous telemetry and edge visual inspection system engineered for robotic obstacle avoidance and environmental mapping.',
    inception: {
      problemSpace: 'Autonomous rovers operating in indoor or subterranean spaces lose satellite GPS connectivity.',
      theSpark: 'Arin researched visual odometry and edge camera depth estimation to allow autonomous systems to map unknown terrains.',
      initialExperiment: 'Python pipeline processing monocular video streams to compute optical flow vectors.'
    },
    theHurdle: {
      bottleneck: 'Monocular depth ambiguity: flat patterns occasionally mimicked real obstacles.',
      thePivot: 'Fused optical flow vectors with ultrasonic rangefinder telemetry to filter false-positive obstacles.'
    },
    theSystem: {
      coreArchitecture: 'Sensor fusion pipeline linking optical flow visual odometry with edge sensor telemetry for hazard avoidance.',
      deliverables: [
        'Optical flow visual odometry pipeline',
        'Sensor fusion hazard classification',
        'Autonomous trajectory calculation loop'
      ],
      technologies: ['Python', 'OpenCV', 'NumPy', 'Robotics Telemetry', 'Serial Protocol']
    },
    whereItIsToday: {
      liveState: 'Robotic inspection prototype capable of autonomous hazard avoidance in GPS-denied test corridors.',
      metrics: [
        { label: 'Sensor Fusion', value: 'Vision + Sonar' },
        { label: 'Inference FPS', value: '30 FPS Edge' }
      ],
      futureHorizon: 'Stereo depth camera integration and real-time 3D occupancy grid SLAM.'
    },
    stars: 6,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/IARIS-A',
    accentColor: '#10B981',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'April 2026',
        title: 'Visual Odometry Testing',
        narrative: 'Engineered optical flow tracking algorithms on video camera feeds.',
        architecturalBreakthrough: 'Sensor fusion math integrating vision vectors with ultrasonic rangefinder sensors.'
      }
    ]
  },

  // --- PROJECT 20: PDTK Personal Development ToolKit ---
  {
    id: 'pdtk',
    name: 'PDTK (Personal Development ToolKit)',
    domain: 'Developer CLI & Automation Tools',
    category: 'Developer Tools & AST',
    tagline: 'Developer productivity CLI & environment bootstrapping suite',
    inceptionPrompt: 'How can recurring developer setup tasks and boilerplate scaffolding be automated into a single CLI tool?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Personal developer CLI suite streamlining environment bootstrapping, project scaffolding, and Git automation workflows.',
    inception: {
      problemSpace: 'Bootstrapping new software projects requires repeating boilerplate: linters, tsconfigs, git hooks, and dockerfiles.',
      theSpark: 'Arin created PDTK as an opinionated terminal CLI to initialize, audit, and configure repositories in seconds.',
      initialExperiment: 'Node.js CLI binary executing automated template generators and git branch standardizers.'
    },
    theHurdle: {
      bottleneck: 'Cross-platform shell differences between Windows PowerShell and Linux Bash causing command failures.',
      thePivot: 'Abstracted command execution into pure Node.js child_process wrappers with cross-platform path normalization.'
    },
    theSystem: {
      coreArchitecture: 'Modular CLI command runner with project templates, dependency checkers, and automated Git workflows.',
      deliverables: [
        'One-command project scaffolding for TS/Python/Go',
        'Git branch sanitizer and commit linter hooks',
        'Environment doctor verifying system dependencies'
      ],
      technologies: ['JavaScript', 'Node.js CLI', 'Shell Scripting', 'Git Hooks']
    },
    whereItIsToday: {
      liveState: 'Daily terminal companion for rapid project bootstrapping and local development orchestration.',
      metrics: [
        { label: 'Bootstrapping Time', value: '< 2s' },
        { label: 'Platforms Supported', value: 'Windows & Linux' }
      ],
      futureHorizon: 'AI-assisted commit message generator based on staged git diffs.'
    },
    stars: 5,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/PDTK',
    accentColor: '#64748B',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Feb 2026',
        title: 'CLI Scaffolder Genesis',
        narrative: 'Automated repetitive tsconfig and dockerfile creation into a single terminal utility.',
        architecturalBreakthrough: 'Cross-platform path and child process orchestration.'
      }
    ]
  },

  // --- PROJECT 21: AI-Dev ---
  {
    id: 'ai-dev',
    name: 'AI-Dev Neural Explorations',
    domain: 'Deep Learning & Neural Foundations',
    category: 'AI & Observability',
    tagline: 'Foundational deep learning models & concept synthesis',
    inceptionPrompt: 'What happens when you code neural networks from raw tensor mathematics without high-level library abstractions?',
    originYear: '2025',
    currentStage: 'Research Prototype',
    summary: 'Comprehensive repository tracking Arin\'s progression through neural networks, backpropagation calculus, and transformer attention mechanisms.',
    inception: {
      problemSpace: 'Relying solely on high-level AI frameworks creates a black-box barrier to understanding backpropagation and gradient behavior.',
      theSpark: 'Arin dedicated this repository to implementing perceptrons, CNN convolution kernels, and multi-head self-attention from scratch.',
      initialExperiment: 'Building automatic differentiation and backprop math in pure Python NumPy.'
    },
    theHurdle: {
      bottleneck: 'Vanishing gradients and tensor dimension mismatches during deep network backprop calculations.',
      thePivot: 'Introduced residual connections and layer normalization math, gaining intuition into transformer stability.'
    },
    theSystem: {
      coreArchitecture: 'Modular implementations of gradient descent, convolution layers, LSTM gates, and transformer self-attention math.',
      deliverables: [
        'NumPy-only backpropagation tensor engine',
        'Custom 2D convolution and pooling kernels',
        'Scaled dot-product multi-head attention module'
      ],
      technologies: ['Python', 'NumPy', 'PyTorch', 'Matplotlib', 'Jupyter']
    },
    whereItIsToday: {
      liveState: 'Active research repository containing 20+ documented notebooks on fundamental AI architectures.',
      metrics: [
        { label: 'Architectures Coded', value: '15+ Models' },
        { label: 'Pure Math Implementations', value: 'NumPy Backprop' }
      ],
      futureHorizon: 'Custom implementation of mixture-of-experts (MoE) routing layers.'
    },
    stars: 8,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/AI-Dev',
    accentColor: '#8355F7',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'March 2026',
        title: 'From First Principles',
        narrative: 'Built tensor math engines from scratch to demystify neural network training loops.',
        architecturalBreakthrough: 'Manual derivation of transformer multi-head self-attention gradients.'
      }
    ]
  },

  // --- PROJECT 22: Backend Production Architecture ---
  {
    id: 'backend-arch',
    name: 'Backend Production Architecture',
    domain: 'Distributed Systems & Microservices',
    category: 'Distributed & Platforms',
    tagline: 'High-throughput REST & WebSocket microservice suite',
    inceptionPrompt: 'How to structure production backend services with proper connection pooling, JWT security, and resilient error middleware?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Full-fledged backend architectural template featuring structured routing, JWT auth, database connection pooling, and error boundaries.',
    inception: {
      problemSpace: 'Ad-hoc backend code leads to unhandled promise rejections, connection pool exhaustion, and security leaks.',
      theSpark: 'Arin consolidated battle-tested backend patterns into a reusable production-grade server architecture.',
      initialExperiment: 'An Express server with centralized error middleware, rate limiting, and structured logging.'
    },
    theHurdle: {
      bottleneck: 'Database connection exhaustion under high-throughput request spikes.',
      thePivot: 'Implemented connection pooling with circuit-breaker patterns and Redis caching for read-heavy routes.'
    },
    theSystem: {
      coreArchitecture: 'Layered architecture (Controller ➔ Service ➔ Repository) backed by Redis caching and connection pool monitors.',
      deliverables: [
        'Layered separation of concerns pattern',
        'Redis query caching and token blacklisting',
        'Centralized async error handling boundaries'
      ],
      technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'JWT']
    },
    whereItIsToday: {
      liveState: 'Serving as the architectural foundation powering multiple production web applications.',
      metrics: [
        { label: 'Throughput', value: '3,500 req/sec' },
        { label: 'Average Latency', value: '< 15ms' }
      ],
      futureHorizon: 'Migration to gRPC microservices for inter-service RPC communications.'
    },
    stars: 6,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/Backend',
    accentColor: '#10B981',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'May 2026',
        title: 'Production Backend Core',
        narrative: 'Standardized robust connection pooling, rate limiters, and JWT middleware.',
        architecturalBreakthrough: 'Zero-unhandled-rejection error boundary design.'
      }
    ]
  },

  // --- PROJECT 23: Learning-Projects ---
  {
    id: 'learning-projects',
    name: 'Modern Web & Systems Explorations',
    domain: 'Full-Stack Engineering & Prototypes',
    category: 'Foundational Systems',
    tagline: 'Living laboratory of modern web technologies & API protocols',
    inceptionPrompt: 'What architectural patterns emerge when building rapid prototypes across varying tech stacks?',
    originYear: '2025',
    currentStage: 'Research Prototype',
    summary: 'Experimental repository documenting iterative explorations into modern web frameworks, GraphQL, and micro-frontends.',
    inception: {
      problemSpace: 'Evaluating new web technologies in isolated sandboxes before applying them to core production systems.',
      theSpark: 'Arin established this repository as a rapid prototyping ground for emerging frameworks and protocols.',
      initialExperiment: 'Multiple standalone micro-apps testing responsive layouts, WebSockets, and state stores.'
    },
    theHurdle: {
      bottleneck: 'Managing multiple decoupled prototypes with distinct dependencies in a single workspace.',
      thePivot: 'Adopted monorepo package orchestration with shared build configurations.'
    },
    theSystem: {
      coreArchitecture: 'Monorepo workspace housing modular full-stack experiments with shared utilities.',
      deliverables: [
        'Responsive UI micro-apps',
        'WebSocket state experiments',
        'API protocol benchmarks (REST vs GraphQL)'
      ],
      technologies: ['JavaScript', 'React', 'Node.js', 'Tailwind CSS', 'Vite']
    },
    whereItIsToday: {
      liveState: 'Archive of over 10 focused full-stack architectural experiments.',
      metrics: [
        { label: 'Prototypes', value: '10+ Builds' },
        { label: 'Protocols Tested', value: 'REST, WS, SSE' }
      ],
      futureHorizon: 'Integration of WebAssembly modules in client-side data filtering.'
    },
    stars: 4,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/Learning-Projects',
    accentColor: '#38BDF8',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'April 2026',
        title: 'Full-Stack Prototyping Lab',
        narrative: 'Explored decoupled frontend and backend communication patterns.',
        architecturalBreakthrough: 'Monorepo build optimizations for rapid prototyping.'
      }
    ]
  },

  // --- PROJECT 24: DecodeLabs Engineering Tasks ---
  {
    id: 'decodelabs',
    name: 'DecodeLabs Internship Systems',
    domain: 'Enterprise Engineering & Internship Work',
    category: 'Foundational Systems',
    tagline: 'Production-grade enterprise features & data pipelines',
    inceptionPrompt: 'How are enterprise software requirements translated into maintainable, tested production code under professional code reviews?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Work deliverables engineered during Arin\'s internship at DecodeLabs, focusing on reliable data pipelines and automated task execution.',
    inception: {
      problemSpace: 'Enterprise data pipelines require strict schema validations, error recovery, and adherence to company coding conventions.',
      theSpark: 'Engineered during Arin\'s DecodeLabs internship, delivering data ingestion modules and automated processing tasks.',
      initialExperiment: 'Python scripts ingesting and sanitizing diverse enterprise datasets.'
    },
    theHurdle: {
      bottleneck: 'Malformed client payloads causing sporadic pipeline crashes.',
      thePivot: 'Implemented strict Pydantic data validation schemas and dead-letter queue routing for corrupted records.'
    },
    theSystem: {
      coreArchitecture: 'Fault-tolerant data processing pipeline with Pydantic validation boundaries and structured logging.',
      deliverables: [
        'Automated enterprise data ingestion pipelines',
        'Pydantic schema validation boundaries',
        'Automated unit and integration test suites'
      ],
      technologies: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'Docker']
    },
    whereItIsToday: {
      liveState: 'Completed internship deliverables integrated into enterprise production pipelines.',
      metrics: [
        { label: 'Validation Rate', value: '100% Type-Safe' },
        { label: 'Test Coverage', value: '92%' }
      ],
      futureHorizon: 'Continued adoption of enterprise best-practices across open-source work.'
    },
    stars: 3,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/DecodeLabs-Tasks',
    accentColor: '#0284C7',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Internship Deliverable',
        date: 'June 2026',
        title: 'Enterprise Pipeline Engineering',
        narrative: 'Engineered robust data validation and processing tasks under professional code reviews.',
        architecturalBreakthrough: 'Pydantic validation layer catching malformed payloads with zero pipeline downtime.'
      }
    ]
  },

  // --- PROJECT 25: Digital Heroes Tasks ---
  {
    id: 'digital-heroes',
    name: 'Digital Heroes Engineering Tasks',
    domain: 'Algorithm Engineering & Systems Design',
    category: 'Foundational Systems',
    tagline: 'Technical challenges & complex system problem solving',
    inceptionPrompt: 'How to engineer optimal algorithmic solutions under stringent time and memory constraints?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Solutions and architectural implementations for high-level technical engineering challenges and complex algorithmic requirements.',
    inception: {
      problemSpace: 'Advanced systems require algorithms with optimal Big-O time and space complexity.',
      theSpark: 'Engineered for Digital Heroes technical evaluations, tackling concurrency, caching, and tree traversal problems.',
      initialExperiment: 'Algorithmic implementations tested against adversarial edge cases.'
    },
    theHurdle: {
      bottleneck: 'Quadratic O(N^2) time complexity failing on large input scale benchmarks.',
      thePivot: 'Refactored using dynamic programming and sliding window hashes to achieve linear O(N) performance.'
    },
    theSystem: {
      coreArchitecture: 'Optimized algorithmic implementations with verified asymptotic performance and unit test coverage.',
      deliverables: [
        'Linear-time algorithm implementations',
        'Memory-optimized data cache models',
        'Adversarial test matrices'
      ],
      technologies: ['JavaScript', 'Node.js', 'Jest', 'Data Structures']
    },
    whereItIsToday: {
      liveState: 'Comprehensive repository of verified algorithmic solutions and architectural benchmarks.',
      metrics: [
        { label: 'Complexity', value: 'Optimal O(N)' },
        { label: 'Edge Test Pass', value: '100%' }
      ],
      futureHorizon: 'Translating algorithmic patterns into high-throughput database query optimizers.'
    },
    stars: 3,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/Digital-Heroes-Tasks',
    accentColor: '#F43F5E',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'July 2026',
        title: 'Algorithmic Optimization',
        narrative: 'Engineered high-performance algorithmic modules passing strict adversarial test matrices.',
        architecturalBreakthrough: 'Dynamic programming optimizations cutting execution time from O(N^2) to O(N).'
      }
    ]
  },

  // --- PROJECT 26: Session Security Architecture ---
  {
    id: 'session-security',
    name: 'Session Security Architecture',
    domain: 'Cybersecurity & Auth Systems',
    category: 'Foundational Systems',
    tagline: 'Stateless JWT & stateful Redis session token management',
    inceptionPrompt: 'How to manage user sessions securely without creating database bottlenecks on every incoming HTTP request?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Authentication and session management architecture exploring hybrid JWT access tokens with Redis-backed refresh token rotation.',
    inception: {
      problemSpace: 'Querying relational databases for every request authorization throttles backend performance, while purely stateless JWTs cannot be revoked instantly.',
      theSpark: 'Arin constructed this architecture to test hybrid auth: short-lived stateless JWTs paired with an in-memory Redis token blacklist for instantaneous revocation.',
      initialExperiment: 'An auth gateway implementing rotating refresh tokens in HTTP-only secure cookies.'
    },
    theHurdle: {
      bottleneck: 'Race conditions during simultaneous parallel requests triggering false-positive reuse detection.',
      thePivot: 'Implemented a 10-second grace window during token refresh rotation to tolerate concurrent client requests.'
    },
    theSystem: {
      coreArchitecture: 'Hybrid auth pipeline: 15-minute stateless JWTs with Redis-backed token family tracking and instant revocation.',
      deliverables: [
        'Rotating refresh token family tracker',
        'Redis token blacklist for instant revocation',
        'CSRF and XSS protection headers'
      ],
      technologies: ['JavaScript', 'CSS', 'Node.js', 'Redis', 'JWT', 'Security Headers']
    },
    whereItIsToday: {
      liveState: 'Hardened session architecture protecting API endpoints with zero database authorization bottlenecks.',
      metrics: [
        { label: 'Auth Overhead', value: '< 1.5ms' },
        { label: 'Revocation', value: 'Instantaneous' }
      ],
      futureHorizon: 'WebAuthn hardware key (Passkey) biometric authentication integration.'
    },
    stars: 4,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/Session',
    accentColor: '#8355F7',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Feb 2026',
        title: 'Hybrid Auth Prototype',
        narrative: 'Engineered token rotation algorithms with Redis revocation blacklists.',
        architecturalBreakthrough: 'Grace-window token rotation preventing concurrent request auth failures.'
      }
    ]
  },

  // --- PROJECT 27: WP Web Platform ---
  {
    id: 'wp-platform',
    name: 'WP Web Platform Foundations',
    domain: 'Frontend Architecture & DOM Engineering',
    category: 'Foundational Systems',
    tagline: 'Responsive UI architecture & performance-first DOM patterns',
    inceptionPrompt: 'How to build high-performance responsive web layouts with minimal script overhead and layout thrashing?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Core web architecture repository exploring modern CSS Grid layouts, DOM rendering performance, and accessible UI interactions.',
    inception: {
      problemSpace: 'Heavy CSS frameworks often introduce render-blocking bottlenecks and visual layout shifts (CLS).',
      theSpark: 'Arin built this foundational repository to master native CSS Grid, flexbox mechanics, and accessible DOM structures from first principles.',
      initialExperiment: 'Handcrafted responsive grid architectures tested across diverse viewport aspect ratios.'
    },
    theHurdle: {
      bottleneck: 'Cumulative Layout Shifts (CLS) during asynchronous image and font loading.',
      thePivot: 'Enforced explicit aspect-ratio reservation and font-display swap configurations to eliminate visual jumps.'
    },
    theSystem: {
      coreArchitecture: 'Zero-CLS responsive layout system utilizing native CSS Grid, subgrid, and semantic HTML5 landmarks.',
      deliverables: [
        'Zero-CLS responsive layout patterns',
        'Fluid clamp() typography system',
        'ARIA-compliant keyboard navigation states'
      ],
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design']
    },
    whereItIsToday: {
      liveState: 'Foundational repository establishing the CSS styling standards used across Arin\'s web applications.',
      metrics: [
        { label: 'Lighthouse Score', value: '100 Performance' },
        { label: 'Cumulative Layout Shift', value: '0.00' }
      ],
      futureHorizon: 'Container query integration for intrinsic component responsiveness.'
    },
    stars: 3,
    forks: 1,
    githubUrl: 'https://github.com/arin-gupta06/WP',
    accentColor: '#38BDF8',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Inception',
        date: 'Aug 2025',
        title: 'DOM Performance Standards',
        narrative: 'Engineered zero-CLS responsive layouts with fluid typography.',
        architecturalBreakthrough: 'Eliminated layout thrashing through explicit aspect ratio reservations.'
      }
    ]
  },

  // --- PROJECT 28: DSA Algorithmic Core ---
  {
    id: 'dsa-core',
    name: 'DSA Algorithmic Core',
    domain: 'Computer Science Foundations & Graphs',
    category: 'Foundational Systems',
    tagline: 'Data structures, graph algorithms & mathematical foundations',
    inceptionPrompt: 'How do fundamental data structures (graphs, trees, heaps, and tries) form the bedrock of production systems engineering?',
    originYear: '2025',
    currentStage: 'Production Hardened',
    summary: 'Extensive repository containing Arin\'s implementations of fundamental and advanced data structures, graph traversal algorithms, and dynamic programming formulations.',
    inception: {
      problemSpace: 'High-level software is only as fast as its underlying algorithmic complexity. Without mastery of graphs and trees, systems cannot scale.',
      theSpark: 'Arin began his software journey by coding every fundamental data structure from scratch: Red-Black Trees, Heaps, Disjoint Set Unions, Dijkstra, and BFS/DFS.',
      initialExperiment: 'Implementing linked lists, binary search trees, and heap priority queues from zero memory abstractions.'
    },
    theHurdle: {
      bottleneck: 'Stack overflow errors during deep recursive graph traversals on dense cycles.',
      thePivot: 'Refactored recursive traversals into iterative stack/queue implementations with cycle detection color sets.'
    },
    theSystem: {
      coreArchitecture: 'Comprehensive library of tested graph algorithms (Dijkstra, Bellman-Ford, Tarjan\'s SCC, Topological Sort) and balanced trees.',
      deliverables: [
        'Tarjan\'s Strongly Connected Components algorithm (used in RepoLens)',
        'Dijkstra & A* shortest path solvers',
        'Disjoint Set Union (Union-Find) with path compression',
        'Trie prefix tree for rapid symbol lookups'
      ],
      technologies: ['C++', 'Java', 'Python', 'Graph Algorithms', 'Dynamic Programming']
    },
    whereItIsToday: {
      liveState: 'The foundational bedrock powering all complex graph traversal and AST logic across MIMIR, RepoLens, and AetherOS.',
      metrics: [
        { label: 'Algorithms Coded', value: '150+ Solutions' },
        { label: 'Graph Solvers', value: 'Dijkstra, Tarjan, A*' }
      ],
      futureHorizon: 'Advanced spatial indexing structures like R-Trees and KD-Trees for 3D graphics and geospatial search.'
    },
    stars: 12,
    forks: 3,
    githubUrl: 'https://github.com/arin-gupta06/DSA',
    accentColor: '#10B981',
    cardArtworkType: 'generic',
    milestones: [
      {
        phase: 'Phase 01 · Genesis of Engineering',
        date: 'June 2025',
        title: 'Algorithmic Foundations',
        narrative: 'Initiated the complete study and coding of data structures from mathematical first-principles.',
        architecturalBreakthrough: 'Mastered Tarjan\'s Strongly Connected Components, which later became the foundation of RepoLens.'
      }
    ]
  }
];

export const PROJECTS: Project[] = RAW_PROJECTS.map((p) => ({
  ...p,
  gitJourney: getGitJourneyForProject(p.id, p.name, p.originYear, p.theSystem.technologies)
}));

export const SYSTEM_STATS = [
  {
    number: '28',
    label: 'Total Projects Indexed',
    description: 'Every single GitHub repository cataloged from genesis to present',
    variant: 'lime'
  },
  {
    number: '36h',
    label: 'Crucible Sprints',
    description: 'Hackathon marathons where breakthrough architectures were born',
    variant: 'purple'
  },
  {
    number: '100%',
    label: 'Real Working Code',
    description: 'Every project backed by public git commits, tests & architectures',
    variant: 'dark'
  },
  {
    number: '4 Stages',
    label: 'Lifecycle Paradigm',
    description: 'Inception ➔ Crucible ➔ Hardening ➔ Present Evolution',
    variant: 'tint'
  }
];

export const LIFECYCLE_STAGES = [
  {
    stage: 'STAGE 01',
    title: 'The Inception & The "What If"',
    tagline: 'Where every system begins as an uncomfortable question',
    description: 'Every project starts not with a tech stack, but with a real bottleneck: an annoying context switch, a fragile legacy codebase, or a security blindspot. We write down the core question and the initial paper hypothesis.',
    iconNumber: '01'
  },
  {
    stage: 'STAGE 02',
    title: 'The Crucible & Technical Hurdles',
    tagline: 'Where theoretical prototypes break under reality',
    description: 'Under the pressure of 36-hour hackathons or high concurrency tests, naive assumptions fail: memory leaks, event loop stalls, or network chokes. Here the crucial architectural pivots take place.',
    iconNumber: '02'
  },
  {
    stage: 'STAGE 03',
    title: 'Hardening & System Architecture',
    tagline: 'Transforming fragile scripts into bulletproof engines',
    description: 'Hardening with Docker isolation, WebAssembly scheduling, sub-18ms local vector embeddings, and zero-trust security boundaries. Code moves from experiment to production resilience.',
    iconNumber: '03'
  },
  {
    stage: 'STAGE 04',
    title: 'Where They Stand Today & The Horizon',
    tagline: 'Continuous evolution, open-source adoption, and future roadmaps',
    description: 'A system is never truly finished. We document their current live throughput, real metrics, open-source repositories, and the next evolutionary milestone on their roadmaps.',
    iconNumber: '04'
  }
];
