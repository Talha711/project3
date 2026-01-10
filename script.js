document.addEventListener('DOMContentLoaded', () => {
  const qs = s => document.querySelector(s);
  const qsa = s => document.querySelectorAll(s);

  const hamburger = qs('#hamburger');
  const sidebar = qs('#sidebar');
  const sidebarClose = qs('#sidebarClose');
  const sideToggles = qsa('.side-toggle');

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.add('open');
      sidebar.setAttribute('aria-hidden', 'false');
    });
  }

  if (sidebarClose && sidebar) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebar.setAttribute('aria-hidden', 'true');
    });
  }

  if (sidebar && hamburger) {
    document.addEventListener('click', e => {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
        sidebar.setAttribute('aria-hidden', 'true');
      }
    });
  }

  sideToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const el = qs(`#${btn.dataset.target}`);
      if (!el) return;

      const open = el.style.display === 'block';
      el.style.display = open ? 'none' : 'block';
      btn.textContent = open ? '+' : '-';
    });
  });

  qsa('.side-sub').forEach(s => (s.style.display = 'none'));

  qsa('.has-dropdown > a').forEach(link => {
    link.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();

        const dd = link.parentElement?.querySelector('.dropdown');
        if (!dd) return;

        const open = dd.style.opacity === '1';

        dd.style.opacity = open ? '0' : '1';
        dd.style.transform = open ? 'translateY(12px)' : 'translateY(0)';
        dd.style.pointerEvents = open ? 'none' : 'auto';
      }
    });
  });
});

if (document.getElementById('projects-container')) {
  const allProjects = [
    { img: 'homepicture/project5.png', title: 'Floride Chemicals Factory', type: 'interior' },
    { img: 'homepicture/project6.png', title: 'Floride Chemicals Factory', type: 'interior' },
    { img: 'homepicture/project1.png', title: 'Floride Chemicals Factory', type: 'interior' },
    { img: 'homepicture/project2.png', title: 'Floride Chemicals Factory', type: 'interior' },
    { img: 'homepicture/project3.png', title: 'Floride Chemicals Factory', type: 'interior' },
    { img: 'homepicture/project4.png', title: 'Floride Chemicals Factory', type: 'interior' },

    { img: 'homepicture/project3.png', title: 'Floride Chemicals Factory', type: 'recent' },
    { img: 'homepicture/project4.png', title: 'Floride Chemicals Factory', type: 'recent' },
    { img: 'homepicture/project1.png', title: 'Floride Chemicals Factory', type: 'recent' },
    { img: 'homepicture/project2.png', title: 'Floride Chemicals Factory', type: 'recent' },
    { img: 'homepicture/project5.png', title: 'Floride Chemicals Factory', type: 'recent' },
    { img: 'homepicture/project6.png', title: 'Floride Chemicals Factory', type: 'recent' },

    { img: 'homepicture/project1.png', title: 'Floride Chemicals Factory', type: 'big' },
    { img: 'homepicture/project2.png', title: 'Floride Chemicals Factory', type: 'big' },
    { img: 'homepicture/project3.png', title: 'Floride Chemicals Factory', type: 'big' },
    { img: 'homepicture/project4.png', title: 'Floride Chemicals Factory', type: 'big' },
    { img: 'homepicture/project5.png', title: 'Floride Chemicals Factory', type: 'big' },
    { img: 'homepicture/project6.png', title: 'Floride Chemicals Factory', type: 'big' },

    { img: 'homepicture/project1.png', title: 'Floride Chemicals Factory', type: 'park' },
    { img: 'homepicture/project2.png', title: 'Floride Chemicals Factory', type: 'park' },
    { img: 'homepicture/project3.png', title: 'Floride Chemicals Factory', type: 'park' },
    { img: 'homepicture/project4.png', title: 'Floride Chemicals Factory', type: 'park' },
    { img: 'homepicture/project5.png', title: 'Floride Chemicals Factory', type: 'park' },
    { img: 'homepicture/project6.png', title: 'Floride Chemicals Factory', type: 'park' }
  ];

  let currentStart = 0;
  const perPage = 6;

  function loadProjects(filter = 'all') {
    const container = document.getElementById('projects-container');
    if (!container) return;

    container.innerHTML = '';

    const filtered =
      filter === 'all'
        ? allProjects
        : allProjects.filter(p => p.type === filter);

    filtered.slice(currentStart, currentStart + perPage).forEach(item => {
      container.innerHTML += `
        <div class="project-box">
          <img src="${item.img}">
          <div class="hover-info">
            <span>${item.title}</span>
            <div class="plus-btn" onclick="openPage()">
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>
        </div>
      `;
    });
  }

  window.openPage = () => (window.location.href = 'project-detail.html');

  loadProjects();

  document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filter.active')?.classList.remove('active');
      btn.classList.add('active');
      currentStart = 0;
      loadProjects(btn.dataset.filter);
    });
  });
}

