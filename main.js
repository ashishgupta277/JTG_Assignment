
let currentSlide = 0;

function initCarousel() {
  const track = document.querySelector('.carousel-track');
  const dots = document.querySelectorAll('.dot');
  const slides = document.querySelectorAll('.recommendation-card');

  if (!track || dots.length === 0 || slides.length === 0) return;

  function updateCarousel() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      updateCarousel();
    });
  });

  
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
  }, 5000);

  updateCarousel();
}


function initModal() {
  const modal = document.getElementById('hireModal');
  const hireMeBtn = document.getElementById('hireMeBtn');
  const closeBtn = document.querySelector('.modal-close');

  if (!modal || !hireMeBtn || !closeBtn) return;

  hireMeBtn.addEventListener('click', () => {
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  const modalForm = modal.querySelector('.modal-form');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your interest! We will get back to you soon.');
      modal.classList.remove('active');
      modalForm.reset();
    });
  }
}


function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will contact you soon.');
    contactForm.reset();
  });
}


function initDarkTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const icon = toggleBtn.querySelector(".icon");

 
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    icon.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
      icon.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      icon.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }

    icon.style.transform = "rotate(180deg)";
    setTimeout(() => icon.style.transform = "rotate(0deg)", 300);
  });
}


function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}



document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initModal();
  initContactForm();
  initSmoothScroll();
   initDarkTheme();
});
