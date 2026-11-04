import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown,
  Code2, Database, Download, ExternalLink, Github, Globe2, Headset, Layers3,
  Linkedin, Mail, MapPin, Menu, Moon, Phone, Server, ShieldCheck, Sparkles,
  Sun, X, Zap
} from 'lucide-react';

type Project = {
  id: number; title: string; description: string; fullDescription: string;
  technologies: string[]; tags: string[]; category: 'Web' | 'Cloud' | 'Database';
  image: string; liveUrl?: string;
};

const projects: Project[] = [
  {
    id: 1, title: 'INDUMISO Foundation', category: 'Web',
    description: 'A responsive multi-page platform for a South African community foundation focused on education and green-energy initiatives.',
    fullDescription: 'A custom community platform designed to support digital literacy, skills development and localized green-energy advocacy. The experience includes a multi-page architecture, interactive impact statistics, donation and registration journeys, volunteer coordination flows and optimized asset loading for mobile networks.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Font Awesome', 'Netlify'], tags: ['Community', 'Nonprofit', 'Responsive'],
    image: 'https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=1200&q=85', liveUrl: 'https://indumisofoundations.netlify.app/'
  },
  {
    id: 2, title: 'Infinity Gaming', category: 'Web',
    description: 'An interactive gaming marketplace simulator with product discovery, wishlist, cart and checkout experiences.',
    fullDescription: 'A high-fidelity browser-based marketplace built with vanilla JavaScript. Features include persistent cart and wishlist state, catalog filtering, live keyword search, sorting, product ratings, coupon logic and a simulated multi-step checkout flow.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage API', 'Netlify'], tags: ['E-commerce', 'Gaming', 'Vanilla JS'],
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=85', liveUrl: 'https://infintygamingsquad.netlify.app'
  },
  {
    id: 3, title: 'Ecozen Solar', category: 'Web',
    description: 'A conversion-focused solar concept helping South African households and businesses explore energy resilience.',
    fullDescription: 'A React concept platform covering residential and commercial solar, backup power, EV charging and agricultural energy solutions. It includes interactive savings estimates, educational sections, guided quote journeys and responsive mobile-first layouts.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'], tags: ['React', 'Clean Energy', 'Concept'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85', liveUrl: 'https://ecozensolar.netlify.app/'
  },
  {
    id: 4, title: 'Current Bridge', category: 'Web',
    description: 'A non-custodial fintech concept connecting decentralized liquidity with South African ZAR banking rails.',
    fullDescription: 'A React and TypeScript single-page application concept exploring a unified settlement experience between blockchain liquidity and local currency rails. The prototype includes an embedded AI liquidity advisor, simulated multi-party-computation authentication, crypto-to-ZAR swap flows and bill-payment journeys. Financial and security features are represented as a concept, not a live financial service.',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Google GenAI SDK'], tags: ['FinTech', 'Web3', 'AI Concept'],
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1200&q=85', liveUrl: 'https://currentweb3.netlify.app/'
  }
];

const skills = [
  { name: 'Azure cloud infrastructure', group: 'Cloud', icon: Server },
  { name: 'System diagnostics & support', group: 'Support', icon: Headset },
  { name: 'SQL & database administration', group: 'Data', icon: Database },
  { name: 'Microsoft 365 & ticketing', group: 'Support', icon: Layers3 },
  { name: 'Web application development', group: 'Development', icon: Code2 },
  { name: 'Technical documentation', group: 'Operations', icon: ShieldCheck },
];

const services = [
  { icon: Code2, number: '01', title: 'IT Systems Development', subtitle: 'Building dependable digital foundations.', body: 'Responsive web applications, relational database environments and server integrations, with a focus on clean, maintainable implementation.', tags: ['Web applications', 'Database design', 'API development'] },
  { icon: Headset, number: '02', title: 'Technical Customer Support', subtitle: 'Making complex technology easier to use.', body: 'Structured troubleshooting, root-cause investigation and clear communication between users and technical teams.', tags: ['Incident triage', 'Diagnostics', 'User support'] },
  { icon: BriefcaseBusiness, number: '03', title: 'Virtual Administration & Operations', subtitle: 'Keeping digital operations organized.', body: 'Systems administration, data auditing, technical documentation and cloud workflow support.', tags: ['Workflow support', 'Documentation', 'Data verification'] },
];

const education = [
  { date: '2026', title: 'Business Analysis & Process Management', place: 'Coursera', detail: 'Professional learning focused on business needs, operational processes and identifying technical solutions.' },
  { date: '2024', title: 'IT Systems Development (NQF 5)', place: 'iStudent Academy', detail: 'National Certificate covering system diagnostics, relational databases, enterprise software planning and web engineering.' },
  { date: '2023', title: 'National Senior Certificate', place: 'Bethel Christian Academy', detail: 'Secondary education, including Computer Applications Technology and Mathematics.' },
];

