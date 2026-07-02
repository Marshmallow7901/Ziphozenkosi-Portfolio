/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Code, 
  Database, 
  Cloud, 
  Terminal,
  Download,
  Send,
  Moon,
  Sun,
  Menu,
  X,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Coffee,
  Compass,
  Briefcase,
  Heart,
  FileText,
  Activity,
  ShieldCheck,
  Sparkles,
  Server,
  Zap,
  Check,
  Loader2,
  Headset
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription?: string;
  technologies?: string[];
  tags: string[];
  category: 'Web' | 'Cloud' | 'Database';
  icon: React.ReactNode;
  previewImage: string;
  liveUrl?: string;
}

interface Skill {
  name: string;
  level: number;
  category: 'Technical' | 'Soft';
}

interface Service {
  id: number;
  title: string;
  subtitle: string;
  whatIDo: string;
  value: string;
  specialty: string;
  icon: React.ReactNode;
}

// --- Constants ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "INDUMISO Foundation",
    description: "A fast, responsive multi-page web platform for a South African community foundation bridging the digital divide with educational and green energy initiatives.",
    fullDescription: "A fully custom community platform built for the INDUMISO Foundation, bridging the digital divide through digital literacy, skills development, and localized green energy advocacy.\n\nKey Achievements & Features:\n\n• Designed and developed a comprehensive custom 10+ page multi-page web architecture for the foundation.\n• Engineered dynamic progress systems and interactive statistics to bring community impacts to life.\n• Built smooth user flows for donation, registration, and volunteer coordination.\n• Implemented optimized asset loading resulting in ultra-fast page speeds on 3G and 4G networks.",
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript (ES6+)", "Font Awesome 6.4", "Netlify"],
    tags: ["Vanilla JS", "Nonprofit", "South Africa"],
    category: 'Web',
    icon: <Heart className="w-6 h-6" />,
    previewImage: 'https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://indumisofoundations.netlify.app/'
  },
  {
    id: 2,
    title: "Infinity Gaming",
    description: "An interactive, dynamic gaming marketplace simulator featuring fully stateful wishlist, cart, checkout pipelines, and user account flows.",
    fullDescription: "A high-fidelity gaming web marketplace simulating modern e-commerce processes utilizing pure Vanilla JavaScript and HTML5/CSS3. It emphasizes high-performance client-side logic without reliance on standard frameworks.\n\nKey Achievements & Features:\n\n• Engineered custom persistent storage engines for user carts, wishlists, and item rating interactions.\n• Designed and built smooth dynamic catalog filtering, live keyword search, and item sorting options.\n• Implemented seamless simulation of the multi-step checkout funnel including coupon code logic.\n• Developed absolute clean state managers for a complete client-side simulation directly in the browser.",
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript (ES6+)", "Local Storage API", "Netlify"],
    tags: ["Vanilla JS", "E-commerce", "Gaming"],
    category: 'Web',
    icon: <Cpu className="w-6 h-6" />,
    previewImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://infintygamingsquad.netlify.app'
  },
  {
    id: 3,
    title: "Ecozen Solar",
    description: "A premium, conversion-focused concept platform leveraging React to educate South African households and companies on green solar and load-shedding resilience.",
    fullDescription: "Ecozen Solar is a high-performance concept web platform that models client solutions for residential solar, commercial backups, EV charging infrastructures, and agricultural solar frameworks in South Africa.\n\nKey Achievements & Features:\n\n• Developed engaging custom savings calculations for customers to preview long-term utility bill reductions and ROI estimates.\n• Leveraged modern React hooks and Framer Motion to present interactive educational solar sections and step-by-step guides.\n• Designed professional lead-scoring customer journeys including quote requests and secure contact pipelines.\n• Optimized responsive interfaces yielding pixel-perfect mobile-first reading and visual asset structures.",
    technologies: ["JavaScript (ES6+)", "React", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Vite"],
    tags: ["React", "Solar", "Concept"],
    category: 'Web',
    icon: <Sun className="w-6 h-6" />,
    previewImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://ecozensolar.netlify.app/'
  },
  {
    id: 4,
    title: "Current Bridge",
    description: "An institutional-grade, non-custodial financial bridge connecting decentralized liquidity to South African ZAR banking rails seamlessly.",
    fullDescription: "Current is an institutional-grade, non-custodial financial bridge designed to solve seamless liquidity without permission. It acts as a unified cryptographic settlement layer bridging blockchain vaults directly into South African Rand (ZAR) liquidity rails.\n\nKey Achievements & Features:\n\n• Engineered a highly responsive client-side SPA with React 19 and Vite for complex financial ledgers without runtime anomalies.\n• Powered \"Ci\" (Current Intelligence) via Google GenAI SDK as an embedded sovereign liquidity advisor analyzing real-time market volatility.\n• Implemented Simulated Multi-Party Computation (MPC) Auth to replace vulnerable password logins with a three-shard cryptographic consensus model.\n• Created an Instant Crypto-to-ZAR Swap Engine and Direct Bill & EFT Egress for instant fiat disbursement to local banks and utility providers.\n• Designed a bespoke, dark-mode-first aesthetic with Tailwind CSS, utilizing Cosmic Slate canvas and institutional glassmorphism.",
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Google GenAI SDK", "Recharts"],
    tags: ["Web3", "FinTech", "AI", "South Africa"],
    category: 'Web',
    icon: <Globe className="w-6 h-6" />,
    previewImage: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1200&q=80',
    liveUrl: 'https://currentweb3.netlify.app/'
  }
];

