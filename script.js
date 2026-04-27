const filterButtons = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    courseCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'grid' : 'none';
    });
  });
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = 'Please complete all fields before sending.';
    formMessage.style.color = '#b00020';
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your message has been received.`;
  formMessage.style.color = '#0f9d58';
  contactForm.reset();
});

menuToggle.addEventListener('click', () => {
  const expanded = mainNav.style.display === 'flex';
  mainNav.style.display = expanded ? 'none' : 'flex';
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 720) {
    mainNav.style.display = 'flex';
  }
});
