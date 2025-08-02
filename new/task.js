// Function to enter main content from welcome screen
function enterMathMastery() {
  const welcomeScreen = document.getElementById('welcomeScreen');
  const mainContent = document.getElementById('mainContent');

  welcomeScreen.querySelector('.welcome-card').classList.add('loading');

  setTimeout(() => {
    welcomeScreen.style.transition = 'all 0.6s ease';
    welcomeScreen.style.transform = 'scale(0.8)';
    welcomeScreen.style.opacity = '0';

    setTimeout(() => {
      welcomeScreen.style.display = 'none';
      mainContent.style.display = 'block';
      mainContent.style.animation = 'fadeIn 0.8s ease';
    }, 600);
  }, 1000);
}

// Show tab content
function showTab(tabName) {
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(tab => tab.classList.remove('active'));

  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => button.classList.remove('active'));

  document.getElementById(tabName).classList.add('active');
  event.target.classList.add('active');

  document.querySelector('.tab-container').scrollIntoView({ behavior: 'smooth' });
}

// Open Chapter
function openChapter(chapterName) {
  const clickedCard = event.currentTarget;
  clickedCard.classList.add('loading');

  setTimeout(() => {
    clickedCard.classList.remove('loading');
    alert(`Opening ${chapterName} Study Material!\n\nStart mastering ${chapterName} now!`);
  }, 1500);
}

// Practice Items
function openPractice(practiceType) {
  const practiceTypes = {
    'sample1': { name: 'Sample Paper 1', content: '40 questions from all chapters' },
    'sample2': { name: 'Sample Paper 2', content: 'Board pattern paper' },
    'chapter-wise': { name: 'Chapter-wise Sets', content: 'Difficulty-wise sets' },
    'previous-year': { name: 'Previous Year Papers', content: '2020-2024 papers' },
    'mock-tests': { name: 'Mock Tests', content: 'Timed tests with ranking' },
    'important-questions': { name: 'Important Questions', content: 'High-weightage topics' }
  };

  const clickedItem = event.currentTarget;
  clickedItem.classList.add('loading');

  setTimeout(() => {
    clickedItem.classList.remove('loading');
    const selected = practiceTypes[practiceType];
    alert(`Opening ${selected.name}!\n\n${selected.content}`);
  }, 1200);
}

// Submit doubt form
function submitDoubt(event) {
  event.preventDefault();
  const form = event.target;
  const btn = form.querySelector('.submit-btn');
  const originalText = btn.textContent;

  btn.textContent = 'Submitting...';
  btn.classList.add('loading');

  const formData = new FormData(form);
  const name = formData.get('studentName');
  const chapter = form.querySelector('#chapter option:checked')?.textContent || 'a chapter';

  setTimeout(() => {
    btn.classList.remove('loading');
    btn.textContent = originalText;
    alert(`Thanks ${name}!\nYour doubt about "${chapter}" has been submitted.`);
    form.reset();
  }, 2000);
}

// Download Resource
function downloadResource(resourceType) {
  const resources = {
    'tips-tricks': { name: 'Tips & Tricks Guide', info: 'Solve faster and smarter' },
    'sample-papers': { name: 'Sample Papers Collection', info: '10 full papers + solutions' },
    'quick-revision': { name: 'Quick Revision Notes', info: 'One-pagers for each chapter' }
  };

  const clicked = event.currentTarget;
  clicked.classList.add('loading');

  setTimeout(() => {
    clicked.classList.remove('loading');
    const res = resources[resourceType];
    alert(`Downloading ${res.name}...\n${res.info}`);
  }, 1500);
}

// Page load effects
document.addEventListener('DOMContentLoaded', function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  const animatables = document.querySelectorAll('.chapter-card, .practice-item, .resource-item, .testimonial-card');
  animatables.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease ${i * 0.1}s`;
    observer.observe(el);
  });

  // Hover effect
  const tabButtons = document.querySelectorAll('.tab-button');
  tabButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      if (!button.classList.contains('active')) button.style.transform = 'translateY(-2px)';
    });
    button.addEventListener('mouseleave', () => {
      if (!button.classList.contains('active')) button.style.transform = 'translateY(0)';
    });
  });

  // Typing effect
  const welcomeTitle = document.querySelector('.welcome-title');
  if (welcomeTitle) {
    const original = welcomeTitle.textContent;
    welcomeTitle.textContent = '';
    let i = 0;
    function typeWriter() {
      if (i < original.length) {
        welcomeTitle.textContent += original.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }
    setTimeout(typeWriter, 500);
  }

  console.log('Math Mastery App Loaded.');
});

// Global object access
window.MathMastery = {
  currentTab: 'notes',
  switchTab: showTab,
  openChapter: openChapter,
  openPractice: openPractice,
  submitDoubt: submitDoubt,
  downloadResource: downloadResource,
  enterMain: enterMathMastery
};
