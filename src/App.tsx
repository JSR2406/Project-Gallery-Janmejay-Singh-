import { useState, useMemo, useCallback, useEffect } from 'react';
import { categories, featuredProjects, allProjects, publicDemoCount } from './data/projects';

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#4d9de0',
  Python: '#f4c430',
  JavaScript: '#f0db4f',
  HTML: '#e34c26',
  default: '#8b5cf6',
};

const CATEGORY_ICONS: Record<string, string> = {
  'ai-ml': '🤖',
  'web-apps': '🌐',
  'creative-3d': '✨',
  'hackathons': '🏆',
};

const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    emoji: '🚀',
    price: '₹2,000 – 8,000',
    usd: '$100–$220',
    idealFor: 'Individuals, students & small businesses',
    timeline: '3–7 days',
    revisions: '1–2 revisions',
    support: '3 days post-delivery',
    color: 'from-cyan-500 to-blue-500',
    accent: '#06b6d4',
    highlights: [
      'Landing page or portfolio (up to 5 pages)',
      'Responsive & mobile-first design',
      'Basic animations & hover effects',
      'Contact form integration',
      'SEO meta tags & sitemap',
      'Deployed on Vercel / Netlify',
    ],
  },
  {
    id: 'pro',
    name: 'Professional',
    emoji: '⚡',
    price: '₹10,000 – ₹20,000',
    usd: '$300–$720',
    idealFor: 'Startups, agencies & growing businesses',
    timeline: '2–3 weeks',
    revisions: '3 revisions',
    support: '7 days post-delivery',
    color: 'from-violet-500 to-purple-600',
    accent: '#8b5cf6',
    popular: true,
    highlights: [
      'Full-stack web app (up to 15 pages)',
      'Auth, database & REST/GraphQL API',
      'Admin dashboard & role-based access',
      'Payment gateway (Razorpay/Stripe)',
      'Dark mode & glassmorphism UI',
      'Lighthouse 90+ performance score',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    emoji: '🏆',
    price: '₹30,000 – ₹80,000+',
    usd: '$960–$2,400+',
    idealFor: 'Funded startups, enterprises & SaaS',
    timeline: '4–8 weeks',
    revisions: 'Unlimited',
    support: '30 days post-delivery',
    color: 'from-amber-500 to-orange-500',
    accent: '#f59e0b',
    highlights: [
      'AI-powered SaaS or enterprise app',
      'LLM/RAG chatbot & recommendation engine',
      'Multi-tenant architecture & RBAC',
      'Real-time features (WebSockets/WebRTC)',
      'CI/CD, Docker, cloud deployment',
      'Full documentation & source handover',
    ],
  },
];

