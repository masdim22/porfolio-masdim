// 1. Data Kemampuan (Skills)
const SKILLS_DATA = [
  { name: 'HTML5 Semantik', level: 92, category: 'core', desc: 'Struktur dokumen bersih & aksesibel' },
  { name: 'CSS3 & Flexbox/Grid', level: 88, category: 'core', desc: 'Tata letak responsif multi-perangkat' },
  { name: 'JavaScript (ES6+)', level: 85, category: 'core', desc: 'Manipulasi DOM, event, dan logika aplikasi' },
  { name: 'React.js', level: 86, category: 'framework', desc: 'Komponen UI interaktif, Hooks, & state management' },
  { name: 'MERN Stack', level: 84, category: 'framework', desc: 'MongoDB, Express.js, React, & Node.js full-stack' },
  { name: 'Tailwind CSS', level: 90, category: 'framework', desc: 'Utility-first styling cepat & konsisten' },
  { name: 'Bootstrap 5', level: 85, category: 'framework', desc: 'Sistem grid & komponen UI siap pakai' },
  { name: 'Git & GitHub', level: 84, category: 'tools', desc: 'Version control, branching, & GitHub Pages' }
];

// 2. Data Daftar Proyek (Minimal 5 Proyek)
const PROJECTS_DATA = [
  {
    id: 1,
    title: 'NusantaraStyle — Toko Fashion Online',
    category: 'Landing Page',
    year: '2026',
    image: 'assets/images/project-1.jpg',
    shortDesc: 'Website katalog dan etalase toko fashion lokal dengan filter produk serta keranjang belanja interaktif.',
    fullDesc: 'Proyek e-commerce front-end untuk UMKM fashion lokal. Dilengkapi filter kategori pakaian, pencarian produk real-time, galeri detail produk, dan simulasi keranjang belanja menggunakan React.js serta Tailwind CSS.',
    tech: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS']
  },
  {
    id: 2,
    title: 'KasirKu — Aplikasi POS & Inventaris',
    category: 'Web App',
    year: '2026',
    image: 'assets/images/project-2.jpg',
    shortDesc: 'Aplikasi kasir berbasis web untuk pencatatan transaksi harian dan pemantauan stok barang otomatis.',
    fullDesc: 'Aplikasi Point of Sale (POS) full-stack untuk usaha ritel kecil. Fitur mencakup penambahan item ke struk, perhitungan total dan kembalian otomatis, serta sinkronisasi stok barang berbasis MERN Stack.',
    tech: ['MERN Stack', 'React.js', 'Node.js', 'MongoDB']
  },
  {
    id: 3,
    title: 'SiAkad — Dashboard Akademik Mahasiswa',
    category: 'Dashboard',
    year: '2025',
    image: 'assets/images/project-3.jpg',
    shortDesc: 'Portal informasi akademik untuk memantau jadwal kuliah, progres SKS, dan rekap nilai per semester.',
    fullDesc: 'Antarmuka dashboard akademik yang dirancang agar mahasiswa mudah melihat IPK, jadwal mingguan, dan daftar tenggat tugas kuliah dalam satu tampilan responsif dengan dukungan mode gelap.',
    tech: ['HTML5', 'Tailwind CSS', 'React.js']
  },
  {
    id: 4,
    title: 'Kopi Senja — Company Profile Kafe',
    category: 'Landing Page',
    year: '2025',
    image: 'assets/images/project-4.jpg',
    shortDesc: 'Website profil kedai kopi artisan dengan daftar menu interaktif, galeri ruangan, dan reservasi meja.',
    fullDesc: 'Landing page responsif untuk bisnis kedai kopi lokal. Menampilkan cerita merek, tab kategori menu minuman & pastry, jam operasional, serta formulir reservasi tempat yang tervalidasi.',
    tech: ['HTML5', 'CSS3', 'JavaScript']
  },
  {
    id: 5,
    title: 'TugasFlow — Kanban Board Kuliah',
    category: 'Web App',
    year: '2026',
    image: 'assets/images/project-5.jpg',
    shortDesc: 'Aplikasi manajemen tugas kuliah bergaya papan Kanban dengan status To Do, In Progress, dan Selesai.',
    fullDesc: 'Alat bantu produktivitas mahasiswa untuk melacak tugas praktikum dan proyek kelompok. Pengguna dapat menambah tugas baru, memindahkan status antar kolom, dan menyimpan data secara real-time.',
    tech: ['MERN Stack', 'Express.js', 'React.js', 'Tailwind CSS']
  }
];

