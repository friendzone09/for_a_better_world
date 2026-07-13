// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Video embed handling ----------
// To add your video: paste the embed URL here (e.g. a YouTube "embed" link)
// Example: const VIDEO_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ";
const VIDEO_URL = "https://www.youtube.com/embed/oTX3Se37iQw?si=tGb5BD-UAmaxjvlT";

const videoFrame = document.getElementById('feature-video');
const videoEmptyState = document.getElementById('video-empty');

if (VIDEO_URL) {
  videoFrame.src = VIDEO_URL;
  videoEmptyState.style.display = 'none';
} else {
  // No link provided yet: keep showing the empty state placeholder
  videoEmptyState.style.display = 'flex';
}

// ---------- Smooth active-link highlight on scroll (nice-to-have) ----------
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');

const highlightNav = () => {
  let current = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--pine)' : '';
  });
};

window.addEventListener('scroll', highlightNav);
highlightNav();