const SKILLS: Skill[] = [
  { name: "Cloud Infrastructure (Azure)", level: 85, category: 'Technical' },
  { name: "System Diagnostics & Support", level: 90, category: 'Technical' },
  { name: "SQL & Database Admin", level: 80, category: 'Technical' },
  { name: "Microsoft 365 & Ticketing", level: 85, category: 'Technical' },
  { name: "Technical Communication", level: 95, category: 'Soft' },
  { name: "Self-Directed Management", level: 90, category: 'Soft' },
  { name: "Empathy & Patience", level: 85, category: 'Soft' },
  { name: "Remote Team Collaboration", level: 90, category: 'Soft' },
];

const EDUCATION = [
  {
    date: "2026",
    role: "Business Analysis & Process Management",
    company: "Coursera",
    description: "Completed professional certification focused on analyzing business needs, mapping operational processes, and identifying technical solutions."
  },
  {
    date: "2024",
    role: "IT Systems Development (NQF 5)",
    company: "iStudent Academy",
    description: "National Certificate. Built a strong foundation in system diagnostics, relational databases, enterprise software planning, and web engineering principles."
  },
  {
    date: "2023",
    role: "National Senior Certificate",
    company: "Bethel Christian Academy",
    description: "Completed secondary education with distinctions in Computer Applications Technology and Mathematics."
  }
];

const EXPERIENCE = [
  {
    date: "May 2025 – April 2026",
    role: "DevOps Intern (Remote)",
    company: "NetCampus",
    description: "Monitored Azure cloud infrastructure to ensure system availability. Diagnosed and resolved technical issues via ticketing systems and screen sharing. Created clear technical documentation and collaborated smoothly in a distributed team environment."
  }
];

const SERVICES: Service[] = [
  {
    id: 1,
    title: "IT Systems Development",
    subtitle: "Robust foundations for modern digital operations.",
    whatIDo: "End-to-end engineering of responsive web applications, secure database environments, and optimized server integrations.",
    value: "I deliver clean, structured code and solid relational data designs that remain maintainable as your volume expands.",
    specialty: "Full-stack development, DB architectures, API development",
    icon: <Code className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Technical Customer Support",
    subtitle: "Bridging the gap between codebases and end-users.",
    whatIDo: "Empathetic, deep-dive diagnosis and root-cause analysis of application flaws, integration failures, and network bugs.",
    value: "I act as an escalation resolver, translating complex technical anomalies into actionable engineering briefs and clean user updates.",
    specialty: "Log auditing, API debugging, incident response",
    icon: <Headset className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Virtual Administration & Operations",
    subtitle: "Streamlined processes built to eliminate overhead.",
    whatIDo: "High-efficiency systems management, detailed data auditing, and cloud workflow automations.",
    value: "I configure custom operational routines to save manual team hours, keeping folders, servers, and data schemas organized.",
    specialty: "Workflow scripting, documentation, data verification",
    icon: <Briefcase className="w-6 h-6" />
  }
];