// 3. Render Daftar Kemampuan (Skills)
function renderSkills(filter = 'all') {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((skill) => `
    <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-sm font-bold text-slate-900 dark:text-white">${skill.name}</h3>
        <span class="text-xs font-bold text-primary-600 dark:text-indigo-400">${skill.level}%</span>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${skill.desc}</p>
      <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div class="h-full rounded-full bg-primary-600 dark:bg-indigo-500 transition-all duration-500" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
}

// 4. Render Daftar Proyek
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((project) => `
    <article class="project-card bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm hover:shadow-lg transition-shadow">
      <div class="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover" />
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 shadow-sm">
          ${project.category}
        </span>
      </div>
      <div class="p-5 flex flex-col flex-1">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white">${project.title}</h3>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">${project.shortDesc}</p>
        <div class="flex flex-wrap gap-1.5 mt-4">
          ${project.tech.map((t) => `<span class="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-indigo-50 text-primary-700 dark:bg-indigo-950 dark:text-indigo-300">${t}</span>`).join('')}
        </div>
        <button type="button" data-project-id="${project.id}"
          class="open-project-btn mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary-500 hover:text-primary-600 dark:hover:text-indigo-400 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors">
          <span>Lihat Detail Proyek</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </article>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

// 5. Modal Detail Proyek
const modal = document.getElementById('project-modal');
function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find((p) => p.id === Number(projectId));
  if (!project || !modal) return;

  document.getElementById('modal-image').src = project.image;
  document.getElementById('modal-image').alt = project.title;
  document.getElementById('modal-category').textContent = project.category;
  document.getElementById('modal-year').textContent = `Tahun ${project.year}`;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-description').textContent = project.fullDesc;
  document.getElementById('modal-tags').innerHTML = project.tech
    .map((t) => `<span class="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">${t}</span>`)
    .join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// 6. Inisialisasi Event & DOM
document.addEventListener('DOMContentLoaded', () => {
  renderSkills('all');
  renderProjects('all');
  if (window.lucide) lucide.createIcons();

  // Toggle Tema Gelap / Terang
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const iconDark = document.getElementById('theme-icon-dark');
  const iconLight = document.getElementById('theme-icon-light');

  function applyTheme(isDark) {
    htmlEl.classList.toggle('dark', isDark);
    iconDark.classList.toggle('hidden', isDark);
    iconLight.classList.toggle('hidden', !isDark);
  }

  try {
    const savedTheme = localStorage.getItem('portfolio_theme');
    if (savedTheme === 'dark') applyTheme(true);
  } catch (e) {}

  themeToggleBtn.addEventListener('click', () => {
    const nextDark = !htmlEl.classList.contains('dark');
    applyTheme(nextDark);
    try {
      localStorage.setItem('portfolio_theme', nextDark ? 'dark' : 'light');
    } catch (e) {}
  });

  // Toggle Menu Mobile
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpenIcon = document.getElementById('menu-icon-open');
  const menuCloseIcon = document.getElementById('menu-icon-close');

  function toggleMobileMenu(forceClose = false) {
    const shouldOpen = forceClose ? false : mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !shouldOpen);
    menuOpenIcon.classList.toggle('hidden', shouldOpen);
    menuCloseIcon.classList.toggle('hidden', !shouldOpen);
    mobileBtn.setAttribute('aria-expanded', String(shouldOpen));
  }

  mobileBtn.addEventListener('click', () => toggleMobileMenu());
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  // Filter Skills
  document.getElementById('skill-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.skill-filter-btn');
    if (!btn) return;
    document.querySelectorAll('.skill-filter-btn').forEach((b) => {
      b.className = 'skill-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all';
    });
    btn.className = 'skill-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-primary-600 text-white shadow-sm transition-all';
    renderSkills(btn.dataset.skillFilter);
  });

  // Filter Proyek
  document.getElementById('project-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.project-filter-btn');
    if (!btn) return;
    document.querySelectorAll('.project-filter-btn').forEach((b) => {
      b.className = 'project-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all';
    });
    btn.className = 'project-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-primary-600 text-white shadow-sm transition-all';
    renderProjects(btn.dataset.projectFilter);
  });

  // Event Delegasi untuk Tombol Detail Proyek
  document.getElementById('projects-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('.open-project-btn');
    if (btn) openProjectModal(btn.dataset.projectId);
  });

  document.getElementById('modal-close').addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeProjectModal();
  });

  // Validasi & Simulasi Pengiriman Form Kontak
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    feedback.classList.remove('hidden', 'text-rose-600', 'dark:text-rose-400', 'text-emerald-600', 'dark:text-emerald-400');

    if (!name || !email || !subject || !message) {
      feedback.textContent = 'Mohon lengkapi semua kolom sebelum mengirim.';
      feedback.classList.add('text-rose-600', 'dark:text-rose-400');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Format alamat email tidak valid.';
      feedback.classList.add('text-rose-600', 'dark:text-rose-400');
      return;
    }

    feedback.textContent = `Terima kasih, ${name}! Pesan Anda berhasil disimulasikan terkirim.`;
    feedback.classList.add('text-emerald-600', 'dark:text-emerald-400');
    contactForm.reset();
  });

  // Reveal saat Scroll & Highlight Navigasi Aktif
  const revealEls = document.querySelectorAll('.reveal');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => observer.observe(el));

  function updateActiveNav() {
    let currentId = 'home';
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});