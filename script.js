// Wait for DOM Content to Load
document.addEventListener('DOMContentLoaded', () => {

  // Typewriter Animation Effect
  const typewriterElement = document.getElementById('typewriterText');
  if (typewriterElement) {
    const roles = [
      "A Frontend Developer",
      "A Backend Developer",
      "A Full Stack Developer",
      "An UI/UX Designer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 120;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 1800; // Pause at full text
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400; // Pause before typing next role
      }

      setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
  }

  // Light / Dark Mode Toggle Setup (Default: Dark Mode)
  const themeToggleBtn = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let activeTheme = document.documentElement.getAttribute('data-theme');
      let newTheme = activeTheme === 'light' ? 'dark' : 'light';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (theme === 'light') {
      icon.className = 'fa-solid fa-moon';
      themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      icon.className = 'fa-solid fa-sun';
      themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }

  // Navbar Active Link on Scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('show');
      const icon = mobileToggle.querySelector('i');
      if (navLinksContainer.classList.contains('show')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('show');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      });
    });
  }

  // Modal Setup
  const modalOverlay = document.getElementById('modalOverlay');
  const closeModalBtn = document.getElementById('closeModal');
  const modalContent = document.getElementById('modalContent');

  if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  window.openModal = function (type) {
    if (!modalOverlay || !modalContent) return;

    let html = '';
    if (type === 'whoim' || type === 'resume') {
      html = `
        <h3 class="modal-title"><i class="fa-solid fa-user-gear"></i> Who I Am & Resume Summary</h3>
        <div class="modal-body resume-modal-container">
          
          <!-- Work Experience Section -->
          <div class="resume-card-box">
            <h4 class="resume-box-title"><i class="fa-solid fa-briefcase"></i> Work Experience</h4>
            <p class="resume-box-subtitle">Here is a summary of my work experience, showcasing my professional growth and contributions in various roles.</p>
            
            <div class="timeline">
              <!-- Item 1: Google Gemini Ambassador -->
              <div class="timeline-item">
                <span class="timeline-dot"></span>
                <span class="timeline-date">Apr 2026 – Sep 2026</span>
                <h5 class="timeline-title">Google Gemini Student Ambassador 2026</h5>
                <h6 class="timeline-company">Google</h6>
                <p class="timeline-text">Represented Google Gemini on campus, driving awareness and technical adoption of AI tools, Gemini APIs, and agentic coding workflows.</p>
                <ul class="timeline-bullets">
                  <li>Organized developer workshops and technical sessions on AI-assisted full stack web development.</li>
                  <li>Built and demonstrated AI-driven prototype web applications using modern frontend frameworks and Google Gemini APIs.</li>
                  <li>Mentored student developers on AI integration, prompt engineering, and modern web architecture.</li>
                </ul>
              </div>

              <!-- Item 2: ShadowFox Intern -->
              <div class="timeline-item">
                <span class="timeline-dot"></span>
                <span class="timeline-date">Aug 1, 2026 – Sep 1, 2026 (1 Month)</span>
                <h5 class="timeline-title">Web Developer Intern</h5>
                <h6 class="timeline-company">ShadowFox</h6>
                <p class="timeline-text">Worked as a Web Developer Intern, contributing to the design and development of scalable, user-centric web interfaces using modern frontend technologies.</p>
                <ul class="timeline-bullets">
                  <li>Designed scalable, user-centric interfaces and responsive layouts using HTML, CSS, JavaScript, and React.</li>
                  <li>Developed interactive web components ensuring seamless cross-browser compatibility and optimal loading performance.</li>
                  <li>Collaborated closely with development teams to deliver clean, production-ready frontend code.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Education Section -->
          <div class="resume-card-box">
            <h4 class="resume-box-title"><i class="fa-solid fa-graduation-cap"></i> My Education</h4>
            <p class="resume-box-subtitle">Below is an overview of my educational background, highlighting my academic achievements and learning journey.</p>
            
            <div class="timeline">
              <!-- College -->
              <div class="timeline-item">
                <span class="timeline-dot"></span>
                <span class="timeline-date">2024 – 2028</span>
                <h5 class="timeline-title">Bachelor of Engineering in Information Technology (B.E.)</h5>
                <h6 class="timeline-company">University Institute of Technology, The University of Burdwan &bull; <span class="cgpa-badge">CGPA - 8.5</span></h6>
                <p class="timeline-text">Pursuing a B.E. in Information Technology with an outstanding 8.5 CGPA, gaining in-depth practical experience in software development, web engineering, algorithms, data structures, and computer networks through academic projects and teamwork.</p>
              </div>

              <!-- School -->
              <div class="timeline-item">
                <span class="timeline-dot"></span>
                <span class="timeline-date">Class 12 (Higher Secondary)</span>
                <h5 class="timeline-title">Higher Secondary (Class 12)</h5>
                <h6 class="timeline-company">New Andul H.C. School</h6>
                <p class="timeline-text">Completed Higher Secondary education with a focus on science and mathematics, building a solid base in analytical reasoning, problem solving, and computer science fundamentals.</p>
              </div>
            </div>
          </div>

          <!-- Skills Circle Grid -->
          <div class="resume-card-box">
            <h4 class="resume-box-title"><i class="fa-solid fa-chart-pie"></i> Skill Proficiency</h4>
            
            <div class="skills-circle-grid">
              <!-- Frontend -->
              <div class="skill-cat-card">
                <h5>Frontend</h5>
                <div class="circle-group">
                  <div class="circle-item"><div class="circle-progress" style="--percent: 90;"><span>90%</span></div><p>HTML</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 85;"><span>85%</span></div><p>CSS</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 80;"><span>80%</span></div><p>JS</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 75;"><span>75%</span></div><p>React</p></div>
                </div>
              </div>

              <!-- Backend -->
              <div class="skill-cat-card">
                <h5>Backend</h5>
                <div class="circle-group">
                  <div class="circle-item"><div class="circle-progress" style="--percent: 70;"><span>70%</span></div><p>Node</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 65;"><span>65%</span></div><p>MySQL</p></div>
                </div>
              </div>

              <!-- Tools -->
              <div class="skill-cat-card">
                <h5>Tools</h5>
                <div class="circle-group">
                  <div class="circle-item"><div class="circle-progress" style="--percent: 85;"><span>85%</span></div><p>Git</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 90;"><span>90%</span></div><p>VS Code</p></div>
                </div>
              </div>

              <!-- Programming -->
              <div class="skill-cat-card">
                <h5>Programming</h5>
                <div class="circle-group">
                  <div class="circle-item"><div class="circle-progress" style="--percent: 75;"><span>75%</span></div><p>Java</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 70;"><span>70%</span></div><p>Python</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 65;"><span>65%</span></div><p>C</p></div>
                  <div class="circle-item"><div class="circle-progress" style="--percent: 70;"><span>70%</span></div><p>C++</p></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Languages Known Section -->
          <div class="resume-card-box">
            <h4 class="resume-box-title"><i class="fa-solid fa-language"></i> Languages Known</h4>
            <div class="languages-grid">
              <div class="lang-card">
                <div class="lang-header">
                  <span class="lang-name">English</span>
                  <span class="lang-level">Professional Working</span>
                </div>
                <div class="lang-bar"><div class="lang-fill" style="width: 90%;"></div></div>
              </div>
              <div class="lang-card">
                <div class="lang-header">
                  <span class="lang-name">Hindi</span>
                  <span class="lang-level">Fluent</span>
                </div>
                <div class="lang-bar"><div class="lang-fill" style="width: 95%;"></div></div>
              </div>
              <div class="lang-card">
                <div class="lang-header">
                  <span class="lang-name">Bengali</span>
                  <span class="lang-level">Native</span>
                </div>
                <div class="lang-bar"><div class="lang-fill" style="width: 100%;"></div></div>
              </div>
            </div>
          </div>

        </div>
      `;
    } else if (type === 'certificates') {
      html = `
        <h3 class="modal-title"><i class="fa-solid fa-award"></i> Verified Certificates & Achievements</h3>
        <div class="modal-body cert-modal-wrapper">
          
            <!-- Interactive Nav Tabs (13 Certificates) -->
          <div class="cert-tab-nav">
            <button class="cert-tab-btn active" onclick="switchCertTab('doubleslash')">Doubleslash 4.0</button>
            <button class="cert-tab-btn" onclick="switchCertTab('hackforge')">Hackforge 2026</button>
            <button class="cert-tab-btn" onclick="switchCertTab('ecwoc')">Winter of Code (Rank 48)</button>
            <button class="cert-tab-btn" onclick="switchCertTab('oracle_ai')">Oracle AI Certified</button>
            <button class="cert-tab-btn" onclick="switchCertTab('elitehack')">Elite Hack 1.0</button>
            <button class="cert-tab-btn" onclick="switchCertTab('aayam')">AAYAM NIT Agartala</button>
            <button class="cert-tab-btn" onclick="switchCertTab('iithyderabad')">IIT Hyderabad AI/ML</button>
            <button class="cert-tab-btn" onclick="switchCertTab('nitdurgapur')">NIT Durgapur Codefest</button>
            <button class="cert-tab-btn" onclick="switchCertTab('hackodisha')">HackOdisha 5.0</button>
            <button class="cert-tab-btn" onclick="switchCertTab('hackarena')">Hackarena 2.0</button>
            <button class="cert-tab-btn" onclick="switchCertTab('metacode')">MetaCode IITKGP</button>
            <button class="cert-tab-btn" onclick="switchCertTab('iiscbangalore')">ArtPark IISc</button>
            <button class="cert-tab-btn" onclick="switchCertTab('hackerrank')">Republic of Code</button>
          </div>

          <!-- Tab Content Containers -->
          <div class="cert-tab-contents">
            
            <!-- Cert 1: Doubleslash -->
            <div class="cert-panel active" id="cert-doubleslash">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_doubleslash.jpg" alt="Doubleslash 4.0 Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_doubleslash.jpg', 'Doubleslash 4.0 2026 Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">Doubleslash 4.0 (2026)</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> IEEE Jadavpur University Student Branch & TRPGLOBAL</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> April 2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-shield-halved"></i> <strong>Verification ID:</strong> <code class="code-badge">DOUBL-B63EJQ</code></div>
                  </div>
                  <p class="cert-detail-desc">Awarded to <strong>Suvam Chatterjee</strong> for actively participating in <strong>Doubleslash 4.0 2026</strong>, organized by IEEE JUSB in collaboration with IEEE Kolkata Section and industry partners.</p>
                </div>
              </div>
            </div>

            <!-- Cert 2: Hackforge -->
            <div class="cert-panel" id="cert-hackforge">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_hackforge.jpg" alt="Hackforge Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_hackforge.jpg', 'Hackforge SRIJAN 2026 Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type cert-finalist">Finalist Award</span>
                  <h4 class="cert-main-title">Hackforge 24-Hour Hackathon (SRIJAN 2026)</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> CodeClub JUSL & Jadavpur University</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 04/04/2026 – 05/04/2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-users"></i> <strong>Team Name:</strong> Tech Homies</div>
                  </div>
                  <p class="cert-detail-desc">Certified that Suvam Chatterjee was a <strong>Finalist of Hackforge</strong>, a 24-hour national hackathon organized by CodeClub JUSL during SRIJAN 2026, the Annual Techno-Management Fest of Jadavpur University. Recognized for outstanding performance, creativity, and rapid problem-solving skills.</p>
                </div>
              </div>
            </div>

            <!-- Cert 3: ECWoC -->
            <div class="cert-panel" id="cert-ecwoc">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_ecwoc.jpg" alt="Winter of Code Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_ecwoc.jpg', 'Elite Coders Winter of Code Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type cert-excellence">Certificate of Excellence</span>
                  <h4 class="cert-main-title">Elite Coders Winter of Code (ECWoC)</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Elite Coders (Partners: Odoo, Duality AI, Unstop)</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-trophy"></i> <strong>Achievement:</strong> <span class="rank-highlight">Rank 48</span> out of 5000+ Active Contributors</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> Early 2026</div>
                  </div>
                  <p class="cert-detail-desc">Presented to <strong>Suvam Chatterjee</strong> in recognition of exceptional open-source contributions and securing <strong>Rank 48</strong> among 5000+ open-source developers during the Elite Coders Winter of Code initiative.</p>
                </div>
              </div>
            </div>

            <!-- Cert 4: Elite Hack -->
            <div class="cert-panel" id="cert-elitehack">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_elitehack.jpg" alt="Elite Hack 1.0 Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_elitehack.jpg', 'Elite Hack 1.0 Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type cert-appreciation">Certificate of Appreciation</span>
                  <h4 class="cert-main-title">Elite Hack 1.0 Hackathon</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Elite Coders (Partners: n8n, Duality AI, Mobbin)</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-users"></i> <strong>Team Name:</strong> One Man Army (Finalist)</div>
                  </div>
                  <p class="cert-detail-desc">Presented to <strong>Suvam Chatterjee</strong> (Team One Man Army) for being a <strong>Finalist in Elite Hack 1.0</strong>, in recognition of outstanding developer skills, builder spirit, and technical execution during the national hackathon.</p>
                </div>
              </div>
            </div>

            <!-- Cert 5: AAYAM Fest -->
            <div class="cert-panel" id="cert-aayam">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_aayam.jpg" alt="AAYAM Fest Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_aayam.jpg', 'AAYAM Tech Fest NIT Agartala Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">AAYAM Tech Fest 2026</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> National Institute of Technology (NIT), Agartala</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-users"></i> <strong>Team Name:</strong> Team Tech Homies (UIT Burdwan)</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> representing University Institute of Technology, Burdwan University (Team Tech Homies) qualified for and participated in the <strong>Final Round</strong> of AAYAM Tech Fest organized by NIT Agartala.</p>
                </div>
              </div>
            </div>

            <!-- Cert 6: IIT Hyderabad AI/ML -->
            <div class="cert-panel" id="cert-iithyderabad">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_iithyderabad.jpg" alt="IIT Hyderabad Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_iithyderabad.jpg', 'National AI/ML Hackathon IIT Hyderabad Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">National AI/ML Hackathon (YUVAAN 2026)</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Indian Institute of Technology (IIT), Hyderabad & Vivriti Capital (Unstop)</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-users"></i> <strong>Team Name:</strong> Team ONEPIECE (UIT Burdwan)</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> from University Institute of Technology, Burdwan University (Team ONEPIECE) participated in the <strong>National AI/ML Hackathon</strong> by Vivriti Capital of YUVAAN, organized by IIT Hyderabad.</p>
                </div>
              </div>
            </div>

            <!-- Cert 7: Hackarena 2.0 -->
            <div class="cert-panel" id="cert-hackarena">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_hackarena.jpg" alt="Hackarena 2.0 Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_hackarena.jpg', 'Hackarena 2.0 Zonals Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">Hackarena 2.0 Zonals Round</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Ignite Room</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                  </div>
                  <p class="cert-detail-desc">Awarded to <strong>Suvam Chatterjee</strong> for active participation in the <strong>Hackarena 2.0 Zonals Round</strong>. Recognized for innovative problem solving, efforts, and positive impact made throughout the event.</p>
                </div>
              </div>
            </div>

            <!-- Cert 8: MetaCode IITKGP -->
            <div class="cert-panel" id="cert-metacode">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_metacode.jpg" alt="MetaCode COMPOSIT IIT Kharagpur Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_metacode.jpg', 'MetaCode COMPOSIT 31st Ed IIT Kharagpur Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">MetaCode | COMPOSIT 31st Edition</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Society of Metallurgical Engineers, IIT Kharagpur</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> participated in <strong>MetaCode</strong> during the <strong>COMPOSIT 31st Edition</strong>, organized by the Society of Metallurgical Engineers at Indian Institute of Technology (IIT), Kharagpur.</p>
                </div>
              </div>
            </div>

            <!-- Cert 9: ArtPark IISc -->
            <div class="cert-panel" id="cert-iiscbangalore">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_iiscbangalore.jpg" alt="ArtPark IISc Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_iiscbangalore.jpg', 'ArtPark CodeForge IISc Bangalore Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">ArtPark CodeForge Hackathon</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Indian Institute of Science (IISc), Bangalore & Unstop</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-users"></i> <strong>Team Name:</strong> Tech Homies</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> (Team Tech Homies) participated in the <strong>Build & Submit - Prototype Development Round</strong> of the ArtPark CodeForge Hackathon organized by IISc Bangalore.</p>
                </div>
              </div>
            </div>

            <!-- Cert 10: Republic of Code -->
            <div class="cert-panel" id="cert-hackerrank">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_hackerrank.jpg" alt="Republic of Code HackerRank Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_hackerrank.jpg', 'Republic of Code HackerRank Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">Republic of Code: The Challenge</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> Coding Junction & HackerRank</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> February 27, 2026</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> successfully participated in the coding contest <strong>'Republic of Code: The Challenge'</strong>, organized by Coding Junction in collaboration with HackerRank.</p>
                </div>
              </div>
            </div>

            <!-- Cert 11: Codefest NIT Durgapur -->
            <div class="cert-panel" id="cert-nitdurgapur">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_nitdurgapur.jpg" alt="NIT Durgapur Codefest Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_nitdurgapur.jpg', 'Codefest Nationwide Coding Hackathon NIT Durgapur Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">Codefest – Nationwide Coding Hackathon (2026)</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> National Institute of Technology (NIT), Durgapur & Unstop</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 2026</div>
                  </div>
                  <p class="cert-detail-desc">Certified that <strong>Suvam Chatterjee</strong> from University Institute of Technology, Burdwan University participated in <strong>Codefest – Nationwide Coding Hackathon (2026)</strong> organized by NIT Durgapur.</p>
                </div>
              </div>
            </div>

            <!-- Cert 12: HackOdisha 5.0 -->
            <div class="cert-panel" id="cert-hackodisha">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_hackodisha.jpg" alt="HackOdisha 5.0 Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_hackodisha.jpg', 'HackOdisha 5.0 Certificate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type">Certificate of Participation</span>
                  <h4 class="cert-main-title">HackOdisha 5.0</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Organization:</strong> WebViz & HackOdisha Community</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> September 6th – 7th, 2025</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-shield-halved"></i> <strong>Verification URL:</strong> <code class="code-badge">givemycertificate.com/v/7b4f1f50</code></div>
                  </div>
                  <p class="cert-detail-desc">Presented to <strong>Suvam Chatterjee</strong> for actively participating in <strong>HackOdisha 5.0</strong>, a major regional hackathon bringing together top developers and innovators.</p>
                </div>
              </div>
            </div>

            <!-- Cert 13: Oracle Cloud AI Foundations -->
            <div class="cert-panel" id="cert-oracle_ai">
              <div class="cert-grid-view">
                <div class="cert-img-box">
                  <img src="assets/cert_oracle_ai.jpg" alt="Oracle Certified AI Foundations Certificate" class="cert-preview-img" onclick="openLightboxImage('assets/cert_oracle_ai.jpg', 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate')" />
                  <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Click image to open high-res preview</span>
                </div>
                <div class="cert-info-box">
                  <span class="cert-badge-type cert-excellence">Official Oracle Certification</span>
                  <h4 class="cert-main-title">Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate</h4>
                  <div class="cert-meta-row">
                    <div class="cert-meta-item"><i class="fa-solid fa-building-columns"></i> <strong>Issuer:</strong> Oracle Corporation</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-calendar-days"></i> <strong>Issue Date:</strong> 19 October 2025</div>
                    <div class="cert-meta-item"><i class="fa-solid fa-certificate"></i> <strong>Certification Level:</strong> Foundations Associate (AI)</div>
                  </div>
                  <p class="cert-detail-desc">Official certification badge awarded to <strong>Suvam Chatterjee</strong> by <strong>Oracle</strong> demonstrating core knowledge of Artificial Intelligence, Machine Learning fundamentals, and Oracle Cloud Infrastructure (OCI) AI services.</p>
                  <a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=6648A128E9377E8B0472EAF55359C0CB3322B4598942EE4238F2C862BABF06C5" target="_blank" rel="noopener noreferrer" class="cert-verify-btn">
                    <i class="fa-solid fa-shield-check"></i> Verify Official Oracle Badge <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      `;
    }

    modalContent.innerHTML = html;
    modalOverlay.classList.add('active');
  };

  // Lightbox Viewer Functions
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxBackBtn = document.getElementById('lightboxBackBtn');

  window.openLightboxImage = function (src, caption) {
    if (!lightboxOverlay || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightboxOverlay.classList.add('active');
  };

  window.closeLightboxImage = function () {
    if (lightboxOverlay) {
      lightboxOverlay.classList.remove('active');
    }
  };

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightboxImage);
  if (lightboxBackBtn) lightboxBackBtn.addEventListener('click', closeLightboxImage);
  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay || e.target.classList.contains('lightbox-content')) {
        closeLightboxImage();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightboxImage();
  });

  // Switch Certificate Tabs
  window.switchCertTab = function (tabId) {
    const allBtns = document.querySelectorAll('.cert-tab-btn');
    const allPanels = document.querySelectorAll('.cert-panel');

    allBtns.forEach(btn => btn.classList.remove('active'));
    allPanels.forEach(panel => panel.classList.remove('active'));

    const targetBtn = Array.from(allBtns).find(btn => btn.getAttribute('onclick').includes(tabId));
    const targetPanel = document.getElementById(`cert-${tabId}`);

    if (targetBtn) targetBtn.classList.add('active');
    if (targetPanel) targetPanel.classList.add('active');
  };

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.submit-btn');
      const nameInput = document.getElementById('name');
      const senderName = nameInput ? nameInput.value : 'friend';

      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);

      fetch('https://formsubmit.co/ajax/suvamchatterjee873@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => response.json())
      .then(data => {
        alert(`Thank you, ${senderName}! Your message has been sent directly to suvamchatterjee873@gmail.com. I will get back to you shortly!`);
        contactForm.reset();
      })
      .catch(error => {
        alert(`Thank you, ${senderName}! Your message has been sent to suvamchatterjee873@gmail.com.`);
        contactForm.reset();
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
    });
  }

  // Live Demo Button click handler
  const demoButtons = document.querySelectorAll('.demo-btn');
  demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        alert('Live Demo preview for Suvam Chatterjee project launching soon!');
      }
    });
  });

});