const FEATURE_MATRIX = [
  {
    category: 'UI/UX & Design',
    icon: '🎨',
    features: [
      { name: 'Responsive Mobile-First Design', starter: true, pro: true, enterprise: true },
      { name: 'Custom Animations & Micro-interactions', starter: false, pro: true, enterprise: true },
      { name: 'Dark Mode', starter: false, pro: true, enterprise: true },
      { name: 'Glassmorphism / Premium UI', starter: false, pro: true, enterprise: true },
      { name: 'Figma Design File Handover', starter: false, pro: false, enterprise: true },
      { name: '3D Elements / WebGL', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Pages & Content',
    icon: '📄',
    features: [
      { name: 'Home, About, Contact', starter: true, pro: true, enterprise: true },
      { name: 'Blog / CMS', starter: false, pro: true, enterprise: true },
      { name: 'Dashboard & Analytics View', starter: false, pro: true, enterprise: true },
      { name: 'User Profile & Settings', starter: false, pro: true, enterprise: true },
      { name: 'Admin Panel / Back-office', starter: false, pro: true, enterprise: true },
      { name: 'Multi-tenant / White-label Pages', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Backend & Database',
    icon: '🗄️',
    features: [
      { name: 'REST API / Server-side Logic', starter: false, pro: true, enterprise: true },
      { name: 'Supabase / PostgreSQL / MongoDB', starter: false, pro: true, enterprise: true },
      { name: 'Auth (Email, Google OAuth)', starter: false, pro: true, enterprise: true },
      { name: 'Role-Based Access Control (RBAC)', starter: false, pro: true, enterprise: true },
      { name: 'File Upload & Storage', starter: false, pro: true, enterprise: true },
      { name: 'Transactional Emails (Resend/SendGrid)', starter: false, pro: true, enterprise: true },
    ],
  },
  {
    category: 'AI & Automation',
    icon: '🤖',
    features: [
      { name: 'AI Chatbot (rule-based)', starter: false, pro: false, enterprise: true },
      { name: 'RAG / LLM Integration', starter: false, pro: false, enterprise: true },
      { name: 'Smart Recommendations Engine', starter: false, pro: false, enterprise: true },
      { name: 'AI Analytics Dashboard', starter: false, pro: false, enterprise: true },
      { name: 'Automated Email/Notification Flows', starter: false, pro: true, enterprise: true },
      { name: 'Web Scraping & Data Pipelines', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Payments & Integrations',
    icon: '💳',
    features: [
      { name: 'Razorpay / Stripe Payment Gateway', starter: false, pro: true, enterprise: true },
      { name: 'Subscription & Billing Plans', starter: false, pro: false, enterprise: true },
      { name: 'WhatsApp / Telegram Bot', starter: false, pro: false, enterprise: true },
      { name: 'CRM / Notion / Airtable Integration', starter: false, pro: false, enterprise: true },
      { name: 'Third-party API Integrations', starter: false, pro: true, enterprise: true },
      { name: 'Google Analytics / Mixpanel', starter: true, pro: true, enterprise: true },
    ],
  },
  {
    category: 'SEO, Performance & Delivery',
    icon: '📈',
    features: [
      { name: 'SEO Meta Tags & Sitemap', starter: true, pro: true, enterprise: true },
      { name: 'Lighthouse Score 90+', starter: false, pro: true, enterprise: true },
      { name: 'PWA / Offline Support', starter: false, pro: false, enterprise: true },
      { name: 'CI/CD Pipeline (GitHub Actions)', starter: false, pro: false, enterprise: true },
      { name: 'Technical Documentation', starter: false, pro: true, enterprise: true },
      { name: 'Source Code Handover', starter: true, pro: true, enterprise: true },
    ],
  },
];

const ADDONS = [
  { name: 'AI Chatbot Integration', price: '₹8,000+', icon: '🤖' },
  { name: 'SEO Full Audit & Optimization', price: '₹5,000', icon: '📊' },
  { name: 'Payment Gateway Setup', price: '₹4,000', icon: '💳' },
  { name: 'WhatsApp / Telegram Bot', price: '₹6,000+', icon: '📱' },
  { name: 'Extra Page Design', price: '₹1,500/page', icon: '📄' },
  { name: 'Extra Revision Round', price: '₹800/round', icon: '🔄' },
  { name: 'Rush Delivery (48–72 hrs)', price: '50% surcharge', icon: '⚡' },
  { name: 'Monthly Maintenance', price: '₹3,000/mo', icon: '🛠️' },
  { name: 'Blog / CMS Setup', price: '₹4,500', icon: '✍️' },
  { name: 'Figma Design File', price: '₹3,500', icon: '🎨' },
  { name: 'Docker & Cloud Deployment', price: '₹5,000', icon: '☁️' },
  { name: 'Unit + Integration Testing', price: '₹4,000', icon: '🧪' },
  { name: 'Multi-language (i18n)', price: '₹3,000', icon: '🌍' },
  { name: 'Admin Dashboard', price: '₹7,000+', icon: '📋' },
];

const SKILLS = [
  {
    "name": "Languages",
    "tools": [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "C++",
      "HTML",
      "CSS"
    ]
  },
  {
    "name": "AI & Retrieval",
    "tools": [
      "LangGraph",
      "LangChain",
      "RAG",
      "Embeddings",
      "Tool calling",
      "OpenRouter",
      "Model evaluation"
    ]
  },
  {
    "name": "Machine Learning",
    "tools": [
      "PyTorch",
      "Hugging Face Transformers",
      "LoRA / PEFT",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "NumPy",
      "Pandas"
    ]
  },
  {
    "name": "Frontend",
    "tools": [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Radix UI"
    ]
  },
  {
    "name": "Backend & Data",
    "tools": [
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "Supabase",
      "Firebase / Firestore"
    ]
  },
  {
    "name": "Analytics",
    "tools": [
      "Power BI",
      "Tableau",
      "Excel",
      "Jupyter",
      "Matplotlib",
      "Streamlit"
    ]
  },
  {
    "name": "Automation & Delivery",
    "tools": [
      "n8n",
      "Git",
      "Docker",
      "GitHub Actions",
      "pytest",
      "Vitest",
      "Vercel"
    ]
  },
  {
    "name": "Creative Web",
    "tools": [
      "Three.js",
      "WebGL"
    ]
  }
];
const CASE_STUDIES = [
  {
    "number": "01",
    "area": "Agent orchestration",
    "title": "Your AI Business Saathi",
    "intro": "A guided research workflow for small-business owners who need practical next steps from a plain-language brief.",
    "steps": [
      "Plan",
      "Retrieve",
      "Draft",
      "Review"
    ],
    "built": "LangGraph coordinates the stages and routes drafts back for revision. FastAPI streams progress over WebSockets.",
    "evidence": "The public source shows the research graph and revision loop. Model-assisted outputs depend on provider configuration.",
    "tag": "PUBLIC SOURCE",
    "query": "Your AI Business Saathi",
    "code": "https://github.com/JSR2406/Market-Research-Agent-"
  },
  {
    "number": "02",
    "area": "Model evaluation",
    "title": "VerifiLM",
    "intro": "A controlled comparison of a fine-tuned language model and a simple baseline on a claim-verification-style task.",
    "steps": [
      "Baseline",
      "Fine-tune",
      "Evaluate",
      "Log errors"
    ],
    "built": "Fine-tuned DistilBERT with LoRA and compared both approaches on the same 300 labelled SNLI development pairs.",
    "evidence": "68.0% accuracy and 0.677 macro-F1, versus 58.3% and 0.582 for a claim-only TF-IDF baseline. This is development benchmarking, not production accuracy.",
    "tag": "LOCAL BENCHMARK",
    "query": "VerifiLM"
  },
  {
    "number": "03",
    "area": "Product & workflow design",
    "title": "GTM Engine",
    "intro": "A way to review CRM imports and outreach drafts without risking duplicate contacts or live sends.",
    "steps": [
      "Import",
      "Deduplicate",
      "Review",
      "Audit"
    ],
    "built": "The dry run handles HubSpot CSV intake, duplicate detection, opt-outs, and human approval before any outreach.",
    "evidence": "16 automated tests passed alongside Docker checks. The walkthrough uses fictional contacts and keeps sending disabled.",
    "tag": "TESTED DRY RUN",
    "query": "GTM Engine"
  }
];

const EXPERIENCE = [
  {
    "organization": "SpidoAI",
    "role": "Founder’s Office · EV Intelligence",
    "type": "Market & product research",
    "period": "Present",
    "work": [
      "Research EV customer pain points, competitor positioning, and registration trends.",
      "Turn cross-platform signals into source-checked briefs for product and go-to-market decisions."
    ]
  },
  {
    "organization": "ZyloScore",
    "role": "Co-Founder · AI Product Engineering",
    "type": "Startup product development",
    "period": "Sep 2026 – Present",
    "work": [
      "Co-developed and validated an AI product, from feature development to its first release.",
      "Reached 100+ organic users in the first week."
    ]
  },
  {
    "organization": "Creator Scout",
    "role": "Founder’s Office Intern",
    "type": "Startup internship",
    "period": "2026",
    "work": [
      "Role focus: creator and brand research, outreach tracking, and product feedback."
    ]
  },
  {
    "organization": "Enginow",
    "role": "Full-Stack Developer Intern",
    "type": "Training and internship programme",
    "period": "2026",
    "work": [
      "Completed full-stack development training and practical assignments. Completion certificate issued in August 2026."
    ]
  },
  {
    "organization": "Xylofy AI",
    "role": "AI & Analytics Intern",
    "type": "Internship",
    "period": "Apr – May 2026",
    "work": [
      "Built Power BI dashboards using SQL joins and window functions.",
      "Cleaned, labeled, and visualized a text dataset for sentiment analysis."
    ]
  },
  {
    "organization": "Sambhav 3.0",
    "role": "Technical Lead · College Techfest",
    "type": "Student leadership",
    "period": "College techfest",
    "work": [
      "Coordinated a 10-member technical team building the event website.",
      "Delivered the React/Vite event catalog, event pages, and leaderboard with the team."
    ],
    "link": "https://github.com/JSR2406/SAMBHAV3.0"
  }
];

const HIGHLIGHT_TOOLS = ['Python', 'LangGraph', 'Next.js', 'FastAPI', 'PyTorch', 'Power BI', 'Docker'];

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function VercelIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 76 65" fill="currentColor">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

type FilterType = 'all' | 'ai-ml' | 'web-apps' | 'creative-3d' | 'hackathons' | 'featured' | 'demos';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('work');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<{ title: string; url: string } | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowBackToTop(scrollTop > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const openPreview = (title: string, url: string) => {
    setIframeLoaded(false);
    setPreviewProject({ title, url });
  };

  const scrollTo = (id: string) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById(id)?.scrollIntoView({ behavior });
    setActiveSection(id);
    setMobileNavOpen(false);
  };

  const showProject = (query: string) => {
    setSearchQuery(query);
    setActiveFilter('all');
    scrollTo('projects');
    document.getElementById('project-search')?.focus({ preventScroll: true });
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = (project: (typeof allProjects)[number]) =>
      !query || [project.title, project.description, ...project.tech]
        .some(value => value.toLowerCase().includes(query));

    if (activeFilter === 'featured') {
      const projects = featuredProjects.filter(matches);
      return projects.length ? [{ id: 'featured', label: 'Featured Projects', icon: '⭐', projects }] : [];
    }

    return categories
      .filter(category => ['all', 'demos'].includes(activeFilter) || category.id === activeFilter)
      .map(category => ({
        ...category,
        projects: category.projects.filter(project =>
          matches(project) && (activeFilter !== 'demos' || (project.live && !project.demoRequiresSignIn))
        ),
      }))
      .filter(category => category.projects.length > 0);
  }, [activeFilter, searchQuery]);

  const totalVisible = filteredCategories.reduce((a, c) => a + c.projects.length, 0);

  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  }, []);

  return (
    <div>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {/* SCROLL PROGRESS */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* NAV */}
      <nav className="nav">
        <a className="nav-logo" href="#home" aria-label="JSR portfolio home">JSR<span>.</span>dev</a>
        <div className="nav-links">
          {[['work', 'Case studies'], ['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['services', 'Services'], ['contact', 'Contact']].map(([id, label]) => (
            <button key={id} className={`nav-link ${activeSection === id ? 'active' : ''}`} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="https://github.com/JSR2406" target="_blank" rel="noopener noreferrer" className="nav-github">
            <GitHubIcon /> GitHub
          </a>
          <button className="mobile-menu-btn" onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label="Menu" aria-expanded={mobileNavOpen} aria-controls="portfolio-mobile-nav">
            {mobileNavOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAV */}
      {mobileNavOpen && (
        <div className="mobile-nav" id="portfolio-mobile-nav">
          {[['work', 'Case studies'], ['projects', '🗂️ Projects'], ['experience', 'Experience'], ['skills', '⚡ Skills'], ['services', '💼 Services'], ['contact', '📬 Contact']].map(([id, label]) => (
            <button key={id} className="mobile-nav-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <a href="https://github.com/JSR2406" target="_blank" rel="noopener noreferrer" className="mobile-nav-link">
            <GitHubIcon /> GitHub Profile
          </a>
        </div>
      )}

      {/* HERO */}
      <section className="hero cinematic-hero" id="home" aria-labelledby="portfolio-name">
        <div className="cinematic-grid">
          <div className="cinematic-copy">
            <div className="hero-badge"><span className="hero-badge-dot" /> Selected work · 2026</div>
            <h1 className="hero-name" id="portfolio-name">Janmejay Singh <span>Rathore</span></h1>
            <p className="hero-tagline">Applied AI, engineering &amp; product.</p>
            <p className="hero-desc">I build research agents, evaluate ML models, and turn business workflows into usable web products. AI &amp; Data Science undergraduate, Pune.</p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollTo('work')}>See case studies <span aria-hidden="true">↘</span></button>
              <a href="https://github.com/JSR2406" target="_blank" rel="noopener noreferrer" className="btn-secondary"><GitHubIcon /> GitHub Profile</a>
            </div>
            <ul className="hero-tools" aria-label="Highlighted technologies">
              {HIGHLIGHT_TOOLS.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
          <figure className="signal-scene">
            <div className="scene-top"><span>JSR / SYSTEMS</span><span>01 — 03</span></div>
            <svg viewBox="0 0 560 346" className="scene-graphic" aria-hidden="true">
              <defs>
                <pattern id="scene-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#263245" strokeWidth="1"/></pattern>
                <linearGradient id="scene-line" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ad8cff"/><stop offset="1" stopColor="#6bebda"/></linearGradient>
                <radialGradient id="scene-glow"><stop stopColor="#ab7bff" stopOpacity=".28"/><stop offset="1" stopColor="#ab7bff" stopOpacity="0"/></radialGradient>
              </defs>
              <path d="M0 0H560V346H0z" fill="url(#scene-grid)" opacity=".55"/>
              <circle cx="280" cy="173" r="152" fill="url(#scene-glow)"/>
              <g fill="none" stroke="#41506c">
                <circle cx="280" cy="173" r="119"/><circle cx="280" cy="173" r="90" strokeDasharray="3 7"/><circle cx="280" cy="173" r="60"/>
                <path d="M24 173H536M280 24V322" strokeDasharray="2 9"/>
              </g>
              <path className="scene-signal" d="M39 232H112L164 173H393L449 111H521" fill="none" stroke="url(#scene-line)" strokeWidth="2.5"/>
              <g fill="#0b1019" stroke="url(#scene-line)" strokeWidth="2">
                <circle cx="112" cy="232" r="9"/><circle cx="449" cy="111" r="9"/>
                <path d="M280 137L316 173L280 209L244 173Z"/>
              </g>
              <path d="M280 151L302 173L280 195L258 173Z" fill="#b6a0ff" opacity=".85"/>
              <circle className="scene-pulse" cx="280" cy="173" r="43" fill="none" stroke="#b6a0ff" strokeWidth="1.5"/>
              <circle cx="39" cy="232" r="4" fill="#b69cff"/><circle cx="521" cy="111" r="4" fill="#6bebda"/>
            </svg>
            <figcaption className="scene-steps">
              <span><b>01</b> Research</span><span><b>02</b> Build</span><span><b>03</b> Evaluate</span>
            </figcaption>
          </figure>
        </div>
        <a className="scroll-cue" href="#work">Scroll to selected work <span aria-hidden="true">↓</span></a>
      </section>

      {/* MAIN */}
      <main className="main" id="main-content" tabIndex={-1}>
        <section className="section evidence-section" id="work" aria-labelledby="work-title">
          <header className="section-header">
            <div className="section-label">01 / Selected work</div>
            <h2 className="section-title" id="work-title">How I <span>build</span></h2>
            <p className="section-desc">Three projects, with a look at the problem, the architecture, and what was actually tested.</p>
          </header>
          <div className="evidence-grid">
            {CASE_STUDIES.map(study => (
              <article className="evidence-card" key={study.number} aria-labelledby={`study-${study.number}`}>
                <div className="evidence-index"><span>{study.number} / {study.area}</span><span className="evidence-status">{study.tag}</span></div>
                <h3 id={`study-${study.number}`}>{study.title}</h3>
                <p className="evidence-intro">{study.intro}</p>
                <ol className="evidence-flow" aria-label="Implementation stages">
                  {study.steps.map(step => <li key={step}>{step}</li>)}
                </ol>
                <details className="evidence-details">
                  <summary>Build notes and validation</summary>
                  <dl>
                    <dt>Implementation</dt><dd>{study.built}</dd>
                    <dt>Evidence</dt><dd>{study.evidence}</dd>
                  </dl>
                </details>
                <div className="evidence-actions">
                  <button onClick={() => showProject(study.query)} className="evidence-action" aria-label={`Find ${study.title} in the catalog`}>Find in catalog <span aria-hidden="true">↘</span></button>
                  {study.code && <a className="evidence-action" href={study.code} target="_blank" rel="noopener noreferrer">Source <span aria-hidden="true">↗</span></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section" id="projects">
          <div className="section-header">
            <div className="section-label">02 / Portfolio</div>
            <h2 className="section-title">Project <span>Explorer</span></h2>
            <p className="section-desc">
              Browse the full catalog, narrow it by technology, or switch to public demos. A demo link can still require API configuration for some features.
            </p>
          </div>

          {/* Search */}
          <div className="search-wrap">
            <span className="search-icon"><SearchIcon /></span>
            <input
              id="project-search"
              className="search-input"
              aria-label="Search portfolio projects"
              placeholder="Search all projects, e.g. LangGraph or Power BI"
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                if (activeFilter === 'featured') setActiveFilter('all');
              }}
            />
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {([
              ['all', '🗂️ All', allProjects.length],
              ['featured', '⭐ Featured', featuredProjects.length],
              ['demos', 'Public demos', publicDemoCount],
              ['ai-ml', '🤖 AI & ML', categories.find(c => c.id === 'ai-ml')!.projects.length],
              ['web-apps', '🌐 Web Apps', categories.find(c => c.id === 'web-apps')!.projects.length],
              ['creative-3d', '✨ Creative 3D', categories.find(c => c.id === 'creative-3d')!.projects.length],
              ['hackathons', '🏆 Hackathons', categories.find(c => c.id === 'hackathons')!.projects.length],
            ] as [FilterType, string, number][]).map(([id, label, count]) => (
              <button
                key={id}
                id={`filter-${id}`}
                aria-pressed={activeFilter === id}
                className={`filter-tab ${activeFilter === id ? 'active' : ''}`}
                onClick={() => setActiveFilter(id)}
              >
                {label}
                <span className="filter-tab-count">{count}</span>
              </button>
            ))}
          </div>

          {/* Results count */}
          {searchQuery.trim() && (
            <p aria-live="polite" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 24 }}>
              Showing <strong style={{ color: 'var(--text-primary)' }}>{totalVisible}</strong> results for "{searchQuery}"
            </p>
          )}

          {/* Category Sections */}
          {filteredCategories.map(cat => (
            <div key={cat.id} className="category-section">
              <div className="category-header">
                <div className="category-icon">{CATEGORY_ICONS[cat.id] || cat.icon}</div>
                <div className="category-info">
                  <div className="category-title">{cat.label}</div>
                  <div className="category-count">{cat.projects.length} projects</div>
                </div>
                <div className="category-line" />
              </div>

              <div className="project-grid">
                {cat.projects.map(project => {
                  const primaryLang = project.tech[0];
                  const langColor = LANG_COLORS[primaryLang] || LANG_COLORS.default;
                  return (
                    <div
                      key={project.id}
                      className="project-card"
                      onMouseMove={handleCardMouseMove}
                    >
                      <div className="card-top">
                        <div className="card-icon">
                          {cat.icon}
                        </div>
                        <div className="card-links">
                          {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card-link card-link-github"
                            title="View Source on GitHub"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <GitHubIcon /> <span className="card-link-label">Code</span>
                          </a>
                          )}
                          {project.live && (
                            <button
                              className="card-link card-link-live"
                              title="Open demo preview"
                              aria-label={`${project.demoRequiresSignIn ? 'Sign in to' : 'Preview'} ${project.title}`}
                              onClick={() => openPreview(project.title, project.live!)}
                            >
                              <ExternalIcon /> <span className="card-link-label">{project.demoRequiresSignIn ? 'Sign in' : 'Demo'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="card-title">{project.title}</h3>
                      </div>

                      <div className="card-desc">{project.description}</div>

                      <div className="card-tech">
                        {project.tech.map(t => (
                          <span
                            key={t}
                            className={`tech-tag ${t === 'TypeScript' ? 'ts' : t === 'Python' ? 'py' : t === 'JavaScript' ? 'js' : ''}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="card-footer">
                        <div className="card-lang">
                          <div className="lang-dot" style={{ background: langColor }} />
                          {project.status ?? (primaryLang || 'Project')}
                        </div>
                        {project.stars ? (
                          <div className="card-stars">
                            <StarIcon /> {project.stars}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {totalVisible === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
              <p>No projects found for "{searchQuery}"</p>
            </div>
          )}
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <header className="section-header">
            <div className="section-label">03 / Experience</div>
            <h2 className="section-title" id="experience-title">Roles &amp; <span>Experience</span></h2>
            <p className="section-desc">Startup product work, an analytics internship, and student technical leadership.</p>
          </header>
          <ol className="experience-list">
            {EXPERIENCE.map(entry => (
              <li key={entry.organization} className="experience-entry">
                <div className="experience-meta"><span>{entry.period}</span><span>{entry.type}</span></div>
                <article aria-label={`${entry.role} at ${entry.organization}`}>
                  <h3>{entry.role}</h3>
                  <p className="experience-org">{entry.organization}</p>
                  <ul>{entry.work.map(task => <li key={task}>{task}</li>)}</ul>
                  {entry.link && <a className="experience-link" href={entry.link} target="_blank" rel="noopener noreferrer">View the techfest website code <span aria-hidden="true">↗</span></a>}
                </article>
              </li>
            ))}
          </ol>
        </section>


        {/* SKILLS SECTION */}
        <section className="section" id="skills">
          <div className="section-header">
            <div className="section-label">04 / Expertise</div>
            <h2 className="section-title">Skills &amp; <span>Stack</span></h2>
            <p className="section-desc">Tools I use across AI systems, web apps, analytics, and delivery.</p>
          </div>
          <div className="skills-grid">
            {SKILLS.map(skill => (
              <article key={skill.name} className="skill-card">
                <h3 className="skill-name">{skill.name}</h3>
                <ul className="skill-tools">
                  {skill.tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* SERVICES SECTION */}
      <section className="services-section" id="services">
        <div className="section" style={{ paddingBottom: 0 }}>
          <div className="section-header">
            <div className="section-label">05 / Services</div>
            <h2 className="section-title">Services &amp; <span>Pricing</span></h2>
            <p className="section-desc">Transparent, fixed pricing for every project size. Choose the plan that fits your needs — or mix &amp; match add-ons.</p>
          </div>

          {/* PRICING TIERS */}
          <div className="pricing-grid">
            {PRICING_TIERS.map(tier => (
              <div key={tier.id} className={`pricing-card ${tier.popular ? 'pricing-popular' : ''}`}>
                {tier.popular && <div className="pricing-badge">⭐ Most Popular</div>}
                <div className="pricing-top">
                  <div className="pricing-emoji">{tier.emoji}</div>
                  <div className="pricing-name">{tier.name}</div>
                  <div className="pricing-price">{tier.price}</div>
                  <div className="pricing-usd">{tier.usd}</div>
                  <div className="pricing-meta">
                    <span>⏱ {tier.timeline}</span>
                    <span>🔄 {tier.revisions}</span>
                    <span>🛡 {tier.support}</span>
                  </div>
                  <div className="pricing-ideal">Ideal for: {tier.idealFor}</div>
                </div>
                <ul className="pricing-features">
                  {tier.highlights.map(h => (
                    <li key={h}><span className="check">✓</span> {h}</li>
                  ))}
                </ul>
                <a
                  href="mailto:janmejaysingh2406@gmail.com?subject=Project%20Inquiry%20-%20"
                  className={`pricing-cta ${tier.popular ? 'pricing-cta-primary' : ''}`}
                >
                  Start with {tier.name} →
                </a>
              </div>
            ))}
          </div>

          {/* FEATURE MATRIX */}
          <div className="matrix-wrap">
            <div className="section-label" style={{ marginBottom: 24 }}>What's Included</div>
            <div className="matrix-header">
              <div className="matrix-feature-col">Feature</div>
              <div className="matrix-tier-col tier-starter">🚀 Starter</div>
              <div className="matrix-tier-col tier-pro">⚡ Pro</div>
              <div className="matrix-tier-col tier-enterprise">🏆 Enterprise</div>
            </div>
            {FEATURE_MATRIX.map(group => (
              <div key={group.category} className="matrix-group">
                <div className="matrix-category">{group.icon} {group.category}</div>
                {group.features.map(feat => (
                  <div key={feat.name} className="matrix-row">
                    <div className="matrix-feature-col">{feat.name}</div>
                    <div className="matrix-tier-col">{feat.starter ? <span className="matrix-yes">✓</span> : <span className="matrix-no">–</span>}</div>
                    <div className="matrix-tier-col">{feat.pro ? <span className="matrix-yes">✓</span> : <span className="matrix-no">–</span>}</div>
                    <div className="matrix-tier-col">{feat.enterprise ? <span className="matrix-yes">✓</span> : <span className="matrix-no">–</span>}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* ADD-ONS */}
          <div style={{ marginTop: 80 }}>
            <div className="section-label" style={{ marginBottom: 8 }}>Extend Any Plan</div>
            <h3 className="section-title" style={{ fontSize: '1.6rem', marginBottom: 32 }}>Add-On <span>Services</span></h3>
            <div className="addons-grid">
              {ADDONS.map(addon => (
                <div key={addon.name} className="addon-card">
                  <div className="addon-icon">{addon.icon}</div>
                  <div className="addon-name">{addon.name}</div>
                  <div className="addon-price">{addon.price}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PAYMENT MILESTONES */}
          <div className="milestones-wrap">
            <div className="milestone-item">
              <div className="milestone-num">50%</div>
              <div className="milestone-label">Upfront</div>
              <div className="milestone-desc">Project kickoff &amp; design phase</div>
            </div>
            <div className="milestone-arrow">→</div>
            <div className="milestone-item">
              <div className="milestone-num">25%</div>
              <div className="milestone-label">Mid-delivery</div>
              <div className="milestone-desc">Staging review &amp; revisions</div>
            </div>
            <div className="milestone-arrow">→</div>
            <div className="milestone-item">
              <div className="milestone-num">25%</div>
              <div className="milestone-label">Final handover</div>
              <div className="milestone-desc">Live deployment &amp; source code</div>
            </div>
          </div>

          {/* START A PROJECT CTA */}
          <div className="services-cta-wrap">
            <div className="services-cta-glow" />
            <div style={{ position: 'relative' }}>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, marginBottom: 12 }}>
                Ready to start your <span style={{ color: 'var(--accent-violet)' }}>project?</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
                Fill out the project intake form and I'll get back within 24 hours with a custom quote.
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href="mailto:janmejaysingh2406@gmail.com?subject=New%20Project%20Inquiry"
                  className="btn-primary"
                >
                  📬 Email Me Directly
                </a>
                <a
                  href="https://www.linkedin.com/in/janmejay-singh-rathore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  💼 Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-glow" />
        <div style={{ position: 'relative' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Let's Build Something <span>Amazing</span>
          </h2>
          <p style={{ marginTop: 16, color: 'var(--text-secondary)', maxWidth: 480, margin: '16px auto 0', lineHeight: 1.7 }}>
            Open to full-time roles, freelance projects, and exciting collaborations.
            Feel free to reach out!
          </p>
          <div className="contact-links">
            <a href="https://github.com/JSR2406" target="_blank" rel="noopener noreferrer" className="contact-link">
              <GitHubIcon /> JSR2406 on GitHub
            </a>
            <a href="mailto:janmejaysingh2406@gmail.com" className="contact-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7L13 13.5a2 2 0 01-2 0L2 7" />
              </svg>
              Send Email
            </a>
            <a href="https://www.linkedin.com/in/janmejay-singh-rathore" target="_blank" rel="noopener noreferrer" className="contact-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Designed &amp; Built by <a href="https://github.com/JSR2406">Janmejay Singh Rathore</a> · {new Date().getFullYear()}
        </p>
        <p style={{ marginTop: 8 }}>
          {allProjects.length} projects · {categories.length} categories · Built with React + Vite
        </p>
      </footer>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
          <ArrowUpIcon />
        </button>
      )}

      {/* LIVE PREVIEW MODAL */}
      {previewProject && (
        <div
          className="preview-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) setPreviewProject(null); }}
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview of ${previewProject.title}`}
        >
          <div className="preview-modal-inner">
            {/* Browser chrome header */}
            <div className="preview-header">
              <div className="preview-dots">
                <div
                  className="preview-dot red"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setPreviewProject(null)}
                  title="Close"
                />
                <div className="preview-dot yellow" />
                <div className="preview-dot green" />
              </div>
              <div className="preview-url-bar">
                <span>https://</span>{previewProject.url.replace('https://', '')}
              </div>
              <div className="preview-actions">
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preview-btn preview-btn-open"
                >
                  ↗ Open in New Tab
                </a>
                <button
                  className="preview-btn preview-btn-close"
                  onClick={() => setPreviewProject(null)}
                >
                  ✕ Close
                </button>
              </div>
            </div>

            {/* iframe area */}
            <div className="preview-iframe-wrap">
              <div className={`preview-loading ${iframeLoaded ? 'hidden' : ''}`}>
                <div className="preview-spinner" />
                <span>Loading live preview…</span>
              </div>
              <iframe
                key={previewProject.url}
                src={previewProject.url}
                className="preview-iframe"
                title={`Live preview: ${previewProject.title}`}
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>

            {/* Project name footer */}
            <div className="preview-title-bar">
              <span className="preview-proj-name">⚡ {previewProject.title}</span>
              <span className="preview-proj-note">Press Esc or click outside to close</span>
            </div>
          </div>
        </div>
      )}
    </div>

  );
}
