import React, { useState, useEffect, useRef } from 'react';
import { Mail, Github, Linkedin, ExternalLink, Menu, X } from 'lucide-react';
import './App.css';

const AnimatedSection = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};

const AnimatedCard = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="transition-all duration-700"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
        transitionDelay: `${delay * 100}ms`
      }}
    >
      {children}
    </div>
  );
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const colors = {
    softBlush: '#FFDBDA',
    oldRose: '#DB7F8E',
    paleSlate: '#D5C5C8',
    coolSteel: '#9DA3A4',
    taupeGrey: '#604D53'
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setScrollProgress((scrolled / scrollHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Saffir Transit Network',
      description: 'Advanced transportation platform with real-time trip planning, driver dashboards, and admin management. Features animated UI with stop management and schedules.',
      tech: ['PHP', 'MySQL', 'CSS3', 'JavaScript'],
      link: 'https://github.com/eifou/saffir',
      icon: '🚌'
    },
    {
      id: 2,
      title: 'Maintenance Management Module',
      description: 'Customised maintenance management features using Odoo framework. Streamlined workflows with optimised database structures.',
      tech: ['Python', 'XML', 'Odoo'],
      link: 'https://github.com/sofia177/maintenance-odoo',
      icon: '⚙️'
    },
    {
      id: 3,
      title: 'Task Management Web App',
      description: 'Full CRUD web application with Node.js backend and MySQL database. User-friendly interfaces with robust database operations.',
      tech: ['Node.js', 'MySQL', 'JavaScript'],
      link: 'https://github.com/sofia177',
      icon: '✓'
    },
    {
      id: 4,
      title: 'Unishare Platform',
      description: 'Scalable web application for university community sharing and collaboration. Built with React for responsive user experience.',
      tech: ['React', 'JavaScript', 'Node.js'],
      link: 'https://github.com/sofia177/unishare',
      icon: '🤝'
    },
    {
      id: 5,
      title: 'Neon Futur Fashion',
      description: 'Modern fashion e-commerce platform with sleek design and interactive features. Smooth animations and responsive layouts.',
      tech: ['React', 'JavaScript', 'CSS3'],
      link: 'https://github.com/sofia177/neon-futur-fashion',
      icon: '✨'
    },
    {
      id: 6,
      title: 'Algorithm Challenges',
      description: 'Collection of solved algorithmic problems and coding challenges. Demonstrates problem-solving skills and code optimisation.',
      tech: ['Python', 'Algorithms', 'Data Structures'],
      link: 'https://github.com/sofia177/algorithme_chalenges',
      icon: '🧩'
    }
  ];

  const skills = [
    { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
    { category: 'Backend', items: ['Node.js', 'PHP', 'Python'] },
    { category: 'Database', items: ['MySQL', 'Odoo'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'] }
  ];

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(135deg, ${colors.softBlush} 0%, #f9eff0 100%)` }}>
      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress"
        style={{ width: `${scrollProgress}%`, background: `linear-gradient(90deg, ${colors.oldRose} 0%, ${colors.paleSlate} 100%)` }}
      />

      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 backdrop-blur-sm border-b" style={{
        background: `rgba(255, 219, 218, 0.8)`,
        borderColor: colors.paleSlate
      }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold flex items-center gap-2 floating" style={{ color: colors.taupeGrey }}>
            <span>❀</span> Sofia
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['Home', 'Projects', 'Skills', 'Activities', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link transition-colors hover:opacity-70"
                style={{ color: colors.taupeGrey }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden icon-bounce" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t" style={{ background: `rgba(255, 219, 218, 0.95)`, borderColor: colors.paleSlate }}>
            {['Home', 'Projects', 'Skills', 'Activities', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-6 py-3 border-t transition-all hover:bg-white/30"
                style={{ borderColor: colors.paleSlate, color: colors.taupeGrey }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center">
          <div className="text-6xl mb-6 floating-delayed">❀ ✿</div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 hero-title" style={{ color: colors.taupeGrey }}>
            Sofia Lalagui Malek
          </h1>
          <p className="text-2xl mb-4 hero-subtitle" style={{ color: colors.oldRose }}>
            Computer Science Student & Full Stack Developer
          </p>
          <p className="text-lg max-w-2xl mx-auto mb-10 hero-description" style={{ color: colors.coolSteel }}>
            Passionate about building scalable web applications, crafting elegant code, and fostering innovation through technology. Based in Annaba, Algeria.
          </p>
          
          <div className="flex justify-center gap-6 mb-12 hero-buttons flex-wrap">
            <a
              href="mailto:sofialalagui6@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg btn-glow text-white"
              style={{ background: colors.oldRose }}
            >
              <Mail size={20} /> Get in Touch
            </a>
            <a
              href="https://github.com/sofia177"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg border-2 btn-glow"
              style={{ borderColor: colors.oldRose, color: colors.taupeGrey }}
            >
              <Github size={20} /> GitHub
            </a>
          </div>

          {/* Location & Languages */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto hero-meta">
            <div className="p-4 rounded-lg transition-all hover:shadow-md hover:scale-105" style={{ background: colors.softBlush }}>
              <p className="font-semibold" style={{ color: colors.taupeGrey }}>📍 Location</p>
              <p style={{ color: colors.coolSteel }}>Annaba, Algeria</p>
            </div>
            <div className="p-4 rounded-lg transition-all hover:shadow-md hover:scale-105" style={{ background: colors.softBlush }}>
              <p className="font-semibold" style={{ color: colors.taupeGrey }}>🌐 Languages</p>
              <p style={{ color: colors.coolSteel }}>Arabic, French, English</p>
            </div>
            <div className="p-4 rounded-lg transition-all hover:shadow-md hover:scale-105" style={{ background: colors.softBlush }}>
              <p className="font-semibold" style={{ color: colors.taupeGrey }}>🎓 Education</p>
              <p style={{ color: colors.coolSteel }}>CS Student 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl font-bold text-center mb-4" style={{ color: colors.taupeGrey }}>Projects</h2>
          <p className="text-center mb-16" style={{ color: colors.coolSteel }}>Featured work and open source contributions</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <AnimatedCard key={project.id} delay={index}>
              <div
                className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border project-card"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.7)',
                  borderColor: colors.paleSlate
                }}
              >
                <div className="h-20 flex items-center justify-center text-5xl icon-bounce" style={{ background: colors.softBlush }}>
                  {project.icon}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: colors.taupeGrey }}>
                    {project.title}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: colors.coolSteel }}>
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-2 uppercase" style={{ color: colors.oldRose }}>Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-xs font-medium transition-all hover:scale-110"
                          style={{ background: colors.softBlush, color: colors.taupeGrey }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold transition-colors hover:opacity-70 icon-bounce"
                    style={{ color: colors.oldRose }}
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl font-bold text-center mb-4" style={{ color: colors.taupeGrey }}>Skills & Expertise</h2>
          <p className="text-center mb-16" style={{ color: colors.coolSteel }}>Tools and technologies I work with</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, idx) => (
            <AnimatedCard key={idx} delay={idx}>
              <div
                className="p-6 rounded-xl shadow-sm hover:shadow-md transition-all hover:scale-105 border"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.6)',
                  borderColor: colors.paleSlate
                }}
              >
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: colors.taupeGrey }}>
                  <span>✦</span> {skillGroup.category}
                </h3>
                <ul className="space-y-3">
                  {skillGroup.items.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2 skill-item">
                      <span style={{ color: colors.oldRose }}>•</span>
                      <span style={{ color: colors.coolSteel }}>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Soft Skills */}
        <AnimatedSection className="mt-12">
          <div className="p-8 rounded-xl shadow-md border" style={{ 
            background: 'rgba(255, 255, 255, 0.7)',
            borderColor: colors.paleSlate
          }}>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: colors.taupeGrey }}>
              <span>♡</span> Soft Skills
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {['Teamwork & Collaboration', 'Leadership', 'Communication', 'Problem Solving', 'Event Organisation'].map((skill, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg text-center font-semibold transition-all hover:shadow-md hover:scale-105"
                  style={{ background: colors.softBlush, color: colors.taupeGrey }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl font-bold text-center mb-4" style={{ color: colors.taupeGrey }}>Leadership & Activities</h2>
          <p className="text-center mb-16" style={{ color: colors.coolSteel }}>Events and initiatives I've organised and facilitated</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: 'Hackathon Organiser', description: 'Coordinated university hackathons, managed communications and event logistics for tech-focused competitions', icon: '🚀' },
            { title: 'Innovation Day Facilitator', description: 'Hosted student events promoting technological creativity and innovation with presentations and audience engagement', icon: '💡' }
          ].map((activity, idx) => (
            <AnimatedCard key={idx} delay={idx}>
              <div
                className="p-8 rounded-xl shadow-sm hover:shadow-md transition-all hover:scale-105 border"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.6)',
                  borderColor: colors.paleSlate
                }}
              >
                <div className="text-4xl mb-4 icon-bounce">
                  {activity.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: colors.taupeGrey }}>
                  {activity.title}
                </h3>
                <p style={{ color: colors.coolSteel }}>
                  {activity.description}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6" style={{ color: colors.taupeGrey }}>Let's Work Together</h2>
            <p className="text-lg mb-10" style={{ color: colors.coolSteel }}>
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>

            <div className="flex justify-center gap-6 flex-wrap">
              <a
                href="mailto:sofialalagui6@gmail.com"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg btn-glow text-white"
                style={{ background: colors.oldRose }}
              >
                <Mail size={20} /> Email
              </a>
              <a
                href="https://github.com/sofia177"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg border-2 btn-glow"
                style={{ borderColor: colors.oldRose, color: colors.taupeGrey }}
              >
                <Github size={20} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/lalagui-sofia-8b5744323/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg border-2 btn-glow"
                style={{ borderColor: colors.oldRose, color: colors.taupeGrey }}
              >
                <Linkedin size={20} /> LinkedIn
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 sm:px-6 lg:px-8 text-center" style={{ borderColor: colors.paleSlate }}>
        <p style={{ color: colors.coolSteel }}>
          Designed & built with <span style={{ color: colors.oldRose }}>♡</span> by Sofia Lalagui | © 2026
        </p>
        <div className="mt-4 text-2xl floating-delayed">❀ ✿ ❀</div>
      </footer>
    </div>
  );
}
