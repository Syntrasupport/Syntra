/* ==========================================================================
   SYNTRA — Interactive Frontend Logic
   WhatsApp Admissions: +20 106 905 3573 (https://wa.me/201069053573)
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '201069053573';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (EN / AR — Guidelines p.11 & p.16)
     ------------------------------------------------------------------------ */
  let currentLang = 'en';

  const I18N = {
    en: {
      'nav.soc': 'SOC Diploma',
      'nav.curriculum': 'Curriculum',
      'nav.lab': 'Live SOC Lab',
      'nav.tracks': 'Tracks',
      'nav.about': 'About',
      'nav.enroll': 'Subscribe',
      'nav.cta': 'WhatsApp Us',
      'hero.eyebrow': 'TRACK 01 · FLAGSHIP · ENROLLMENT OPEN',
      'hero.titleStart': 'Secure the',
      'hero.titleGold': 'Century.',
      'hero.subtitle':
        'Syntra launches with our flagship <strong class="text-ivory">SOC Diploma</strong> — practical, mentor-led Security Operations Center training designed to turn ambitious learners into job-ready cyber defenders.',
      'hero.ctaPrimary': 'Subscribe & Details on WhatsApp',
      'hero.ctaSecondary': 'Explore SOC Curriculum',
      'hero.m1': 'Flagship Launch: SOC Diploma',
      'hero.m2': 'Hands-On Labs & Real Tools',
      'hero.m3': 'Core Tech Tracks Roadmap',
      'preview.tabTerminal': 'SOC Telemetry',
      'preview.tabBadge': 'Learner ID',
      'preview.clickAction': 'Inspect an alert vector:',
      'preview.namePrompt': 'Preview your Syntra Learner ID:',
      'soc.status': 'ENROLLMENT OPEN',
      'soc.title': 'SOC Diploma — Security Operations Center',
      'soc.lead':
        'Learn it. Build it. Defend it. Our inaugural diploma prepares you for Tier-1 & Tier-2 SOC Analyst roles through real telemetry, incident triage, and live blue-team simulations — guided by practicing security engineers.',
      'soc.o1Title': '24/7 Defense Mindset',
      'soc.o1Desc': 'Understand attacker TTPs through MITRE ATT&CK and spot threats before they escalate.',
      'soc.o2Title': 'SIEM & Log Mastery',
      'soc.o2Desc': 'Build queries, correlate alerts, and investigate Windows, Linux, and network logs.',
      'soc.o3Title': 'Incident Response Playbooks',
      'soc.o3Desc': 'Contain phishing, malware, and credential attacks with structured analyst reporting.',
      'soc.o4Title': 'Career-Ready Portfolio',
      'soc.o4Desc': 'Graduate with documented lab investigations, detection rules, and mock SOC interviews.',
      'curr.eyebrow': '7 CORE MODULES',
      'curr.title': 'SOC Diploma Curriculum',
      'curr.desc':
        'Select any of our 7 core modules below to inspect the hands-on skills, tools, and terminal workflows covered in the SOC Diploma.',
      'curr.m1Name': 'Networking Fundamentals for SOC',
      'curr.m2Name': 'Active Directory & Windows Fundamentals',
      'curr.m3Name': 'Linux Administration I',
      'curr.m4Name': 'CyberOps',
      'curr.m5Name': 'SANS SEC450',
      'curr.m6Name': 'SIEM Solutions',
      'curr.m7Name': 'Introduction to Incident Response & Digital Forensics',
      'curr.topicsLabel': 'Core Topics',
      'curr.toolsLabel': 'Tools & Lab Focus',
      'curr.askWa': 'Request Full Syllabus on WhatsApp',
      'lab.eyebrow': 'INTERACTIVE CHALLENGE',
      'lab.title': 'Step Into the SOC Analyst Seat',
      'lab.desc':
        'We teach by building, breaking, and fixing. Try triaging 3 real-world security alerts right now to experience how a Syntra SOC learner thinks.',
      'lab.joinWa': 'Start Your SOC Diploma on WhatsApp',
      'lab.retry': 'Retry Simulation',
      'tracks.eyebrow': 'THE SYNTRA ECOSYSTEM',
      'tracks.title': 'Learning Tracks',
      'tracks.desc':
        'Cybersecurity leads every discipline we teach. We are launching first with the SOC Diploma, followed by our upcoming technology tracks.',
      'tracks.t1Kicker': 'FLAGSHIP TRACK · ENROLLING NOW',
      'tracks.t1Title': 'Cybersecurity',
      'tracks.t1Copy':
        'Defend systems, networks and data. The skill that secures everything else. Launching now with the <strong>SOC Diploma</strong>.',
      'tracks.t1Cta': 'Enroll in SOC Diploma',
      'tracks.t2Title': 'Artificial Intelligence',
      'tracks.t2Copy': 'Build intelligent systems with security-first architecture.',
      'tracks.t3Title': 'Data Science',
      'tracks.t3Copy': 'Turn raw data into clear, defensible decisions.',
      'tracks.t4Title': 'Web Development',
      'tracks.t4Copy': 'Build secure, modern web applications from the ground up.',
      'tracks.t5Title': 'More Tracks',
      'tracks.t5Copy': 'The century keeps evolving. New specialized diplomas ahead.',
      'tracks.comingSoon': 'Coming Soon',
      'tracks.roadmap': 'Roadmap',
      'tracks.notify': 'Notify me →',
      'tracks.inquire': 'Ask on WhatsApp →',
      'about.eyebrow': 'WHO WE ARE',
      'about.title': 'Built on a Security-First Mindset',
      'about.desc':
        'For ambitious learners who want a career in technology, Syntra is the learning center that puts security first across every track.',
      'about.missionLabel': 'OUR MISSION',
      'about.mission':
        'To equip learners with practical, job-ready technology skills, led by a security-first mindset, so they can build and protect the world they will work in.',
      'about.visionLabel': 'OUR VISION',
      'about.vision':
        'To be the most trusted name in secure, practical tech education: the place where the people who secure the century are trained.',
      'about.v1Title': 'Security First',
      'about.v1Desc': 'Every track carries a protective mindset.',
      'about.v2Title': 'Practical Mastery',
      'about.v2Desc': 'We teach by building, breaking and fixing.',
      'about.v3Title': 'Integrity',
      'about.v3Desc': 'Honest standards, honest results.',
      'about.v4Title': 'Curiosity',
      'about.v4Desc': 'Always learning, always asking why.',
      'about.v5Title': 'Excellence',
      'about.v5Desc': 'Premium quality in every detail.',
      'enroll.eyebrow': 'DIRECT ADMISSIONS',
      'enroll.title': 'Subscribe to the SOC Diploma',
      'enroll.desc':
        'Ready to join or have questions about schedule, fees, or prerequisites? Customize your inquiry below and continue directly to our WhatsApp admissions desk.',
      'enroll.nameLabel': 'Your Name',
      'enroll.levelLabel': 'Current Background',
      'enroll.intentLabel': 'What would you like to do?',
      'enroll.submitBtn': 'Continue to WhatsApp Chat',
      'faq.eyebrow': 'FREQUENT QUESTIONS',
      'faq.title': 'Everything You Need to Know',
      'faq.q1': 'Do I need prior cybersecurity experience for the SOC Diploma?',
      'faq.a1':
        'No prior security job experience is required. Our first three modules build your Networking, Windows & Active Directory, and Linux fundamentals from the ground up before moving into CyberOps, SIEM, and Incident Response.',
      'faq.q2': 'Is the training theoretical or practical?',
      'faq.a2':
        'Practical mastery is one of our core values. Every concept is paired with hands-on labs, real log datasets, packet captures, and simulated SOC triage exercises.',
      'faq.q3': 'How do I subscribe and confirm my seat?',
      'faq.a3':
        'Click any WhatsApp button on this page to message our admissions team directly at +20 106 905 3573. You will receive the full syllabus, upcoming schedule, tuition options, and registration steps.',
      'faq.q4': 'When will AI, Data Science, and Web Development launch?',
      'faq.a4':
        'We are launching Syntra with our flagship Cybersecurity SOC Diploma first, with AI, Data Science, and Web Development tracks following next. Message us on WhatsApp to join the priority waitlist.',
      'footer.slogan': 'We make sure to secure the century.',
      'footer.admissions': 'WHATSAPP ADMISSIONS',
      'float.wa': 'Subscribe via WhatsApp'
    },
    ar: {
      'nav.soc': 'دبلومة SOC',
      'nav.curriculum': 'المنهج',
      'nav.lab': 'مختبر SOC التفاعلي',
      'nav.tracks': 'المسارات',
      'nav.about': 'عن سينترا',
      'nav.enroll': 'اشترك الآن',
      'nav.cta': 'تواصل واتساب',
      'hero.eyebrow': 'المسار 01 · البرنامج الرئيسي · التسجيل متاح الآن',
      'hero.titleStart': 'نؤمّن',
      'hero.titleGold': 'المستقبل.',
      'hero.subtitle':
        'تنطلق سينترا ببرنامجها الرئيسي <strong class="text-ivory">دبلومة SOC</strong> — تدريب عملي متكامل على عمليات الأمن السيبراني يؤهلك لتصبح محلل دفاع سيبراني جاهزاً لسوق العمل.',
      'hero.ctaPrimary': 'اشترك واعرف التفاصيل عبر واتساب',
      'hero.ctaSecondary': 'استكشف منهج الدبلومة',
      'hero.m1': 'الإطلاق الأول: دبلومة SOC',
      'hero.m2': 'تطبيق عملي وأدوات حقيقية',
      'hero.m3': 'مسارات تقنية متكاملة قادمة',
      'preview.tabTerminal': 'مراقبة SOC',
      'preview.tabBadge': 'بطاقة المتدرب',
      'preview.clickAction': 'افحص نوع التنبيه:',
      'preview.namePrompt': 'عاين بطاقة متدرب سينترا باسمك:',
      'soc.status': 'التسجيل مفتوح',
      'soc.title': 'دبلومة SOC — مركز العمليات الأمنية',
      'soc.lead':
        'تعلّم. طبّق. دافع. تؤهلك دبلومتنا الأولى لأدوار محلل SOC المستوى الأول والثاني عبر تحليل السجلات الفعلية، فرز الحوادث، ومحاكاة الهجمات بإشراف مهندسي أمن ممارسين.',
      'soc.o1Title': 'عقلية الدفاع المستمر',
      'soc.o1Desc': 'فهم أساليب المهاجمين عبر إطار MITRE ATT&CK واكتشاف التهديدات مبكراً.',
      'soc.o2Title': 'إتقان SIEM وتحليل السجلات',
      'soc.o2Desc': 'كتابة استعلامات البحث وربط التنبيهات وتحليل سجلات Windows و Linux والشبكات.',
      'soc.o3Title': 'خطط الاستجابة للحوادث',
      'soc.o3Desc': 'احتواء هجمات التصيد والبرمجيات الخبيثة وكتابة تقارير الحوادث باحترافية.',
      'soc.o4Title': 'ملف أعمال جاهز للتوظيف',
      'soc.o4Desc': 'تخرج بتحقيقات عملية موثقة وقواعد كشف وتدريب على مقابلات العمل.',
      'curr.eyebrow': '7 وحدات أساسية متكاملة',
      'curr.title': 'منهج دبلومة SOC',
      'curr.desc': 'اختر أي وحدة من الوحدات السبع لاستعراض المهارات العملية والأدوات وسيناريوهات المختبرات.',
      'curr.m1Name': 'أساسيات الشبكات لمحلل SOC',
      'curr.m2Name': 'أساسيات Windows و Active Directory',
      'curr.m3Name': 'إدارة أنظمة Linux المستوى الأول',
      'curr.m4Name': 'عمليات الأمن السيبراني (CyberOps)',
      'curr.m5Name': 'منهج SANS SEC450 لعمليات الدفاع',
      'curr.m6Name': 'حلول وإدارة أنظمة SIEM',
      'curr.m7Name': 'مدخل إلى الاستجابة للحوادث والتحقيق الجنائي الرقمي',
      'curr.topicsLabel': 'المحاور الأساسية',
      'curr.toolsLabel': 'الأدوات والمختبرات',
      'curr.askWa': 'اطلب المنهج الكامل عبر واتساب',
      'lab.eyebrow': 'تحدٍّ تفاعلي',
      'lab.title': 'اختبر نفسك في مقعد محلل SOC',
      'lab.desc':
        'نحن نعلّم عبر البناء والاختبار والمعالجة. جرّب تحليل 3 تنبيهات أمنية واقعية الآن.',
      'lab.joinWa': 'ابدأ دبلومة SOC عبر واتساب',
      'lab.retry': 'إعادة المحاكاة',
      'tracks.eyebrow': 'منظومة سينترا',
      'tracks.title': 'المسارات التعليمية',
      'tracks.desc':
        'يتصدر الأمن السيبراني جميع مساراتنا. نبدأ بدبلومة SOC وتليها مسارات التكنولوجيا المتقدمة.',
      'tracks.t1Kicker': 'المسار الرئيسي · متاح الآن',
      'tracks.t1Title': 'الأمن السيبراني',
      'tracks.t1Copy': 'حماية الأنظمة والشبكات والبيانات. البداية الآن مع <strong>دبلومة SOC</strong>.',
      'tracks.t1Cta': 'سجّل في دبلومة SOC',
      'tracks.t2Title': 'الذكاء الاصطناعي',
      'tracks.t2Copy': 'بناء أنظمة ذكية بهندسة تضع الأمان أولاً.',
      'tracks.t3Title': 'علم البيانات',
      'tracks.t3Copy': 'تحويل البيانات الخام إلى قرارات دقيقة وموثوقة.',
      'tracks.t4Title': 'تطوير الويب',
      'tracks.t4Copy': 'بناء تطبيقات ويب حديثة وآمنة من الأساس.',
      'tracks.t5Title': 'مسارات إضافية',
      'tracks.t5Copy': 'التكنولوجيا تتطور باستمرار، والمزيد من الدبلومات في الطريق.',
      'tracks.comingSoon': 'قريباً',
      'tracks.roadmap': 'قيد الإعداد',
      'tracks.notify': 'أخبرني عند الإطلاق ←',
      'tracks.inquire': 'اسأل عبر واتساب ←',
      'about.eyebrow': 'من نحن',
      'about.title': 'مركز تعليمي بعقلية الأمان أولاً',
      'about.desc':
        'للمتعلمين الطموحين الساعين لمسيرة تقنية حقيقية، سينترا تضع الأمن السيبراني في قلب كل مسار.',
      'about.missionLabel': 'رسالتنا',
      'about.mission':
        'تزويد المتعلمين بمهارات تقنية عملية وجاهزة لسوق العمل، تقودها عقلية الأمان أولاً، ليتمكنوا من بناء وحماية العالم الرقمي.',
      'about.visionLabel': 'رؤيتنا',
      'about.vision':
        'أن نكون الاسم الأكثر ثقة في التعليم التقني العملي والآمن: المكان الذي يتدرب فيه حماة المستقبل.',
      'about.v1Title': 'الأمان أولاً',
      'about.v1Desc': 'كل مسار يحمل عقلية الحماية.',
      'about.v2Title': 'الإتقان العملي',
      'about.v2Desc': 'نتعلّم عبر البناء والاختبار والإصلاح.',
      'about.v3Title': 'النزاهة',
      'about.v3Desc': 'معايير صادقة ونتائج حقيقية.',
      'about.v4Title': 'الشغف بالمعرفة',
      'about.v4Desc': 'تعلّم مستمر وسؤال دائم عن السبب.',
      'about.v5Title': 'التميّز',
      'about.v5Desc': 'جودة رفيعة في كل تفصيلة.',
      'enroll.eyebrow': 'التسجيل المباشر',
      'enroll.title': 'اشترك في دبلومة SOC',
      'enroll.desc':
        'جاهز للانضمام أو لديك استفسار حول المواعيد والرسوم؟ جهّز رسالتك وانتقل مباشرة إلى محادثة القبول عبر واتساب.',
      'enroll.nameLabel': 'الاسم',
      'enroll.levelLabel': 'خلفيتك الحالية',
      'enroll.intentLabel': 'ما الذي ترغب به؟',
      'enroll.submitBtn': 'المتابعة إلى محادثة واتساب',
      'faq.eyebrow': 'الأسئلة الشائعة',
      'faq.title': 'كل ما تحتاج معرفته',
      'faq.q1': 'هل أحتاج إلى خبرة سابقة في الأمن السيبراني قبل الدبلومة؟',
      'faq.a1':
        'لا يُشترط وجود خبرة مهنية سابقة. الوحدات الثلاث الأولى تبني أساسيات الشبكات و Windows و Active Directory و Linux بشكل متدرج قبل الانتقال إلى CyberOps و SIEM والاستجابة للحوادث.',
      'faq.q2': 'هل التدريب نظري أم عملي؟',
      'faq.a2':
        'الإتقان العملي هو قيمة أساسية لدينا؛ كل مفهوم يقترن بمختبرات عملية وسجلات حقيقية وتحليل حزم الشبكة وتمارين محاكاة SOC.',
      'faq.q3': 'كيف أشترك وأؤكد مقعدي؟',
      'faq.a3':
        'اضغط على أي زر واتساب في الصفحة للتواصل مباشرة مع فريق القبول على الرقم +20 106 905 3573 واستلام التفاصيل الكاملة والمواعيد.',
      'faq.q4': 'متى تنطلق مسارات الذكاء الاصطناعي وعلم البيانات وتطوير الويب؟',
      'faq.a4':
        'نبدأ أولاً بدبلومة الأمن السيبراني SOC، وتنطلق بقية المسارات تباعاً. راسلنا على واتساب للانضمام إلى قائمة الأولوية.',
      'footer.slogan': 'نحن نحرص على تأمين المستقبل.',
      'footer.admissions': 'القبول عبر واتساب',
      'float.wa': 'اشترك عبر واتساب'
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang] && I18N[lang][key]) {
        el.innerHTML = I18N[lang][key];
      }
    });

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.lang === lang);
    });

    renderPhase(activePhaseIndex);
    renderLabScenario();
    updateWhatsAppPreview();
  }

  /* ------------------------------------------------------------------------
     2. AMBIENT CIRCUIT PATTERN CANVAS (Guidelines p.15: 10-40% opacity)
     ------------------------------------------------------------------------ */
  function initCircuitCanvas() {
    const canvas = document.getElementById('circuit-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let traces = [];
    let pulses = [];
    let animId = null;

    function buildTraces() {
      traces = [];
      pulses = [];
      const count = Math.min(34, Math.max(16, Math.floor((width * height) / 48000)));
      const angles = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, -Math.PI / 4, -Math.PI / 2];

      for (let i = 0; i < count; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        const angle1 = angles[Math.floor(Math.random() * angles.length)];
        const len1 = 60 + Math.random() * 140;
        const midX = startX + Math.cos(angle1) * len1;
        const midY = startY + Math.sin(angle1) * len1;

        const angle2 = angles[Math.floor(Math.random() * angles.length)];
        const len2 = 40 + Math.random() * 110;
        const endX = midX + Math.cos(angle2) * len2;
        const endY = midY + Math.sin(angle2) * len2;

        traces.push({
          points: [
            { x: startX, y: startY },
            { x: midX, y: midY },
            { x: endX, y: endY }
          ],
          alpha: 0.12 + Math.random() * 0.16
        });

        if (i % 3 === 0) {
          pulses.push({
            traceIdx: i,
            progress: Math.random(),
            speed: 0.0022 + Math.random() * 0.0025
          });
        }
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTraces();
      draw(false);
    }

    function pointOnTrace(points, t) {
      if (t < 0.5) {
        const localT = t * 2;
        return {
          x: points[0].x + (points[1].x - points[0].x) * localT,
          y: points[0].y + (points[1].y - points[0].y) * localT
        };
      }
      const localT = (t - 0.5) * 2;
      return {
        x: points[1].x + (points[2].x - points[1].x) * localT,
        y: points[1].y + (points[2].y - points[1].y) * localT
      };
    }

    function draw(animatePulses = true) {
      ctx.clearRect(0, 0, width, height);

      for (const trace of traces) {
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        ctx.lineTo(trace.points[1].x, trace.points[1].y);
        ctx.lineTo(trace.points[2].x, trace.points[2].y);
        ctx.strokeStyle = `rgba(212, 175, 55, ${trace.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Small endpoint nodes per Guidelines p.15
        [trace.points[0], trace.points[2]].forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 175, 55, ${Math.min(0.38, trace.alpha + 0.12)})`;
          ctx.fill();
        });
      }

      if (animatePulses) {
        for (const pulse of pulses) {
          const trace = traces[pulse.traceIdx];
          if (!trace) continue;
          pulse.progress = (pulse.progress + pulse.speed) % 1;
          const pos = pointOnTrace(trace.points, pulse.progress);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(241, 222, 155, 0.55)';
          ctx.fill();
        }
      }
    }

    function loop() {
      draw(true);
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    resize();

    if (!prefersReducedMotion) {
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('beforeunload', () => {
      if (animId) window.cancelAnimationFrame(animId);
    });
  }

  /* ------------------------------------------------------------------------
     3. HERO SHOWCASE: TABS, TELEMETRY VECTORS & LEARNER ID PREVIEW
     ------------------------------------------------------------------------ */
  const VECTOR_DATA = {
    ssh: {
      cmd: 'grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c',
      rows: [
        { time: '22:14:08', sev: 'HIGH', cls: 'sev-high', msg: 'Multiple failed SSH logins from 185.220.101.4' },
        { time: '22:14:19', sev: 'MED', cls: 'sev-med', msg: 'Root account targeted across 34 auth attempts/min' },
        { time: '22:14:31', sev: 'INFO', cls: 'sev-low', msg: 'SIEM rule #402 correlated brute-force pattern' }
      ],
      output: 'Correlate source IP in firewall logs, verify geo-anomaly, block 185.220.101.4 at perimeter & enforce key-based auth.'
    },
    macro: {
      cmd: 'sysmon-query --event-id 1 --parent WINWORD.EXE --child powershell.exe',
      rows: [
        { time: '22:18:02', sev: 'HIGH', cls: 'sev-high', msg: 'WINWORD.EXE spawned powershell.exe -EncodedCommand' },
        { time: '22:18:09', sev: 'HIGH', cls: 'sev-high', msg: 'Outbound TLS attempt to unverified domain invoice-cdn[.]top' },
        { time: '22:18:15', sev: 'INFO', cls: 'sev-low', msg: 'EDR process tree captured for Tier-1 triage' }
      ],
      output: 'Isolate endpoint immediately via EDR, extract email attachment hash, hunt across mail gateway for identical senders.'
    },
    dns: {
      cmd: 'zeek-cut id.orig_h query qtype < dns.log | awk \'length($2) > 52\'',
      rows: [
        { time: '22:21:40', sev: 'MED', cls: 'sev-med', msg: 'High-entropy TXT queries to sub.c2-relay[.]net' },
        { time: '22:21:48', sev: 'HIGH', cls: 'sev-high', msg: 'Regular 15-second beaconing interval detected on host WS-19' },
        { time: '22:21:55', sev: 'INFO', cls: 'sev-low', msg: 'PCAP slice archived for packet inspection' }
      ],
      output: 'Sinkhole anomalous domain at internal DNS resolver, inspect WS-19 active connections, and escalate to Tier-2.'
    }
  };

  function initHeroShowcase() {
    const tabs = document.querySelectorAll('[data-preview-tab]');
    const panelTerminal = document.getElementById('preview-terminal');
    const panelBadge = document.getElementById('preview-badge');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.previewTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        if (target === 'terminal') {
          panelTerminal.hidden = false;
          panelBadge.hidden = true;
        } else {
          panelTerminal.hidden = true;
          panelBadge.hidden = false;
        }
      });
    });

    const vectorBtns = document.querySelectorAll('[data-vector]');
    const typedCmd = document.getElementById('typed-cmd');
    const feed = document.getElementById('telemetry-feed');
    const vectorOutput = document.getElementById('vector-output');

    vectorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = VECTOR_DATA[btn.dataset.vector];
        if (!data) return;

        vectorBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        typedCmd.textContent = data.cmd;
        feed.innerHTML = data.rows
          .map(
            (r) =>
              `<div class="telemetry-row"><span class="t-time">${r.time}</span><span class="t-sev ${r.cls}">${r.sev}</span><span class="t-msg">${r.msg}</span></div>`
          )
          .join('');
        vectorOutput.querySelector('.vo-text').textContent = data.output;
      });
    });

    // Live Learner ID customizer
    const nameInput = document.getElementById('badge-name-input');
    const namePreview = document.getElementById('badge-name-preview');
    if (nameInput && namePreview) {
      nameInput.addEventListener('input', () => {
        const val = nameInput.value.trim();
        namePreview.textContent = val || 'Future SOC Analyst';
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE CURRICULUM EXPLORER
     ------------------------------------------------------------------------ */
  let activePhaseIndex = 0;

  const PHASES = [
    {
      tag: 'MODULE 01 · NETWORK FOUNDATIONS',
      badge: 'Core Networking',
      title: {
        en: 'Networking Fundamentals for SOC',
        ar: 'أساسيات الشبكات لمحلل SOC'
      },
      summary: {
        en: 'Understand how traffic traverses enterprise networks from a defender’s perspective — packet structure, core protocols, and spotting suspicious network behavior.',
        ar: 'افهم كيفية انتقال البيانات عبر الشبكات من منظور المدافع: بنية الحزم والبروتوكولات الأساسية ورصد السلوك الشبكي المشبوه.'
      },
      topics: {
        en: [
          'OSI & TCP/IP Models, IPv4 Addressing & Subnetting',
          'TCP Handshakes, UDP, DNS, DHCP, ARP & HTTP/HTTPS',
          'Firewalls, NAT, Proxies, VPNs & Network Segmentation',
          'Packet Capture Reading & Protocol Anomaly Basics'
        ],
        ar: [
          'نماذج OSI و TCP/IP وعنونة IPv4 وتقسيم الشبكات',
          'بروتوكولات TCP و UDP و DNS و DHCP و ARP و HTTP/HTTPS',
          'الجدران النارية و NAT و Proxies و VPN وتجزئة الشبكات',
          'قراءة حزم الشبكة واكتشاف الشذوذ البروتوكولي'
        ]
      },
      tools: ['Wireshark', 'TCPDump', 'Packet Tracer', 'DNS / Whois', 'Netstat'],
      cmd: '$ tcpdump -i eth0 -n \'tcp[tcpflags] & tcp-syn != 0\''
    },
    {
      tag: 'MODULE 02 · MICROSOFT INFRASTRUCTURE',
      badge: 'Windows & AD',
      title: {
        en: 'Active Directory & Windows Fundamentals',
        ar: 'أساسيات Windows و Active Directory'
      },
      summary: {
        en: 'Master the Windows enterprise ecosystem that attackers target most. Learn identity, authentication, Group Policy, and Windows telemetry for threat hunting.',
        ar: 'أتقن بيئة Windows المؤسسية الأكثر استهدافاً؛ تعلّم إدارة الهوية والمصادقة وسياسات المجموعة وسجلات الأحداث الأمنية.'
      },
      topics: {
        en: [
          'Windows Architecture, Services, Processes & Registry',
          'Active Directory Domains, OUs, Groups & GPOs',
          'Kerberos, NTLM Authentication & Privilege Boundaries',
          'Windows Event Logs (Security, System & Sysmon Basics)'
        ],
        ar: [
          'معمارية Windows والخدمات والعمليات وسجل النظام Registry',
          'نطاقات Active Directory والوحدات التنظيمية وسياسات GPO',
          'مصادقة Kerberos و NTLM وحدود الصلاحيات',
          'سجلات أحداث Windows الأمنية وأساسيات Sysmon'
        ]
      },
      tools: ['Active Directory', 'PowerShell', 'Event Viewer', 'Sysinternals', 'Sysmon'],
      cmd: 'PS C:\\> Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4625} -MaxEvents 10'
    },
    {
      tag: 'MODULE 03 · LINUX SYSTEMS',
      badge: 'OS Administration',
      title: {
        en: 'Linux Administration I',
        ar: 'إدارة أنظمة Linux المستوى الأول'
      },
      summary: {
        en: 'Gain command-line fluency in Linux servers powering cloud and security infrastructure — managing users, permissions, services, and system logs.',
        ar: 'اكتسب طلاقة في سطر أوامر Linux الذي يشغّل الخوادم والبنية السحابية: إدارة المستخدمين والصلاحيات والخدمات وسجلات النظام.'
      },
      topics: {
        en: [
          'Linux Filesystem Hierarchy, Navigation & Bash Essentials',
          'Users, Groups, Sudoers & File Permissions (chmod / chown)',
          'Systemd Services, Processes, Cron Jobs & Networking',
          'Inspecting /var/log (auth.log, syslog, audit logs) with CLI'
        ],
        ar: [
          'هيكل ملفات Linux وأساسيات Bash والتنقل السريع',
          'إدارة المستخدمين والمجموعات وصلاحيات الملفات و sudo',
          'إدارة خدمات systemd والعمليات والمهام المجدولة Cron',
          'فحص سجلات /var/log مثل auth.log و syslog عبر سطر الأوامر'
        ]
      },
      tools: ['Ubuntu / RHEL', 'Bash CLI', 'grep / awk / sed', 'Systemd', 'SSH'],
      cmd: '$ grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c'
    },
    {
      tag: 'MODULE 04 · SECURITY OPERATIONS',
      badge: 'SOC Analyst Core',
      title: {
        en: 'CyberOps',
        ar: 'عمليات الأمن السيبراني (CyberOps)'
      },
      summary: {
        en: 'Transition into active security operations. Learn threat actor tactics, cryptographic trust, network intrusion analysis, and endpoint security monitoring.',
        ar: 'انتقل إلى عمليات الأمن الفعلية؛ تعلّم أساليب المهاجمين والتشفير وتحليل اختراقات الشبكة ومراقبة نقاط النهاية.'
      },
      topics: {
        en: [
          'SOC Tier Structure, Workflows & Alert Triage Lifecycle',
          'Network Intrusion Analysis, IDS/IPS & Traffic Signatures',
          'Cryptography, PKI, TLS Inspection & Endpoint Telemetry',
          'Cyber Kill Chain, Diamond Model & MITRE ATT&CK Mapping'
        ],
        ar: [
          'هيكل فرق SOC ومسارات العمل ودورة حياة فرز التنبيهات',
          'تحليل اختراقات الشبكة وأنظمة كشف ومنع التسلل IDS/IPS',
          'أساسيات التشفير و PKI وفحص حركة TLS ومراقبة الأجهزة',
          'سلسلة الهجوم Cyber Kill Chain وإطار MITRE ATT&CK'
        ]
      },
      tools: ['Suricata', 'Zeek', 'Nmap', 'MITRE ATT&CK', 'Wireshark'],
      cmd: '$ nmap -sV --script vuln target.local'
    },
    {
      tag: 'MODULE 05 · BLUE TEAM METHODOLOGY',
      badge: 'Analyst Playbooks',
      title: {
        en: 'SANS SEC450',
        ar: 'منهج SANS SEC450 لعمليات الدفاع'
      },
      summary: {
        en: 'Adopt battle-tested Blue Team Operations methodology — structured alert triage, false-positive reduction, threat intelligence integration, and SOC metrics.',
        ar: 'تعلّم منهجية Blue Team الاحترافية: الفرز المنظم للتنبيهات، تقليل الإنذارات الكاذبة، دمج استخبارات التهديدات، ومؤشرات أداء SOC.'
      },
      topics: {
        en: [
          'High-Efficiency Triage, Evidence Gathering & False-Positive Tuning',
          'Threat Intelligence (TI), IOCs, YARA & Sigma Detection Logic',
          'Automating Repetitive SOC Tasks & SOAR Playbook Concepts',
          'Alert Fatigue Prevention, Case Documentation & Shift Handoffs'
        ],
        ar: [
          'الفرز عالي الكفاءة وجمع الأدلة وضبط الإنذارات الكاذبة',
          'استخبارات التهديدات ومؤشرات الاختراق وقواعد YARA و Sigma',
          'أتمتة المهام المتكررة ومفاهيم خطط الاستجابة SOAR',
          'منع إجهاد التنبيهات وتوثيق الحالات وتسليم الورديات'
        ]
      },
      tools: ['Sigma', 'YARA', 'MISP', 'CyberChef', 'TheHive'],
      cmd: '$ yara -r suspicious_macro_rules.yar /samples/quarantine/'
    },
    {
      tag: 'MODULE 06 · LOG CORRELATION',
      badge: 'SIEM Engineering',
      title: {
        en: 'SIEM Solutions',
        ar: 'حلول وإدارة أنظمة SIEM'
      },
      summary: {
        en: 'Operate enterprise SIEM platforms hands-on — ingesting multi-source logs, writing high-signal detection queries, and building correlation alerts.',
        ar: 'اعمل عملياً على منصات SIEM المؤسسية: جمع السجلات من مصادر متعددة وكتابة استعلامات البحث وبناء قواعد الربط والتنبيهات.'
      },
      topics: {
        en: [
          'SIEM Architecture: Log Collection, Parsing & Normalization',
          'Search Query Languages (SPL / KQL / Lucene) in Practice',
          'Writing Multi-Event Correlation Rules & Alert Thresholds',
          'Building Executive & Analyst SOC Monitoring Dashboards'
        ],
        ar: [
          'معمارية SIEM: جمع السجلات وتحليلها وتوحيد تنسيقها',
          'كتابة استعلامات البحث العملية باستخدام SPL و KQL',
          'بناء قواعد ربط الأحداث المتعددة وتحديد عتبات التنبيه',
          'تصميم لوحات مراقبة وتحليل لعمليات مركز SOC'
        ]
      },
      tools: ['Splunk', 'Wazuh', 'Elastic SIEM', 'Sysmon', 'Logstash'],
      cmd: 'index=sysmon EventCode=1 Image="*\\powershell.exe" | stats count by ParentImage'
    },
    {
      tag: 'MODULE 07 · IR & FORENSICS',
      badge: 'Capstone Defense',
      title: {
        en: 'Introduction to Incident Response & Digital Forensics',
        ar: 'مدخل إلى الاستجابة للحوادث والتحقيق الجنائي الرقمي'
      },
      summary: {
        en: 'Respond decisively when an incident strikes. Preserve volatile evidence, trace attacker timelines, contain compromised hosts, and write clear incident reports.',
        ar: 'استجب بحسم عند وقوع الحوادث: احفظ الأدلة الرقمية، تتبّع الخط الزمني للهجوم، اعزل الأجهزة المصابة، واكتب تقارير حوادث احترافية.'
      },
      topics: {
        en: [
          'NIST Incident Response Lifecycle: Preparation to Recovery',
          'Order of Volatility, Memory & Disk Evidence Acquisition',
          'Artifact Analysis: Registry, Prefetch, Browser & Scheduled Tasks',
          'Containment Decisions, Root Cause Analysis & Reporting'
        ],
        ar: [
          'دورة الاستجابة للحوادث وفق NIST من التحضير إلى التعافي',
          'جمع الأدلة الرقمية وترتيب الأولوية للذاكرة والأقراص',
          'تحليل الآثار الرقمية: Registry و Prefetch والمهام المجدولة',
          'قرارات الاحتواء وتحليل السبب الجذري وكتابة التقارير'
        ]
      },
      tools: ['Volatility', 'Autopsy', 'Velociraptor', 'KAPE', 'IR Playbooks'],
      cmd: '$ vol -f memory_dump.raw windows.pstree'
    }
  ];

  function renderPhase(index) {
    activePhaseIndex = index;
    const p = PHASES[index];
    const lang = currentLang;

    document.querySelectorAll('.phase-btn').forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.getElementById('phase-tag').textContent = p.tag;
    document.getElementById('phase-badge').textContent = p.badge;
    document.getElementById('phase-detail-title').textContent = p.title[lang];
    document.getElementById('phase-detail-summary').textContent = p.summary[lang];

    document.getElementById('phase-topics').innerHTML = p.topics[lang]
      .map((item) => `<li>${item}</li>`)
      .join('');

    document.getElementById('phase-tools').innerHTML = p.tools
      .map((tool) => `<span class="tool-chip">${tool}</span>`)
      .join('');

    document.getElementById('phase-cmd').textContent = p.cmd;

    const waBtn = document.getElementById('phase-wa-btn');
    if (waBtn) {
      waBtn.href = buildWhatsAppUrl(
        `Hello Syntra Team, I reviewed "${p.title.en}" in the SOC Diploma curriculum and would like full details & enrollment info.`
      );
    }
  }

  function initCurriculum() {
    document.querySelectorAll('.phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderPhase(Number(btn.dataset.phase));
      });
    });
    renderPhase(0);
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE MINI-LAB: STEP INTO THE SOC
     ------------------------------------------------------------------------ */
  const LAB_SCENARIOS = [
    {
      severity: 'CRITICAL ALERT',
      sevClass: 'sev-high',
      source: 'Source: Linux Auth Logs · Edge Bastion Host',
      log: `Nov 30 22:09:11 bastion sshd[4821]: Failed password for invalid user admin from 185.220.101.4 port 51204 ssh2\nNov 30 22:09:12 bastion sshd[4825]: Failed password for root from 185.220.101.4 port 51208 ssh2\nNov 30 22:09:14 bastion sshd[4830]: Accepted password for ops_lead from 185.220.101.4 port 51219 ssh2`,
      question: {
        en: 'What is your immediate first action as the Tier-1 SOC Analyst?',
        ar: 'ما هو إجراءك الفوري الأول بصفتك محلل SOC المستوى الأول؟'
      },
      options: {
        en: [
          'Close the ticket because ops_lead eventually logged in successfully.',
          'Block 185.220.101.4, revoke ops_lead active sessions & verify MFA/password reset.',
          'Reboot the Linux server without saving the logs.'
        ],
        ar: [
          'إغلاق التذكرة لأن المستخدم ops_lead نجح في تسجيل الدخول في النهاية.',
          'حظر IP 185.220.101.4 وإنهاء جلسات ops_lead فوراً وتأمين الحساب.',
          'إعادة تشغيل الخادم فوراً دون حفظ السجلات.'
        ]
      },
      correct: 1,
      explain: {
        en: 'Correct — multiple failed logins followed by a successful login from the same external IP strongly indicates a successful brute-force / credential stuffing compromise. Contain the IP and secure the account immediately.',
        ar: 'إجابة صحيحة — تكرار المحاولات الفاشلة ثم نجاح الدخول من نفس العنوان الخارجي مؤشر قوي على اختراق الحساب، لذا يجب عزل العنوان وتأمين الحساب فوراً.'
      }
    },
    {
      severity: 'HIGH ALERT',
      sevClass: 'sev-high',
      source: 'Source: Email Gateway + Sysmon Event ID 1',
      log: `Sender: hr-payroll@company-support[.]top (SPF: FAIL | DKIM: NONE)\nAttachment: Bonus_Adjustment_Q4.docm\nEndpoint Telemetry: WINWORD.EXE -> cmd.exe /c powershell -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQ...`,
      question: {
        en: 'How should this incident be classified and handled?',
        ar: 'كيف تصنّف هذه الحادثة وتتعامل معها؟'
      },
      options: {
        en: [
          'Confirmed malicious phishing execution — isolate endpoint, quarantine email & decode payload.',
          'Routine HR announcement — ask the user to open the document again.',
          'Harmless PowerShell update — mark as false positive.'
        ],
        ar: [
          'هجوم تصيد مؤكد التنفيذ — عزل الجهاز وحجر الرسالة وفك ترميز الحمولة.',
          'إعلان موارد بشرية اعتيادي — الطلب من الموظف إعادة فتح الملف.',
          'تحديث PowerShell طبيعي — تصنيفه كإنذار كاذب.'
        ]
      },
      correct: 0,
      explain: {
        en: 'Exact triage — failed SPF from a lookalike domain plus an Office app spawning encoded PowerShell is a classic initial-access chain. Isolate the host first to halt lateral movement.',
        ar: 'فرز دقيق — فشل SPF مع نطاق مزيف وتشغيل Word لأمر PowerShell مشفر يمثل سلسلة اختراق واضحة، ويجب عزل الجهاز فوراً.'
      }
    },
    {
      severity: 'MEDIUM ALERT',
      sevClass: 'sev-med',
      source: 'Source: Internal DNS Resolver · Workstation WS-14',
      log: `22:30:00 WS-14 TXT 4a7f9c2e81b0.sync-node[.]xyz\n22:30:30 WS-14 TXT 91c8d3a044fe.sync-node[.]xyz\n22:31:00 WS-14 TXT 7e22b19a6c10.sync-node[.]xyz`,
      question: {
        en: 'What pattern do these 30-second high-entropy DNS TXT queries indicate?',
        ar: 'علامَ تدل استعلامات DNS TXT المنتظمة كل 30 ثانية وبأحرف عشوائية؟'
      },
      options: {
        en: [
          'Normal browser autocomplete traffic.',
          'Potential DNS Tunneling / C2 Beaconing needing sinkhole & host inspection.',
          'Standard Windows Update check.'
        ],
        ar: [
          'حركة طبيعية لإكمال البحث في المتصفح.',
          'احتمال وجود نفق DNS أو اتصال C2 يتطلب حظر النطاق وفحص الجهاز.',
          'فحص تحديثات Windows القياسي.'
        ]
      },
      correct: 1,
      explain: {
        en: 'Spot on — periodic 30-second intervals paired with hex-encoded subdomains in TXT records are a hallmark of DNS tunneling or C2 beaconing.',
        ar: 'ممتاز — الفواصل الزمنية الثابتة مع النطاقات الفرعية المشفرة في سجلات TXT علامة كلاسيكية على نفق DNS أو اتصال تحكم C2.'
      }
    }
  ];

  let labStep = 0;
  let labScore = 0;
  let labAnswered = false;

  function renderLabScenario() {
    const activeView = document.getElementById('lab-active-view');
    const completeView = document.getElementById('lab-complete-view');
    const scoreEl = document.getElementById('lab-score-val');
    const dots = document.querySelectorAll('#lab-dots span');

    scoreEl.textContent = `${labScore} / ${LAB_SCENARIOS.length}`;

    if (labStep >= LAB_SCENARIOS.length) {
      activeView.hidden = true;
      completeView.hidden = false;
      dots.forEach((d) => {
        d.className = 'is-done';
      });

      const titleEl = document.getElementById('lab-result-title');
      const descEl = document.getElementById('lab-result-desc');
      if (currentLang === 'ar') {
        titleEl.textContent = `أتممت المحاكاة بنتيجة ${labScore} من ${LAB_SCENARIOS.length}`;
        descEl.textContent =
          'في دبلومة SOC من سينترا، ستنتقل من فرز التنبيهات الأساسية إلى قيادة تحقيقات حوادث كاملة عبر SIEM و Wireshark و EDR.';
      } else {
        titleEl.textContent = `You Scored ${labScore} / ${LAB_SCENARIOS.length} in Triage Readiness`;
        descEl.textContent =
          'Inside the Syntra SOC Diploma, you go far beyond quick triage — mastering SIEM queries, packet forensics, and full incident response playbooks with live mentor feedback.';
      }
      return;
    }

    activeView.hidden = false;
    completeView.hidden = true;
    labAnswered = false;

    const sc = LAB_SCENARIOS[labStep];
    document.getElementById('lab-step-label').textContent =
      currentLang === 'ar'
        ? `السيناريو ${labStep + 1} من ${LAB_SCENARIOS.length}`
        : `SCENARIO ${labStep + 1} OF ${LAB_SCENARIOS.length}`;

    dots.forEach((d, idx) => {
      d.className = idx < labStep ? 'is-done' : idx === labStep ? 'is-current' : '';
    });

    const sevEl = document.getElementById('lab-severity');
    sevEl.textContent = sc.severity;
    sevEl.className = `t-sev ${sc.sevClass}`;
    document.getElementById('lab-source').textContent = sc.source;
    document.getElementById('lab-log').textContent = sc.log;
    document.getElementById('lab-question').textContent = sc.question[currentLang];

    const feedbackEl = document.getElementById('lab-feedback');
    feedbackEl.hidden = true;

    const optionsEl = document.getElementById('lab-options');
    optionsEl.innerHTML = '';

    sc.options[currentLang].forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lab-option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => handleLabAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleLabAnswer(selectedIdx, clickedBtn) {
    if (labAnswered) return;
    labAnswered = true;

    const sc = LAB_SCENARIOS[labStep];
    const buttons = document.querySelectorAll('.lab-option-btn');
    const isCorrect = selectedIdx === sc.correct;

    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === sc.correct) b.classList.add('is-correct');
    });

    if (isCorrect) {
      labScore += 1;
      document.getElementById('lab-score-val').textContent = `${labScore} / ${LAB_SCENARIOS.length}`;
    } else {
      clickedBtn.classList.add('is-wrong');
    }

    const statusEl = document.getElementById('feedback-status');
    statusEl.textContent = isCorrect
      ? currentLang === 'ar'
        ? '✓ قرار تحليلي سليم'
        : '✓ Accurate Analyst Call'
      : currentLang === 'ar'
      ? '✕ راجع التحليل الصحيح'
      : '✕ Review the Analyst Call';
    statusEl.style.color = isCorrect ? 'var(--terminal-green)' : 'var(--alert-high)';

    document.getElementById('feedback-explain').textContent = sc.explain[currentLang];
    const nextBtn = document.getElementById('lab-next-btn');
    nextBtn.textContent =
      labStep === LAB_SCENARIOS.length - 1
        ? currentLang === 'ar'
          ? 'عرض النتيجة'
          : 'View Readiness Result'
        : currentLang === 'ar'
        ? 'السيناريو التالي'
        : 'Next Scenario';

    document.getElementById('lab-feedback').hidden = false;
  }

  function initSocLab() {
    document.getElementById('lab-next-btn').addEventListener('click', () => {
      labStep += 1;
      renderLabScenario();
    });

    document.getElementById('lab-restart-btn').addEventListener('click', () => {
      labStep = 0;
      labScore = 0;
      renderLabScenario();
    });

    renderLabScenario();
  }

  /* ------------------------------------------------------------------------
     6. TRACK NOTIFY ACTIONS + WHATSAPP ENROLLMENT BUILDER + FAQ
     ------------------------------------------------------------------------ */
  function initTrackNotifyButtons() {
    document.querySelectorAll('[data-notify-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const trackName = btn.dataset.notifyTrack;
        const msg = `Hello Syntra Team, please notify me when the "${trackName}" track opens for enrollment. Also share current info about the SOC Diploma.`;
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      });
    });
  }

  function getComposedEnrollmentMessage() {
    const name = document.getElementById('learner-name').value.trim();
    const level = document.getElementById('learner-level').value;
    const intent = document.getElementById('inquiry-type').value;

    const greeting = name ? `Hello Syntra Team, my name is ${name}.` : 'Hello Syntra Team,';
    return `${greeting} I am interested in the SOC Diploma (${intent}). My current background: ${level}. Please share full details and subscription steps.`;
  }

  function updateWhatsAppPreview() {
    const previewEl = document.getElementById('wa-message-preview');
    if (previewEl) {
      previewEl.textContent = getComposedEnrollmentMessage();
    }
  }

  function initEnrollForm() {
    const form = document.getElementById('wa-enroll-form');
    const fields = ['learner-name', 'learner-level', 'inquiry-type'];

    fields.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateWhatsAppPreview);
        el.addEventListener('change', updateWhatsAppPreview);
      }
    });

    updateWhatsAppPreview();

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const url = buildWhatsAppUrl(getComposedEnrollmentMessage());
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }
  }

  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const panel = item.querySelector('.faq-panel');
        const isOpen = item.classList.contains('is-open');

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }

  function initNavigationAndLang() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
      menuToggle.addEventListener('click', () => {
        const open = mainNav.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });

      mainNav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mainNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initCircuitCanvas();
    initHeroShowcase();
    initCurriculum();
    initSocLab();
    initTrackNotifyButtons();
    initEnrollForm();
    initFaq();
    initNavigationAndLang();
  });
})();
