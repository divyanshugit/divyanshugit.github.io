// "On this page" outline: mobile disclosure toggle, scroll-spy, quiet reading
// progress bar, and back-to-top link for long-form blog posts (simple-post.njk).
(function () {
  'use strict';
  var nav = document.getElementById('toc');
  if (!nav) return;

  var toggle = nav.querySelector('.toc-toggle');
  var list = nav.querySelector('.toc-list');
  var bar = document.getElementById('toc-bar');
  var topLink = nav.querySelector('.toc-top');
  var links = [].slice.call(nav.querySelectorAll('.toc-list a[href^="#"]'));
  var prose = document.querySelector('.post .prose');
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var pairs = links.map(function (a) {
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    return { link: a, target: document.getElementById(id) };
  }).filter(function (p) { return p.target; });

  var activeLink = null;
  function setActive(link) {
    if (link === activeLink) return;
    if (activeLink) {
      activeLink.classList.remove('is-active');
      activeLink.removeAttribute('aria-current');
    }
    activeLink = link;
    if (activeLink) {
      activeLink.classList.add('is-active');
      activeLink.setAttribute('aria-current', 'true');
      // Keep the active item visible inside a scrollable desktop rail without moving the page.
      if (list && list.scrollHeight > list.clientHeight) {
        var lr = list.getBoundingClientRect();
        var ar = activeLink.getBoundingClientRect();
        if (ar.top < lr.top + 8 || ar.bottom > lr.bottom - 8) {
          list.scrollTop += (ar.top - lr.top) - (lr.height / 2) + (ar.height / 2);
        }
      }
    }
  }

  links.forEach(function (a) {
    a.addEventListener('click', function () {
      setActive(a);
      if (nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (topLink) {
    topLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced && reduced.matches ? 'auto' : 'smooth' });
    });
  }

  function update() {
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var docH = document.documentElement.scrollHeight;

    // Reading progress across the article body (0% at top of prose, 100% at end of prose)
    if (bar && prose) {
      var pr = prose.getBoundingClientRect();
      var start = y + pr.top - 120;
      var span = Math.max(1, prose.offsetHeight - vh * 0.55);
      var pct = Math.max(0, Math.min(1, (y - start) / span));
      bar.style.width = (pct * 100).toFixed(1) + '%';
    }

    if (topLink) {
      topLink.classList.toggle('is-on', y > 400);
    }

    if (!pairs.length) return;
    // Near the very bottom of the page, highlight the last section.
    if (y + vh >= docH - 24) {
      setActive(pairs[pairs.length - 1].link);
      return;
    }

    var current = null;
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i].target.getBoundingClientRect().top <= 128) {
        current = pairs[i].link;
      } else {
        break;
      }
    }
    setActive(current);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('hashchange', update);
  update();
})();
