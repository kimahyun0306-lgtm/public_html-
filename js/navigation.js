
/**
 * 공통 내비게이션 및 푸터 스크립트
 * 모바일 메뉴, 연락처, 배경음악 관리
 */

import { CONTACT_CONFIG } from './firebase-config.js';

// SVG 아이콘
const ICONS = {
  github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1.09 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
  close: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
};

// 토스트 메시지
export function showToast(message, duration = 3000) {
  let container = document.querySelector('.toast-container');

  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

// 헤더 및 내비게이션
export function renderHeader(activePage = '') {
  const headerElem = document.querySelector('.site-header');
  if (!headerElem) return;

  const navItems = [
    { name: 'HOME', href: 'index.html', key: 'home' },
    { name: 'ABOUT', href: 'about.html', key: 'about' },
    { name: 'PROJECTS', href: 'projects.html', key: 'projects' },
    { name: 'SKILLS', href: 'skills.html', key: 'skills' },
    { name: 'HOBBY', href: 'hobby.html', key: 'hobby' }
  ];

  const currentPath = window.location.pathname.toLowerCase();
  const currentFile = currentPath.split('/').pop() || 'index.html';

  const navHtml = navItems.map(item => {
    const isActive =
      activePage === item.key || currentFile === item.href;

    return `<li><a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}">${item.name}</a></li>`;
  }).join('');

  headerElem.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="logo" aria-label="김아현 포트폴리오 홈">
        KIM AHYEON<span>DATA SCIENCE</span>
      </a>

      <button class="mobile-nav-toggle"
        aria-label="메뉴 열기/닫기"
        aria-expanded="false">
        ${ICONS.menu}
      </button>

      <ul class="nav-links" id="primary-navigation">
        ${navHtml}
        <li>
          <a href="admin.html"
            class="nav-link-admin"
            title="관리자 전용">ADMIN</a>
        </li>
      </ul>
    </div>
  `;

  const toggleBtn =
    headerElem.querySelector('.mobile-nav-toggle');

  const navLinks =
    headerElem.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav-open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.innerHTML =
        isOpen ? ICONS.close : ICONS.menu;
    });

    document.addEventListener('click', (e) => {
      if (
        !headerElem.contains(e.target) &&
        navLinks.classList.contains('nav-open')
      ) {
        navLinks.classList.remove('nav-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = ICONS.menu;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        navLinks.classList.contains('nav-open')
      ) {
        navLinks.classList.remove('nav-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = ICONS.menu;
      }
    });
  }
}

// 푸터
export function renderFooter() {
  const footerElem = document.querySelector('.site-footer');
  if (!footerElem) return;

  footerElem.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-name">KIM AHYEON</div>

      <div class="footer-social-links">
        <a href="#"
          class="footer-icon-link js-contact-mail"
          title="이메일 문의"
          aria-label="이메일">
          ${ICONS.mail}
        </a>

        <a href="#"
          class="footer-icon-link js-contact-github"
          title="GitHub 프로필"
          aria-label="GitHub">
          ${ICONS.github}
        </a>
      </div>

      <div class="footer-copyright">
        © 2026 Kim Ahyeon. All rights reserved.
      </div>
    </div>
  `;

  setupContactLinks();
}

// 연락처 연결
export function setupContactLinks() {
  const mailLinks =
    document.querySelectorAll('.js-contact-mail');

  mailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (
        CONTACT_CONFIG.email &&
        CONTACT_CONFIG.email.trim() !== ''
      ) {
        link.href = `mailto:${CONTACT_CONFIG.email.trim()}`;
      } else {
        e.preventDefault();
        showToast('공개 이메일 주소 등록 전입니다.');
      }
    });
  });

  const githubLinks =
    document.querySelectorAll('.js-contact-github');

  githubLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (
        CONTACT_CONFIG.github &&
        CONTACT_CONFIG.github.trim() !== ''
      ) {
        link.href = CONTACT_CONFIG.github.trim();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      } else {
        e.preventDefault();
        showToast('GitHub 프로필 주소 등록 전입니다.');
      }
    });
  });
}

