// ===== Pinocchio Workshop - app.js =====

document.addEventListener('DOMContentLoaded', () => {

  // --- Nose grow on puppet click ---
  const nose = document.getElementById('nose');
  const puppet = document.getElementById('puppet');
  puppet.addEventListener('click', () => {
    nose.classList.toggle('grow');
  });

  // --- Hero button smooth scroll ---
  document.getElementById('hero-btn').addEventListener('click', () => {
    document.getElementById('workshop').scrollIntoView({ behavior: 'smooth' });
  });

  // --- Timeline scroll animation ---
  const timelineItems = document.querySelectorAll('.timeline-item');
  const observerOptions = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  timelineItems.forEach((item) => observer.observe(item));

  // --- Workshop tool cards ---
  const toolMessages = {
    chisel: '🪚 雕刻刀在木头上轻轻划过，匹诺曹的轮廓渐渐清晰...',
    paint: '🎨 鲜艳的颜料让匹诺曹的脸颊泛起红晕，眼睛闪闪发光！',
    string: '🧵 细细的丝线连接着每一个关节，匹诺曹开始能够活动了！',
    magic: '✨ 魔法粉尘洒落，匹诺曹眨了眨眼睛... "我活了！"'
  };

  document.querySelectorAll('.tool-card').forEach((card) => {
    card.addEventListener('click', () => {
      // Remove active from all
      document.querySelectorAll('.tool-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');

      const tool = card.dataset.tool;
      const msgEl = document.getElementById('tool-message');
      msgEl.textContent = toolMessages[tool];
      msgEl.classList.remove('hidden');
      // Re-trigger animation
      msgEl.style.animation = 'none';
      msgEl.offsetHeight; // force reflow
      msgEl.style.animation = '';
    });
  });

  // --- Gallery item click effect ---
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      item.style.transform = 'scale(0.95)';
      setTimeout(() => { item.style.transform = ''; }, 200);
    });
  });

  // --- Contact form ---
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const result = document.getElementById('form-result');
    result.textContent = '🕊️ 消息已送达杰佩托的工坊！匹诺曹会尽快回复你的。';
    result.classList.remove('hidden');
    e.target.reset();
  });

  // --- Navbar scroll effect ---
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(62, 39, 35, 0.98)';
    } else {
      navbar.style.background = 'rgba(139, 90, 43, 0.95)';
    }
  });

});