const SUPPORT_CAPABILITIES = [
  {
    id: "sla",
    icon: <Activity className="w-5 h-5 text-indigo-500" />,
    title: "SLA & Queue Management",
    subtitle: "Enterprise Prioritization",
    tools: ["Jira Service Desk", "Zendesk", "PagerDuty"],
    description: "Rigorous incident queue triage based on severity thresholds, ensuring resolution rates align with standard corporate service level agreements.",
    bullets: [
      "Strict SLA compliance monitoring & alarm systems",
      "Dynamic ticket queue categorization & severity scoring",
      "High-pressure escalation management protocols"
    ]
  },
  {
    id: "incident",
    icon: <ShieldCheck className="w-5 h-5 text-indigo-500" />,
    title: "Incident Troubleshooting",
    subtitle: "Deterministic Diagnostics",
    tools: ["Azure Monitor", "Sentry", "Postman", "SQL Admin"],
    description: "Structured diagnostic routines to isolate client issues across the front-end, API relays, server logs, or database records.",
    bullets: [
      "Environment isolation & state verification pipelines",
      "Comprehensive server and CDN error log inspections",
      "Detailed API request-response payload validation"
    ]
  },
  {
    id: "documentation",
    icon: <FileText className="w-5 h-5 text-indigo-500" />,
    title: "Technical Documentation",
    subtitle: "Wiki & Runbooks",
    tools: ["Confluence", "Notion", "Markdown", "GitBook"],
    description: "Meticulous documentation practices, producing clear disaster recovery runbooks, team FAQs, and onboarding wikis.",
    bullets: [
      "Actionable incident response playbooks",
      "Developer-focused API integration guides",
      "Standard operating procedures (SOPs) linked with Git commits"
    ]
  }
];

// --- Custom Toast System ---
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

