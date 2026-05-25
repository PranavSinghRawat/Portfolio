"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Dynamic import to prevent SSR (Server-Side Rendering) failures in Next.js
    const initApp = async () => {
      try {
        const { initCustomCursor } = await import("../cursor");
        const { initScroller } = await import("../scroller");
        const { initMagneticButtons } = await import("../magnetic");
        const { initHoverAnticipation } = await import("../hover-anticipation");
        const { initThreeScene } = await import("../three-scene");
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");

        // Register ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // 1. Initialize interaction physics
        initCustomCursor();
        initScroller();
        initMagneticButtons();
        initHoverAnticipation();

        // 2. Initialize Three.js 3D backdrop
        const threeScene = initThreeScene();

        // 3. Page Load Hero Entrances
        const heroTl = gsap.timeline();
        heroTl.from('.hero-brand', {
          opacity: 0,
          y: 30,
          duration: 1.2,
          ease: 'power4.out',
          delay: 0.2
        })
        .from('.hero-title', {
          opacity: 0,
          y: 40,
          duration: 1.4,
          ease: 'power4.out',
        }, '-=0.9')
        .from('.hero-meta-item', {
          opacity: 0,
          y: 20,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power4.out',
        }, '-=1.0')
        .from('.hero-scroll-indicator', {
          opacity: 0,
          y: 15,
          duration: 1.0,
          ease: 'power4.out',
        }, '-=0.8');

        // 4. Coordinates scroll-pinning and 3D camera timeline
        if (threeScene) {
          const { animState, nodePositions } = threeScene;

          // Set slides initial states
          gsap.set('.tech-slide', { opacity: 0, y: 50, visibility: 'hidden' });

          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: '#tech-portfolio',
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true
            }
          });

          // Step 1: Core Stack Slide
          scrollTl.to('#slide-core', {
            opacity: 1,
            y: 0,
            visibility: 'visible',
            duration: 1.5,
            ease: 'power4.out'
          });

          // Step 2: Next.js Slide
          scrollTl.to('#slide-core', {
            opacity: 0,
            y: -50,
            visibility: 'hidden',
            duration: 1.5,
            ease: 'power4.in'
          })
          .to(animState, {
            cameraX: 1.5,
            cameraY: 2.2,
            cameraZ: 1.0,
            lookAtX: nodePositions.next.x,
            lookAtY: nodePositions.next.y,
            lookAtZ: nodePositions.next.z,
            autoRotateSpeed: 0,
            duration: 3.5,
            ease: 'power3.inOut'
          }, '-=1.0')
          .to('#slide-nextjs', {
            opacity: 1,
            y: 0,
            visibility: 'visible',
            duration: 2.0,
            ease: 'power4.out'
          }, '-=1.2');

          // Step 3: React Slide
          scrollTl.to('#slide-nextjs', {
            opacity: 0,
            y: -50,
            visibility: 'hidden',
            duration: 1.5,
            ease: 'power4.in'
          })
          .to(animState, {
            cameraX: -7.0,
            cameraY: -0.8,
            cameraZ: -0.5,
            lookAtX: nodePositions.python.x,
            lookAtY: nodePositions.python.y,
            lookAtZ: nodePositions.python.z,
            duration: 3.5,
            ease: 'power3.inOut'
          }, '-=1.0')
          .to('#slide-python', {
            opacity: 1,
            y: 0,
            visibility: 'visible',
            duration: 2.0,
            ease: 'power4.out'
          }, '-=1.2');

          // Step 4: Flutter Slide
          scrollTl.to('#slide-python', {
            opacity: 0,
            y: -50,
            visibility: 'hidden',
            duration: 1.5,
            ease: 'power4.in'
          })
          .to(animState, {
            cameraX: 0.0,
            cameraY: -2.8,
            cameraZ: 1.5,
            lookAtX: nodePositions.three.x,
            lookAtY: nodePositions.three.y,
            lookAtZ: nodePositions.three.z,
            duration: 3.5,
            ease: 'power3.inOut'
          }, '-=1.0')
          .to('#slide-three', {
            opacity: 1,
            y: 0,
            visibility: 'visible',
            duration: 2.0,
            ease: 'power4.out'
          }, '-=1.2');

          // Step 5: Reset Zoom at scroll end
          scrollTl.to('#slide-three', {
            opacity: 0,
            y: -50,
            visibility: 'hidden',
            duration: 1.5,
            ease: 'power4.in'
          })
          .to(animState, {
            cameraX: 0,
            cameraY: 0,
            cameraZ: 7,
            lookAtX: 0,
            lookAtY: 0,
            lookAtZ: 0,
            autoRotateSpeed: 0.005,
            duration: 3.0,
            ease: 'power3.inOut'
          }, '-=1.0');
        }

        // 5. Skills Grid Columns Entrance
        gsap.from('.skills-column', {
          scrollTrigger: {
            trigger: '.skills-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
          },
          opacity: 0,
          x: -35,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power4.out'
        });

        // 6. Experience Cards Entrance
        gsap.from('.exp-card', {
          scrollTrigger: {
            trigger: '.experience-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
          },
          opacity: 0,
          y: 40,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power4.out'
        });

        // 7. Contact Section Staggered Entrance
        gsap.from('.contact-title', {
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 0,
          y: 35,
          duration: 1.2,
          ease: 'power4.out'
        });

        gsap.from('.contact-text', {
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 0,
          y: 20,
          duration: 1.2,
          ease: 'power4.out',
          delay: 0.2
        });

        gsap.from('.contact-cta', {
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
          },
          scale: 0.75,
          opacity: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.45)',
          delay: 0.4
        });

      } catch (err) {
        console.error("Initialization error:", err);
      }
    };

    initApp();

    // Cleanup scrolltriggers on unmount
    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, []);

  return (
    <>
      {/* Custom Dual-Stage Cursor */}
      <div className="custom-cursor-dot" id="cursor-dot"></div>
      <div className="custom-cursor-ring" id="cursor-ring"></div>

      {/* Ambient Glowing background lights */}
      <div className="ambient-orb orb-1"></div>
      <div className="ambient-orb orb-2"></div>

      {/* Background Overlay Grid */}
      <div className="background-grid"></div>

      {/* 3D Techstack Canvas Container */}
      <div id="canvas-container"></div>

      {/* Smooth Scrolling Wrapper (Lenis Container) */}
      <main id="scroll-wrapper">
        
        {/* Header / Nav */}
        <header className="header">
          <div className="header-logo select-none">
            <a href="#hero" className="magnetic-target">P.S.R.</a>
          </div>
          <nav className="nav">
            <a href="#tech-portfolio" className="nav-link magnetic-target">Projects</a>
            <a href="#skills-matrix" className="nav-link magnetic-target">Skills</a>
            <a href="#experience" className="nav-link magnetic-target">About</a>
            <a href="#contact" className="nav-link magnetic-target">Contact</a>
          </nav>
        </header>

        {/* Hero Section */}
        <section id="hero" className="hero-section">
          <div className="container hero-grid-layout">
            
            <div className="hero-left-col">
              <span className="hero-brand">PRANAV SINGH RAWAT</span>
              <h1 className="hero-title">
                CRAFTING SECURE <br/>
                <span className="accent-serif">local-first intelligence</span> <br/>
                &amp; <span className="accent-serif">client cryptography</span>
              </h1>
            </div>

            <div className="hero-right-col">
              <div className="hero-meta-item">
                <span className="meta-label">FOCUS AREA</span>
                <span className="meta-value">Browser-Native AI, WebGPU Compilation, Client Encryption</span>
              </div>
              <div className="hero-meta-item">
                <span className="meta-label">CREDENTIALS</span>
                <span className="meta-value">B.Tech IT Candidate / CGPA 9.1</span>
              </div>
              <div className="hero-meta-item">
                <span className="meta-label">LOCATION</span>
                <span className="meta-value">Pune, Maharashtra, India</span>
              </div>
              <div className="hero-actions">
                <a href="#tech-portfolio" className="hero-btn-primary magnetic-target">Explore Systems ↓</a>
                <a href="/REsume (1).pdf" download="Pranav_Singh_Rawat_Resume.pdf" className="hero-btn-secondary magnetic-target">CV</a>
              </div>
            </div>

          </div>
          <div className="hero-scroll-indicator">
            <span className="magnetic-target scroll-arrow">↓ Scroll to compile</span>
          </div>
        </section>

        {/* Tech Stack & Portfolio Slides Section */}
        <section id="tech-portfolio" className="tech-portfolio-section">
          
          {/* Slide 1: Core Stack Intro */}
          <div className="tech-slide" id="slide-core">
            <div className="slide-content project-glass-card">
              <span className="slide-num">01 // CONTEXT</span>
              <h2 className="slide-title">The Client-First <br/><span className="accent-serif">Architecture</span></h2>
              <p className="slide-desc">
                Pioneering client-side computational loops. Synthesizing WebGPU execution, cryptographic handshakes, and offline synchronization structures. Scroll down to inspect the systems.
              </p>
            </div>
          </div>

          {/* Slide 2: Sovereign-Intelligence Agent Network */}
          <div className="tech-slide" id="slide-nextjs">
            <div className="slide-content project-glass-card anticipate-card">
              <div className="card-glow"></div>
              
              {/* Project Metrics Header */}
              <div className="project-metrics-bar">
                <div className="metric-item">
                  <span className="metric-lbl">UI PERFORMANCE</span>
                  <span className="metric-val">60 FPS</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">MODEL</span>
                  <span className="metric-val">LLAMA-3.2-1B</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">SYNC CHANNELS</span>
                  <span className="metric-val">WEBRTC</span>
                </div>
              </div>

              <div className="project-card-header">
                <div>
                  <span className="slide-num">02 // CLIENT-SIDE INTELLIGENCE</span>
                  <h3 className="project-card-title">Sovereign-Intelligence Agent Network</h3>
                </div>
                <a href="https://github.com/PranavSinghRawat" target="_blank" className="project-github-link magnetic-target">
                  <span>GitHub ↗</span>
                </a>
              </div>
              
              <ul className="project-bullets">
                <li>Built a browser-native AI chat assistant running Llama-3.2-1B locally via WebGPU, offloading heavy token generation to a background Web Worker to maintain a smooth 60 FPS UI.</li>
                <li>Developed the CAMP privacy firewall, a local middleware module that redacts names, email addresses, and phone numbers before context tokenization.</li>
                <li>Implemented direct database synchronization between browsers using WebRTC data channels, securing the discovery phase with signed Ed25519 keys stored securely in IndexedDB.</li>
              </ul>
              
              <div className="project-tags">
                <span className="tag">Next.js 16</span>
                <span className="tag">React 19</span>
                <span className="tag">WebGPU</span>
                <span className="tag">WebRTC</span>
                <span className="tag">WebCrypto</span>
                <span className="tag">IndexedDB</span>
              </div>
            </div>
          </div>

          {/* Slide 3: Smart Learning Planner --> */}
          <div className="tech-slide" id="slide-python">
            <div className="slide-content project-glass-card anticipate-card">
              <div className="card-glow"></div>

              {/* Project Metrics Header */}
              <div className="project-metrics-bar">
                <div className="metric-item">
                  <span className="metric-lbl">SCHEDULER</span>
                  <span className="metric-val">MLP MODEL</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">API ENGINE</span>
                  <span className="metric-val">GROQ LLAMA-3.3</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">EDITOR</span>
                  <span className="metric-val">MONACO</span>
                </div>
              </div>

              <div className="project-card-header">
                <div>
                  <span className="slide-num">03 // PATTERN RECOGNITION</span>
                  <h3 className="project-card-title">Smart Learning Planner</h3>
                </div>
                <a href="https://github.com/PranavSinghRawat" target="_blank" className="project-github-link magnetic-target">
                  <span>GitHub ↗</span>
                </a>
              </div>

              <ul className="project-bullets">
                <li>Built an AI study planner using a Multi-Layer Perceptron (MLP) model in scikit-learn to prioritize topics based on exam deadlines and user-reported difficulty.</li>
                <li>Integrated Groq&apos;s SDK with Llama 3.3 to build an academic chat assistant that answers student questions and provides real-time feedback.</li>
                <li>Developed a browser-based code compiler window using Monaco Editor, tracking student metrics with Recharts and Framer Motion.</li>
              </ul>

              <div className="project-tags">
                <span className="tag">React.js</span>
                <span className="tag">Node.js</span>
                <span className="tag">Express</span>
                <span className="tag">MongoDB</span>
                <span className="tag">Flask</span>
                <span className="tag">Scikit-Learn</span>
              </div>
            </div>
          </div>

          {/* Slide 4: AI Job Search Application --> */}
          <div className="tech-slide" id="slide-three">
            <div className="slide-content project-glass-card anticipate-card">
              <div className="card-glow"></div>

              {/* Project Metrics Header */}
              <div className="project-metrics-bar">
                <div className="metric-item">
                  <span className="metric-lbl">MOBILE CLIENT</span>
                  <span className="metric-val">FLUTTER / DART</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">PARSER MODEL</span>
                  <span className="metric-val">SCIKIT-LEARN</span>
                </div>
                <div className="metric-item">
                  <span className="metric-lbl">SCRAPER</span>
                  <span className="metric-val">BEAUTIFULSOUP4</span>
                </div>
              </div>

              <div className="project-card-header">
                <div>
                  <span className="slide-num">04 // AUTOMATION PIPELINES</span>
                  <h3 className="project-card-title">AI-Powered Job Search App</h3>
                </div>
                <a href="https://github.com/PranavSinghRawat" target="_blank" className="project-github-link magnetic-target">
                  <span>GitHub ↗</span>
                </a>
              </div>

              <ul className="project-bullets">
                <li>Developed a cross-platform mobile job-search app in Flutter that queries a Python Flask REST API to scrape live listings from job boards using BeautifulSoup4.</li>
                <li>Wrote a resume parser using PyPDF2 and python-docx that uses a scikit-learn model to rank job postings by skill relevance.</li>
                <li>Configured Flask-CORS for secure cross-origin API calls and stored user settings using Flutter&apos;s shared_preferences.</li>
              </ul>

              <div className="project-tags">
                <span className="tag">Flutter / Dart</span>
                <span className="tag">Python</span>
                <span className="tag">Flask</span>
                <span className="tag">BeautifulSoup4</span>
                <span className="tag">Scikit-Learn</span>
              </div>
            </div>
          </div>

        </section>

        {/* Technical Skills Matrix Section */}
        <section id="skills-matrix" className="skills-section">
          <div className="container">
            <div className="section-header">
              <span className="section-num">02 // COMPETENCIES</span>
              <h2 className="section-title">Technical <br/><span className="accent-serif">Skills Matrix</span></h2>
            </div>

            <div className="skills-grid">
              
              <div className="skills-column">
                <h3 className="skills-col-title">Languages</h3>
                <ul className="skills-list">
                  <li>Java</li>
                  <li>JavaScript (ES6+)</li>
                  <li>Dart</li>
                  <li>Python</li>
                  <li>C++</li>
                  <li>SQL</li>
                </ul>
              </div>

              <div className="skills-column">
                <h3 className="skills-col-title">Frontend</h3>
                <ul className="skills-list">
                  <li>React.js (19)</li>
                  <li>Next.js (16)</li>
                  <li>Flutter</li>
                  <li>Tailwind CSS 4</li>
                  <li>HTML5 / CSS3</li>
                </ul>
              </div>

              <div className="skills-column">
                <h3 className="skills-col-title">Backend &amp; AI</h3>
                <ul className="skills-list">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Flask (Python)</li>
                  <li>Groq AI</li>
                  <li>Scikit-Learn</li>
                </ul>
              </div>

              <div className="skills-column">
                <h3 className="skills-col-title">Databases</h3>
                <ul className="skills-list">
                  <li>MongoDB</li>
                  <li>SQLite (OPFS)</li>
                  <li>IndexedDB</li>
                  <li>Firebase</li>
                  <li>MySQL</li>
                </ul>
              </div>

              <div className="skills-column">
                <h3 className="skills-col-title">Concepts</h3>
                <ul className="skills-list">
                  <li>WebGPU</li>
                  <li>WebRTC</li>
                  <li>WebCrypto</li>
                  <li>Web Workers</li>
                  <li>OOP / Git</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section id="experience" className="experience-section">
          <div className="container">
            <div className="section-header">
              <span className="section-num">03 // PROFILE</span>
              <h2 className="section-title">Academic &amp; <br/><span className="accent-serif">Credentials</span></h2>
            </div>
            
            {/* Grid of Experience Cards (with Proximity Hover Anticipation) --> */}
            <div className="experience-grid">
              
              <div className="exp-card anticipate-card" id="exp-card-1">
                <div className="card-glow"></div>
                <div className="exp-meta">
                  <span className="exp-company">EDUCATION</span>
                  <span className="exp-period">2023 — 2027</span>
                </div>
                <h3 className="exp-role">B.Tech in Information Technology</h3>
                <p className="exp-desc">
                  Bharati Vidyapeeth College of Engineering, Pune. GPA: 9.1 / 10.0. Focus on algorithms, cryptography, software engineering systems, and database relations.
                </p>
              </div>

              <div className="exp-card anticipate-card" id="exp-card-2">
                <div className="card-glow"></div>
                <div className="exp-meta">
                  <span className="exp-company">LEADERSHIP</span>
                  <span className="exp-period">2023 — 2025</span>
                </div>
                <h3 className="exp-role">Student Council Event Manager</h3>
                <p className="exp-desc">
                  Organized 10+ campus technical and cultural events. Coordinated volunteer groups, managed schedule timelines and operations for audiences exceeding 200+ student attendees.
                </p>
              </div>

              <div className="exp-card anticipate-card" id="exp-card-3">
                <div className="card-glow"></div>
                <div className="exp-meta">
                  <span className="exp-company">CERTIFICATIONS</span>
                  <span className="exp-period">2024</span>
                </div>
                <h3 className="exp-role">NPTEL Certified Engineer</h3>
                <p className="exp-desc">
                  Earned official government certifications in Database Management Systems and Ethical Hacking, analyzing software vulnerabilities and secure SQL designs.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="container contact-container">
            <h2 className="contact-title">
              LET&apos;S BUILD <br/>
              <span className="accent-serif">something secure</span>
            </h2>
            <p className="contact-text">
              Currently seeking software engineering and developer internships. Let&apos;s talk about secure full-stack web and mobile apps.
            </p>
            <div className="contact-links-grid">
              <a href="mailto:pranavrawat0514@gmail.com" className="contact-link-item magnetic-target">Email</a>
              <a href="https://linkedin.com/in/pranav-singh-rawat" target="_blank" className="contact-link-item magnetic-target">LinkedIn</a>
              <a href="https://github.com/PranavSinghRawat" target="_blank" className="contact-link-item magnetic-target">GitHub</a>
            </div>
            <div className="contact-actions" style={{ marginTop: "4rem" }}>
              <a href="/REsume (1).pdf" download="Pranav_Singh_Rawat_Resume.pdf" className="magnetic-target contact-cta">
                <span className="cta-inner">Download CV</span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container footer-container">
            <span>© 2026 PRANAV SINGH RAWAT. ALL RIGHTS RESERVED.</span>
            <span>BACK TO TOP ↑</span>
          </div>
        </footer>

      </main>
    </>
  );
}
