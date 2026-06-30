(function () {
  'use strict';

  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const fadeElements = document.querySelectorAll('.fade-in');

  /* Scroll: navbar shadow */
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* Mobile menu toggle */
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  /* Close menu on link click */
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* Intersection Observer: fade-in on scroll */
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  fadeElements.forEach(function (el) {
    observer.observe(el);
  });

  /* Trigger hero fade-in immediately */
  var heroElements = document.querySelectorAll('.hero .fade-in');
  heroElements.forEach(function (el, i) {
    setTimeout(function () {
      el.classList.add('visible');
    }, 200 + i * 200);
  });

  /* Hero 3D scene: starfield */
  var canvas = document.getElementById('heroStars');
  var scene = document.getElementById('heroScene');

  if (canvas && scene) {
    var ctx = canvas.getContext('2d');
    var stars = [];
    var starCount = window.innerWidth < 768 ? 80 : 160;
    var animId = null;

    function resizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    function initStars() {
      stars = [];
      for (var i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.3,
          alpha: Math.random(),
          speed: Math.random() * 0.3 + 0.05,
          twinkle: Math.random() * Math.PI * 2
        });
      }
    }

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(function (s) {
        s.twinkle += 0.02;
        var a = s.alpha * (0.5 + 0.5 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
        ctx.fill();
        s.y -= s.speed;
        if (s.y < 0) {
          s.y = canvas.height;
          s.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(drawStars);
    }

    function setupScene() {
      resizeCanvas();
      initStars();
    }

    setupScene();
    drawStars();

    window.addEventListener('resize', function () {
      starCount = window.innerWidth < 768 ? 80 : 160;
      setupScene();
    });

    /* Subtle parallax on mouse move (desktop only) */
    if (window.matchMedia('(pointer: fine)').matches) {
      scene.addEventListener('mousemove', function (e) {
        var rect = scene.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var office = scene.querySelector('.office-3d');
        var portal = scene.querySelector('.cosmos-portal');
        if (office) {
          office.style.transform =
            'translateX(-55%) rotateX(' + (8 + y * 4) + 'deg) rotateY(' + (-12 + x * 6) + 'deg)';
        }
        if (portal) {
          portal.style.transform =
            'translateY(' + (y * -10) + 'px) translateX(' + (x * 10) + 'px) rotateZ(' + (x * 4) + 'deg)';
        }
      });

      scene.addEventListener('mouseleave', function () {
        var office = scene.querySelector('.office-3d');
        var portal = scene.querySelector('.cosmos-portal');
        if (office) office.style.transform = '';
        if (portal) portal.style.transform = '';
      });
    }
  }
})();