const experience = [
  { date: 'May 2025 — April 2026', title: 'DevOps Intern · Remote', company: 'NetCampus', detail: 'Monitored Azure cloud infrastructure for availability, diagnosed technical issues through ticketing systems and screen sharing, prepared technical documentation and collaborated with a distributed team.' }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number; key?: React.Key }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={reveal} initial={reduce ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.16 }} transition={{ delay }}>{children}</motion.div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const filtered = useMemo(() => activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter), [activeFilter]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    ['home', 'about', 'services', 'experience', 'work', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [selectedProject]);

  const nav = ['About', 'Services', 'Experience', 'Work', 'Contact'];
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const copyEmail = async () => { try { await navigator.clipboard.writeText('ziphozenkosixulu@gmail.com'); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = 'mailto:ziphozenkosixulu@gmail.com'; } };

  return (
    <div className={dark ? 'site dark-mode' : 'site'}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="ZX home"><span className="brand-mark">ZX</span><span className="brand-caption">PORTFOLIO<span> / 2026</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(item => <button key={item} className={activeSection === item.toLowerCase() ? 'nav-link active' : 'nav-link'} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle colour theme">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="header-cta" onClick={() => scrollTo('contact')}>Let's talk <ArrowUpRight size={16} /></button>
          <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>
      <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{nav.map(item => <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}<ArrowUpRight size={16} /></button>)}</motion.nav>}</AnimatePresence>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" /></motion.div>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .8 }}>Technology with<br />a <span>human touch.</span></motion.h1>
            <motion.p className="hero-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>I'm Ziphozenkosi Xulu — Software & Systems Development professional.</motion.p>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>I build thoughtful web experiences, support reliable digital systems and help people get more from technology.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .85 }}>
              <button className="button button-dark" onClick={() => scrollTo('work')}>Explore my work <ArrowUpRight size={17} /></button>
              <a className="button button-light" href="mailto:ziphozenkosixulu@gmail.com">Get in touch <ArrowRight size={16} /></a>
            </motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}><span><MapPin size={14} /> South Africa</span><i /> <span><Globe2 size={14} /> Remote-friendly</span></motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, delay: .35, ease: 'easeOut' }}>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <motion.div className="hero-monogram" animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>ZX</motion.div>
            <div className="floating-chip chip-code"><Code2 size={16} /><span>Build</span></div>
            <div className="floating-chip chip-cloud"><Server size={16} /><span>Deploy</span></div>
            <div className="floating-chip chip-support"><Headset size={16} /><span>Support</span></div>
            <div className="art-caption"><span>01 — DIGITAL CRAFT</span><span>DESIGN · DEVELOP · SUPPORT</span></div>
          </motion.div>
          <button className="scroll-cue" onClick={() => scrollTo('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></button>
        </section>

        <section id="about" className="section-wrap section-block about-section">
          <Reveal><SectionLabel>01 / A LITTLE ABOUT ME</SectionLabel></Reveal>
          <div className="about-grid">
            <Reveal className="about-intro"><h2>Curious by nature.<br /><span>Driven by solutions.</span></h2><p>I'm an IT Systems Development graduate with an interest in building useful digital products and making technology work better for people.</p><p>My experience spans remote DevOps support, cloud infrastructure monitoring, troubleshooting, web development and database fundamentals. I enjoy learning new tools, solving problems and collaborating with people who care about doing good work.</p><a className="text-link" href="https://www.linkedin.com/in/ziphozenkosi-xulu-378a40219/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a></Reveal>
            <Reveal className="about-side" delay={.12}><div className="about-note"><span className="note-index">A / 01</span><Sparkles size={19} /><h3>Practical thinking.<br />Continuous learning.</h3><p>From diagnosing infrastructure issues to shaping a clean user interface, I bring curiosity and care to every stage of the work.</p></div><div className="about-facts"><div><span>BASED IN</span><strong>South Africa</strong></div><div><span>WORK STYLE</span><strong>Remote / Hybrid</strong></div><div><span>FOCUS</span><strong>Systems · Web · Support</strong></div></div></Reveal>
          </div>
        </section>

        <section id="services" className="section-wrap section-block services-section">
          <Reveal><SectionLabel>02 / WHAT I DO</SectionLabel><div className="section-heading-row"><h2>Where technology<br /><span>meets people.</span></h2><p>A versatile foundation across development, technical support and digital operations.</p></div></Reveal>
          <div className="service-grid">{services.map((service, i) => <Reveal key={service.number} delay={i * .09} className="service-card"><div className="service-top"><span>{service.number}</span><service.icon size={22} strokeWidth={1.6} /></div><h3>{service.title}</h3><h4>{service.subtitle}</h4><p>{service.body}</p><div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal>)}</div>
          <Reveal className="skills-panel"><div className="skills-heading"><div><SectionLabel>CORE CAPABILITIES</SectionLabel><h3>A toolkit built around <span>solving problems.</span></h3></div><p>Technical foundations and people skills that support reliable delivery.</p></div><div className="skill-grid">{skills.map((skill, i) => <motion.div className="skill-item" key={skill.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}><span className="skill-icon"><skill.icon size={19} /></span><span>{skill.name}</span><small>{skill.group}</small></motion.div>)}</div></Reveal>
        </section>

        <section id="experience" className="section-wrap section-block experience-section">
          <Reveal><SectionLabel>03 / THE JOURNEY</SectionLabel><div className="section-heading-row"><h2>Experience &<br /><span>education.</span></h2><p>Learning through formal study, hands-on projects and working with real technical environments.</p></div></Reveal>
          <div className="journey-grid"><Reveal className="journey-column"><div className="column-title"><BriefcaseBusiness size={18} /><h3>Experience</h3></div>{experience.map((item, i) => <div className="timeline-item" key={item.company}><div className="timeline-marker" /><span className="timeline-date">{item.date}</span><h4>{item.title}</h4><strong>{item.company}</strong><p>{item.detail}</p></div>)}</Reveal><Reveal className="journey-column" delay={.1}><div className="column-title"><Layers3 size={18} /><h3>Education & learning</h3></div>{education.map(item => <div className="timeline-item" key={item.title}><div className="timeline-marker" /><span className="timeline-date">{item.date}</span><h4>{item.title}</h4><strong>{item.place}</strong><p>{item.detail}</p></div>)}</Reveal></div>
        </section>

        <section id="work" className="section-wrap section-block work-section">
          <Reveal><SectionLabel>04 / SELECTED PROJECTS</SectionLabel><div className="section-heading-row"><h2>Things I've<br /><span>worked on.</span></h2><p>A selection of web experiences and product concepts exploring usability, functionality and thoughtful engineering.</p></div></Reveal>
          <div className="project-toolbar"><div className="project-count">FEATURED WORK <span>({filtered.length.toString().padStart(2, '0')})</span></div><div className="filter-group">{['All', 'Web'].map(filter => <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? 'filter active' : 'filter'}>{filter}</button>)}</div></div>
          <div className="project-grid">{filtered.map((project, i) => <Reveal key={project.id} delay={i * .07} className="project-card"><button className="project-image" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title} case study`}><img src={project.image} alt={`${project.title} project preview`} loading="lazy" /><span className="image-index">0{project.id} / 04</span><span className="image-open"><ArrowUpRight size={20} /></span></button><div className="project-info"><div className="project-title-row"><h3>{project.title}</h3><span>{project.category}</span></div><p>{project.description}</p><div className="project-bottom"><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="case-link" onClick={() => setSelectedProject(project)}>View case study <ArrowUpRight size={15} /></button></div></div></Reveal>)}</div>
        </section>

        <section id="contact" className="section-wrap contact-section">
          <Reveal className="contact-panel"><div className="contact-glow" /><div className="contact-content"><SectionLabel>05 / START A CONVERSATION</SectionLabel><h2>Have something<br />good in <span>mind?</span></h2><p>Whether it's a role, a project or an opportunity to collaborate, I'd be glad to hear from you.</p><button className="button button-dark" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy my email'} {copied ? <Check size={17} /> : <ArrowUpRight size={17} />}</button></div><div className="contact-details"><a href="mailto:ziphozenkosixulu@gmail.com"><Mail size={17} /><span>ziphozenkosixulu@gmail.com</span><ArrowUpRight size={15} /></a><a href="tel:0815343215"><Phone size={17} /><span>081 534 3215</span><ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/ziphozenkosi-xulu-378a40219/" target="_blank" rel="noreferrer"><Linkedin size={17} /><span>LinkedIn profile</span><ArrowUpRight size={15} /></a></div><div className="contact-watermark">ZX</div></Reveal>
          <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">ZX</span></a><span>© {new Date().getFullYear()} Ziphozenkosi Xulu. All rights reserved.</span><span>Built with curiosity & purpose.</span><button onClick={() => scrollTo('home')}>BACK TO TOP <ChevronDown size={14} className="up-chevron" /></button></footer>
        </section>
      </main>

      <AnimatePresence>{selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={`${selectedProject.title} case study`} initial={{ opacity: 0, y: 30, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close case study"><X /></button><img className="modal-image" src={selectedProject.image} alt="" /><div className="modal-content"><SectionLabel>PROJECT CASE STUDY / 0{selectedProject.id}</SectionLabel><h2>{selectedProject.title}</h2><p>{selectedProject.fullDescription}</p><div className="tag-row modal-tags">{selectedProject.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>{selectedProject.liveUrl && <a className="button button-dark" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">Visit project <ExternalLink size={16} /></a>}</div></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}