// 개인 홈페이지 배경음악
function setupBackgroundMusic() {
  if (location.pathname.endsWith('/admin.html')) return;
  if (document.getElementById('bgm-button')) return;

  const music = new Audio();

  music.loop = true;
  music.volume = 0.2;
  music.preload = 'auto';

  const savedTime = Number(
    sessionStorage.getItem('bgmTime') || 0
  );

  let wantsMusic =
    sessionStorage.getItem('bgmPlaying') === 'true';

  // 음악 버튼 생성
  const button = document.createElement('button');

  button.id = 'bgm-button';
  button.type = 'button';
  button.setAttribute('aria-label', '배경음악 재생');

  button.style.cssText = `
    position: fixed !important;
    bottom: 24px !important;
    left: 24px !important;
    right: auto !important;
    z-index: 99999 !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: #ffffff;
    color: #333333;
    border: 1px solid #dedbd5;
    border-radius: 50px;
    padding: 13px 20px;
    font-size: 14px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(0,0,0,0.10);
    transition: all 0.25s ease;
  `;

  button.innerHTML = '♫ &nbsp; Music &nbsp; ▶';

  document.body.appendChild(button);

  // 재생 상태 저장
  function saveMusicState() {
    sessionStorage.setItem(
      'bgmTime',
      String(music.currentTime)
    );

    sessionStorage.setItem(
      'bgmPlaying',
      String(wantsMusic)
    );
  }

  // 버튼 디자인 변경
  function updateButton() {
    if (!music.paused) {
      button.innerHTML = '♫ &nbsp; Music &nbsp; Ⅱ';
      button.style.background = '#293747';
      button.style.color = '#ffffff';
      button.setAttribute(
        'aria-label',
        '배경음악 일시정지'
      );
    } else {
      button.innerHTML = '♫ &nbsp; Music &nbsp; ▶';
      button.style.background = '#ffffff';
      button.style.color = '#333333';
      button.setAttribute(
        'aria-label',
        '배경음악 재생'
      );
    }
  }

  // 이전 페이지의 음악 재생 위치 복원
  music.addEventListener('loadedmetadata', () => {
    if (
      Number.isFinite(savedTime) &&
      savedTime > 0 &&
      savedTime < music.duration
    ) {
      music.currentTime = savedTime;
    }

    if (wantsMusic) {
      music.play().catch(() => {
        updateButton();
      });
    }
  }, { once: true });

  // 음악 재생 및 일시정지
  button.addEventListener('click', async () => {
    if (music.paused) {
      try {
        wantsMusic = true;
        await music.play();
      } catch (error) {
        wantsMusic = false;
        showToast('음악을 재생할 수 없습니다.');
      }
    } else {
      wantsMusic = false;
      music.pause();
    }

    saveMusicState();
    updateButton();
  });

  music.addEventListener('play', () => {
    wantsMusic = true;
    saveMusicState();
    updateButton();
  });

  music.addEventListener('pause', updateButton);

  music.addEventListener('timeupdate', saveMusicState);

  // 자동 재생이 차단된 경우 첫 화면 클릭 시 재개
  document.addEventListener('click', (e) => {
    if (
      wantsMusic &&
      music.paused &&
      !button.contains(e.target)
    ) {
      music.play().catch(() => {});
    }
  });

  // 페이지 이동 전 재생 위치 저장
  window.addEventListener('pagehide', saveMusicState);

  // 마우스 효과
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'translateY(-3px)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(0)';
  });

  // eBook 및 Motion Effect 실행 시 홈페이지 음악 정지
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href') || '';

    if (
      href.includes('p5-ebook') ||
      href.includes('p5-motion')
    ) {
      wantsMusic = false;
      music.pause();
      saveMusicState();
    }
  });

  // 음악 파일 연결
  music.src = new URL(
    '../assets/kulakovka-indie-rock-270437.mp3',
    import.meta.url
  ).href;
}

// 자동 초기화
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  setupBackgroundMusic();
});
// 배경음악 버튼 디자인 개선
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('bgm-button');
  if (!btn) return;

  btn.style.cssText += `
    background: #ffffff !important;
    color: #333333 !important;
    border: 1px solid #e0e0e0;
    border-radius: 60px;
    padding: 16px 20px;
    gap: 16px;
    bottom: 24px !important;
    left: 24px !important;
    right: auto !important;
    box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  `;

  function redesignButton() {
    const playing =
      btn.getAttribute('aria-label') ===
      '배경음악 일시정지';

    btn.innerHTML = `
      <svg width="24" height="24"
        viewBox="0 0 24 24" fill="none"
        stroke="#555555" stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="M9 18V5l12-2v13"/>
        <ellipse cx="6" cy="18" rx="3" ry="2"/>
        <ellipse cx="18" cy="16" rx="3" ry="2"/>
      </svg>

      <span style="text-align:left;">
        <span style="
          display:block;
          font-size:17px;
          font-weight:700;
          color:#171717;
          line-height:1.5;
        ">Indie Rock</span>

        <span style="
          display:block;
          font-size:14px;
          font-weight:400;
          color:#666666;
        ">Background Music</span>
      </span>

      <svg width="32" height="32"
        viewBox="0 0 24 24" fill="none"
        stroke="#343e4b" stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round">

        <circle cx="12" cy="12" r="10"/>

        ${playing
          ? '<path d="M10 8v8 M14 8v8"/>'
          : '<path d="M10 8l6 4-6 4z"/>'}

      </svg>
    `;
  }

  const observer = new MutationObserver(redesignButton);

  observer.observe(btn, {
    attributes: true,
    attributeFilter: ['aria-label']
  });

  redesignButton();
});