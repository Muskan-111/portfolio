// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Fade-in animation on scroll
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});
// Unmute video button
const bgVideo = document.querySelector('.bg-video');
const unmuteBtn = document.getElementById('unmuteBtn');

unmuteBtn.addEventListener('click', () => {
  bgVideo.muted = !bgVideo.muted;
  unmuteBtn.textContent = bgVideo.muted ? '🔇 Tap for sound' : '🔊 Mute';
});
const skillsSection = document.getElementById('skills');
const spotlight = document.getElementById('skillsSpotlight');

skillsSection.addEventListener('mousemove', (e) => {
  const rect = skillsSection.getBoundingClientRect();
  spotlight.style.left = (e.clientX - rect.left) + 'px';
  spotlight.style.top = (e.clientY - rect.top) + 'px';
  spotlight.style.opacity = '1';
});

skillsSection.addEventListener('mouseleave', () => {
  spotlight.style.opacity = '0';
});
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
  });
});