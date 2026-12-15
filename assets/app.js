(() => {
  'use strict';

  // Chinese lives in the static HTML. Only this local dictionary supplies translated markup.
  const en = {
    "name": "Linxiang Su",
    "print": "Print CV",
    "status": "SJTU IC · Incoming M.Eng., Prof. Guanghui He’s Group · Sole student owner of an ongoing chip tape-out (expected Mar 2027)",
    "bioStudy": "I’m a senior in Shanghai Jiao Tong University’s School of Integrated Circuits, focused on <strong>circuit simulation and hardware verification</strong>.",
    "bioWork": "I turn missed constraints and failures in analog IC and SAT experiments into tests for a <strong>local verification harness</strong>.",
    "bioGoal": "I’m exploring how to make these experiments <strong>replayable tasks for long-horizon agents</strong>, with evidence for each decision.",
    "place": "Shanghai, China",
    "title": "Linxiang Su | Integrated Circuits &amp; Agent Verification",
    "skip": "Skip to content",
    "about": "About",
    "nav": "Page sections",
    "language": "Switch to Chinese",
    "theme": "Dark mode",
    "menu": "Navigation menu",
    "copy": "Copy email address",
    "gpa": "GPA · Core score 90.02 (15/78)",
    "delivery": "Sole-owned tape-out · Expected",
    "cup": "2026 VeriSilicon Cup · Nanjing",
    "prize": "First Prize + AI Rising Star",
    "vectors": "23,232 mixed FP16/BF16 vectors",
    "projects": "Research & Projects",
    "all": "All",
    "verification": "Simulation & Verification",
    "hardware": "Chips & Hardware",
    "chip": "Chip tape-out project in Prof. Guanghui He’s group (Sole Student Owner)",
    "ongoing": "Ongoing · Sole Owner",
    "chipDate": "Sep 2026 – present",
    "chipSummary": "Supervised by Zihan Wu in Prof. Guanghui He’s group, I serve as the <strong>sole student owner</strong> driving an ongoing chip tape-out expected to deliver in <strong>March 2027</strong>—owning end-to-end engineering verification and translating hardware sign-off discipline into AI verification harnesses.",
    "filters": "Filter projects by topic",
    "analogDate": "Mar 2026 – present",
    "analog": "AI-assisted analog IC simulation and a local verification harness",
    "analog1": "Linked Codex and Spectre via Python and Paramiko to extract gm/ID tables across libraries, tune fixed-topology designs and find worst-case PVT corners.",
    "analog2": "<strong>Screened for false passes</strong> with fixed netlists and testbenches. Regression tests check bounds, hidden constraints, parsed metrics and past failures to catch unusable circuits.",
    "analog3": "Used AI to explain DRC/LVS errors and replot Cadence data. <strong>Engineers remain responsible</strong> for topology, schematic intent and final layout sign-off.",
    "satDate": "Aug 2026 – present",
    "sat": "SAT branching heuristics and a two-watched-literal testbed",
    "sat1": "Built a reproducible CDCL testbed with faculty and senior guidance. Compared <strong>five families</strong> of heuristics across bank counts, score widths and variable mappings.",
    "sat2": "<strong>Rejected a two-bank tournament heuristic</strong> that passed development tests but regressed on the held-out <code>application19</code> benchmarks.",
    "sat3": "Full-scan BCP took <strong>89%–93%</strong> of cumulative Python time on hard instances. Implemented a unified 2WL backend and checked it against pycosat and exhaustive search on small formulas.",
    "floatDate": "VLSI / EDA coursework",
    "float": "Dual-mode FP16/BF16 multiplier from RTL to GDS",
    "float1": "Parallel datapaths with mode selection. <strong>Zero mismatches across 23,232</strong> mixed vectors and <strong>207,074</strong> independent BF16 reference cases passed.",
    "float2": "Completed synthesis and routing with <strong>zero</strong> setup/hold violations, real DRVs or power-grid opens/shorts. A few M2 spacing issues and dangling VDD/VSS connections remain.",
    "fpgaDate": "IC competition · Digital design",
    "fpga": "128× interpolation filter on FPGA",
    "fpga1": "Cascaded seven 2× half-band FIR filters from 44.1 kHz to 5.6448 MHz. Maximum error against fixed-point reference vectors in ModelSim was <strong>0 LSB</strong>.",
    "fpga2": "Reduced Stage 5A LUT use from 21,443 to 14,610 (<strong>−31.87%</strong>). Generated 50 MHz and 20 MHz bitstreams for the XC7A35T.",
    "honors": "Honors & Awards",
    "contest1": "VeriSilicon Cup Circuit Design Competition, Nanjing",
    "winner": "First Prize · AI Rising Star Award",
    "ldo1": "Our 22 nm FD-SOI temperature-compensated capless LDO achieved <strong>0.029%</strong> worst-case output error, <strong>−67.88 / −25.33 dB</strong> worst-case PSRR at 1 kHz / 10 MHz, <strong>54.14°</strong> minimum phase margin, and <strong>7.5 mV</strong> peak deviation for a 5–25 mA load step across PVT.",
    "role1": "I introduced AI-assisted research, scripted device sweeps and gm/ID extraction, plotted data and presented our work. Senior teammates led circuit convergence and sign-off.",
    "contest2": "National Collegiate IC Innovation and Entrepreneurship Competition · Qingruan Jingzun Cup",
    "region": "Third Prize · East China",
    "role2": "I worked on LDO overcurrent and thermal protection, AI-assisted tuning and PVT checks. Our 3.3 V to 1.8 V design met pre-layout targets. A late start left layout incomplete. I implemented the 128× FPGA filter.",
    "schoolHonor": "SJTU Academic Scholarship (Class C) · Outstanding Youth League Member",
    "errata": "Faculty commended me for flagging <strong>six</strong> errors in Analog IC course materials and <strong>three</strong> in Digital ICs.",
    "cert1": "First Prize Certificate",
    "cert2": "AI Rising Star Certificate",
    "cert3": "Class-C Scholarship",
    "cert4": "Outstanding League Member",
    "closeCert": "Close certificate preview",
    "education": "Education & Skills",
    "school": "Shanghai Jiao Tong University · School of Integrated Circuits",
    "graduate": "Sep 2027 · Incoming",
    "degree": "M.Eng. · Admitted by recommendation",
    "advisor": "With Prof. Guanghui He, I’ll focus on energy-efficient AI chips, hardware systems and verification.",
    "undergrad": "Sep 2023 – Jun 2027 · Senior",
    "bachelor": "B.Eng. in Microelectronics Science and Engineering",
    "grades": "Core score <strong>90.02</strong> (15/78) · GPA <strong>3.87/4.3</strong> (15/78)",
    "courses": "Analog ICs <strong>94</strong> · Digital ICs <strong>93</strong> · Embedded Systems <strong>93</strong> · Data Structures <strong>92</strong>",
    "tools": "Technical skills",
    "stack1": "AI and engineering automation",
    "stack1Details": "Python · Paramiko · Codex · Local verification harnesses · Automated regression scripts and experiment auditing",
    "stack2": "Simulation and verification",
    "stack2Details": "Spectre · gm/ID · PVT · DRC/LVS diagnostics · CDCL · 2WL · pycosat · Holdout validation and profiling",
    "stack3": "Digital design and implementation",
    "focus": "Open Source",
    "event": "AI Hackathon Tour 2027 · Proposed work",
    "primary": "Primary · Engineering workspaces for long-horizon agent data",
    "primaryPlan": "I plan to build resettable simulation tasks, check for hidden constraint violations and export benchmarks (Workspace2Bench) and training traces (Workspace2Dataset).",
    "backup": "Backup · Verification-gated long-horizon self-improvement",
    "backupPlan": "I’m exploring an RSI harness that compares strategies on held-out tasks and rolls back any change that degrades prior skills.",
    "invite": "I welcome collaborations on simulation and agent verification via <a href=\"https://github.com/slx202\">GitHub</a> or <a href=\"mailto:2273035560@qq.com\">email</a>.",
    "updated": "Pure static site · Last updated 2026-12",
    "top": "Back to top",
    "description": "Linxiang Su, Shanghai Jiao Tong University. Analog IC simulation, SAT solving, hardware verification and data for long-horizon AI agents.",
    "copied": "Email address copied",
    "manual": "Email selected. Use your device’s Copy command."
  };

  const root = document.documentElement;
  const find = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const content = all('[data-i18n]');
  const labels = all('[data-label]');
  const description = find('meta[name="description"]');
  const zh = {
    description: description.content,
    copied: '邮箱地址已复制',
    manual: '已选中邮箱，请使用设备的复制功能'
  };
  content.forEach(node => { zh[node.dataset.i18n] = node.innerHTML; });
  labels.forEach(node => { zh[node.dataset.label] = node.getAttribute('aria-label'); });

  const language = find('#language');
  const theme = find('#theme');
  const menu = find('#menu');
  const header = find('.masthead');
  const nav = all('#navigation a');
  const sections = nav.map(link => find(link.hash));
  const cards = all('.project');
  const filters = all('[data-filter]');
  const copy = find('#copy');
  const toast = find('#toast');
  const count = find('#filter-count');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let locale = 'zh';
  let toastTimer;

  function save(key, value) {
    try { localStorage.setItem('slx.' + key, value); } catch { /* Session only. */ }
  }

  function setLanguage(next) {
    locale = next;
    const english = locale === 'en';
    const strings = english ? en : zh;
    root.lang = english ? 'en' : 'zh-CN';
    content.forEach(node => {
      const value = strings[node.dataset.i18n];
      if (node.innerHTML !== value) node.innerHTML = value;
    });
    labels.forEach(node => {
      const value = strings[node.dataset.label];
      node.setAttribute('aria-label', value);
      if (node.matches('button')) node.title = value;
    });
    description.content = strings.description;
    language.textContent = english ? '中文' : 'EN';
    language.lang = english ? 'zh-CN' : 'en';
    toast.textContent = '';
    toast.classList.remove('shown');
    count.textContent = '';
    updateNav();
  }

  language.addEventListener('click', () => {
    setLanguage(locale === 'en' ? 'zh' : 'en');
    save('lang', locale);
  });

  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    save('theme', root.dataset.theme);
  });
  find('#print').addEventListener('click', () => window.print());

  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.addEventListener('click', event => {
    const open = !header.classList.contains('menu-open');
    setMenu(open);
    if (open && event.detail === 0) nav[0].focus();
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  function updateNav() {
    const edge = header.offsetHeight + 50;
    let index = 0;
    sections.forEach((section, n) => {
      if (section.getBoundingClientRect().top <= edge) index = n;
    });
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      index = sections.length - 1;
    }
    nav.forEach((link, n) => {
      if (index === n) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);

  filters.forEach(button => button.addEventListener('click', () => {
    const topic = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    cards.forEach(card => {
      const show = topic === 'all' || card.dataset.topics.split(' ').includes(topic);
      card.classList.toggle('filtered-out', !show);
      if (!show) return;
      visible++;
      if (card.animate && !reduceMotion.matches) {
        card.animate([{ opacity: 0.35, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
          { duration: 200, easing: 'ease-out' });
      }
    });
    count.textContent = locale === 'en' ? visible + ' projects shown' : '显示 ' + visible + ' 个项目';
    updateNav();
  }));

  copy.addEventListener('click', async () => {
    const address = find('#email span');
    let success = false;
    try {
      await navigator.clipboard.writeText(address.textContent);
      success = true;
    } catch {
      // Leave the address selected for manual copying if the browser blocks clipboard access.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      try { success = document.execCommand('copy'); } catch { /* Manual copy. */ }
      if (success) selection.removeAllRanges();
    }
    copy.classList.toggle('copied', success);
    toast.textContent = (locale === 'en' ? en : zh)[success ? 'copied' : 'manual'];
    toast.classList.add('shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('shown');
      copy.classList.remove('copied');
    }, success ? 1800 : 4000);
  });

  const lightbox = find('#lightbox');
  const lightboxImg = find('#lightbox-img');
  const lightboxTitle = find('#lightbox-title');
  const lightboxClose = find('#lightbox-close');
  let lastCertTrigger = null;
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastCertTrigger) lastCertTrigger.focus();
  }
  if (lightbox) {
    all('[data-cert]').forEach(btn => btn.addEventListener('click', () => {
      const label = btn.querySelector('.cert-label');
      lastCertTrigger = btn;
      lightboxImg.src = btn.dataset.cert;
      lightboxImg.alt = label ? label.textContent : '';
      lightboxTitle.textContent = label ? label.textContent : '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }));
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  try { if (localStorage.getItem('slx.lang') === 'en') locale = 'en'; } catch { /* Default to Chinese. */ }
  root.classList.add('ready');
  setLanguage(locale);
})();
