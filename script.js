// Lightweight theme toggle and smooth interactions
(function() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const currentTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const active = document.documentElement.getAttribute('data-theme');
      const nextTheme = active === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('theme', nextTheme);
      updateThemeIcon(nextTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === 'dark' 
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
})();

// Project category filter tabs
(function() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');

      projectCards.forEach(function(card) {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
})();


// Resume track picker
(function() {
  var tabs = document.querySelectorAll('.resume-tab');
  if (!tabs.length) return;
  var R = {
    fde: ['Forward Deployed Engineer (FDE)', 'Customer facing AI engineering: Claude Messages API, MCP servers, 40 case LLM evals, and human in the loop workflows.', 'shamir_khan_fde_resume.pdf', 'Shamir_Khan_FDE_Resume.pdf'],
    master: ['General Software Engineer', 'Broadest overview: client AI delivery, Relay, CloudGuard microservices, and LedgerMesh.', 'shamir_khan_master_swe_intern_resume.pdf', 'Shamir_Khan_Master_SWE_Resume.pdf'],
    fullstack: ['Full Stack and Frontend', 'Next.js, React, TypeScript, Tailwind CSS, Payload CMS, and FastAPI backends.', 'shamir_khan_fullstack_swe_resume.pdf', 'Shamir_Khan_FullStack_Resume.pdf'],
    backend: ['Backend, Systems and C++', 'Distributed systems, C++17 telemetry, Apache Kafka, Redis, DAG schedulers, and Linux.', 'shamir_khan_backend_systems_resume.pdf', 'Shamir_Khan_Backend_Systems_Resume.pdf'],
    javapython: ['Java and Python SWE', 'Java 21 Virtual Threads (VortexFlow), Spring Boot, Python asyncio, and double entry ledgers.', 'shamir_khan_java_python_swe_resume.pdf', 'Shamir_Khan_Java_Python_Resume.pdf']
  };
  tabs.forEach(function(t) {
    t.addEventListener('click', function() {
      var r = R[t.getAttribute('data-key')];
      tabs.forEach(function(x) { x.classList.remove('active'); });
      t.classList.add('active');
      document.getElementById('resume-title').textContent = r[0];
      document.getElementById('resume-desc').textContent = r[1];
      var v = document.getElementById('resume-view'), d = document.getElementById('resume-dl');
      v.href = d.href = 'assets/resumes/' + r[2];
      d.setAttribute('download', r[3]);
    });
  });
})();
