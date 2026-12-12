/* 월성유통 홈페이지 — script.js
   메뉴 · 헤더 상태 · 부드러운 등장. 스크립트가 없어도 모든 내용은 보입니다. */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  /* 헤더 그림자 */
  var onScroll = function () {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 모바일 메뉴 */
  if (burger && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };

    burger.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) setMenu(false);
    });
  }

  /* 부드러운 등장 (지원하지 않으면 그대로 보임) */
  if ('IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section__head, .card, .about__body, .about__media, .why__list li, .scene figure, .blog__card, .contact__grid > *, .timeline'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach(function (el) {
      el.classList.add('js-reveal');
      io.observe(el);
    });

    /* 첫 화면 안에 있는 요소는 즉시 표시 */
    window.setTimeout(function () {
      document.querySelectorAll('.js-reveal:not(.is-in)').forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
      });
    }, 60);
  }

  /* 연도 */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
