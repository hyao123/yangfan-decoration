/* YANGFAN — main interactions */

(function () {
  'use strict';

  // Sticky header shadow
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    var backTop = document.getElementById('backTop');
    if (backTop) {
      if (window.scrollY > 500) {
        backTop.classList.add('show');
      } else {
        backTop.classList.remove('show');
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a nav link is tapped
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    // Close menu with Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // Project filter
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectItems = document.querySelectorAll('.project-item');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      projectItems.forEach(function (item) {
        var cat = item.getAttribute('data-cat');
        if (filter === 'all' || filter === cat) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // Contact form — opens WhatsApp with a prefilled inquiry (front-end only)
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form && note) {
    var isZh = (document.documentElement.getAttribute('lang') || '').indexOf('zh') === 0;
    var waUrl = 'https://wa.me/8618764601666';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        note.textContent = isZh ? '请完整填写所有必填项。' : 'Please complete all required fields.';
        return;
      }
      var name = form.querySelector('[name="name"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      var topicSel = form.querySelector('[name="topic"]');
      var topic = topicSel.options[topicSel.selectedIndex].text;
      var msg = form.querySelector('[name="message"]').value.trim();
      var text = isZh
        ? '您好，扬帆装饰！\n姓名：' + name + '\n邮箱：' + email + '\n咨询业务：' + topic + '\n留言：' + msg
        : 'Hello Yangfan Decoration!\nName: ' + name + '\nEmail: ' + email + '\nInterested in: ' + topic + '\nMessage: ' + msg;
      window.open(waUrl + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      note.textContent = isZh
        ? 'WhatsApp 正在打开并携带您的询盘；如未弹出，请直接拨打 187 6460 1666。'
        : "WhatsApp is opening with your inquiry. If it doesn't open, call us at +86 187 6460 1666.";
      form.reset();
    });
  }
})();
