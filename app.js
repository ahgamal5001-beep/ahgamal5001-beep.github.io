(function () {
  'use strict';

  var AR = {
    'skip': 'تخطَّ إلى المحتوى',
    'nav.work': 'الأعمال',
    'nav.skills': 'المهارات',
    'nav.experience': 'الخبرة',
    'nav.contact': 'تواصل',
    'nav.cv': 'السيرة',

    'hero.kicker': 'مطوّر واجهات أمامية · الرياض، السعودية',
    'hero.lede': 'أبني واجهات تتصرف زي التطبيقات: React وJavaScript، والتفاصيل الصغيرة اللي بتخلي الصفحة تبان متظبطة.',
    'hero.sub': 'تحت مشروعين نزّلتهم فعلاً، وكل واحد فيهم مباشر وتقدر تجربه. قدت الفريق في الاثنين، وأبحث عن وظيفة في تطوير الواجهات الأمامية بالرياض أكمل فيها الشغل ده على منتج حقيقي.',
    'hero.cv': 'تحميل السيرة الذاتية',
    'hero.work': 'شوف الأعمال',
    'facts.live': 'مشروعان مباشران',
    'facts.projects': 'مشروعًا في التدريب',
    'facts.months': 'أشهر في EraaSoft',

    'card.open': 'متاح للعمل',
    'card.role': 'مطوّر واجهات أمامية',
    'card.loc': 'مقر الإقامة',
    'card.locvalue': 'الرياض، السعودية',
    'card.degree': 'المؤهل',
    'card.degreevalue': 'نظم معلومات الأعمال، 2026',
    'card.grade': 'التقدير',
    'card.gradevalue': 'جيد جدًا',
    'card.stack': 'التقنيات',
    'card.f3': 'الرياض',

    'work.eyebrow': 'أعمال مختارة',
    'work.title': 'مشروعان، وكلاهما مباشر',
    'work.sub': 'اضغط على أي واحد فيهم. الصور دي من المواقع نفسها، متاخدة الأسبوع ده، مش تصميم تخيلي.',
    'work.live': 'افتح الموقع المباشر',
    'work.demo': 'افتح النسخة التجريبية',
    'work.code': 'الكود',

    'sc1.meta': 'قائد الفريق · مشروع التخرج من EraaSoft',
    'sc1.what': 'واجهة متجر تقني: سلايدر رئيسي، وتنقّل أقسام مبني من واجهة المنتجات، وخمسة كاروسيلات منتجات ببطاقات السعر والتقييم. المنتجات بتيجي من واجهة برمجية خارجية وقت التشغيل، والسلة وإتمام الشراء شغالين بالكامل على الواجهة الأمامية.',
    'sc1.problem': 'المشكلة: كتالوج كبير ومفيش سيرفر. كل كارت وسعر وتقييم بييجي من الـAPI، والصفحة لازم تفضل سريعة وهي بتفلتر وبتتحرك وبتشيل السلة في الذاكرة.',
    'sc2.meta': 'قائد الفريق · مشروع التخرج',
    'sc2.what': 'نظام عيادة بمناطق منفصلة للمريض والطبيب والإدارة: حجز بالقسم والطبيب والميعاد، وملفات طبية لكل مريض، ومساعد أعراض بالذكاء الاصطناعي يجاوب بالمصري.',
    'sc2.problem': 'المشكلة: حجز العيادة عادةً مكالمة تليفون، والمساعد لازم يبان زي إنسان مش استمارة. بيسأل عن الأعراض بالمصري، وبيقول امتى الحالة محتاجة طبيب مش شات.',
    'sc2.note': 'الرابط المباشر نسخة ساكنة من نفس الشاشات ببيانات تجريبية، لأن GitHub Pages مش بتشغّل PHP.',

    'about.eyebrow': 'نبذة',
    'about.title': 'واجهات أمامية، وخلفية إدارة أعمال',
    'about.p1': 'خلصت بكالوريوس نظم معلومات الأعمال سنة 2026 بتقدير جيد جدًا، وستة أشهر تدريب في تطوير الواجهات الأمامية في EraaSoft، وشهادة تطوير واجهات من نقابة المهندسين. والمشروعين اللي فوق كانوا مشاريع فريق وأنا قائد الفريق.',
    'about.p2': 'بشتغل بـ HTML وCSS وBootstrap وJavaScript وReact، وأقدر أمشي مع باك إند PHP وSQL لما المشروع يحتاج. يهمني التجاوب وسهولة القراءة، وإني أصلّح الأخطاء الصغيرة اللي بتخلي الصفحة تبان بايظة على الموبايل.',

    'skills.eyebrow': 'المهارات',
    'skills.title': 'التقنيات اللي أشتغل بيها',
    'sk.web': 'تطوير الويب',
    'sk.practices': 'الممارسات',
    'sk.rwd': 'تصميم متجاوب',
    'sk.comp': 'واجهات مبنية على المكوّنات',
    'sk.browser': 'اختبار على المتصفحات',
    'sk.tools': 'الأدوات',
    'sk.soft': 'مهارات شخصية',
    'sk.lead': 'قيادة فريق',
    'sk.problem': 'حل المشكلات',
    'sk.team': 'العمل الجماعي',
    'sk.comm': 'التواصل',
    'sk.langs': 'اللغات',
    'sk.ar': 'العربية',
    'sk.native': 'اللغة الأم',
    'sk.en': 'الإنجليزية',
    'sk.inter': 'متوسط',
    'sk.learning': 'بتعلم دلوقتي',
    'sk.pyname': 'بايثون',
    'sk.py': 'قيد التعلّم — الأساسيات',

    'exp.eyebrow': 'الخبرة والتعليم',
    'exp.title': 'تدريب، وبعده شهادة جامعية',
    'exp.date': '6 أشهر · اكتمل في سبتمبر 2025',
    'exp.role': 'متدرب تطوير واجهات أمامية',
    'exp.b1': 'سلّمت أكثر من 24 مشروعًا، ببناء صفحات متجاوبة من تصاميم جاهزة باستخدام شبكة Bootstrap ومكوّناتها.',
    'exp.b2': 'أضفت ميزات تفاعلية بـ JavaScript: التلاعب بالـ DOM والأحداث والتحقق من النماذج، ومكوّنات React قابلة لإعادة الاستخدام.',
    'exp.b3': 'عملت على مهام بأسلوب العملاء داخل فريق، باستخدام فروع Git وطلبات الدمج على GitHub لإدارة الإصدارات ومراجعة الكود.',
    'exp.b4': 'أصلحت أخطاء التخطيط والتجاوب حتى تعمل الصفحات على الموبايل والتابلت والديسكتوب.',
    'edu.degree': 'بكالوريوس نظم معلومات الأعمال',
    'edu.school': 'أكاديمية طيبة · التقدير: جيد جدًا',
    'cert.c1': 'شهادة تطوير الواجهات الأمامية',
    'cert.c2': 'شهادة تطوير الواجهات الأمامية',
    'cert.c2org': 'نقابة المهندسين',

    'cv.title': 'السيرة الذاتية في صفحة واحدة',
    'cv.sub': 'نفس الكلام اللي هنا، في PDF تقدر تبعته لأي حد.',
    'cv.btn': 'تحميل السيرة الذاتية (PDF)',

    'contact.eyebrow': 'تواصل',
    'contact.title': 'أبحث عن وظيفة في تطوير الواجهات الأمامية بالرياض',
    'contact.sub': 'متاح للعمل من المكتب أو بنظام هجين. أسرع طريقة للوصول إليّ الإيميل أو رسالة على الرقم أدناه.',
    'contact.email': 'راسلني',
    'contact.wa': 'رسالة واتساب',
    'contact.emailLabel': 'الإيميل',
    'contact.phoneLabel': 'الموبايل',
    'contact.locLabel': 'الموقع',
    'contact.locValue': 'الرياض، السعودية',
    'foot.cv': 'السيرة الذاتية (PDF)'
  };

  var TITLES = {
    en: 'Ahmed Gamal — Front-End Developer, Riyadh',
    ar: 'أحمد جمال — مطوّر واجهات أمامية، الرياض'
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var en = {};
  nodes.forEach(function (el) {
    en[el.getAttribute('data-i18n')] = el.innerHTML;
  });

  var heroName = document.querySelector('.hero-copy h1');
  var cardName = document.querySelector('.idcard h2');
  var brandName = document.querySelector('.brand-name');
  var langLabel = document.getElementById('langLabel');
  var toggle = document.getElementById('langToggle');

  if (heroName) en['__name'] = heroName.innerHTML;

  function apply(lang) {
    var rtl = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = TITLES[lang] || TITLES.en;

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = rtl ? AR[key] : en[key];
      if (val != null) el.innerHTML = val;
    });

    if (heroName) heroName.innerHTML = rtl ? 'أحمد <span class="grad">جمال</span>' : en['__name'];
    if (cardName) cardName.textContent = rtl ? 'أحمد جمال' : 'Ahmed Gamal';
    if (brandName) brandName.textContent = rtl ? 'أحمد جمال' : 'Ahmed Gamal';
    if (langLabel) langLabel.textContent = rtl ? 'English' : 'العربية';
    if (toggle) toggle.setAttribute('aria-label', rtl ? 'Switch to English' : 'التبديل إلى العربية');

    try { localStorage.setItem('ag-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('ag-lang'); } catch (e) {}
  if (saved !== 'ar') saved = 'en';
  apply(saved);

  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(document.documentElement.lang === 'ar' ? 'en' : 'ar');
    });
  }

  /* --- pointer tilt on the hero card --- */
  var tilt = document.getElementById('tilt');
  var stage = tilt && tilt.parentElement;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (tilt && stage && fine && !reduce) {
    var raf = null;
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        tilt.classList.add('active');
        tilt.style.setProperty('--ry', (px * 13).toFixed(2) + 'deg');
        tilt.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg');
      });
    });
    stage.addEventListener('pointerleave', function () {
      if (raf) cancelAnimationFrame(raf);
      tilt.classList.remove('active');
      tilt.style.setProperty('--ry', '0deg');
      tilt.style.setProperty('--rx', '0deg');
    });
  }

  /* --- reveal on scroll --- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* --- nav border on scroll --- */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
