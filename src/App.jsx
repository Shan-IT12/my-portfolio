import { useEffect, useRef, useState } from 'react';
import './App.css';

// Import your images from the assets folder
import profile1 from './assets/profile1.jpg';
import profile2 from './assets/profile2.jpg';

const App = () => {
  const cursorRef = useRef(null);
  const bgTextRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // 1. Custom Cursor Logic
    const cursor = cursorRef.current;
    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', moveCursor);

    const interactiveElements = document.querySelectorAll('a, .project-card, .stat-card, .skill-tag');
    const addHover = () => cursor?.classList.add('hover');
    const removeHover = () => cursor?.classList.remove('hover');

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    // 2. Navbar Scroll Logic
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Background Parallax
      if (bgTextRef.current) {
        bgTextRef.current.style.transform = `translateY(${window.scrollY * 0.12}px)`;
      }

      // Active Section Highlight
      const sections = document.querySelectorAll('.section-wrap, #home');
      let current = '';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);

    // 3. Scroll Reveal Animations
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));

    // Initial load animation for home
    document.querySelectorAll('#home .reveal').forEach((el) => {
      setTimeout(() => el.classList.add('visible'), 80);
    });

    // 4. Number Counter Animation
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll('.num[data-target]').forEach((n) => {
            const target = parseInt(n.dataset.target, 10);
            let start = null;
            const step = (ts) => {
              if (!start) start = ts;
              const p = Math.min((ts - start) / 1200, 1);
              n.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target) + '+';
              if (p < 1) {
                requestAnimationFrame(step);
              } else {
                n.textContent = target + '+';
              }
            };
            requestAnimationFrame(step);
          });
          statObserver.unobserve(e.target);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('.about-stats').forEach((el) => statObserver.observe(el));

    // Cleanup listeners on unmount
    return () => {
      document.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>

      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="nav-logo">
          GN<span>.</span>
        </a>
        <ul className="nav-links">
          <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
          <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
          <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
          <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
        </ul>
        <a href="mailto:nasherestain@gmail.com" className="nav-cta">
          Hire Me
        </a>
      </nav>

      <section id="home">
        <div className="hero-bg-text" ref={bgTextRef}>GN</div>
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-tag reveal">Open to Opportunities</div>
            <h1 className="hero-name reveal reveal-delay-1">Geoffrey<br />Nash<br />Erestain</h1>
            <p className="hero-subtitle reveal reveal-delay-2">
              BSIT Student &amp; Aspiring Software Developer &mdash; building interactive, user-friendly digital experiences.
            </p>
            <div className="hero-actions reveal reveal-delay-3">
              <a href="#projects" className="btn-primary">View Work</a>
              <a href="#contact" className="btn-outline">Get in Touch</a>
            </div>
          </div>
          <div className="hero-photo-col reveal reveal-delay-2">
            <img 
              src={profile1} 
              alt="Geoffrey Nash Erestain" 
              className="hero-photo" 
              onError={(e) => { e.target.style.opacity = '0'; }} 
            />
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>Scroll</span>
        </div>
      </section>

      <div className="divider"></div>

      <div className="section-wrap" id="about">
        <div className="section-label reveal">Who I Am</div>
        <div className="about-grid">
          <div className="about-photo-wrap reveal reveal-delay-1">
            <img 
              src={profile2} 
              alt="Geoffrey Nash Erestain" 
              className="about-photo" 
              onError={(e) => { e.target.style.opacity = '0'; }} 
            />
          </div>
          <div className="about-text">
            <h2 className="section-title reveal">Passionate about<br />building things.</h2>
            <p className="reveal reveal-delay-1">
              Hi, I'm <strong>Geoffrey Nash Erestain</strong>, a BSIT student at STI College San Jose del Monte. I serve as the <strong>lead programmer</strong> for my capstone group, currently building LearnMatch &mdash; an AI-powered course recommendation system for Filipino SHS students.
            </p>
            <p className="reveal reveal-delay-2">
              I enjoy creating interactive and user-friendly websites and apps. My goal is to keep growing my skills and build a career as a <strong>software developer</strong>.
            </p>
            <div className="about-stats">
              <div className="stat-card reveal reveal-delay-1">
                <div className="num" data-target="7">0+</div>
                <div className="label">Projects Completed</div>
              </div>
              <div className="stat-card reveal reveal-delay-2">
                <div className="num" data-target="5">0+</div>
                <div className="label">Tech Skills</div>
              </div>
              <div className="stat-card reveal reveal-delay-3">
                <div className="num">BSIT</div>
                <div className="label">STI College SJDM</div>
              </div>
              <div className="stat-card reveal reveal-delay-4">
                <div className="num">PH</div>
                <div className="label">Based in Bulacan</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="section-wrap" id="skills">
        <div className="section-label reveal">What I Know</div>
        <h2 className="section-title reveal reveal-delay-1">Skills &amp; Tools</h2>
        <p className="section-desc reveal reveal-delay-2">Technologies and soft skills I've developed through coursework and personal projects.</p>
        <div className="skills-container">
          <div className="skill-group reveal reveal-delay-1">
            <h3>Technical Skills</h3>
            <div className="skill-tags">
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">HTML &amp; CSS</span>
              <span className="skill-tag">C#</span>
              <span className="skill-tag">Java</span>
              <span className="skill-tag">Git &amp; GitHub</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">Vite</span>
            </div>
          </div>
          <div className="skill-group reveal reveal-delay-2">
            <h3>Creative Tools</h3>
            <div className="skill-tags">
              <span className="skill-tag">Adobe Premiere Pro</span>
              <span className="skill-tag">Adobe Illustrator</span>
              <span className="skill-tag">Canva</span>
              <span className="skill-tag">Video Editing</span>
              <span className="skill-tag">Graphic Design</span>
            </div>
          </div>
          <div className="skill-group reveal reveal-delay-3">
            <h3>Soft Skills</h3>
            <div className="skill-tags">
              <span className="skill-tag">Problem Solving</span>
              <span className="skill-tag">Team Collaboration</span>
              <span className="skill-tag">Time Management</span>
              <span className="skill-tag">Critical Thinking</span>
              <span className="skill-tag">Adaptability</span>
              <span className="skill-tag">Logical Thinking</span>
            </div>
          </div>
          <div className="skill-group reveal reveal-delay-4">
            <h3>Currently Learning</h3>
            <div className="skill-tags">
              <span className="skill-tag">Android Dev</span>
              <span className="skill-tag">Cybersecurity</span>
              <span className="skill-tag">Python</span>
              <span className="skill-tag">AI / Prompt Engineering</span>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="section-wrap" id="projects">
        <div className="section-label reveal">What I've Built</div>
        <h2 className="section-title reveal reveal-delay-1">Projects</h2>
        <p className="section-desc reveal reveal-delay-2">A selection of things I've worked on &mdash; from capstone systems to creative web projects.</p>
        <div className="projects-grid">
          <div className="project-card featured reveal">
            <div>
              <div className="project-num">01 &mdash; Featured</div>
              <h3 className="project-title">LearnMatch</h3>
              <p className="project-desc">An AI-powered course recommendation system for Filipino SHS students. Uses MBTI, Skills, and Interest assessments with weighted scoring, powered by Claude AI as the recommendation engine.</p>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Vite</span>
                <span className="tech-badge">Claude API</span>
                <span className="tech-badge">Chart.js</span>
                <span className="ongoing-badge">Ongoing</span>
              </div>
            </div>
            <div className="project-arrow">&#8599;</div>
          </div>

          <div className="project-card reveal reveal-delay-1">
            <div className="project-num">02</div>
            <h3 className="project-title">Wedding Invitation Website</h3>
            <p className="project-desc">A multi-section single-page wedding site with an envelope opener animation, countdown timer, masonry photo gallery, entourage section, venue details, and RSVP embed.</p>
            <div className="project-tech">
              <span className="tech-badge">HTML</span>
              <span className="tech-badge">CSS</span>
              <span className="tech-badge">JavaScript</span>
            </div>
            <div className="project-arrow" style={{ marginTop: '20px' }}>&#8599;</div>
          </div>

          <div className="project-card reveal reveal-delay-2">
            <div className="project-num">03</div>
            <h3 className="project-title">Rock Paper Scissors</h3>
            <p className="project-desc">An interactive game with score tracking and animations. Built with vanilla web technologies.</p>
            <div className="project-tech">
              <span className="tech-badge">HTML</span>
              <span className="tech-badge">CSS</span>
              <span className="tech-badge">JavaScript</span>
            </div>
            <div className="project-arrow" style={{ marginTop: '20px' }}>&#8599;</div>
          </div>

          <div className="project-card reveal reveal-delay-3">
            <div className="project-num">04</div>
            <h3 className="project-title">Valentine's Interactive Site</h3>
            <p className="project-desc">A fun interactive webpage with playful animations and interactive elements.</p>
            <div className="project-tech">
              <span className="tech-badge">HTML</span>
              <span className="tech-badge">CSS</span>
              <span className="tech-badge">JavaScript</span>
            </div>
            <div className="project-arrow" style={{ marginTop: '20px' }}>&#8599;</div>
          </div>

          <div className="project-card reveal reveal-delay-4">
            <div className="project-num">05</div>
            <h3 className="project-title">PairsGame Android App</h3>
            <p className="project-desc">A memory card matching game for Android with animal-themed assets and nature background.</p>
            <div className="project-tech">
              <span className="tech-badge">Java</span>
              <span className="tech-badge">Android Studio</span>
            </div>
            <div className="project-arrow" style={{ marginTop: '20px' }}>&#8599;</div>
          </div>

          <div className="project-card reveal reveal-delay-5">
            <div className="project-num">06</div>
            <h3 className="project-title">Video &amp; Graphic Design</h3>
            <p className="project-desc">TikTok edits, school videos, posters, and social media graphics for personal and academic use.</p>
            <div className="project-tech">
              <span className="tech-badge">Premiere Pro</span>
              <span className="tech-badge">Illustrator</span>
              <span className="tech-badge">Canva</span>
            </div>
            <div className="project-arrow" style={{ marginTop: '20px' }}>&#8599;</div>
          </div>
        </div>
      </div>

      <div className="section-wrap" id="contact" style={{ paddingTop: 0 }}>
        <div className="contact-box">
          <div className="contact-inner">
            <div>
              <div className="section-label reveal">Let's Connect</div>
              <h2 className="section-title reveal reveal-delay-1">Got an idea?<br />Let's talk.</h2>
              <p className="section-desc reveal reveal-delay-2" style={{ marginBottom: 0 }}>
                I'm open to collaborations, internships, and opportunities. Don't hesitate to reach out.
              </p>
            </div>
            <ul className="contact-links">
              <li className="reveal reveal-delay-1">
                <a href="mailto:nasherestain@gmail.com">
                  <div className="contact-icon">@</div>
                  <div className="contact-link-info">
                    <span>Email</span>
                    <span>nasherestain@gmail.com</span>
                  </div>
                </a>
              </li>
              <li className="reveal reveal-delay-2">
                <a href="https://www.linkedin.com/in/geoffrey-nash-erestain-046b7231b/" target="_blank" rel="noopener noreferrer">
                  <div className="contact-icon">in</div>
                  <div className="contact-link-info">
                    <span>LinkedIn</span>
                    <span>Geoffrey Nash Erestain</span>
                  </div>
                </a>
              </li>
              <li className="reveal reveal-delay-3">
                <a href="https://github.com/Shan-IT12" target="_blank" rel="noopener noreferrer">
                  <div className="contact-icon">gh</div>
                  <div className="contact-link-info">
                    <span>GitHub</span>
                    <span>Shan-IT12</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <footer>
        <p>2026 Geoffrey Nash Erestain &nbsp;&middot;&nbsp; All Rights Reserved</p>
      </footer>
    </>
  );
};

export default App;