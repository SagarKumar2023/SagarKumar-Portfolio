/**
 * SAGAR KUMAR - DEVELOPER PORTFOLIO MAIN SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initNavigationDrawer();
  initProjectsGrid('All Projects');
  initFilterTabs();
  initModalEvents();
  initBackToTop();

  // Initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* --------------------------------------------------------------------------
   1. NAVBAR SCROLL EFFECT & ACTIVE NAVIGATION HIGHLIGHT
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link updates
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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
}

/* --------------------------------------------------------------------------
   2. RECRUITER SLIDE-OUT NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initNavigationDrawer() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('nav-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('drawer-close-btn');
  const drawerItems = document.querySelectorAll('.drawer-nav-item');

  if (!hamburgerBtn || !drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  drawerItems.forEach(item => {
    item.addEventListener('click', (e) => {
      drawerItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      closeDrawer();

      const targetId = item.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   3. DYNAMIC PROJECTS GRID & CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initProjectsGrid(category = 'All Projects') {
  const gridContainer = document.getElementById('projects-grid');
  if (!gridContainer) return;

  const projects = getProjectsByCategory(category);
  gridContainer.innerHTML = '';

  if (projects.length === 0) {
    gridContainer.innerHTML = `<div class="empty-gallery-box" style="grid-column: 1/-1;">No projects found in this category.</div>`;
    return;
  }

  projects.forEach((proj, index) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';
    card.style.transitionDelay = `${(index % 6) * 0.08}s`;

    // Platform badges
    const platformIcons = proj.platforms.map(p => {
      if (p === 'Android') return `<i class="lucide-smartphone" title="Android"></i>`;
      if (p === 'iOS') return `<i class="lucide-apple" title="iOS"></i>`;
      return `<i class="lucide-layers" title="${p}"></i>`;
    }).join(' ');

    // Status badge
    const statusBadge = proj.status === 'Live'
      ? `<span class="badge badge-live">LIVE</span>`
      : `<span class="badge badge-completed">COMPLETED</span>`;

    // Tech tags HTML
    const techTagsHtml = proj.technologies.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('');

    // Card Thumbnail Content
    const thumbSrc = proj.thumbnail || (proj.screenshots && proj.screenshots.length > 0 ? proj.screenshots[0] : '');

    const thumbHtml = thumbSrc
      ? `<img src="${thumbSrc}" alt="${proj.name}" class="project-card-thumb-img" loading="lazy" onerror="this.style.display='none';">`
      : `
        <div class="project-thumb-placeholder">
          <div class="thumb-phone-graphic">
            <div class="thumb-phone-icon"><i class="lucide-layout-grid"></i></div>
            <div class="thumb-phone-line"></div>
            <div class="thumb-phone-line" style="width:70%;"></div>
            <div class="thumb-phone-line" style="width:40%;"></div>
          </div>
        </div>
      `;

    card.innerHTML = `
      <div class="project-thumb-box">
        <div class="project-badge-top">${statusBadge}</div>
        ${thumbHtml}
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.name}</h3>
        <p class="project-tagline">${proj.tagline}</p>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech-tags">${techTagsHtml}</div>
        <div class="project-footer-actions">
          <div class="platform-icons-list">${platformIcons}</div>
          <button class="btn btn-outline btn-sm view-details-btn" data-id="${proj.id}">
            View Details <i class="lucide-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    // Click on card or view details opens modal
    card.querySelector('.view-details-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openProjectModal(proj.id);
    });

    card.addEventListener('click', () => {
      openProjectModal(proj.id);
    });

    gridContainer.appendChild(card);
  });

  // Re-observe reveal elements for newly injected cards
  setTimeout(() => {
    const revealElements = gridContainer.querySelectorAll('.reveal');
    revealElements.forEach(el => el.classList.add('active'));
    if (window.lucide) window.lucide.createIcons();
  }, 50);
}

function initFilterTabs() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      initProjectsGrid(cat);
    });
  });
}

/* --------------------------------------------------------------------------
   4. PROJECT DETAIL MODAL CONTROLLER
   -------------------------------------------------------------------------- */
function openProjectModal(projectId) {
  const project = getProjectById(projectId);
  if (!project) return;

  const modalOverlay = document.getElementById('project-modal');
  if (!modalOverlay) return;

  // Populate title & meta
  document.getElementById('modal-project-name').textContent = project.name;
  document.getElementById('modal-project-tagline').textContent = project.tagline;
  document.getElementById('modal-project-long-desc').textContent = project.longDescription || project.description;

  // Status & Platforms
  const metaRow = document.getElementById('modal-meta-row');
  const statusBadge = project.status === 'Live'
    ? `<span class="badge badge-live">LIVE APPLICATION</span>`
    : `<span class="badge badge-completed">COMPLETED</span>`;

  const platformsHtml = project.platforms.map(p => `<span class="badge badge-tech"><i class="lucide-smartphone"></i> ${p}</span>`).join(' ');
  metaRow.innerHTML = `${statusBadge} ${platformsHtml}`;

  // External Action Buttons (Play Store, App Store, Website, Source Code)
  const actionsBar = document.getElementById('modal-actions-bar');
  actionsBar.innerHTML = '';

  let hasExternalLinks = false;

  if (project.playStoreUrl) {
    hasExternalLinks = true;
    actionsBar.innerHTML += `<a href="${project.playStoreUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.272 1.272 0 0 1-.61-.914V2.728c0-.366.216-.723.609-.914zm11.312 11.312l2.678-2.678-2.678-2.678-2.678 2.678 2.678 2.678zm2.148-3.805l3.203 1.848c.72.415.72 1.092 0 1.507l-3.203 1.848-1.574-1.574 1.574-1.621zM4.965 1.03l10.378 5.992-2.678 2.678L4.965 1.03zm0 21.94l7.7-8.69 2.678 2.678L4.965 22.97z"/></svg> Google Play</a>`;
  }
  if (project.appStoreUrl) {
    hasExternalLinks = true;
    actionsBar.innerHTML += `<a href="${project.appStoreUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.66-.8 1.11-1.92.99-3.04-.96.04-2.12.64-2.81 1.45-.62.72-1.16 1.87-1.01 2.98 1.08.08 2.17-.59 2.83-1.39z"/></svg> App Store</a>`;
  }
  if (project.websiteUrl) {
    hasExternalLinks = true;
    actionsBar.innerHTML += `<a href="${project.websiteUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg> Visit Website</a>`;
  }
  if (project.githubUrl) {
    hasExternalLinks = true;
    actionsBar.innerHTML += `<a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> Source Code</a>`;
  }

  if (!hasExternalLinks) {
    actionsBar.innerHTML = `<span class="modal-info-text"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg> Store / Source URLs can be configured in <code>js/projects.js</code></span>`;
  }

  // Tech stack list
  const techContainer = document.getElementById('modal-tech-list');
  if (techContainer) {
    techContainer.innerHTML = project.technologies.map(t => `<span class="skill-pill">${t}</span>`).join(' ');
  }

  // Render Screenshot Gallery
  const screenshotContainer = document.getElementById('modal-screenshots-container');
  if (screenshotContainer) {
    renderScreenshotGallery(screenshotContainer, project.screenshots, project.folder);
  }

  // Show Modal
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (window.lucide) window.lucide.createIcons();
}

function closeProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (window.stopScreenshotAutoScroll) {
    window.stopScreenshotAutoScroll();
  }
}

function initModalEvents() {
  const modalOverlay = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

/* --------------------------------------------------------------------------
   5. BACK TO TOP CONTROLLER
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
