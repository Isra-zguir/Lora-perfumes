const announcementText = document.getElementById('announcementText');
const header = document.querySelector('.site-header');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

const announcements = [
  'Free luxury sample with every order',
  'Free shipping on orders over $80',
  'New signature fragrance collection available now'
];

let currentIndex = 0;

function rotateAnnouncement() {
  if (!announcementText) return;
  announcementText.classList.add('is-fading');
  setTimeout(() => {
    currentIndex = (currentIndex + 1) % announcements.length;
    announcementText.textContent = announcements[currentIndex];
    announcementText.classList.remove('is-fading');
  }, 350);
}

setInterval(rotateAnnouncement, 4000);

function handleScroll() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', handleScroll);
handleScroll();

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.setAttribute('aria-hidden', String(!isOpen));
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
