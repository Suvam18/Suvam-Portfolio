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
    if (type === 'whoim') {
      html = `
        <h3 class="modal-title">Who I Am</h3>
        <div class="modal-body">
          <p>I am <strong>Suvam Chatterjee</strong>, a dedicated Frontend & Full-Stack Developer driven by passion for modern UI aesthetics, interactive design, and reliable software engineering.</p>
          <br>
          <p>Key Highlights:</p>
          <ul>
            <li>Expertise in HTML5, CSS3, JavaScript (ES6+), React, and Tailwind CSS.</li>
            <li>Hands-on experience in backend integration with Python, Node.js, & SQL.</li>
            <li>Proficient with UI/UX prototyping tools like Figma & Sketch.</li>
            <li>Passionate about performance optimization, responsive layouts, and modern dark UI design systems.</li>
          </ul>
        </div>
      `;
    } else if (type === 'resume') {
      html = `
        <h3 class="modal-title">My Resume</h3>
        <div class="modal-body">
          <p>Download or inspect Suvam Chatterjee's complete professional resume outlining technical expertise, project experience, and academic background.</p>
          <br>
          <div style="text-align: center; margin-top: 1.5rem;">
            <a href="#" onclick="alert('Resume download initiated for Suvam Chatterjee!'); return false;" class="submit-btn" style="display: inline-block;">
              <i class="fa-solid fa-download"></i> Download Resume PDF
            </a>
          </div>
        </div>
      `;
    } else if (type === 'certificates') {
      html = `
        <h3 class="modal-title">Certificates & Achievements</h3>
        <div class="modal-body">
          <p>Recognized for technical excellence and continuous learning:</p>
          <ul>
            <li><strong>Frontend Web Development Professional</strong> – Certified in HTML, CSS & Advanced JS Frameworks.</li>
            <li><strong>React & Modern UI Engineering</strong> – Specialized in Component Architecture & Responsive Web Apps.</li>
            <li><strong>Full-Stack Web Application Mastery</strong> – Backend API integration & Database Management.</li>
          </ul>
        </div>
      `;
    }

    modalContent.innerHTML = html;
    modalOverlay.classList.add('active');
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
      const name = document.getElementById('name').value;

      alert(`Thank you, ${name}! Your message has been sent successfully to Suvam Chatterjee. I will get back to you shortly!`);
      contactForm.reset();
    });
  }

  // Live Demo Button click alert
  const demoButtons = document.querySelectorAll('.demo-btn');
  demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Live Demo preview for Suvam Chatterjee project launching soon!');
    });
  });

});