const readBtn = document.getElementById('readMoreBtn');
const topSection = document.getElementById('topSection');

if (readBtn && topSection) {
  readBtn.addEventListener('click', () => {
    topSection.scrollIntoView({ behavior: 'smooth' });
  });
}

function animateSlide(direction) {
  const slide = document.querySelector('.slide');
  if (!slide) return;

  slide.style.transition = '0.6s ease';

  if (direction === 'right') {
    slide.style.transform = 'translateX(100%)';
    slide.style.opacity = '0';

    setTimeout(() => {
      slide.style.transition = 'none';
      slide.style.transform = 'translateX(-100%)';

      setTimeout(() => {
        slide.style.transition = '0.6s ease';
        slide.style.transform = 'translateX(0)';
        slide.style.opacity = '1';
      }, 50);
    }, 600);
  }

  if (direction === 'left') {
    slide.style.transform = 'translateX(-100%)';
    slide.style.opacity = '0';

    setTimeout(() => {
      slide.style.transition = 'none';
      slide.style.transform = 'translateX(100%)';

      setTimeout(() => {
        slide.style.transition = '0.6s ease';
        slide.style.transform = 'translateX(0)';
        slide.style.opacity = '1';
      }, 50);
    }, 600);
  }
}

const rightBtn = document.getElementById('rightBtn');
const leftBtn = document.getElementById('leftBtn');

if (rightBtn && leftBtn) {
  rightBtn.addEventListener('click', () => animateSlide('left'));
  leftBtn.addEventListener('click', () => animateSlide('right'));
}

(() => {
  const slide = document.querySelector('.slide');
  if (!slide) return;

  let startX = 0;
  let dragging = false;

  slide.addEventListener('mousedown', e => {
    startX = e.clientX;
    dragging = true;
  });

  slide.addEventListener('mouseup', e => {
    if (!dragging) return;
    handleSwipe(e.clientX);
    dragging = false;
  });

  slide.addEventListener('mouseleave', () => (dragging = false));

  slide.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  slide.addEventListener('touchend', e => {
    handleSwipe(e.changedTouches[0].clientX);
  });

  function handleSwipe(endX) {
    const diff = endX - startX;
    if (Math.abs(diff) < 50) return;
    diff < 0 ? animateSlide('left') : animateSlide('right');
  }
})();

document.querySelectorAll('a').forEach(a => a.setAttribute('target', '_self'));

const defaultHeader = document.getElementById('headerDefault');
const stickyHeader = document.getElementById('headerSticky');

if (defaultHeader && stickyHeader) {
  window.addEventListener('scroll', () => {
    const active = window.scrollY > 200;
    defaultHeader.classList.toggle('hide', active);
    stickyHeader.classList.toggle('active', active);
  });
}

const loader = document.getElementById('pageLoader');
const MIN_TIME = 3000;
let canHide = false;

document.addEventListener('DOMContentLoaded', () => {
  loader.style.display = 'flex';
  lockLoader();
});

window.addEventListener('load', tryHide);

window.addEventListener('beforeunload', () => {
  loader.style.display = 'flex';
  canHide = false;
  lockLoader();
});

function lockLoader() {
  setTimeout(() => {
    canHide = true;
  }, MIN_TIME);
}

function tryHide() {
  if (canHide) {
    loader.style.display = 'none';
  } else {
    setTimeout(tryHide, 50);
  }
}

function scrollTopPage() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.page-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.querySelectorAll('.scrollToTop').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const replyForm = document.getElementById('replyForm');

if (replyForm) {
  replyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Message Sent Successfully!');
    this.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});

document.querySelectorAll('.ca-progress').forEach(bar => {
  const width = bar.getAttribute('data-width');
  setTimeout(() => {
    bar.style.width = width + '%';
  }, 200);
});

const images = document.querySelectorAll('.zg-gallery-img');
const overlay = document.getElementById('zgOverlay');
const overlayImg = document.getElementById('zgOverlayImg');

images.forEach(img => {
  img.addEventListener('click', () => {
    overlay.style.display = 'flex';
    overlayImg.src = img.src;
  });
});

overlay.addEventListener('click', () => {
  overlay.style.display = 'none';
  overlayImg.src = '';
});

document.querySelectorAll('.tf-radio').forEach(label => {
  const input = label.querySelector('input');
  const btn = label.querySelector('.tf-radio-btn');

  if (input.disabled) return;

  label.addEventListener('click', e => {
    e.preventDefault();

    if (input.checked) {
      input.checked = false;
      btn.classList.remove('tf-dark-active');
    } else {
      document
        .querySelectorAll('.tf-radio input')
        .forEach(i => (i.checked = false));

      document
        .querySelectorAll('.tf-radio-btn')
        .forEach(b => b.classList.remove('tf-dark-active'));

      input.checked = true;

      if (btn.classList.contains('tf-dark')) {
        btn.classList.add('tf-dark-active');
      }
    }
  });
});
