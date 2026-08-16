// ===== Année dans le footer =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Menu mobile =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  mobileMenu.classList.toggle('flex');
});
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
  });
});

// ===== Rendu des compétences (fiche de stats) =====
const statsGrid = document.getElementById('stats-grid');
SKILL_CATEGORIES.forEach(cat => {
  const card = document.createElement('div');
  card.className = 'panel-card p-6 reveal';
  card.innerHTML = `
    <h3 class="font-hud uppercase tracking-wider text-mystic text-sm mb-5">${cat.name}</h3>
    ${cat.skills.map(s => `
      <div class="stat-row">
        <div class="stat-label"><span>${s.label}</span><span class="text-ember">${s.level}%</span></div>
        <div class="stat-bar-track"><div class="stat-bar-fill" data-level="${s.level}"></div></div>
      </div>
    `).join('')}
  `;
  statsGrid.appendChild(card);
});

// ===== Rendu des projets (journal de quêtes) =====
const questsGrid = document.getElementById('quests-grid');
QUESTS.forEach(q => {
  const card = document.createElement('div');
  card.className = 'quest-card reveal';
  card.innerHTML = `
    <span class="quest-status">${q.status}</span>
    <span class="quest-tag">${q.tag}</span>
    <h3 class="font-display text-xl mb-1">${q.title}</h3>
    <p class="font-hud text-xs text-muted uppercase tracking-wider mb-3">${q.period} · ${q.role}</p>
    <p class="text-parchment/85 text-sm leading-relaxed mb-4">${q.desc}</p>
    <p class="font-hud text-xs text-mystic tracking-wide">${q.tools}</p>
  `;
  questsGrid.appendChild(card);
});

// ===== Rendu de la timeline (parcours) =====
const timelineEl = document.getElementById('timeline');
TIMELINE.forEach(item => {
  const li = document.createElement('li');
  li.className = 'relative reveal';
  li.innerHTML = `
    <span class="timeline-dot"></span>
    <p class="font-hud text-xs text-ember uppercase tracking-wider mb-1">${item.year}</p>
    <h3 class="font-display text-lg mb-1">${item.title}</h3>
    <p class="text-muted text-sm">${item.place}</p>
  `;
  timelineEl.appendChild(li);
});

// ===== Reveal on scroll + animation des barres de stats =====
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');

      // Si la carte contient des barres de stats, on les anime
      entry.target.querySelectorAll('.stat-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.level + '%';
      });

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));

// ===== Surbrillance du lien de nav actif au scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('[data-nav]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('text-ember', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => navObserver.observe(sec));
