import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { fetchPortfolio } from '../services/api';
import { portfolioData as mockData } from '../mock';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import ContactForm from '../components/ContactForm';
import { 
  Code2, 
  Briefcase, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Download,
  GraduationCap,
  MapPin,
  ChevronRight,
  Terminal,
  Database,
  Layout,
  Server,
  Wrench,
  Award,
  Calendar,
  Loader2
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        const data = await fetchPortfolio();
        setPortfolioData(data);
      } catch (error) {
        console.error('Failed to fetch portfolio, using mock data:', error);
        setPortfolioData(mockData);
      } finally {
        setLoading(false);
      }
    };

    loadPortfolio();
  }, []);

  if (loading) {
    return (
      <div className=\"loading-container\">\n        <Loader2 className=\"loading-spinner\" />\n        <p>Loading portfolio...</p>\n      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className=\"error-container\">\n        <p>Failed to load portfolio data</p>\n      </div>
    );
  }

  return (
    <div className="portfolio-container">
      {/* Fixed Navigation */}
      <motion.nav 
        className="fixed-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="nav-content">
          <motion.div 
            className="nav-logo"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="logo-icon" />
            <span>PK</span>
          </motion.div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certifications</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="grid-overlay"></div>
          <div className="emerald-glow"></div>
        </div>
        
        <motion.div 
          className="hero-content"
          style={{ opacity, scale }}
        >
          <div className="hero-text">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="hero-greeting">Hello, I'm</div>
              <h1 className="hero-name">
                {portfolioData.personal.name.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  >
                    {word}{' '}
                  </motion.span>
                ))}
              </h1>
            </motion.div>
            
            <motion.h2 
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {portfolioData.personal.title}
            </motion.h2>
            
            <motion.div 
              className="hero-location"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <MapPin className="location-icon" />
              <span>{portfolioData.personal.location}</span>
            </motion.div>

            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Button 
                className="btn-primary"
                onClick={() => window.open(portfolioData.personal.resumeUrl, '_blank')}
              >
                <Download className="btn-icon" />
                Download Resume
              </Button>
              <Button 
                className="btn-secondary"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="btn-icon" />
                Get In Touch
              </Button>
            </motion.div>
          </div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            <div className="image-glow"></div>
            <img 
              src={portfolioData.personal.photo} 
              alt={portfolioData.personal.name}
              className="profile-photo"
            />
          </motion.div>
        </motion.div>

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronRight className="scroll-arrow" />
        </motion.div>
      </section>

      {/* About Section */}
      <Section id="about" title="About Me" icon={<Briefcase />}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="about-card">
            <p className="about-text">{portfolioData.about.intro}</p>
            <div className="highlights-grid">
              {portfolioData.about.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="highlight-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <ChevronRight className="highlight-icon" />
                  <span>{highlight}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Technical Skills" icon={<Terminal />}>
        <div className="skills-grid">
          <SkillCategory 
            title="Programming Languages" 
            skills={portfolioData.skills.programming}
            icon={<Code2 />}
            delay={0}
          />
          <SkillCategory 
            title="Core CS Fundamentals" 
            skills={portfolioData.skills.coreCS}
            icon={<Terminal />}
            delay={0.1}
          />
          <SkillCategory 
            title="Frontend Development" 
            skills={portfolioData.skills.frontend}
            icon={<Layout />}
            delay={0.2}
          />
          <SkillCategory 
            title="Backend Development" 
            skills={portfolioData.skills.backend}
            icon={<Server />}
            delay={0.3}
          />
          <SkillCategory 
            title="Databases" 
            skills={portfolioData.skills.databases}
            icon={<Database />}
            delay={0.4}
          />
          <SkillCategory 
            title="Tools & Technologies" 
            skills={portfolioData.skills.tools}
            icon={<Wrench />}
            delay={0.5}
          />
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="Featured Projects" icon={<Code2 />}>
        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Section>

      {/* Certifications Section */}
      <Section id="certifications" title="Certifications" icon={<Award />}>
        <div className="certifications-grid">
          {portfolioData.certifications.map((cert, index) => (
            <CertificationCard key={cert.id} certification={cert} index={index} />
          ))}
        </div>
      </Section>

      {/* Education Section */}
      <Section id="education" title="Education" icon={<GraduationCap />}>
        <div className="education-timeline">
          {portfolioData.education.map((edu, index) => (
            <EducationCard key={edu.id} education={edu} index={index} />
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" title="Get In Touch" icon={<Mail />}>
        <div className="contact-section-wrapper">
          <div className="contact-intro">
            <p className="contact-intro-text">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
              Feel free to reach out through the form below or connect with me on social media.
            </p>
          </div>
          
          <ContactForm />
          
          <div className="contact-divider">
            <span>OR</span>
          </div>
          
          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <ContactCard
              icon={<Mail />}
              title="Email"
              value={portfolioData.personal.email}
              link={`mailto:${portfolioData.personal.email}`}
              delay={0}
            />
            <ContactCard
              icon={<Github />}
              title="GitHub"
              value="@Pratik-kadnor"
              link={portfolioData.personal.github}
              delay={0.1}
            />
            <ContactCard
              icon={<Linkedin />}
              title="LinkedIn"
              value="Pratik Kadnor"
              link={portfolioData.personal.linkedin}
              delay={0.2}
            />
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <div className="footer-content">
          <div className="footer-text">
            <p>© 2024 {portfolioData.personal.name}. Built with React & Framer Motion.</p>
          </div>
          <div className="footer-social">
            <motion.a 
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <Github className="social-icon" />
            </motion.a>
            <motion.a 
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <Linkedin className="social-icon" />
            </motion.a>
            <motion.a 
              href={`mailto:${portfolioData.personal.email}`}
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <Mail className="social-icon" />
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Section Component
const Section = ({ id, title, icon, children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id={id} className="portfolio-section" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="section-icon">{icon}</div>
        <h2 className="section-title">{title}</h2>
        <div className="title-line"></div>
      </motion.div>
      {children}
    </section>
  );
};

// Skill Category Component
const SkillCategory = ({ title, skills, icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <Card className="skill-card">
        <div className="skill-card-header">
          <div className="skill-icon">{icon}</div>
          <h3 className="skill-title">{title}</h3>
        </div>
        <div className="skill-list">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-item"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: delay + index * 0.1 }}
            >
              <div className="skill-name">{skill.name}</div>
              <div className="skill-bar-container">
                <motion.div 
                  className="skill-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: delay + index * 0.1 + 0.3 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
};

// Project Card Component
const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ 
        y: -10, 
        rotateX: 5,
        transition: { duration: 0.3 }
      }}
    >
      <Card className="project-card">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        
        <p className="project-description">{project.description}</p>
        
        <div className="tech-stack">
          {project.techStack.map((tech, i) => (
            <Badge key={i} className="tech-badge">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="project-features">
          {project.features.map((feature, i) => (
            <div key={i} className="feature-item">
              <ChevronRight className="feature-icon" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="project-links">
          {project.liveUrl && (
            <Button 
              className="project-btn"
              onClick={() => window.open(project.liveUrl, '_blank')}
            >
              <ExternalLink className="btn-icon" />
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button 
              className="project-btn secondary"
              onClick={() => window.open(project.githubUrl, '_blank')}
            >
              <Github className="btn-icon" />
              View Code
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

// Contact Card Component
const ContactCard = ({ icon, title, value, link, delay }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { duration: 0.2 }
      }}
    >
      <Card className="contact-card">
        <div className="contact-icon">{icon}</div>
        <h3 className="contact-title">{title}</h3>
        <p className="contact-value">{value}</p>
      </Card>
    </motion.a>
  );
};

// Certification Card Component
const CertificationCard = ({ certification, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ 
        y: -8, 
        transition: { duration: 0.3 }
      }}
    >
      <Card className="certification-card">
        <div className="certification-icon-wrapper">
          <Award className="certification-icon" />
        </div>
        <h3 className="certification-title">{certification.title}</h3>
        <p className="certification-issuer">{certification.issuer}</p>
        <div className="key-skills-section">
          <h4 className="key-skills-title">Key Skills</h4>
          <div className="key-skills-grid">
            {certification.keySkills.map((skill, i) => (
              <Badge key={i} className="skill-badge-cert">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

// Education Card Component
const EducationCard = ({ education, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      <Card className="education-card-timeline">
        <div className="education-timeline-marker">
          <div className="timeline-dot"></div>
          {index < 2 && <div className="timeline-line"></div>}
        </div>
        <div className="education-content">
          <div className="education-header-timeline">
            <div className="education-main-info">
              <h3 className="education-degree-timeline">{education.degree}</h3>
              {education.specialization && (
                <p className="education-spec-timeline">{education.specialization}</p>
              )}
              <p className="education-institution-timeline">
                {education.institution}
                {education.board && ` | ${education.board}`}
              </p>
            </div>
            <div className="education-meta-timeline">
              <div className="score-badge">
                <span className="score-label">{education.scoreType}</span>
                <span className="score-value">{education.score}</span>
              </div>
              <div className="education-year">
                <Calendar className="year-icon" />
                <span>{education.duration}</span>
              </div>
            </div>
          </div>
          {education.coursework && (
            <div className="coursework-section-timeline">
              <h4 className="coursework-title-timeline">Relevant Coursework</h4>
              <div className="coursework-grid-timeline">
                {education.coursework.map((course, i) => (
                  <Badge key={i} className="course-badge-timeline">
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default Home;
