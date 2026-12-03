import { createElement, useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Phone,
  Send,
  Server,
  Smartphone,
  Sun,
  User,
} from 'lucide-react';

import profileImageSrc from './me.jpg';
import ProjectCover from './ProjectCover';
import ProjectDetailModal from './ProjectDetailModal';
import {
  categoryLabels,
  education,
  experience,
  filters,
  flagshipIds,
  getProjectPreviews,
  personalInfo,
  projects,
  skillCategories,
  stats,
  testimonials,
} from './portfolioData';

const containerClass = 'max-w-6xl mx-auto px-4 sm:px-6';
const cardClass =
  'glass-card glass-reflect p-6 hover:border-white/20 transition-colors';

const [theme, setTheme] = useState<'dark' | 'light'>(() => {
  const saved = localStorage.getItem('theme');
  return saved === 'light' ? 'light' : 'dark';
});

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}, [theme]);

const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
const sectionClass = 'border-t border-white/10 py-14 md:py-16 scroll-mt-16';

const sectionIcons = {
  web: Globe,
  app: Smartphone,
  system: Server,
  analysis: Cpu,
};

const contactMethods = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    label: 'Call',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, '')}`,
    icon: Phone,
  },
  {
    label: 'Location',
    value: personalInfo.location,
    href: 'https://maps.google.com/?q=Mirpur,Dhaka,Bangladesh',
    icon: MapPin,
  },
];

const SectionHeading = ({ index, label, title, description, children }) => (
  <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
        <span className="text-zinc-600">{index}</span> // {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>}
    </div>
    {children}
  </div>
);

const CardLabel = ({ icon, children }) => (
  <div className="flex items-center gap-2">
    {createElement(icon, { size: 15, className: 'text-zinc-500' })}
    <h3 className="text-sm font-medium text-white">{children}</h3>
  </div>
);

const ProjectPreview = ({ project, className }) => {
  const preview = getProjectPreviews(project)[0];

  if (!preview) return <ProjectCover project={project} />;

  return (
    <img
      src={preview.src}
      alt={preview.label || project.title}
      loading="lazy"
      className={className}
    />
  );
};

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Shared typewriter state
  const [text, setText] = useState(personalInfo.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const currentRole = personalInfo.roles[loopNum % personalInfo.roles.length];

  // Expertise typewriter state
  const [expertiseText, setExpertiseText] = useState('');
  const [expertiseIsDeleting, setExpertiseIsDeleting] = useState(false);
  const [expertiseLoopNum, setExpertiseLoopNum] = useState(0);
  const expertiseSkills = [
    'Python', 'SQL', 'TypeScript', 'JavaScript', 'Kotlin',
    'Flask', 'Node.js', 'Java', 'C#', 'AI Engineer',
    'Prompt Engineering', 'LLM Apps'
  ];
  const currentExpertiseSkill = expertiseSkills[expertiseLoopNum % expertiseSkills.length];

  useEffect(() => {
    let delay = isDeleting ? 40 : 70;
    if (!isDeleting && text === currentRole) delay = 2500;
    else if (isDeleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true); return;
      }
      if (isDeleting && text === '') {
        setIsDeleting(false); setLoopNum((prev) => prev + 1); return;
      }
      setText(isDeleting
        ? currentRole.substring(0, text.length - 1)
        : currentRole.substring(0, text.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, isDeleting, currentRole]);

  useEffect(() => {
    let delay = expertiseIsDeleting ? 40 : 70;
    if (!expertiseIsDeleting && expertiseText === currentExpertiseSkill) delay = 2000;
    else if (expertiseIsDeleting && expertiseText === '') delay = 300;

    const timer = setTimeout(() => {
      if (!expertiseIsDeleting && expertiseText === currentExpertiseSkill) {
        setExpertiseIsDeleting(true); return;
      }
      if (expertiseIsDeleting && expertiseText === '') {
        setExpertiseIsDeleting(false); setExpertiseLoopNum((prev) => prev + 1); return;
      }
      setExpertiseText(expertiseIsDeleting
        ? currentExpertiseSkill.substring(0, expertiseText.length - 1)
        : currentExpertiseSkill.substring(0, expertiseText.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [expertiseText, expertiseIsDeleting, currentExpertiseSkill]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Thanks for your message! I'll get back to you soon.");
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const filteredProjects =
    activeTab === 'all' ? projects : projects.filter((project) => project.category === activeTab);

  const flagshipProjects = flagshipIds
    .map((id) => filteredProjects.find((project) => project.id === id))
    .filter(Boolean);

  const otherProjects = filteredProjects.filter((project) => !flagshipIds.includes(project.id));

  return (
    <div className="text-zinc-200 antialiased selection:bg-white/15 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md glass-light">
        <div className={`${containerClass} flex h-16 items-center justify-between`}>
          <button
            type="button"
            onClick={scrollToTop}
            className="shrink-0 font-mono text-sm font-medium tracking-tight text-white transition-colors hover:text-zinc-400"
            aria-label="Back to top"
          >
            <span className="min-[380px]:hidden">MIHA</span>
            <span className="hidden min-[380px]:inline">M.I.H.A.</span>
          </button>

          <nav className="flex items-center gap-3 sm:gap-7" aria-label="Primary">
            {['Home', 'About', 'Work'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs whitespace-nowrap text-zinc-400 transition-colors hover:text-white sm:text-sm"
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="shrink-0 rounded-full glass-light p-2 text-zinc-400 transition-colors hover:text-white hover:bg-white/10"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-zinc-500" />
            )}
          </button>
          <a
            href="#contact"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full glass-button glass-shine text-sm font-medium text-zinc-950 sm:px-4"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pt-24 pb-14 min-h-screen">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_65%)]"
          />

          <div className={`${containerClass} relative`}>
            <div className="grid gap-4 items-start lg:grid-cols-12 grid-cols-2">
              {/* Photo on the left */}
              <div
                className={`
                  flex
                  justify-center
                  col-span-1
                  lg:col-span-5
                  order-1
                `}
              >
                <div className="relative w-full sm:max-w-[260px] animate-float-space flex flex-col items-center gap-3">
                  {/* Photo container - Expertise overlays ON the image */}
                  <div className="relative aspect-[4/5] max-h-[320px] overflow-hidden rounded-2xl border photo-glow bg-zinc-900">
                    <img
                      src={profileImageSrc}
                      alt={personalInfo.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                    {/* Expertise typewriter OVERLAY on photo bottom-left */}
                    <div className="absolute bottom-3 inset-x-3 flex flex-col items-start gap-1 w-full px-1">
                      <div className="flex items-center gap-2">
                        <Code2 size={14} className="text-zinc-500" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Expertise
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.2] bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-zinc-300 uppercase tracking-wider"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {expertiseText}
                        </span>
                        <span className="ml-0.5 animate-[cursor_1s_step-end_infinite] text-emerald-400">_</span>
                      </div>
                    </div>
                  </div>

                  {/* Available For Adventures - below photo, moves with float */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.06] px-3 py-1.5 mt-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Available For Adventures
                    </span>
                  </div>
                </div>
              </div>

              {/* Name and details on the right */}
              <div
                className={`
                  flex
                  flex-col
                  gap-4
                  col-span-1
                  lg:col-span-7
                  order-2
                `}
              >
                <div className="flex flex-col gap-0">
                  <div className="flex h-5 items-center font-mono text-[24px] uppercase tracking-wider text-zinc-400" aria-hidden="true">
                    <span className="text-emerald-400">$</span>
                    <span className="ml-2 flex items-baseline">
                      {text}
                      <span className="ml-0.5 animate-[cursor_1s_step-end_infinite] text-emerald-400">_</span>
                    </span>
                  </div>
                  <span className="sr-only">
                    {personalInfo.roles.join(', ')}
                  </span>

                  <h1 className="max-w-none text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-[56px]">
                    Md. Iftida Hasan <span className="text-emerald-400">Alif</span>
                  </h1>
                </div>


                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center gap-2 rounded-full glass-button text-sm font-medium text-zinc-950"
                  >
                    Let&apos;s Talk
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href="/files/cv.pdf"
                    download="Md_Iftida_Hasan_Alif_CV.pdf"
                    className="inline-flex h-11 items-center gap-2 rounded-full glass-light px-5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <Download size={16} />
                    Download CV
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="glass-card px-3 py-3"
                    >
                      <div className="font-mono text-xl font-medium tracking-tight text-white sm:text-2xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase leading-tight tracking-wider text-zinc-500">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              index="01"
              label="Profile"
              title="About Me"
              description="Engineer by degree, builder by practice — shipping software that runs real operations."
            >
              <a
                href="#work"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
              >
                View work
                <ArrowUpRight size={14} />
              </a>
            </SectionHeading>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className={`${cardClass} flex flex-col lg:col-span-7`}>
                <CardLabel icon={User}>Who I Am</CardLabel>
                <p className="mt-4 mb-6 text-[15px] leading-relaxed text-zinc-300">{personalInfo.bio}</p>
                <p className="mb-6 text-[15px] leading-relaxed text-zinc-300">
                  I specialize in building systems that work offline-first, handle real transaction volume, and integrate AI where it adds actual value — not just hype. From retail ERP with Mushak VAT compliance to Android device management, I ship software that runs production operations every day.
                </p>

                <div className="mt-auto grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="font-mono text-2xl font-medium tracking-tight text-white">100+</div>
                    <div className="mt-1 text-xs leading-snug text-zinc-500">
                      Live retail POS transactions <span className="text-zinc-600">/ day</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium tracking-tight text-white">-40%</div>
                    <div className="mt-1 text-xs leading-snug text-zinc-500">
                      Manual billing errors cut
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium tracking-tight text-white">7+</div>
                    <div className="mt-1 text-xs leading-snug text-zinc-500">
                      Production projects shipped
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium tracking-tight text-white">AI</div>
                    <div className="mt-1 text-xs leading-snug text-zinc-500">
                      LLM & Prompt Engineer
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${cardClass} lg:col-span-5`}>
                <CardLabel icon={BookOpen}>Education</CardLabel>
                <ol className="mt-5 space-y-4 border-l border-white/15 pl-4">
                  {education.map((item) => (
                    <li key={`${item.degree}-${item.year}`} className="relative">
                      <span className="absolute -left-[21px] top-1.5 h-1.5 w-1.5 rounded-full bg-zinc-600" />
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {item.year}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-white">{item.degree}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{item.school}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={`${cardClass} lg:col-span-6`}>
                <CardLabel icon={Briefcase}>Experience</CardLabel>
                <div className="mt-5 divide-y divide-white/10">
                  {experience.map((item) => (
                    <div key={item.role} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h4 className="text-sm font-medium text-white">{item.role}</h4>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">{item.company}</p>
                      <ul className="mt-2.5 space-y-1.5">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400"
                          >
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${cardClass} lg:col-span-6`}>
                <CardLabel icon={Code2}>Technical Stack</CardLabel>
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  {skillCategories.map((category) => (
                    <div key={category.title}>
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {category.title}
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              index="02"
              label="Work"
              title="Featured Projects"
              description="Production systems, product builds, and technical experiments — each opens a detailed case study."
            >
              <div className="flex w-fit flex-wrap items-center gap-1 rounded-xl glass-light p-1">
                {filters.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    aria-pressed={activeTab === tab.key}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeTab === tab.key
                        ? 'bg-white text-zinc-950'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </SectionHeading>

            {flagshipProjects.length > 0 && (
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Flagship systems
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    {String(flagshipProjects.length).padStart(2, '0')}{' '}
                    {flagshipProjects.length === 1 ? 'project' : 'projects'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {flagshipProjects.map((project, index) => (
                    <article
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(event) => {
                        if (
                          event.target === event.currentTarget &&
                          (event.key === 'Enter' || event.key === ' ')
                        ) {
                          event.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`View ${project.title} details`}
                      className={`${cardClass} group flex cursor-pointer flex-col`}
                    >
                      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-zinc-950 glass-light">
                        <ProjectPreview
                          project={project}
                          className="h-full w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent" />

                        <div className="absolute left-3 top-3 flex items-center gap-2">
                          <span className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                            Flagship
                          </span>
                          <span className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            {categoryLabels[project.category]}
                          </span>
                        </div>

                        <div className="absolute right-3 top-3 flex gap-1.5">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                              className="rounded-md glass-light p-2 text-zinc-300 transition-colors hover:text-white"
                              aria-label={`${project.title} on GitHub`}
                            >
                              <Github size={14} />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                              className="rounded-md glass-light p-2 text-zinc-300 transition-colors hover:text-white"
                              aria-label={`${project.title} live demo`}
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>

                        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          <span>{String(index + 1).padStart(2, '0')} / Flagship</span>
                          <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${project.color}`} />
                        </div>
                      </div>

                      <div className="mt-5 flex flex-1 flex-col">
                        <h3 className="text-lg font-medium tracking-tight text-white transition-colors group-hover:text-zinc-300">
                          {project.title}
                        </h3>
                        <p className="mt-2 mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                          {project.description}
                        </p>

                        <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.slice(0, 4).map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                              >
                                {technology}
                              </span>
                            ))}
                            {project.tech.length > 4 && (
                              <span className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                +{project.tech.length - 4}
                              </span>
                            )}
                          </div>
                          <ArrowUpRight
                            size={16}
                            className="shrink-0 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {otherProjects.length > 0 && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    More work
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    {String(otherProjects.length).padStart(2, '0')}{' '}
                    {otherProjects.length === 1 ? 'project' : 'projects'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {otherProjects.map((project, index) => {
                    const CategoryIcon = sectionIcons[project.category] || Code2;

                    return (
                      <article
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        onKeyDown={(event) => {
                          if (
                            event.target === event.currentTarget &&
                            (event.key === 'Enter' || event.key === ' ')
                          ) {
                            event.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`View ${project.title} details`}
                        className={`${cardClass} group flex cursor-pointer flex-col`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg glass-light text-zinc-400 transition-colors group-hover:text-white">
                            <CategoryIcon size={16} />
                          </span>

                          <div className="flex items-center gap-1">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => event.stopPropagation()}
                                className="rounded-md glass-light p-1.5 text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                                aria-label={`${project.title} on GitHub`}
                              >
                                <Github size={15} />
                              </a>
                            )}
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => event.stopPropagation()}
                                className="rounded-md glass-light p-1.5 text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                                aria-label={`${project.title} live demo`}
                              >
                                <ExternalLink size={15} />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          <span className={`h-1 w-1 rounded-full bg-gradient-to-r ${project.color}`} />
                          {categoryLabels[project.category]}
                          <span className="text-zinc-700">/</span>
                          {String(index + 1).padStart(2, '0')}
                          <ArrowUpRight
                            size={12}
                            className="ml-auto text-zinc-600 transition-colors group-hover:text-zinc-300"
                          />
                        </div>

                        <h3 className="mt-2 text-[15px] font-medium leading-snug text-white transition-colors group-hover:text-zinc-300">
                          {project.title}
                        </h3>
                        <p className="mt-2 mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                          {project.description}
                        </p>

                        <div className="mt-auto flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                          {project.tech.slice(0, 3).map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                            >
                              {technology}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="rounded-md glass-light px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="testimonials" className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              index="03"
              label="Testimonials"
              title="What People Say"
              description="Kind words from the people I have built and shipped with."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <figure key={testimonial.name} className={`${cardClass} flex flex-col`}>
                  <div className="flex items-center justify-between">
                    <MessageSquare size={18} className="text-zinc-600" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-zinc-300">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg glass-light text-sm font-medium text-zinc-300">
                      {testimonial.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-white">{testimonial.name}</span>
                      <span className="mt-0.5 block text-xs text-zinc-500">{testimonial.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              index="04"
              label="Contact"
              title="Let's work together."
              description="I'm currently available for freelance work and full-time opportunities. Tell me what you're building."
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className={`${cardClass} flex flex-col lg:col-span-5`}>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Available for select projects
                  </span>
                </div>

                <div className="mt-5 divide-y divide-white/10">
                  {contactMethods.map((method) => {
                    const Icon = method.icon;

                    return (
                      <a
                        key={method.label}
                        href={method.href}
                        target={method.label === 'Location' ? '_blank' : undefined}
                        rel={method.label === 'Location' ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 py-4"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl glass-light text-zinc-400 transition-colors group-hover:text-white">
                          <Icon size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {method.label}
                          </span>
                          <span className="mt-0.5 block break-all text-sm text-zinc-300 transition-colors group-hover:text-white">
                            {method.value}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>

                <p className="mt-auto pt-5 text-xs leading-relaxed text-zinc-500">
                  Based in Mirpur, Dhaka — working remotely with teams worldwide.
                </p>
              </div>

              <form onSubmit={handleSubmit} className={`${cardClass} lg:col-span-7`}>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-medium text-white">Send a message</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    Reply within 24h
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="mt-2 w-full glass-input text-sm text-zinc-200 transition-colors placeholder:text-zinc-600 focus:border-white/25 focus:outline-none focus:ring-1 focus:ring-white/10"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-2 w-full glass-input text-sm text-zinc-200 transition-colors placeholder:text-zinc-600 focus:border-white/25 focus:outline-none focus:ring-1 focus:ring-white/10"
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="mt-2 w-full glass-input resize-none text-sm text-zinc-200 transition-colors placeholder:text-zinc-600 focus:border-white/25 focus:outline-none focus:ring-1 focus:ring-white/10"
                  />
                </label>

                <div className="mt-5 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    Your details stay private.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full glass-button text-sm font-medium text-zinc-950 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 glass-light">
        <div
          className={`${containerClass} flex flex-col items-center justify-between gap-4 py-6 sm:flex-row`}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            &copy; {personalInfo.copyrightYear} {personalInfo.name}
          </p>

          <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://fiverr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Fiverr
            </a>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectDetailModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 rounded-full border border-white/10 bg-zinc-900/80 p-3 text-zinc-300 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:text-white ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
};

export default Portfolio;
