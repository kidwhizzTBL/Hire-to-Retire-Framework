// H2R Framework Application JavaScript – v3 (comprehensive bug fixes)

document.addEventListener('DOMContentLoaded', function() {
  
  // ================= SMOOTH SCROLLING NAVIGATION (FIXED) =================
  function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = 80; // Fixed header offset
          const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerHeight;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ================= SEARCH FUNCTIONALITY =================
  function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    const searchableContent = [
      { title: 'H2R Framework Overview', section: 'overview', content: 'hire to retire employee lifecycle seven stages' },
      { title: 'Attraction & Employer Branding', section: 'stage-attraction', content: 'employer branding talent sourcing recruitment marketing culture' },
      { title: 'Recruitment & Selection', section: 'stage-recruitment', content: 'job analysis sourcing screening interviews background verification' },
      { title: 'Onboarding & Integration', section: 'stage-onboarding', content: 'pre-boarding orientation training culture buddy mentor' },
      { title: 'Performance & Development', section: 'stage-performance', content: 'goal setting performance reviews skill development coaching feedback' },
      { title: 'Engagement & Retention', section: 'stage-engagement', content: 'employee surveys recognition work-life balance compensation benefits' },
      { title: 'Career Progression', section: 'stage-career', content: 'internal mobility succession planning leadership development mentoring' },
      { title: 'Offboarding & Transition', section: 'stage-offboarding', content: 'exit interviews knowledge transfer alumni network transition' },
      { title: 'Employee Experience Design', section: 'experience', content: 'journey mapping touchpoints personas employee experience' },
      { title: 'Technology & Digital Transformation', section: 'technology', content: 'HRIS ATS learning management performance technology stack' },
      { title: 'Implementation Guide', section: 'implementation', content: 'assessment planning design development pilot rollout optimization' },
      { title: 'Resources & Tools', section: 'resources', content: 'templates checklists assessment guides benchmarks' }
    ];
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      const query = this.value.trim().toLowerCase();
      
      if (query.length < 2) {
        searchResults.classList.add('hidden');
        return;
      }
      
      searchTimeout = setTimeout(() => {
        const results = searchableContent.filter(item => 
          item.title.toLowerCase().includes(query) || 
          item.content.toLowerCase().includes(query)
        );
        displaySearchResults(results, query);
      }, 300);
    });
    
    // Hide search results when clicking outside
    document.addEventListener('click', function(e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.add('hidden');
      }
    });
  }
  
  function displaySearchResults(results, query) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
      searchResults.innerHTML = '<div class="search-item">No results found</div>';
    } else {
      searchResults.innerHTML = results.map(result => 
        `<div class="search-item" onclick="navigateToSection('${result.section}')">
          <strong>${highlightQuery(result.title, query)}</strong>
        </div>`
      ).join('');
    }
    
    searchResults.classList.remove('hidden');
  }
  
  function highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
  
  window.navigateToSection = function(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      document.getElementById('searchResults').classList.add('hidden');
      document.getElementById('searchInput').value = '';
    }
  };

  // ================= CONTACT FORM HANDLING (FIXED) =================
  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    if (!contactForm || !formStatus) return;
    
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values directly
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      
      // Validate form
      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in all fields.';
        formStatus.className = 'status status--error';
        formStatus.classList.remove('hidden');
        return;
      }
      
      // Simulate form submission
      setTimeout(() => {
        // Show success message
        formStatus.textContent = `Thank you, ${name}! Your message has been received. We'll get back to you at ${email}.`;
        formStatus.className = 'status status--success';
        formStatus.classList.remove('hidden');
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formStatus.classList.add('hidden');
        }, 5000);
      }, 500);
    });
  }

  // ================= PRINT FUNCTIONALITY (FIXED) =================
  function initPrintFunctionality() {
    // Find all print buttons in resources section
    const resourcesSection = document.getElementById('resources');
    if (resourcesSection) {
      const printButtons = resourcesSection.querySelectorAll('.btn');
      
      printButtons.forEach(button => {
        // Remove any existing onclick attributes
        button.removeAttribute('onclick');
        
        button.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          
          // Trigger native print dialog
          window.print();
        });
      });
    }
  }

  // ================= ACCORDION ENHANCEMENTS =================
  function initAccordionEnhancements() {
    const details = document.querySelectorAll('details');
    
    details.forEach(detail => {
      const summary = detail.querySelector('summary');
      
      // Add keyboard navigation
      summary.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          detail.open = !detail.open;
        }
      });
      
      // Add ARIA attributes for accessibility
      summary.setAttribute('role', 'button');
      summary.setAttribute('aria-expanded', detail.open);
      
      // Update aria-expanded when details state changes
      detail.addEventListener('toggle', function() {
        summary.setAttribute('aria-expanded', this.open);
      });
    });
  }

  // ================= ACTIVE NAVIGATION HIGHLIGHTING =================
  function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
      let currentSection = '';
      const scrollPos = window.scrollY + 120; // Offset for header
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          currentSection = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        const targetSection = link.getAttribute('href').substring(1);
        
        if (targetSection === currentSection) {
          link.classList.remove('btn--secondary');
          link.classList.add('btn--primary');
        } else {
          link.classList.remove('btn--primary');
          link.classList.add('btn--secondary');
        }
      });
    }
    
    // Throttled scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveNav();
          ticking = false;
        });
        ticking = true;
      }
    });
    
    // Initial call
    updateActiveNav();
  }

  // ================= STAGE PROGRESS NAVIGATION =================
  function initStageProgress() {
    const stageLinks = document.querySelectorAll('.stage-progress a');
    
    stageLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active state from all links
        stageLinks.forEach(l => {
          l.classList.remove('btn--primary');
          l.classList.add('btn--secondary');
        });
        
        // Add active state to clicked link
        this.classList.remove('btn--secondary');
        this.classList.add('btn--primary');
        
        // Navigate to section
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Open the details element if it's closed
          targetElement.open = true;
          
          const headerHeight = 80;
          const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerHeight;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ================= ANIMATION ENHANCEMENTS =================
  function initAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    // Observe all cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }

  // ================= INITIALIZATION =================
  // Initialize all functionality
  initSmoothScrolling();
  initSearch();
  initContactForm();
  initPrintFunctionality();
  initAccordionEnhancements();
  initActiveNavigation();
  initStageProgress();
  initAnimations();
  
  // Console message for developers
  console.log('H2R Framework application loaded successfully with all bug fixes applied!');
});