export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  status?: string;
  live?: string;
  demoRequiresSignIn?: boolean;
  stars?: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  projects: Project[];
}

const catalogCategories: Category[] = [
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    icon: '🤖',
    color: 'from-violet-500 to-purple-600',
    projects: [
      {
        id: 'meetflow',
        title: 'MeetFlow – AI Meeting Intelligence',
        description: 'AI-powered interactive meeting platform with real-time transcription, action-item extraction, Kanban planning, and Jitsi video conferencing integration.',
        tech: ['TypeScript', 'Next.js', 'Supabase', 'OpenRouter AI', 'Jitsi'],
        github: 'https://github.com/JSR2406/MeetFlow-AI-Powered-Interactive-Meeting-Intelligence-Platform',
        live: 'https://meetflow-copilot-jsr2406.vercel.app',
        featured: true,
      },
      {
        id: 'agentic-ai',
        title: 'Agentic AI Framework',
        description: 'Multi-agent AI framework enabling autonomous task execution, tool use, and complex reasoning chains. Featured on profile.',
        tech: ['Python', 'LangChain', 'OpenAI', 'Multi-Agent'],
        github: 'https://github.com/JSR2406/AGENTIC-AI-',
        status: 'Source only',
        stars: 1,
        featured: true,
      },
      {
        id: 'mcp-server',
        title: 'MCP Server',
        description: 'Model Context Protocol server implementation enabling seamless AI model integrations and context management.',
        tech: ['Python', 'MCP', 'FastAPI'],
        github: 'https://github.com/JSR2406/MCP-server-',
        stars: 1,
        featured: true,
      },
      {
        id: 'traffic-prediction',
        title: 'Traffic Demand Prediction',
        description: 'ML pipeline with LightGBM, XGBoost, and CatBoost ensemble for traffic demand forecasting. Advanced feature engineering with geohash decoding and temporal cyclicity.',
        tech: ['Python', 'LightGBM', 'XGBoost', 'CatBoost', 'Pandas'],
        github: 'https://github.com/JSR2406/TRAFFIC-DEMAND-PREDICTION',
      },
      {
        id: 'fraud-detection',
        title: 'Fraud Detection Dashboard',
        description: 'Interactive Streamlit dashboard for financial fraud detection with real-time analytics, model explainability, and visual reporting.',
        tech: ['Python', 'Streamlit', 'Scikit-learn', 'Plotly'],
        github: 'https://github.com/JSR2406/Fraud-Detection-Dashboard-',
      },
      {
        id: 'customer-service-agent',
        title: 'Customer Service AI Agent',
        description: 'Autonomous customer service agent with NLP understanding, ticket routing, and resolution workflows.',
        tech: ['Python', 'LangChain', 'OpenAI', 'FastAPI'],
        github: 'https://github.com/JSR2406/Customer-Service-Agent-',
      },
      {
        id: 'market-research-agent',
        title: 'Market Research Agent',
        description: 'AI-driven market research agent that autonomously gathers, analyzes, and synthesizes competitive intelligence.',
        tech: ['TypeScript', 'AI Agents', 'Web Scraping', 'Next.js'],
        github: 'https://github.com/JSR2406/Market-Research-Agent-',
        live: 'https://webai-portal.vercel.app',
      },
      {
        id: 'ai-receipt',
        title: 'AI Receipt Assistant',
        description: 'Intelligent receipt scanner and expense tracker using OCR and AI to auto-categorize and summarize spending.',
        tech: ['TypeScript', 'React', 'OCR', 'AI'],
        github: 'https://github.com/JSR2406/AI-Receipt-Assistant-',
        live: 'https://ai-receipt-assistant.vercel.app',
      },
      {
        id: 'ai-chatbot',
        title: 'AI Chatbot',
        description: 'Feature-rich AI chatbot with multi-turn conversations, context retention, and customizable personas.',
        tech: ['TypeScript', 'React', 'OpenAI', 'Node.js'],
        github: 'https://github.com/JSR2406/AI-CHATBOT-',
      },
      {
        id: 'stock-prediction',
        title: 'Stock Prediction Dashboard',
        description: 'AI stock prediction dashboard built with FastAPI and React, featuring real-time forecasting and portfolio analytics.',
        tech: ['Python', 'FastAPI', 'React', 'ML', 'Plotly'],
        github: 'https://github.com/JSR2406/stock-prediction-dashboard',
        live: 'https://stock-prediction-dashboard-iota.vercel.app',
      },
      {
        id: 'gcc-wealth',
        title: 'GCC Wealth Investment Platform',
        description: 'AI-powered wealth management and investment analysis platform for GCC markets with portfolio optimization.',
        tech: ['Python', 'FastAPI', 'ML', 'Finance'],
        github: 'https://github.com/JSR2406/GCC-WEALTH-INVESTMENT-PLATFORM-',
        live: 'https://wealth-platform-user-app.vercel.app',
      },
      {
        id: 'sales-agent',
        title: 'Sales Generation AI Agent',
        description: 'Autonomous sales agent that generates leads, crafts personalized outreach, and manages pipeline using AI.',
        tech: ['Python', 'AI Agents', 'LangChain', 'CRM'],
        github: 'https://github.com/JSR2406/SALES-GENERATION-AI-AGENT-',
      },
      {
        id: 'zoolingo',
        title: 'Zoolingo – Animal Voice AI',
        description: 'Voice-first AI agent that translates and interprets animal vocalizations using audio ML models.',
        tech: ['Python', 'Audio ML', 'Speech Recognition', 'AI'],
        github: 'https://github.com/JSR2406/zoolingo-',
        live: 'https://zoolingo.vercel.app',
      },
      {
        id: 'health-predictor',
        title: 'HealthPredictor AI',
        description: 'AI-powered health risk prediction platform analyzing patient data to provide early warning indicators and recommendations.',
        tech: ['TypeScript', 'React', 'Python', 'ML', 'Healthcare'],
        github: 'https://github.com/JSR2406/Healthpredictor-AI-',
      },
      {
        id: 'voice-assistant',
        title: 'Voice-Based Personal Assistant',
        description: 'Intelligent voice assistant with NLP, task automation, calendar integration, and smart home controls.',
        tech: ['Python', 'Speech Recognition', 'NLP', 'TTS'],
        github: 'https://github.com/JSR2406/Voice-based-personal-assistant',
      },
      {
        id: 'fake-news',
        title: 'Fake News Detector',
        description: 'ML-based fake news detection system using NLP and ensemble classifiers to identify misinformation.',
        tech: ['JavaScript', 'Python', 'NLP', 'ML'],
        github: 'https://github.com/JSR2406/MINI-PROJECT-FAKE-NEWS-DETECTOR-',
        live: 'https://mini-project-fake-news-detector.vercel.app',
      },
      {
        id: 'epispy',
        title: 'EPISPY – Epidemic Models',
        description: 'Functional epidemic spread models (SIR, SEIR) for disease simulation and public health analysis.',
        tech: ['Python', 'NumPy', 'Matplotlib', 'Epidemiology'],
        github: 'https://github.com/JSR2406/EPISPY-FUNCTIONAL-MODELS',
        status: 'Source only',
      },
      {
        id: 'studenthub',
        title: 'StudentHub Performance Analytics',
        description: 'Student performance analytics platform with predictive modeling and personalized intervention recommendations.',
        tech: ['Python', 'Data Analysis', 'ML', 'Dashboard'],
        github: 'https://github.com/JSR2406/studenthub-performance',
      },
      {
        id: 'broker-copilot',
        title: 'Broker Copilot Challenge',
        description: 'AI copilot for financial brokers, providing real-time market insights and trade recommendations.',
        tech: ['Python', 'AI', 'Finance', 'LLM'],
        github: 'https://github.com/JSR2406/BROKER-COPILOT-CHALLENGE-',
      },
      {
        id: 'autodev',
        title: 'AutoDev Challenge',
        description: 'Automated code generation and review system leveraging LLMs for developer productivity.',
        tech: ['Python', 'LLM', 'Code Generation', 'AI'],
        github: 'https://github.com/JSR2406/AUTODEV-CHALLENGE-',
      },
    ],
  },
  {
    id: 'web-apps',
    label: 'Web Applications',
    icon: '🌐',
    color: 'from-cyan-500 to-blue-600',
    projects: [
      {
        id: 'skills-bridge',
        title: 'Skills Bridge',
        description: 'Platform bridging the gap between academic learning and industry skills with curated learning paths and peer mentoring.',
        tech: ['TypeScript', 'React', 'Node.js', 'MongoDB'],
        github: 'https://github.com/JSR2406/Skills-Bridge-',
        live: 'https://skillsbridge-jet.vercel.app',
        stars: 1,
        featured: true,
      },
      {
        id: 'ecommerce',
        title: 'E-Commerce Store',
        description: 'Full-featured e-commerce platform with product catalog, cart management, payment integration, and order tracking.',
        tech: ['TypeScript', 'Next.js', 'Stripe', 'PostgreSQL'],
        github: 'https://github.com/JSR2406/E-commerce-store-',
        live: 'https://ecommerce-store-invicis-projects.vercel.app',
        demoRequiresSignIn: true,
      },
      {
        id: 'roomfinder',
        title: 'RoomFinder Website',
        description: 'Smart room and accommodation finder with map-based search, filters, and real-time availability.',
        tech: ['TypeScript', 'React', 'Maps API', 'Node.js'],
        github: 'https://github.com/JSR2406/Roomfinder-Website',
        live: 'https://roomfinder-website.vercel.app',
      },
      {
        id: 'projecthub',
        title: 'ProjectHub – Client Service Platform',
        description: 'Freelance project management platform connecting clients with service providers, featuring milestone tracking and payments.',
        tech: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL'],
        github: 'https://github.com/JSR2406/PROJECTHUB-CLIENT-SERVICE-PLATFORM-',
        live: 'https://projecthub-steel.vercel.app',
      },
      {
        id: 'doctor-clinic',
        title: 'Doctor Clinic Appointment System',
        description: 'Healthcare appointment booking platform with doctor profiles, scheduling, reminders, and patient records.',
        tech: ['TypeScript', 'React', 'Node.js', 'MySQL'],
        github: 'https://github.com/JSR2406/DOCTOR-CLINIC-APPOINTMENT-WEBSITE-',
        live: 'https://clinic-pwa-ten.vercel.app',
      },
      {
        id: 'task-dashboard',
        title: 'Task Management Dashboard',
        description: 'Kanban-style task manager with team collaboration, deadline tracking, priority management, and progress analytics.',
        tech: ['TypeScript', 'React', 'DnD', 'Firebase'],
        github: 'https://github.com/JSR2406/Task-management-dashboard-',
        live: 'https://task-management-dashboard-gilt-two.vercel.app',
      },
      {
        id: 'campus-cleanliness',
        title: 'Smart Campus Cleanliness System',
        description: 'Real-time campus cleanliness reporting and monitoring system with QR-based reporting and admin dashboards.',
        tech: ['TypeScript', 'React', 'Node.js', 'IoT'],
        github: 'https://github.com/JSR2406/Smart-Campus-Cleanliness-Reporting-and-Monitoring-System-',
        live: 'https://campus-clean-system-demo.vercel.app',
      },
      {
        id: 'telemedicine',
        title: 'Telemedicine Healthcare System (SIH)',
        description: 'Smart India Hackathon project — comprehensive telemedicine platform with video consultations and EHR management.',
        tech: ['TypeScript', 'WebRTC', 'React', 'Healthcare'],
        github: 'https://github.com/JSR2406/Telemedicine-health-care-system-SIH-',
        featured: true,
      },
      {
        id: 'carbon-footprint',
        title: 'Carbon Footprint Dashboard',
        description: 'Environmental impact tracker that visualizes carbon emissions, sets reduction goals, and suggests eco-friendly alternatives.',
        tech: ['JavaScript', 'React', 'Charts.js', 'API'],
        github: 'https://github.com/JSR2406/Carbon-footprint-dashboard-',
        live: 'https://dy-patil-carbon-dashboard.vercel.app',
      },
      {
        id: 'exam-seating',
        title: 'Exam Seating Arrangement Chatbot',
        description: 'AI chatbot that automates exam hall seating arrangement generation and answers student queries about seating.',
        tech: ['TypeScript', 'Chatbot', 'AI', 'React'],
        github: 'https://github.com/JSR2406/EXAM-SEATING-ARRANGEMENT-CHATBOT',
        live: 'https://exam-seating-chatbot.vercel.app',
      },
      {
        id: 'student-query',
        title: 'Student Query Chatbot',
        description: 'Intelligent chatbot for handling student academic queries, FAQ resolution, and course guidance.',
        tech: ['Chatbot', 'NLP', 'AI'],
        github: 'https://github.com/JSR2406/Student-Query-Chatbot-',
      },
      {
        id: 'todo',
        title: 'To-Do List Application',
        description: 'Elegant productivity app with task categorization, priority levels, deadlines, and progress tracking.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/JSR2406/To-do-list-application-',
        live: 'https://to-do-list-application-rho-mocha.vercel.app',
        demoRequiresSignIn: true,
      },
    ],
  },
  {
    id: 'creative-3d',
    label: '3D & Creative Web',
    icon: '✨',
    color: 'from-orange-500 to-pink-600',
    projects: [
      {
        id: '3d-coffee-shop',
        title: '3D Interactive Coffee Shop',
        description: 'Immersive 3D boutique coffee shop web experience with Three.js rendering, interactive product exploration, and ambient animations.',
        tech: ['JavaScript', 'Three.js', 'WebGL', '3D'],
        github: 'https://github.com/JSR2406/3D-Interactive-Coffee-Shop',
        live: 'https://noir-and-brew-3d.vercel.app',
        featured: true,
      },
      {
        id: '3d-cafe-website',
        title: '3D Interactive Café Website',
        description: 'Smart interactive café website with 3D menu viewing, ordering system, and immersive user experience.',
        tech: ['TypeScript', 'Three.js', 'React', '3D'],
        github: 'https://github.com/JSR2406/3D-INTERACTIVE-CAFE-WEBSITE-',
        live: 'https://brew-and-bean-cafe.vercel.app',
      },
      {
        id: 'lumeire',
        title: 'Lumeire Restaurant Application',
        description: 'Premium restaurant web application with elegant UI, interactive menu, reservation system, and online ordering.',
        tech: ['TypeScript', 'Next.js', 'Prisma', 'UI/UX'],
        github: 'https://github.com/JSR2406/Lumeire-Restaurant-Application-',
        live: 'https://lumeire-restaurant-application.vercel.app',
      },
      {
        id: 'polished-cafe',
        title: 'Polished Café Client Website',
        description: 'Professionally designed client website for a local café with menu showcase, gallery, and contact integration.',
        tech: ['TypeScript', 'React', 'CSS', 'Client Project'],
        github: 'https://github.com/JSR2406/Polished-Cafe-Website-for-Client-',
        live: 'https://polished-cafe-website-for-client.vercel.app',
      },
    ],
  },
  {
    id: 'hackathons',
    label: 'Hackathons & Competitions',
    icon: '🏆',
    color: 'from-amber-500 to-yellow-500',
    projects: [
      {
        id: 'sambhav30',
        title: 'SAMBHAV 3.0',
        description: 'React and Vite website for the college techfest, with an event catalogue, event detail pages, and a leaderboard.',
        tech: ['JavaScript', 'React', 'Node.js', 'Hackathon'],
        github: 'https://github.com/JSR2406/SAMBHAV3.0',
        live: 'https://sambhav-3-0-kappa.vercel.app',
        featured: true,
      },
      {
        id: 'sambhav-2025',
        title: 'SAMBHAV 3.0 – 2025',
        description: 'Updated 2025 edition of the SAMBHAV hackathon submission with enhanced features and expanded scope.',
        tech: ['Hackathon', 'Social Impact'],
        github: 'https://github.com/JSR2406/SAMBHAV3-2025',
        status: 'Source only',
      },
      {
        id: 'gdg-hackathon',
        title: 'GDG Hackathon',
        description: 'Google Developer Groups hackathon submission featuring an AI-powered solution for community challenges.',
        tech: ['Python', 'Google AI', 'Hackathon'],
        github: 'https://github.com/JSR2406/GDG-Hackathon-',
        live: 'https://finsight-v2-lime.vercel.app',
      },
    ],
  },
];