// --- Components ---
const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-left">
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
    >
      <Sparkles className="w-3.5 h-3.5" />
      <span>DISCOVER</span>
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gradient"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-500 dark:text-zinc-400 max-w-2xl text-base md:text-lg font-medium"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | 'Web' | 'Cloud' | 'Database'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState('about');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showCursorFx, setShowCursorFx] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [supportTab, setSupportTab] = useState<'sla' | 'incident' | 'documentation'>('sla');
  const sectionIds = ['about', 'services', 'experience', 'work', 'contact'];

  // Toast State
  const [toasts, setToasts] = useState<Toast[]>([]);
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Rotating roles state
  const roles = [
    "Systems Architect",
    "Full-Stack Web Developer",
    "Systems Developer",
    "Technical Support Engineer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter implementation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setRoleText(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setRoleText(currentFullText.slice(0, roleText.length + 1));
      }, 100);
    }

    if (!isDeleting && roleText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && roleText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex]);
  
  const { scrollYProgress, scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], [0, 150]);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001
  });

  // Dark mode permanent
  useEffect(() => {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
  }, []);

  // Modal setup
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  useEffect(() => {
    const onScroll = scrollY.on('change', (latest) => {
      setShowBackToTop(latest > 650);
    });
    return () => onScroll();
  }, [scrollY]);

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)');
    const checkPointer = () => setShowCursorFx(query.matches && window.innerWidth >= 1024);
    checkPointer();
    window.addEventListener('resize', checkPointer);
    return () => window.removeEventListener('resize', checkPointer);
  }, []);

  useEffect(() => {
    if (!showCursorFx) return;

    const handleMove = (event: MouseEvent) => {
      setCursorPos({ x: event.clientX, y: event.clientY });
    };

    const handleDown = () => setCursorPressed(true);
    const handleUp = () => setCursorPressed(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [showCursorFx]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -40% 0px', threshold: 0.15 }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const filteredProjects = activeTab === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeTab);
  const featuredProject = filteredProjects[0] ?? null;
  const secondaryProjects = featuredProject ? filteredProjects.slice(1) : [];
  const routeProjectMatch = currentPath.match(/^\/project\/(\d+)\/?$/);
  const routeProjectId = routeProjectMatch ? Number(routeProjectMatch[1]) : null;
  const routeProject = routeProjectId ? PROJECTS.find((project) => project.id === routeProjectId) ?? null : null;

  const navigateToPath = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCaseStudy = (projectId: number) => {
    navigateToPath(`/project/${projectId}`);
  };

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  const handleSpotlightMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
  };

  const resetSpotlight = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--spotlight-x', '50%');
    event.currentTarget.style.setProperty('--spotlight-y', '50%');
  };

  const handleMagneticMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const resetMagnetic = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--mx', '0px');
    event.currentTarget.style.setProperty('--my', '0px');
  };

  // Contact Form removed as per request



  if (routeProjectMatch) {
    if (!routeProject) {
      return (
        <div className="min-h-screen transition-colors duration-300 bg-mesh bg-grid-pattern page-enter flex items-center justify-center p-6 bg-zinc-950 text-zinc-100">
          <div className="glass-card max-w-lg p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto">
              <X className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gradient">Case Study Not Found</h1>
            <p className="text-slate-500 dark:text-zinc-400 text-base">The requested project case study does not exist or has been removed.</p>
            <button
              onClick={() => navigateToPath('/')}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/30"
            >
              Back To Portfolio
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen pb-20 transition-colors duration-500 bg-mesh bg-grid-pattern page-enter bg-zinc-950 text-zinc-100">
        <header className="px-6 pt-10 md:pt-14 max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => navigateToPath('/')}
            className="px-6 py-3 glass rounded-2xl text-xs font-bold uppercase tracking-wider hover:text-indigo-400 transition-colors flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back To Home
          </button>
        </header>

        <main className="max-w-7xl mx-auto px-6 mt-12 grid lg:grid-cols-[1.5fr_1fr] gap-8">
          <div className="space-y-8">
            <article className="glass-card p-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
                Case Study Overview
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gradient">{routeProject.title}</h1>
              <p className="text-slate-600 dark:text-zinc-300 text-lg leading-relaxed">{routeProject.description}</p>
              
              <div className="overflow-hidden rounded-2xl border border-white/5 shadow-2xl">
                <img
                  src={routeProject.previewImage}
                  alt={routeProject.title}
                  className="w-full h-80 object-cover"
                />
              </div>
            </article>

            {routeProject.fullDescription && (
              <article className="glass-card p-10 space-y-6">
                <h2 className="text-2xl font-bold tracking-tight">Technical Breakdown</h2>
                <div className="text-slate-600 dark:text-zinc-300 leading-relaxed space-y-6 text-base">
                  {routeProject.fullDescription.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="whitespace-pre-line leading-relaxed">{paragraph}</p>
                  ))}
                </div>
              </article>
            )}
          </div>

          <div className="space-y-8">
            <article className="glass-card p-10 space-y-8">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Project Parameters</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">Category</span>
                    <span className="text-sm font-bold text-indigo-400">{routeProject.category}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">Environment</span>
                    <span className="text-sm font-bold text-zinc-300">Production</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Stack Overview</h3>
                <div className="flex flex-wrap gap-2">
                  {(routeProject.technologies ?? []).map((tech) => (
                    <span key={tech} className="px-3.5 py-1.5 rounded-xl bg-zinc-950/40 border border-white/5 text-xs text-zinc-300 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    setSelectedProject(routeProject);
                    navigateToPath('/');
                  }}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/30 text-center block text-sm"
                >
                  View Details in Modal
                </button>
                {routeProject.liveUrl && (
                  <a
                    href={routeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 glass text-center rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:text-indigo-400"
                  >
                    Explore Live Site
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen transition-colors duration-500 bg-mesh ambient-atmosphere page-enter bg-zinc-950 text-zinc-100">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Modern Cursor Tracking Effect */}
      {showCursorFx && (
        <>
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
            animate={{
              x: cursorPos.x - 16,
              y: cursorPos.y - 16,
              scale: cursorPressed ? 1.35 : 1,
            }}
            transition={{ type: 'spring', stiffness: 450, damping: 30, mass: 0.3 }}
          >
            <div className="h-8 w-8 rounded-full border border-indigo-500/50 bg-indigo-500/10 backdrop-blur-[2px]" />
          </motion.div>
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-[65] hidden lg:block"
            animate={{ x: cursorPos.x - 100, y: cursorPos.y - 100 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20, mass: 0.5 }}
          >
            <div className="h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
          </motion.div>
        </>
      )}

      {/* Floating Toast Alerts */}
      <div className="fixed bottom-6 left-6 z-[80] space-y-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="p-4 rounded-2xl glass border border-white/5 shadow-2xl flex items-center gap-3 pointer-events-auto"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' :
                toast.type === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-indigo-500/10 text-indigo-400'
              }`}>
                {toast.type === 'success' && <Check className="w-4 h-4" />}
                {toast.type === 'error' && <X className="w-4 h-4" />}
                {toast.type === 'info' && <Terminal className="w-4 h-4" />}
              </div>
              <p className="text-xs font-semibold">{toast.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Global Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-cyan-500 z-[60] origin-left shadow-[0_0_15px_rgba(99,102,241,0.5)]" 
        style={{ scaleX }} 
      />

      {/* Custom Segment Indicator Side Navigation */}
      <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:flex">
        <div className="glass flex flex-col gap-3 rounded-3xl px-3.5 py-5 border border-white/5 shadow-2xl">
          {sectionIds.map((id) => (
            <button
              key={id}
              onClick={() => scrollToId(id)}
              aria-label={`Jump to ${id} section`}
              aria-current={activeSection === id ? 'true' : 'false'}
              className={`group flex items-center gap-3 rounded-full p-1.5 transition-all`}
            >
              <span className={`h-2 w-2 rounded-full transition-all ${
                activeSection === id 
                  ? 'bg-indigo-400 scale-125 shadow-[0_0_10px_rgba(99,102,241,0.8)]' 
                  : 'bg-zinc-600 dark:bg-zinc-700 group-hover:bg-indigo-500/60'
              }`} />
              <span className={`text-[8px] font-bold uppercase tracking-widest transition-opacity duration-300 hidden group-hover:block whitespace-nowrap text-indigo-400`}>
                {id}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Nav Capsule */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 transition-all duration-500">
        <div className={`rounded-3xl transition-all duration-500 ${isMenuOpen ? 'h-[75vh]' : 'h-16 md:h-20'} glass shadow-2xl border border-white/5`}>
          <div className="h-16 md:h-20 flex items-center justify-between px-8">
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigateToPath('/')}
              className="text-lg md:text-xl font-bold tracking-tight text-glow flex items-center gap-2.5 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20" aria-hidden="true">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-zinc-200 dark:text-zinc-200 light:text-slate-800">Ziphozenkosi <span className="text-indigo-400 font-black">Xulu</span></span>
            </motion.div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Services', 'Experience', 'Work', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => scrollToSection(e, item.toLowerCase())}
                  className={`text-xs font-bold transition-all uppercase tracking-wider relative py-1 ${
                    activeSection === item.toLowerCase() 
                      ? 'text-indigo-400 opacity-100 font-extrabold' 
                      : 'text-zinc-400 dark:text-zinc-400 light:text-slate-600 hover:text-indigo-400/80 opacity-80 hover:opacity-100'
                  }`}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <motion.span 
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-400 rounded-full"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Nav Toggles */}
            <div className="flex items-center space-x-3 md:hidden">

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-zinc-400" aria-label="Toggle navigation menu">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Overlay Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="md:hidden pt-8 px-8 flex flex-col space-y-6"
              >
                {['About', 'Services', 'Experience', 'Work', 'Contact'].map((item, i) => (
                  <motion.a 
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => scrollToSection(e, item.toLowerCase())}
                    className="text-3xl font-extrabold tracking-tight hover:text-indigo-400 transition-colors"
                  >
                    {item}
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" tabIndex={-1} className="pt-48 pb-24 px-6 relative overflow-hidden">
        <div id="main-content" className="absolute -top-24" aria-hidden="true" />
        
        {/* Animated Mesh Gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <motion.div
            animate={{
              x: [0, 30, -30, 0],
              y: [0, -40, 20, 0],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: 'transform' }}
            className="absolute top-[15%] left-[10%] w-[30rem] h-[30rem] rounded-full bg-indigo-500/10 blur-[100px]"
          />
          <motion.div
            animate={{
              x: [0, -20, 40, 0],
              y: [0, 30, -30, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: 'transform' }}
            className="absolute bottom-[20%] right-[15%] w-[25rem] h-[25rem] rounded-full bg-cyan-500/8 blur-[90px]"
          />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left space-y-8"
          >
            <div className="inline-flex items-center space-x-3 px-4.5 py-2 rounded-full glass text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-500/20">
              <Sparkles className="w-4 h-4 text-glow animate-pulse" />
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>Available for collaborations</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-gradient">
                Hi, I'm Ziphozenkosi Xulu
              </h1>
              <div className="h-10 flex items-center">
                <span className="text-lg md:text-2xl font-mono text-cyan-400 font-semibold tracking-tight text-glow-cyan flex items-center gap-1.5">
                  <Terminal className="w-5 h-5" />
                  {roleText}
                  <span className="animate-pulse font-light text-indigo-400">|</span>
                </span>
              </div>
            </div>

            <p className="text-base md:text-lg text-slate-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              I am a tech-savvy IT professional specializing in Systems Development, Cloud Computing, and Remote Technical Support. I pride myself on communicating complex technical concepts clearly and delivering high-quality, patient service in remote, hybrid, or on-site environments.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, 'contact')}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="magnetic-btn px-8 py-4.5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/35 flex items-center group text-sm"
              >
                Hire Me
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#work" 
                onClick={(e) => scrollToSection(e, 'work')}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                className="magnetic-btn px-8 py-4.5 glass rounded-2xl font-bold hover:bg-white/5 transition-all flex items-center text-sm border border-white/5"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* About Bento Grid */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Architecting digital solutions with an emphasis on stability, user experience, and continuous iteration.">
            About Me
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
            {/* Primary Bio Block */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-8 glass-card p-10 flex flex-col justify-center gap-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest w-fit">
                Philosophy
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Technical expertise with a passion for helping others</h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
                I combine my background in Cloud Infrastructure and Systems Development with a genuine desire to assist users. Whether I am diagnosing cloud infrastructure, providing live screen-sharing support, or writing clear technical documentation, I take ownership of my work and consistently deliver results with minimal supervision.
              </p>
              <div className="p-4 rounded-xl bg-indigo-500/5 border-l-4 border-indigo-500/40 text-xs italic text-indigo-300">
                "I am an adaptable professional. I bring my technical curiosity, customer-focused mindset, and self-managed organization to any team—whether fully remote, hybrid, or on-site."
              </div>
            </motion.div>

            {/* Quick Stats Blocks */}
            <div className="md:col-span-4 grid grid-rows-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={resetSpotlight}
                className="spotlight-card glass-card p-8 flex flex-col items-center justify-center text-center group"
              >
                <div className="text-5xl font-extrabold text-indigo-400 mb-1 group-hover:scale-105 transition-transform tracking-tight">2+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">Years of Experience</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={resetSpotlight}
                className="spotlight-card glass-card p-8 flex flex-col items-center justify-center text-center group"
              >
                <div className="text-5xl font-extrabold text-indigo-400 mb-1 group-hover:scale-105 transition-transform tracking-tight">10+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">Projects Managed</div>
              </motion.div>
            </div>

            {/* Interactive Tech Skills Inventory */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-12 glass-card p-10 space-y-8"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-6">
                <h3 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-3">
                  <Terminal className="text-indigo-400 w-6 h-6" />
                  Technical Stack & Competencies
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SKILLS.map((skill, idx) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-5 rounded-2xl bg-zinc-950/40 border border-white/5 space-y-4 hover:border-indigo-500/20 hover:bg-zinc-950/70 transition-all group"
                  >
                    <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-zinc-300">
                      <span>{skill.name}</span>
                      <span className="text-indigo-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 relative bg-zinc-900/10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Specialized IT service parameters built to optimize client infrastructure.">
            Services & Value Proposition
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={resetSpotlight}
                className="spotlight-card glass-card p-8 flex flex-col justify-between h-full group"
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
                  <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{service.subtitle}</div>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{service.whatIDo}</p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-white/5 flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Success Metrics</span>
                  <span className="text-xs font-semibold italic text-zinc-300">"{service.value}"</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Capabilities Grid */}
          <div className="mt-20 glass-card p-10 border border-white/5 text-left space-y-8">
            <div className="max-w-xl space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest px-2.5 py-1 rounded-full bg-indigo-500/10 w-fit block">
                Infrastructure Matrix
              </span>
              <h3 className="text-2xl font-bold tracking-tight mt-2">Support Capabilities Playbook</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Toggle through my operational structures to see the tools, SLAs, and troubleshooting methodologies I implement for business environments.
              </p>
            </div>

            {/* Tab Controller */}
            <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
              {SUPPORT_CAPABILITIES.map((cap) => (
                <button
                  key={cap.id}
                  onClick={() => setSupportTab(cap.id as any)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    supportTab === cap.id 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                      : 'bg-zinc-950/40 text-slate-400 hover:text-zinc-200 hover:bg-zinc-950/80 border border-white/5'
                  }`}
                >
                  {cap.title}
                </button>
              ))}
            </div>

            {/* Active Tab Showcase */}
            <AnimatePresence mode="wait">
              {SUPPORT_CAPABILITIES.filter(c => c.id === supportTab).map((cap) => (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid md:grid-cols-2 gap-8 pt-4 items-start"
                >
                  <div className="space-y-4 text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/10">
                        {cap.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold">{cap.title}</h4>
                        <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">{cap.subtitle}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{cap.description}</p>
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Utilized Tools</span>
                      <div className="flex flex-wrap gap-2">
                        {cap.tools.map(tool => (
                          <span key={tool} className="text-[10px] font-bold font-mono px-2 py-1 bg-zinc-950 border border-white/5 rounded-md text-indigo-300">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950/40 p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block border-b border-white/5 pb-2">Active Protocols</span>
                    <ul className="space-y-3">
                      {cap.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading subtitle="Professional roles and technical experience.">
              Work Experience
            </SectionHeading>
            <div className="relative border-l-2 border-indigo-500/20 pl-6 md:pl-10 space-y-12 mt-12 text-left">
              {EXPERIENCE.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Custom Glowing Dot Indicator */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-indigo-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform" />
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{item.date}</div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-200 group-hover:text-indigo-400 transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.company}</div>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed max-w-2xl pt-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading subtitle="Academic history and technical certifications.">
              Education
            </SectionHeading>
            <div className="relative border-l-2 border-indigo-500/20 pl-6 md:pl-10 space-y-12 mt-12 text-left">
              {EDUCATION.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Custom Glowing Dot Indicator */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-indigo-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform" />
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{item.date}</div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-200 group-hover:text-indigo-400 transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.company}</div>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed max-w-2xl pt-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work / Showcase Section */}
      <section id="work" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/5 pb-8">
            <SectionHeading subtitle="Selected case projects demonstrating full stack development and design capabilities.">
              Featured Projects
            </SectionHeading>
            
            <div className="flex p-1.5 bg-zinc-950/60 rounded-2xl border border-white/5 w-fit shadow-inner">
              {['All', 'Web', 'Cloud', 'Database'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 text-[10px] font-bold rounded-xl transition-all uppercase tracking-wider ${
                    activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-lg' 
                      : 'text-slate-400 hover:text-zinc-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {featuredProject && (
            <div className="space-y-6">
              {/* Featured Project Big Card */}
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedProject(featuredProject)}
                className="spotlight-card glass-card cursor-pointer p-0 grid lg:grid-cols-[1.3fr_1fr] gap-0 text-left group"
              >
                <div className="p-8 md:p-10 space-y-6 border-b lg:border-b-0 lg:border-r border-white/5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
                    Primary Release
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-indigo-400 transition-colors">
                    {featuredProject.title}
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-white/5 shadow-2xl relative h-52">
                    <img
                      src={featuredProject.previewImage}
                      alt={featuredProject.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {featuredProject.description}
                  </p>
                </div>

                <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Core Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(featuredProject.technologies ?? []).map(tech => (
                        <span key={tech} className="px-2.5 py-1 text-[10px] bg-zinc-950/40 border border-white/5 text-zinc-300 rounded-md font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(featuredProject);
                      }}
                      className="px-5 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      Inspect Specs
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openCaseStudy(featuredProject.id);
                      }}
                      className="px-5 py-3.5 bg-zinc-950/60 text-slate-300 hover:text-zinc-100 rounded-xl text-xs font-bold uppercase tracking-wider border border-white/5 transition-all"
                    >
                      Read Case Study
                    </button>
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-4.5 py-3.5 bg-zinc-950 border border-white/5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center hover:text-indigo-400 transition-colors"
                        aria-label={`Open live preview for ${featuredProject.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Secondary Projects Grid */}
              {secondaryProjects.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6">
                  {secondaryProjects.map((project, i) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setSelectedProject(project)}
                      className="spotlight-card glass-card cursor-pointer p-8 flex flex-col justify-between gap-6 text-left group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold tracking-tight group-hover:text-indigo-400 transition-colors">
                            {project.title}
                          </h3>
                          <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded text-[9px] uppercase font-bold tracking-wider">
                            {project.category}
                          </span>
                        </div>
                        <div className="overflow-hidden rounded-xl border border-white/5 shadow-md relative h-36">
                          <img
                            src={project.previewImage}
                            alt={project.title}
                            className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                          />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openCaseStudy(project.id);
                          }}
                          className="px-4.5 py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-white/5 text-[10px] text-zinc-300 hover:text-zinc-100 rounded-lg uppercase font-bold tracking-wider transition-colors"
                        >
                          Case Study
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-3 py-2 bg-zinc-950 border border-white/5 text-slate-400 hover:text-indigo-400 rounded-lg transition-colors flex items-center justify-center"
                            aria-label={`Open live URL for ${project.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Upgraded Glass Contact Section */}
      <section id="contact" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Drop me a message via the secure communication gateway below or connect directly.">
            Secure Portal Inquiry
          </SectionHeading>

          <div className="grid sm:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            {/* Direct Connect cards */}
            {[
              { icon: Mail, label: 'Email Relay', value: 'ziphozenkosixulu@gmail.com', desc: 'Secure asynchronous inquiries', link: 'mailto:ziphozenkosixulu@gmail.com' },
              { icon: Phone, label: 'Direct Line', value: '081 534 3215', desc: 'Direct voice or WhatsApp relay', link: 'tel:0815343215' },
              { icon: Linkedin, label: 'LinkedIn profile', value: 'Connect Virtually', desc: 'Enterprise updates', link: 'https://www.linkedin.com/in/ziphozenkosi-xulu-378a40219/' }
            ].map((contact, i) => (
              <motion.a
                key={contact.label}
                href={contact.link}
                target={contact.link.startsWith('http') ? '_blank' : undefined}
                rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={resetSpotlight}
                className="spotlight-card block glass-card p-8 border border-white/5 text-center group h-full flex flex-col items-center justify-center gap-4 hover:border-indigo-500/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/10 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <contact.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{contact.label}</div>
                  <div className="text-base md:text-lg font-bold text-zinc-200 group-hover:text-indigo-400 transition-colors">{contact.value}</div>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-500 mt-2">{contact.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Upgraded Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-1">
            <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
              © 2026 ZX. All Rights Reserved.
            </div>
            <p className="text-[10px] text-slate-500 dark:text-zinc-500">
              Built on React 19, Motion, and Tailwind CSS v4.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            {['About', 'Services', 'Experience', 'Work', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className="hover:text-indigo-400 transition-colors"
              >
                {item}
              </a>
            ))}

          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-50 rounded-2xl border border-indigo-500/20 bg-zinc-950/80 px-4 py-3 text-xs font-bold uppercase tracking-widest text-indigo-400 shadow-2xl backdrop-blur-xl transition-all hover:bg-zinc-900"
          >
            Top
          </motion.button>
        )}
      </AnimatePresence>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-zinc-950/80 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 25 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="glass rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col relative shadow-2xl border border-white/5 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-white/5 flex justify-between items-start">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                    {selectedProject.icon}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                      {selectedProject.title}
                    </h3>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
                      {selectedProject.category} Release
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl glass hover:bg-white/5 transition-all text-slate-400 hover:text-zinc-200"
                  aria-label="Close modal window"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-8 space-y-8">
                <div className="grid md:grid-cols-[1.5fr_1fr] gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Project Scope</h4>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {selectedProject.fullDescription && (
                      <div className="space-y-3">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Technical Accomplishments</h4>
                        <div className="text-xs md:text-sm text-slate-600 dark:text-zinc-300 space-y-3 leading-relaxed">
                          {selectedProject.fullDescription.split('\n\n').map((paragraph, i) => (
                            <p key={i} className="whitespace-pre-line leading-relaxed">{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6 bg-zinc-950/40 p-6 rounded-2xl border border-white/5 h-fit">
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">System Technologies</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(selectedProject.technologies ?? []).map(tech => (
                          <span key={tech} className="px-2 py-1 bg-zinc-950 text-[10px] text-indigo-300 font-mono border border-white/5 rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/5">
                      {selectedProject.liveUrl && (
                        <a 
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                        >
                          Explore Live Site
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="w-full py-3.5 glass hover:bg-white/5 rounded-xl text-xs font-bold uppercase tracking-wider text-center"
                      >
                        Dismiss Modal
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
