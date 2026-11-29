import React, { useState, useEffect, useCallback } from 'react';
import {
  Github, Linkedin, Mail, ExternalLink, Code2, Cpu, Globe, Palette, Terminal,
  User, MapPin, Send, BookOpen, Briefcase, Download, Phone,
  FileCode2, Database, Server, Layers, Layout, PenTool,
  Image, GitBranch, ArrowUp, MessageSquare, Coffee, Award, Zap,
  Monitor, Smartphone, HardDrive, Facebook, Instagram, Laptop,
  X, Maximize2, Film, Presentation, ChevronLeft, ChevronRight,
  Monitor as MonitorIcon, Smartphone as SmartphoneIcon, Grid, X as XIcon,
  Video, Play
} from 'lucide-react';

import profileImageSrc from './me.jpg';

// Project Detail Modal Component
const ProjectDetailModal = ({ project, onClose }) => {
  if (!project) return null;

  const pitchDeckUrl = project.pitchDeck ? `/pitch-decks/${project.pitchDeck}` : null;

  // Get screenshots for this project
  const screenshots = project.screenshots || [];
  const videoUrl = project.video || null;
  const videoThumbnail = project.videoThumbnail || null;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'mobile' | 'gallery'
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const currentScreenshot = screenshots[currentIndex];

  const goToPrevious = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + screenshots.length) % screenshots.length);
  }, [screenshots.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % screenshots.length);
  }, [screenshots.length]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') onClose();
  }, [goToPrevious, goToNext, onClose]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Auto-set first screenshot as default if no screenshots defined
  const hasScreenshots = screenshots.length > 0;
  const hasVideo = !!videoUrl;
  const fallbackScreenshot = `/images/projects/${project.screenshot || project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose} onKeyDown={handleKeyDown}>
      <div className="relative w-full max-w-6xl max-h-[92vh] bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-zinc-800 flex-wrap gap-4">
          <div>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 capitalize mb-2 inline-block">{project.category}</span>
            <h2 className="text-2xl font-bold text-white font-heading">{project.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            {hasScreenshots && screenshots.length > 1 && (
              <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'desktop' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Desktop View"
                >
                  <MonitorIcon size={16} />
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'mobile' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Mobile View"
                >
                  <SmartphoneIcon size={16} />
                </button>
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    viewMode === 'gallery' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Gallery View"
                >
                  <Grid size={16} />
                </button>
              </div>
            )}
            <button onClick={onClose} className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors" aria-label="Close">
              <XIcon size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Video & Screenshot Gallery / Viewer */}
          <div className="space-y-4">
            {/* Video Player (if available) */}
            {hasVideo && (
              <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 aspect-video">
                <video
                  src={videoUrl}
                  poster={videoThumbnail || (currentScreenshot?.src) || fallbackScreenshot}
                  controls
                  className="w-full h-full"
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                  preload="metadata"
                />
                {!isVideoPlaying && videoThumbnail && (
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/50 z-10">
                    <button
                      onClick={() => {
                        const video = document.querySelector('video');
                        if (video) video.play();
                      }}
                      className="p-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/10 text-white hover:bg-white/30 transition-colors"
                      aria-label="Play video"
                    >
                      <Play size={48} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {viewMode === 'gallery' && (hasScreenshots || hasVideo) && screenshots.length > 0 ? (
              // Gallery Grid View
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Video thumbnail in gallery */}
                {hasVideo && (
                  <button
                    key="video"
                    onClick={() => setCurrentIndex(-1)} // -1 = video
                    className={`relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 transition-all ${
                      currentIndex === -1
                        ? 'ring-2 ring-violet-500 scale-[1.02] z-10'
                        : 'hover:ring-1 ring-zinc-700'
                    }`}
                    aria-label="View Promotional Video"
                  >
                    <img
                      src={videoThumbnail || screenshots[0]?.src || fallbackScreenshot}
                      alt="Promotional Video"
                      className="w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <Video className="text-white text-4xl" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                      <span className="text-white text-sm font-medium flex items-center gap-2">
                        <Video size={14} /> Promotional Video
                      </span>
                    </div>
                  </button>
                )}
                {screenshots.map((screenshot, index) => (
                  <button
                    key={screenshot.src}
                    onClick={() => setCurrentIndex(index)}
                    className={`relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 transition-all ${
                      index === currentIndex
                        ? 'ring-2 ring-violet-500 scale-[1.02] z-10'
                        : 'hover:ring-1 ring-zinc-700'
                    }`}
                    aria-label={`View ${screenshot.label || `Screenshot ${index + 1}`}`}
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.label || `${project.title} - ${index + 1}`}
                      className="w-full h-full object-cover opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                      <span className="text-white text-sm font-medium">{screenshot.label || `View ${index + 1}`}</span>
                      {screenshot.device && (
                        <span className={`ml-2 px-2 py-0.5 rounded text-xs ${
                          screenshot.device === 'mobile' ? 'bg-blue-500/80' : 'bg-emerald-500/80'
                        }`}>
                          {screenshot.device === 'mobile' ? 'Mobile' : 'Desktop'}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              // Single View (Desktop or Mobile)
              <div className="relative">
                {/* Navigation Arrows */}
                {(hasScreenshots && screenshots.length > 1) && (
                  <>
                    <button
                      onClick={() => {
                        if (currentIndex === -1) {
                          // At video, go to last screenshot
                          setCurrentIndex(screenshots.length - 1);
                        } else if (currentIndex === 0 && hasVideo) {
                          // At first screenshot, go to video
                          setCurrentIndex(-1);
                        } else {
                          setCurrentIndex(prev => (prev - 1 + (hasVideo ? screenshots.length + 1 : screenshots.length)) % (hasVideo ? screenshots.length + 1 : screenshots.length));
                        }
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                      aria-label={currentIndex === -1 ? "View last screenshot" : currentIndex === 0 && hasVideo ? "View video" : "Previous screenshot"}
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={() => {
                        if (currentIndex === -1 && screenshots.length > 0) {
                          // At video, go to first screenshot
                          setCurrentIndex(0);
                        } else if (currentIndex === screenshots.length - 1 && hasVideo) {
                          // At last screenshot, go to video
                          setCurrentIndex(-1);
                        } else {
                          setCurrentIndex(prev => (prev + 1) % (hasVideo ? screenshots.length + 1 : screenshots.length));
                        }
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                      aria-label={currentIndex === -1 ? "View first screenshot" : currentIndex === screenshots.length - 1 && hasVideo ? "View video" : "Next screenshot"}
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}

                {/* Video or Screenshot Container */}
                <div
                  className={`relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 transition-all duration-300 ${
                    viewMode === 'mobile'
                      ? 'max-w-xs mx-auto aspect-[9/19.5]'
                      : 'aspect-video'
                  }`}
                  style={viewMode === 'mobile' ? { boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 10px #18181b, 0 0 0 12px #27272a' } : {}}
                >
                  {viewMode === 'mobile' && (
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-zinc-800 rounded-full z-10" />
                  )}

                  {currentIndex === -1 && hasVideo ? (
                    // Video Player
                    <video
                      src={videoUrl}
                      poster={videoThumbnail || screenshots[0]?.src || fallbackScreenshot}
                      controls
                      className="w-full h-full"
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      preload="metadata"
                    />
                  ) : (
                    // Screenshot Image
                    <img
                      src={currentScreenshot?.src || fallbackScreenshot}
                      alt={currentScreenshot?.label || `${project.title} screenshot`}
                      className="w-full h-full object-cover opacity-90"
                      onError={(e) => { e.target.src = '/images/projects/placeholder.svg'; }}
                    />
                  )}

                  {(currentScreenshot || (currentIndex === -1 && hasVideo)) && (
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-white text-sm font-medium bg-black/50 px-3 py-1.5 rounded-lg">
                        {currentIndex === -1
                          ? '🎬 Promotional Video'
                          : currentScreenshot.label
                        }
                      </span>
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        currentIndex === -1 ? 'bg-violet-500/90' :
                        currentScreenshot?.device === 'mobile' ? 'bg-blue-500/90' : 'bg-emerald-500/90'
                      }`}>
                        {currentIndex === -1
                          ? 'Video'
                          : currentScreenshot?.device === 'mobile' ? 'Mobile View' : 'Desktop View'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnail Navigator */}
                {(hasScreenshots && screenshots.length > 1) && viewMode !== 'gallery' && (
                  <div className="flex justify-center gap-2 mt-4">
                    {hasVideo && (
                      <button
                        key="video-thumb"
                        onClick={() => setCurrentIndex(-1)}
                        className={`w-16 h-9 rounded-lg overflow-hidden border-2 transition-all flex items-center justify-center ${
                          currentIndex === -1
                            ? 'border-violet-500 ring-2 ring-violet-500/50'
                            : 'border-zinc-800 hover:border-zinc-700'
                        }`}
                        aria-label="Go to video"
                      >
                        <Video className="text-white text-xl" />
                      </button>
                    )}
                    {screenshots.map((screenshot, index) => (
                      <button
                        key={screenshot.src}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-16 h-9 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentIndex
                            ? 'border-violet-500 ring-2 ring-violet-500/50'
                            : 'border-zinc-800 hover:border-zinc-700'
                        }`}
                        aria-label={`Go to ${screenshot.label || `screenshot ${index + 1}`}`}
                      >
                        <img
                          src={screenshot.src}
                          alt=""
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <FileCode2 size={20} className="text-violet-400" />
              Description
            </h3>
            <p className="text-zinc-400 leading-relaxed">{project.description}</p>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <Code2 size={20} className="text-cyan-400" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          {project.features && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Award size={20} className="text-amber-400" />
                Key Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-400">
                    <span className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-800">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white font-medium transition-colors"
              >
                <Github size={20} /> View Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
              >
                <ExternalLink size={20} /> Live Demo
              </a>
            )}
            {pitchDeckUrl && (
              <a
                href={pitchDeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300 font-medium hover:bg-violet-600/30 transition-colors"
              >
                <Presentation size={20} /> Pitch Deck
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Typing Effect State
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % personalInfo.roles.length;
      const fullText = personalInfo.roles[i];

      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // --- CONFIGURATION: PHOTO URL ---
  const profileImage = profileImageSrc;
  // --------------------------------

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Thanks for your message! I'll get back to you soon.");
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const personalInfo = {
    name: "Md. Iftida Hasan Alif",
    roles: ["Software Developer", "Backend Engineer", "Automation Specialist", "Problem Solver"],
    bio: "Software developer with a B.Sc. in Computer Science & Engineering (2026) and 6 months of professional experience. Built real-world systems including a retail POS, ERP software, finance tools and an Android device-management platform with a REST/WebSocket API. My POS system serves a local business with 100+ daily transactions and cut manual billing errors by 40%. Strong in Python, SQL, backend logic and automation.",
    location: "Mirpur, Dhaka, Bangladesh",
    email: "mdiftidahasanalif@gmail.com",
    phone: "+880 1600 770830",
    copyrightYear: 2026,
    github: "https://github.com/Iftida-Hasan-Alif",
    linkedin: "https://linkedin.com/in/iftidahasan",
    portfolio: "https://iftidahasan.github.io"
  };

  const stats = [
    { label: "Years Experience", value: "1+", icon: <Briefcase size={20} /> },
    { label: "Projects Completed", value: "12+", icon: <Award size={20} /> },
    { label: "Daily Transactions", value: "100+", icon: <Cpu size={20} /> },
    { label: "Code Repos", value: "15+", icon: <GitBranch size={20} /> },
  ];

  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 size={18} />,
      color: "text-cyan-400",
      skills: [
        { name: "Python", icon: <Terminal size={16} /> },
        { name: "SQL", icon: <Database size={16} /> },
        { name: "JavaScript", icon: <Code2 size={16} /> },
        { name: "TypeScript", icon: <FileCode2 size={16} /> },
        { name: "Kotlin", icon: <Smartphone size={16} /> },
        { name: "Java", icon: <Cpu size={16} /> },
        { name: "C", icon: <HardDrive size={16} /> },
        { name: "C#", icon: <Monitor size={16} /> }
      ]
    },
    {
      title: "Backend & Web",
      icon: <Server size={18} />,
      color: "text-purple-400",
      skills: [
        { name: "Flask", icon: <Server size={16} /> },
        { name: "Django", icon: <Layers size={16} /> },
        { name: "Node.js", icon: <Server size={16} /> },
        { name: "REST APIs", icon: <Globe size={16} /> },
        { name: "WebSocket/SSE", icon: <MessageSquare size={16} /> },
        { name: "HTML/CSS", icon: <Layout size={16} /> }
      ]
    },
    {
      title: "Databases & Tools",
      icon: <Database size={18} />,
      color: "text-emerald-400",
      skills: [
        { name: "SQLite", icon: <Database size={16} /> },
        { name: "MySQL", icon: <Database size={16} /> },
        { name: "Schema Design", icon: <Layout size={16} /> },
        { name: "Query Optimization", icon: <Zap size={16} /> },
        { name: "Git/GitHub", icon: <GitBranch size={16} /> },
        { name: "Linux CLI", icon: <Terminal size={16} /> },
        { name: "Figma", icon: <Palette size={16} /> },
        { name: "Agile", icon: <Award size={16} /> }
      ]
    },
    {
      title: "Exploring",
      icon: <Award size={18} />,
      color: "text-pink-400",
      skills: [
        { name: "OCR", icon: <Image size={16} /> },
        { name: "Document Processing", icon: <FileCode2 size={16} /> },
        { name: "API Integration", icon: <Globe size={16} /> },
        { name: "LLM-powered Apps", icon: <Cpu size={16} /> }
      ]
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Retail POS Billing System",
      category: "system",
      description: "Full retail Point-of-Sale platform used by a local business for 100+ daily transactions. Automatic PDF invoices, stock tracking, customer credit management. Reduced manual billing errors by 40%.",
      tech: ["Python", "SQLite", "PDF Generation"],
      color: "from-emerald-500 to-teal-500",
      github: "https://github.com/Iftida-Hasan-Alif/bd-retail-erp-pos",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/pos-dashboard.png", label: "POS Dashboard", device: "desktop" },
        { src: "/images/projects/pos-sales.png", label: "Sales History", device: "desktop" },
        { src: "/images/projects/pos-inventory.png", label: "Inventory Management", device: "desktop" },
      ],
      features: [
        "Offline-capable POS with local SQLite storage",
        "Automatic PDF invoice generation",
        "Real-time stock tracking & low-stock alerts",
        "Customer credit management & payment history",
        "Multi-payment support (Cash, bKash, Nagad, Card)",
        "Daily/Monthly sales reports with charts",
        "Barcode scanning & thermal printer support",
        "Role-based access control (Admin, Cashier, Manager)"
      ]
    },
    {
      id: 2,
      title: "Teknix Device Hub",
      category: "app",
      description: "Self-hosted Android device-management platform with modular Android agent, multi-device sync, event collection, remote commands and web dashboard.",
      tech: ["Kotlin", "REST API", "WebSocket", "Web Dashboard"],
      color: "from-blue-500 to-cyan-400",
      github: "https://github.com/Iftida-Hasan-Alif/Teknix-Device-Hub",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/teknix-device-hub.svg", label: "Device Dashboard", device: "desktop" },
      ],
      features: [
        "Modular Android agent with plugin architecture",
        "Real-time device monitoring & event streaming",
        "Remote command execution (shell, screen, GPS)",
        "Multi-device synchronization via WebSocket",
        "Web-based admin dashboard with React",
        "Device grouping & fleet management",
        "Automated policy enforcement",
        "Secure token-based authentication"
      ]
    },
    {
      id: 3,
      title: "Pulse – LAN Chat & File-Sharing Hub",
      category: "web",
      description: "Zero-dependency real-time chat with topic rooms, reactions, message search, typing indicators, edit/delete. Streamed file uploads up to 512MB, atomic JSON persistence, CSP headers, path-traversal protection.",
      tech: ["Node.js", "Server-Sent Events", "JavaScript"],
      color: "from-violet-500 to-fuchsia-500",
      github: "https://github.com/Iftida-Hasan-Alif/Pulse",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/pulse.svg", label: "Chat Interface", device: "desktop" },
      ],
      features: [
        "Zero external dependencies - pure Node.js",
        "Real-time messaging via Server-Sent Events",
        "Topic-based rooms with reactions & threads",
        "File streaming up to 512MB with resume support",
        "Message search, edit, delete, typing indicators",
        "Atomic JSON persistence - no database needed",
        "CSP headers & path-traversal protection",
        "Works entirely offline on local network"
      ]
    },
    {
      id: 4,
      title: "Business ERP SaaS & Retail ERP-POS",
      category: "system",
      description: "ERP and retail POS software for business operations. Two variants: Business-Erp-SaaS and bd-retail-erp-pos with inventory, billing, and reporting.",
      tech: ["Python", "JavaScript", "SQLite"],
      color: "from-indigo-500 to-blue-600",
      github: "https://github.com/Iftida-Hasan-Alif/Business-Erp-SaaS",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/erp-saas-dashboard.png", label: "ERP Dashboard", device: "desktop" },
        { src: "/images/projects/erp-saas-pos.png", label: "POS Interface", device: "desktop" },
        { src: "/images/projects/erp-saas-inventory.png", label: "Inventory Management", device: "desktop" },
        { src: "/images/projects/erp-saas-sales.png", label: "Sales History", device: "desktop" },
        { src: "/images/projects/erp-saas-reports.png", label: "Reports & Analytics", device: "desktop" },
        { src: "/images/projects/erp-saas-ledger.png", label: "General Ledger", device: "desktop" },
      ],
      features: [
        "Complete ERP: POS, Inventory, Accounting, HR, Payroll",
        "Double-entry General Ledger with auto-balancing",
        "Multi-branch & multi-warehouse support",
        "Mushak VAT compliance (Bangladesh NBR)",
        "bKash/Nagad/Card payment integration",
        "Purchase & Sales order management",
        "Manufacturing & BOM support",
        "Subscription-based SaaS with tenant isolation",
        "Role-based permissions (Admin, Accountant, Sales, Manager)",
        "Automated backup & disaster recovery"
      ]
    },
    {
      id: 5,
      title: "Personal Finance Manager",
      category: "app",
      description: "Income/expense tracker with visual summaries and weekly/monthly expenditure reports. Local database storage with GUI.",
      tech: ["Python", "GUI", "Local Database"],
      color: "from-orange-400 to-red-500",
      github: "https://github.com/Iftida-Hasan-Alif/Personal-Finance-Manager",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/finance-manager.svg", label: "Finance Dashboard", device: "desktop" },
      ],
      features: [
        "Income/Expense tracking with categories",
        "Visual charts (pie, bar, line) for spending analysis",
        "Weekly/Monthly/Yearly expenditure reports",
        "Budget setting with alerts",
        "Multi-currency support",
        "Data export (CSV, PDF, Excel)",
        "Local SQLite storage - complete privacy",
        "Recurring transaction automation"
      ]
    },
    {
      id: 6,
      title: "PharmAxis (In Development)",
      category: "system",
      description: "Pharmacy management system with inventory, sales, prescription handling, and compliance tracking.",
      tech: ["Python", "Django", "PostgreSQL"],
      color: "from-pink-500 to-rose-500",
      github: "https://github.com/Iftida-Hasan-Alif/PharmAxis",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/pharmaxis.svg", label: "Pharmacy Dashboard", device: "desktop" },
      ],
      features: [
        "Prescription management & verification",
        "Batch-wise inventory with expiry tracking",
        "Drug interaction warnings",
        "DGDA compliance & reporting",
        "Supplier management & purchase orders",
        "Patient history & loyalty program",
        "Automated reorder points",
        "Integration with POS hardware"
      ]
    },
    {
      id: 7,
      title: "DahuaAI",
      category: "analysis",
      description: "AI-powered video analytics integration with Dahua cameras for smart surveillance.",
      tech: ["Python", "OpenCV", "AI/ML"],
      color: "from-red-500 to-orange-500",
      github: "https://github.com/Iftida-Hasan-Alif/DahuaAI",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/dahuaai.svg", label: "AI Analytics Dashboard", device: "desktop" },
      ],
      features: [
        "Real-time object detection (person, vehicle, face)",
        "Dahua camera SDK integration",
        "Custom AI model training pipeline",
        "Alert system (Telegram, Email, Webhook)",
        "Heatmaps & dwell time analytics",
        "ANPR (License plate recognition)",
        "Privacy-compliant face blurring",
        "Multi-camera centralized management"
      ]
    },
    {
      id: 8,
      title: "Telegram Video Bot",
      category: "app",
      description: "Telegram bot for video processing, downloading, and format conversion with queue management.",
      tech: ["Python", "Telegram Bot API", "FFmpeg"],
      color: "from-cyan-500 to-blue-500",
      github: "https://github.com/Iftida-Hasan-Alif/telegram-video-bot",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/telegram-bot.svg", label: "Bot Interface", device: "mobile" },
      ],
      features: [
        "Video download from 50+ sites (yt-dlp)",
        "Format conversion (MP4, WebM, MKV, GIF)",
        "Compression with quality presets",
        "Queue management with progress tracking",
        "Batch processing support",
        "User rate limiting & quotas",
        "Inline query support",
        "Docker-ready deployment"
      ]
    },
    {
      id: 9,
      title: "Remote-Management Android Agent",
      category: "app",
      description: "Android agent for remote device management, monitoring, and control via centralized dashboard.",
      tech: ["Kotlin", "Android", "WebSocket", "REST API"],
      color: "from-green-500 to-emerald-500",
      github: "https://github.com/Iftida-Hasan-Alif/Remote-Management",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/remote-agent.svg", label: "Agent Dashboard", device: "mobile" },
      ],
      features: [
        "Persistent background service with WorkManager",
        "Real-time screen streaming (MediaProjection)",
        "Remote shell & command execution",
        "GPS tracking & geofencing",
        "App usage statistics & blocking",
        "File manager with upload/download",
        "Keylogger & clipboard monitoring (opt-in)",
        "Stealth mode with hidden icon",
        "End-to-end encrypted WebSocket communication"
      ]
    },
    {
      id: 10,
      title: "Portfolio Website",
      category: "web",
      description: "Modern responsive portfolio built with React, Vite, and Tailwind CSS. Dark theme with glassmorphism, animations, and project showcase.",
      tech: ["React", "Vite", "Tailwind CSS", "Lucide React"],
      color: "from-violet-500 to-purple-500",
      github: "https://github.com/Iftida-Hasan-Alif/iftidahasan.github.io",
      demo: "https://iftidahasan.github.io",
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/portfolio.svg", label: "Portfolio Hero", device: "desktop" },
      ],
      features: [
        "Dark theme with violet/fuchsia accents",
        "Glassmorphism cards & animated backgrounds",
        "Bento grid layout for About/Skills",
        "Filterable project gallery with modal detail",
        "Typing animation & smooth scrolling",
        "Responsive: mobile, tablet, desktop",
        "Contact form with validation",
        "SEO optimized with meta tags"
      ]
    },
    {
      id: 11,
      title: "TexRP — Offline-First Retail ERP",
      category: "system",
      description: "Bangladesh's offline-first, Mushak-native retail ERP with POS, inventory, double-entry GL, HR & payroll. Works through internet outages, auto-generates VAT reports, supports bKash/Nagad. Pilot-ready with 90-day Mirpur validation plan.",
      tech: ["React", "FastAPI", "PostgreSQL", "Dexie.js", "SQLAlchemy 2.0", "Tailwind CSS", "TypeScript"],
      color: "from-teal-500 to-cyan-500",
      github: "https://github.com/Iftida-Hasan-Alif/TexRP",
      demo: "https://iftidahasan.github.io/TexRP",
      pitchDeck: "texrp.html",
      video: "/videos/texrp-promo.mp4",
      videoThumbnail: "/images/videos/texrp-promo-thumb.png",
      screenshots: [
        { src: "/images/projects/texrp-dashboard.png", label: "Main Dashboard", device: "desktop" },
        { src: "/images/projects/texrp-dashboard-dark.png", label: "Dark Mode Dashboard", device: "desktop" },
        { src: "/images/projects/texrp-pos.png", label: "POS Interface", device: "desktop" },
        { src: "/images/projects/texrp-pos-dark.png", label: "POS Dark Mode", device: "desktop" },
        { src: "/images/projects/texrp-inventory.png", label: "Inventory Management", device: "desktop" },
        { src: "/images/projects/texrp-ledger.png", label: "General Ledger", device: "desktop" },
        { src: "/images/projects/texrp-reports.png", label: "Reports & VAT", device: "desktop" },
      ],
      features: [
        "Offline-first with Dexie.js (IndexedDB) + 3-way sync",
        "Mushak 6.3/9.1 VAT compliance (NBR Bangladesh)",
        "Double-entry General Ledger with auto-balancing",
        "Multi-outlet inventory with stock transfers",
        "HR & Payroll with Bangladesh labor law compliance",
        "bKash, Nagad, Card, Cash - multi-wallet POS",
        "Bengali-first UI with Banglish/English toggle",
        "Role-based access (Owner, Accountant, Cashier, Manager)",
        "Automated VAT return generation (Mushak 9.1)",
        "Subscription gating with Stripe/bKash billing",
        "Real-time sync <30 seconds when online",
        "Conflict resolution with clock-skew detection"
      ]
    },
    {
      id: 12,
      title: "ASF ERP — Retail POS & Accounting System",
      category: "system",
      description: "Full-featured retail ERP with POS, inventory, double-entry accounting, customer/supplier management, shipments (Steadfast/Packzy), COD auto-collection, AI-powered Telegram bot team (Accountant/Sales/Ops), and automated GitHub backups. Running live at a local business with 100+ daily transactions.",
      tech: ["Python", "Flask", "SQLite", "JavaScript", "Telegram Bot API", "Gemini AI"],
      color: "from-emerald-500 to-teal-500",
      github: "https://github.com/Iftida-Hasan-Alif/Asf_Erp",
      demo: null,
      pitchDeck: null,
      screenshots: [
        { src: "/images/projects/asf-erp-desktop.png", label: "ERP Dashboard", device: "desktop" },
        { src: "/images/projects/asf-erp-mobile.png", label: "Mobile POS", device: "mobile" },
      ],
      features: [
        "POS with multi-payment (Cash, bKash, Nagad, Card, COD)",
        "Double-entry General Ledger with auto-balancing",
        "Inventory with WAC costing & stock transfers",
        "Customer/Supplier management with credit tracking",
        "Steadfast & Packzy shipment integration with COD",
        "Auto COD calculation (weight, district, courier rates)",
        "COD auto-collection on delivery confirmation",
        "AI Employee Team (Telegram): Accountant, Sales, Ops bots",
        "Automated daily GitHub backups (xz compressed)",
        "Day closing with cash variance → ledger posting",
        "Mushak VAT compliance ready",
        "Role-based access control"
      ]
    }
  ];

  const timelineData = [
    {
      type: "experience",
      role: "Software Developer Intern",
      org: "TechNova Solutions",
      period: "Jan 2024 – Jun 2024",
      desc: "Engineered core inventory and billing system features using Python and SQLite. Improved performance by optimizing SQL queries and adding database indexing. Revamped front-end layouts for smoother user workflow. Worked in an Agile team using Git.",
      icon: <Briefcase size={20} className="text-emerald-400" />
    },
    {
      type: "experience",
      role: "Freelance Data Entry & Office Automation",
      org: "Fiverr",
      period: "2023 – Present",
      desc: "Delivered accurate, on-time spreadsheet and document work for international clients. Automated repetitive tasks using Python scripts and office tools.",
      icon: <Laptop size={20} className="text-blue-400" />
    },
    {
      type: "education",
      role: "B.Sc. in Computer Science & Engineering",
      org: "Daffodil International University, Dhaka",
      period: "2022 – 2026",
      desc: "Specializing in Software Engineering. Built projects in Python, Java, Android, and web technologies. Active in university tech community.",
      icon: <BookOpen size={20} className="text-blue-400" />
    },
    {
      type: "education",
      role: "HSC",
      org: "Jessore Board Govt. Model School & College",
      period: "2019 – 2021",
      desc: "Science group. Strong foundation in mathematics and physics.",
      icon: <Award size={20} className="text-amber-400" />
    },
    {
      type: "education",
      role: "SSC",
      org: "Jessore Board Govt. Model School & College",
      period: "2017 – 2019",
      desc: "Science group. Early exposure to programming concepts.",
      icon: <Award size={20} className="text-amber-400" />
    }
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      school: "Daffodil International University",
      location: "Dhaka, Bangladesh",
      year: "2022 – 2026"
    },
    {
      degree: "HSC (Science)",
      school: "Jessore Board Govt. Model School & College",
      location: "Jessore, Bangladesh",
      year: "2019 – 2021"
    },
    {
      degree: "SSC (Science)",
      school: "Jessore Board Govt. Model School & College",
      location: "Jessore, Bangladesh",
      year: "2017 – 2019"
    }
  ];

  const experience = [
    {
      role: "Software Developer Intern",
      company: "TechNova Solutions",
      period: "Jan 2024 – Jun 2024",
      desc: "Engineered core inventory and billing system features using Python and SQLite. Improved performance by optimizing SQL queries and adding database indexing. Revamped front-end layouts for smoother user workflow. Worked in an Agile team using Git."
    },
    {
      role: "Freelance Data Entry & Office Automation",
      company: "Fiverr",
      period: "2023 – Present",
      desc: "Delivered accurate, on-time spreadsheet and document work for international clients. Automated repetitive tasks using Python scripts and office tools."
    }
  ];

  const testimonials = [
    { name: "Project Supervisor", role: "University Professor", text: "Iftida showed exceptional problem-solving skills during the final year project. Highly recommended." },
    { name: "Team Lead", role: "TechNova Solutions", text: "A dedicated developer who picks up new technologies incredibly fast. Was a pleasure to work with." }
  ];

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden relative">

      {/* Background Gradient Orbs - Refined */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] bg-blue-600/5 rounded-full blur-[100px] animate-pulse delay-500"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-zinc-950/80 backdrop-blur-xl border-zinc-800/50 py-4' : 'bg-transparent border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter font-heading bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity" onClick={scrollToTop}>
            M.I.H.A.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            {['Home', 'About', 'Work', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-violet-400 transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
          <a href="#contact" className="px-6 py-2.5 rounded-full bg-zinc-100 text-zinc-900 hover:bg-white font-medium text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-zinc-400 text-xs font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Freelance Projects
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-white font-heading mb-6">
              <span className="text-2xl md:text-4xl font-medium text-zinc-400 block mb-2">
                Hello, I am a <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">{text}</span>
                <span className="animate-pulse text-violet-400">|</span>
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                {personalInfo.name}
              </span>
            </h1>

            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed font-light">
              I’m a passionate Computer Science Engineer with expertise in <span className="text-blue-400 font-medium">web development</span>, and programming languages like <span className="text-blue-400 font-medium">Python</span>, <span className="text-blue-400 font-medium">Java</span>, <span className="text-blue-400 font-medium">C</span>, <span className="text-blue-400 font-medium">C#</span> and also <span className="text-blue-400 font-medium">UI/UX design</span>. I build modern websites, intuitive apps, and custom software solutions tailored to your needs.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="px-8 py-4 rounded-2xl bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] hover:-translate-y-1">
                Let's Talk
              </a>
              <button className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 font-medium transition-all hover:-translate-y-1 group">
                <Download size={18} className="group-hover:text-violet-400 transition-colors" /> Download CV
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-6 pt-8">
              {[
                { icon: <Github size={24} />, href: personalInfo.github },
                { icon: <Linkedin size={24} />, href: personalInfo.linkedin },
                { icon: <Mail size={24} />, href: `mailto:${personalInfo.email}` },
                { icon: <ExternalLink size={24} />, href: personalInfo.portfolio }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-all duration-500 hover:rotate-[360deg] transform"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-zinc-900 mt-8">
              {stats.map((stat, i) => (
                <div key={i} className="group cursor-default">
                  <div className="flex items-center gap-2 text-white font-bold text-3xl font-heading group-hover:text-violet-400 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Photo Section */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[100px] animate-pulse"></div>

            <div className="relative w-80 h-[400px] md:w-[400px] md:h-[500px] rounded-[2.5rem] p-3 bg-gradient-to-b from-white/10 to-transparent border border-white/10 backdrop-blur-sm rotate-3 hover:rotate-0 transition-transform duration-700 ease-out">
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-2xl bg-zinc-900">
                <img
                  src={profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 hover:scale-105 transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="text-white font-heading font-bold text-2xl">{personalInfo.name}</div>
                  <div className="text-zinc-400 text-sm">Developer & Problem-solver</div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-8 -right-8 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 p-4 rounded-2xl shadow-2xl animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="flex items-center gap-3">
                  <div className="bg-violet-500/20 p-2.5 rounded-xl">
                    <Code2 size={20} className="text-violet-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Expertise</div>
                    <div className="text-white font-bold text-sm">Python, Java, C, C#</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid About & Skills */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-white mb-4 font-heading">About Me</h2>
              <p className="text-zinc-400 text-lg">Passionate developer, problem solver, and creative thinker.</p>
            </div>
            <a href="#work" className="text-violet-400 hover:text-violet-300 font-medium flex items-center gap-2 group">
              View My Work <ArrowUp className="rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

            {/* Main Bio Card */}
            <div className="md:col-span-2 lg:col-span-2 row-span-2 bg-zinc-900/50 border border-zinc-800/50 rounded-[2rem] p-10 flex flex-col justify-center relative overflow-hidden group hover:border-zinc-700 transition-colors">
              <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 group-hover:bg-violet-500/20 transition-all duration-700"></div>
              <User className="text-violet-400 mb-8" size={48} />
              <h3 className="text-3xl font-bold text-white mb-6 font-heading">Who I Am</h3>
              <p className="text-zinc-400 leading-relaxed text-lg font-light">
                {personalInfo.bio}
              </p>
            </div>

            {/* Education Card */}
            <div className="md:col-span-1 lg:col-span-2 bg-zinc-900/50 border border-zinc-800/50 rounded-[2rem] p-8 flex flex-col justify-center hover:border-zinc-700 transition-colors group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 group-hover:bg-pink-500/20 transition-colors">
                  <BookOpen size={24} />
                </div>
                <h4 className="text-white font-bold text-xl font-heading">Education</h4>
              </div>
              {education.map((edu, i) => (
                <div key={i}>
                  <div className="text-zinc-200 font-medium text-lg">{edu.school}</div>
                  <div className="text-violet-400">{edu.degree}</div>
                  <div className="text-zinc-500 text-sm mt-2">{edu.location} • {edu.year}</div>
                </div>
              ))}
            </div>

            {/* Experience Card */}
            <div className="md:col-span-1 lg:col-span-2 bg-zinc-900/50 border border-zinc-800/50 rounded-[2rem] p-8 flex flex-col justify-center hover:border-zinc-700 transition-colors group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                  <Briefcase size={24} />
                </div>
                <h4 className="text-white font-bold text-xl font-heading">Experience</h4>
              </div>
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-zinc-200 font-medium text-lg">{exp.role} @ {exp.company}</div>
                    <span className="text-xs px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700">{exp.period}</span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              ))}
            </div>

            {/* Tech Stack List */}
            <div className="md:col-span-3 lg:col-span-4 bg-zinc-900/50 border border-zinc-800/50 rounded-[2rem] p-10">
              <h4 className="text-zinc-200 font-bold text-xl mb-8 flex items-center gap-3 font-heading">
                <Code2 size={24} className="text-violet-400" /> Technical Expertise
              </h4>
              <div className="grid md:grid-cols-3 gap-10">
                {skillCategories.map((category, i) => (
                  <div key={i} className="space-y-6">
                    <div className="flex items-center gap-3 text-zinc-200 font-medium pb-4 border-b border-zinc-800">
                      <span className={`${category.color}`}>{category.icon}</span>
                      {category.title}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {category.skills.map((skill, j) => (
                        <div key={j} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800/50 text-sm text-zinc-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900 transition-all cursor-default group/skill">
                          <span className={`${category.color} opacity-60 group-hover/skill:opacity-100 transition-opacity`}>
                            {skill.icon}
                          </span>
                          <span>{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-32 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4 font-heading">Featured Projects</h2>
              <p className="text-zinc-400 text-lg">A selection of my recent work.</p>
            </div>

            <div className="flex p-1.5 bg-zinc-900 border border-zinc-800 rounded-xl backdrop-blur-sm">
              {['all', 'web', 'app', 'system', 'analysis'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 text-sm font-medium rounded-lg capitalize transition-all ${activeTab === tab
                    ? 'bg-zinc-800 text-white shadow-lg'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                    }`}
                >
                  {tab === 'web' ? 'Web & App' : tab === 'app' ? 'Mobile' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-700 transition-all hover:shadow-2xl hover:shadow-violet-900/10 flex flex-col hover:-translate-y-2 duration-300 cursor-pointer"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedProject(project)}
                tabIndex={0}
                role="button"
                aria-label={`View ${project.title} details`}
              >
                <div className={`h-2 bg-gradient-to-r ${project.color} w-full opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                <div className="p-8 flex-1 flex flex-col relative">
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-3xl pointer-events-none flex items-end justify-center p-8">
                    <span className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 text-white text-sm font-medium flex items-center gap-2">
                      <Maximize2 size={16} /> View Details
                    </span>
                  </div>

                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-10 bg-clip-border shadow-inner`}>
                      <Code2 className="text-white drop-shadow-md" size={24} />
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full hover:bg-zinc-800 transition-colors"
                          title="View on GitHub"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={20} className="text-zinc-600 group-hover:text-white transition-colors" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full hover:bg-zinc-800 transition-colors"
                          title="Live Demo"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={20} className="text-zinc-600 group-hover:text-white transition-colors" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors font-heading relative z-10">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 mb-6 text-sm leading-relaxed flex-1 font-light relative z-10">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-zinc-800/50 relative z-10">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-800/50 text-zinc-300 border border-zinc-700/50">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-heading">What People Say</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-violet-400 to-fuchsia-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-zinc-900/30 p-10 rounded-[2rem] border border-zinc-800 relative hover:bg-zinc-900/50 transition-colors">
                <MessageSquare size={40} className="text-zinc-800 absolute top-8 right-8" />
                <p className="text-zinc-300 italic mb-8 relative z-10 text-lg leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-bold font-heading">{t.name}</div>
                    <div className="text-zinc-500 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-32 px-6 bg-zinc-950 border-t border-zinc-900 relative">
        <div className="max-w-5xl mx-auto">

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-6">
                Get in Touch
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 font-heading tracking-tight">Let’s work <br />together.</h2>
              <p className="text-zinc-400 text-lg mb-10 font-light leading-relaxed">
                I'm currently available for freelance work and full-time opportunities. Drop me a line and let's talk about your project.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-5 text-zinc-300 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-violet-400 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300 shadow-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">Email Me</div>
                    <div className="font-medium text-lg">{personalInfo.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-5 text-zinc-300 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">Call Me</div>
                    <div className="font-medium text-lg">{personalInfo.phone}</div>
                  </div>
                </div>
                <div className="flex items-center gap-5 text-zinc-300 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-fuchsia-400 group-hover:bg-fuchsia-500 group-hover:text-white transition-all duration-300 shadow-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">Location</div>
                    <div className="font-medium text-lg">{personalInfo.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-zinc-900/50 p-10 rounded-[2.5rem] border border-zinc-800/50 shadow-2xl backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>

              <h3 className="text-2xl font-bold text-white mb-8 font-heading">Send Message</h3>
              <div className="space-y-5 relative z-10">
                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-zinc-600"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-zinc-600"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none placeholder:text-zinc-600"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-zinc-950 font-bold py-4 rounded-xl hover:bg-zinc-200 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-white/5"
                >
                  {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
                </button>
              </div>
            </form>
          </div>

          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
            <p>&copy; {personalInfo.copyrightYear} {personalInfo.name}. All rights reserved.</p>
            <div className="flex gap-8">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://fiverr.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Fiverr</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-cyan-500 text-white p-3 rounded-full shadow-lg hover:bg-cyan-600 transition-all duration-300 z-50 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUp size={24} />
      </button>

    </div>
  );
};

export default Portfolio;