const currentProjects: (Project & { category: string })[] = [
  { id: "is-sarthi", title: "IS Sarthi | Standards Retrieval", category: "ai-ml", status: "Public source · prototype", description: "Ranks candidate Indian Standards from plain-language specifications using semantic retrieval, citation expansion and a documented evaluation protocol. Official BIS confirmation is required.", tech: ["Python", "FastAPI", "Semantic retrieval", "Celery", "PostgreSQL"], github: "https://github.com/JSR2406/is-sarthi", featured: true },
  {
    id: 'studydistill',
    title: 'StudyDistill | Source-Grounded Research',
    category: 'ai-ml',
    status: 'Local PDF workflow checked',
    description: 'A research workspace for grounding questions in documents and links. The supplied PDF was extracted and chunked in a local test; hosted AI outputs require a configured provider and were not verified.',
    tech: ['TypeScript', 'Next.js', 'React', 'Python', 'PDF.js'],
    github: 'https://github.com/JSR2406/StudyDistill-',
  },
  {
    id: 'orca-seasafety',
    title: 'ORCA SeaSafety | Marine Dashboard',
    category: 'hackathons',
    status: 'Frontend build checked',
    description: 'A Smart India Hackathon team prototype for exploring marine maps and sample telemetry. The frontend build passed; live feeds, alerts, and operational use were not verified.',
    tech: ['Next.js', 'React', 'FastAPI', 'Leaflet', 'Geospatial data'],
    github: 'https://github.com/JSR2406/ORCA-SeaSafety-SIh2026',
  },
  {
    id: 'roadguard',
    title: 'RoadGuard | Road-Hazard Simulation',
    category: 'web-apps',
    status: 'Local tests passed',
    description: 'A dashboard and simulator for reviewing synthetic pothole and animal-hazard reports, with a persistent Node.js and SQLite API. Validated in local tests; no live sensors or road-safety validation.',
    tech: ['TypeScript', 'React', 'Vite', 'Node.js', 'SQLite', 'Vitest'],
    github: 'https://github.com/JSR2406/roadguard',
  },
  {
    "id": "market-research-agent",
    "title": "Your AI Business Saathi",
    "status": "Public source",
    "description": "Turns a business brief into a source-backed advisory. A LangGraph workflow plans research, gathers evidence, drafts findings, and routes revisions; FastAPI streams progress over WebSockets.",
    "tech": [
      "Python",
      "LangGraph",
      "LangChain",
      "FastAPI",
      "Next.js",
      "WebSockets"
    ],
    "github": "https://github.com/JSR2406/Market-Research-Agent-",
    "live": "https://market-research-agent-neon.vercel.app",
    "featured": true,
    "category": "ai-ml"
  },
  {
    "id": "meetflow",
    "title": "MeetFlow | AI Meeting Workspace",
    "status": "Public source",
    "description": "A meeting workspace with structured notes, a task planner, and AI-assisted summaries and action-item extraction when a provider is configured.",
    "tech": [
      "TypeScript",
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Vitest"
    ],
    "github": "https://github.com/JSR2406/MeetFlow-AI-Powered-Interactive-Meeting-Intelligence-Platform",
    "live": "https://meetflow-copilot-jsr2406.vercel.app",
    "featured": true,
    "category": "ai-ml"
  },
  {
    "id": "skills-bridge",
    "title": "SkillsBridge | Mentorship Platform",
    "status": "Public source",
    "description": "A mentorship and peer-learning platform for mentor discovery, scheduling, and video sessions. Top 10 finalist at DevFusion with SkillsBridge.",
    "tech": [
      "TypeScript",
      "Next.js",
      "Firebase",
      "Firestore",
      "Razorpay",
      "Jitsi"
    ],
    "github": "https://github.com/JSR2406/Skills-Bridge-",
    "live": "https://skillsbridge-jet.vercel.app",
    "demoRequiresSignIn": true,
    "featured": true,
    "category": "web-apps"
  },
  {
    "id": "gtm-engine",
    "title": "GTM Engine | Sales Operations MVP",
    "status": "Private prototype",
    "description": "A dry-run CRM workflow for HubSpot CSV intake, duplicate handling, opt-out suppression, and human approval of outreach drafts. Tested using fictional data; live sending is disabled.",
    "tech": [
      "Python",
      "FastAPI",
      "CSV",
      "Docker",
      "pytest",
      "GitHub Actions"
    ],
    "featured": true,
    "category": "ai-ml"
  },
  {
    "id": "ventureos",
    "title": "VentureOS | Startup Intelligence",
    "status": "Private prototype",
    "description": "A research workspace that matches founder questions with public economic data and support programmes. Uses in-memory hybrid retrieval and returns source-linked recommendations.",
    "tech": [
      "Python",
      "FastAPI",
      "LangGraph",
      "TF-IDF",
      "MiniLM",
      "Next.js"
    ],
    "featured": true,
    "category": "ai-ml"
  },
  {
    "id": "verifilm",
    "title": "VerifiLM | Language Model Evaluation",
    "status": "Private prototype",
    "description": "Fine-tuned DistilBERT with LoRA for natural language inference. Compared predictions against labelled SNLI development examples with accuracy and macro-F1 and documented error cases.",
    "tech": [
      "Python",
      "PyTorch",
      "Transformers",
      "DistilBERT",
      "LoRA",
      "scikit-learn"
    ],
    "featured": true,
    "category": "ai-ml"
  },
  {
    "id": "ai-receipt",
    "title": "AI Receipt Assistant",
    "status": "Public source",
    "description": "Extracts merchant, line-item and total information from receipt images, categorises expenses, and summarises spending.",
    "tech": [
      "TypeScript",
      "Next.js",
      "React",
      "AI Vision",
      "OCR"
    ],
    "github": "https://github.com/JSR2406/AI-Receipt-Assistant-",
    "live": "https://ai-receipt-assistant.vercel.app",
    "featured": false,
    "category": "ai-ml"
  },
  {
    "id": "customer-service-agent",
    "title": "SunStore AI | Retail Support Agent",
    "status": "Public source",
    "description": "A retail-assistant prototype with intent routing, product search, and session context for a conversational storefront.",
    "tech": [
      "Python",
      "FastAPI",
      "Next.js",
      "Supabase"
    ],
    "github": "https://github.com/JSR2406/Customer-Service-Agent-",
    "featured": false,
    "category": "ai-ml"
  },
  {
    "id": "zoolingo",
    "title": "ZooLingo | Audio Classification Prototype",
    "status": "Public source",
    "description": "Explores audio classification and confidence-based abstention. Low-confidence predictions are withheld rather than presented as reliable animal behaviour interpretations.",
    "tech": [
      "Python",
      "PyTorch",
      "Librosa",
      "Torchaudio",
      "FastAPI"
    ],
    "github": "https://github.com/JSR2406/zoolingo-",
    "live": "https://zoolingo-deploy.vercel.app",
    "featured": false,
    "category": "ai-ml"
  },
  {
    "id": "zyloscore",
    "title": "ZyloScore | AI Product",
    "status": "Product work",
    "description": "Co-founded, built, and validated an AI product, from feature development to first-week launch feedback.",
    "tech": [
      "AI product development",
      "MVP validation"
    ],
    "featured": true,
    "category": "web-apps"
  },
  {
    "id": "spidoai",
    "title": "SpidoAI | EV Field Intelligence",
    "status": "Industry work",
    "description": "Founder’s Office work on EV market research, competitor benchmarking, and turning customer signals into product and go-to-market briefs.",
    "tech": [
      "Customer research",
      "Competitive intelligence",
      "Business analysis"
    ],
    "featured": true,
    "category": "ai-ml"
  }
];

const updatedIds = new Set(currentProjects.map(project => project.id));
export const categories = catalogCategories.map(category => ({
  ...category,
  projects: [
    ...currentProjects.filter(project => project.category === category.id),
    ...category.projects.filter(project => !updatedIds.has(project.id)).map(project => ({ ...project, featured: false })),
  ],
}));
export const allProjects = categories.flatMap(category => category.projects);
const featuredOrder = ["market-research-agent","is-sarthi","verifilm","gtm-engine","studydistill","orca-seasafety","roadguard","meetflow","skills-bridge","ventureos","zyloscore","spidoai"];
export const featuredProjects = featuredOrder.map(id => allProjects.find(project => project.id === id)!);

export const publicDemoCount = allProjects.filter(project => project.live && !project.demoRequiresSignIn).length;
