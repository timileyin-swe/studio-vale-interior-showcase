(() => {
  const story = document.querySelector('.hero-story');
  const stages = [...document.querySelectorAll('.story-stage')];
  const count = document.querySelector('.scroll-indicator .count');
  const video = document.querySelector('.hero-video');
  const projectCards = [...document.querySelectorAll('.project-card')];
  const projectsIntro = document.querySelector('.projects-intro');
  const dialog = document.querySelector('.project-dialog');
  const dialogImage = dialog?.querySelector('.dialog-image');
  const dialogTitle = dialog?.querySelector('#dialog-title');
  const dialogKicker = dialog?.querySelector('.dialog-kicker');
  const dialogBody = dialog?.querySelector('.dialog-body');
  const closeButton = dialog?.querySelector('.dialog-close');
  const materialSteps = [...document.querySelectorAll('.material-step')];
  const materialImages = [...document.querySelectorAll('[data-material-image]')];
  const materialNavButtons = [...document.querySelectorAll('[data-material-target]')];
  const materialCounter = document.querySelector('.materials-counter__current');
  const materialCaptionKicker = document.querySelector('.materials-caption__kicker');
  const materialCaptionText = document.querySelector('.materials-caption__text');
  const processSteps = [...document.querySelectorAll('.process-step')];
  const processImages = [...document.querySelectorAll('[data-process-image]')];
  const processCounter = document.querySelector('.process-counter b');
  const processStageLabel = document.querySelector('.process-stage-label');
  const processCaptionNumber = document.querySelector('.process-caption__number');
  const processCaptionTitle = document.querySelector('.process-caption__title');
  const processCaptionText = document.querySelector('.process-caption__text');
  const processProgressFill = document.querySelector('.process-progress__line i');

  const projectData = {
    chelsea: {
      title: 'Chelsea Residence',
      kicker: 'CHELSEA, LONDON · RESIDENTIAL',
      image: 'assets/projects/chelsea.jpg',
      body: 'A warm urban residence balancing dark walnut joinery, soft upholstery and restrained brass detailing with generous natural light.'
    },
    cotswolds: {
      title: 'Cotswolds Retreat',
      kicker: 'COTSWOLDS · RESIDENTIAL',
      image: 'assets/projects/cotswolds.jpg',
      body: 'A countryside retreat where historic stone and oak structure meet quiet contemporary furniture, tactile textiles and views across the landscape.'
    },
    mayfair: {
      title: 'Mayfair Penthouse',
      kicker: 'MAYFAIR, LONDON · RESIDENTIAL',
      image: 'assets/projects/mayfair.jpg',
      body: 'A metropolitan penthouse shaped around skyline views, evening light, dark stone and a restrained palette of bronze, timber and sculptural upholstery.'
    },
    hampstead: {
      title: 'Hampstead Garden House',
      kicker: 'HAMPSTEAD, LONDON · RESIDENTIAL',
      image: 'assets/projects/hampstead.jpg',
      body: 'A calm family residence that opens directly to the garden, pairing pale timber, limestone and soft neutral furnishings with abundant daylight.'
    }
  };

  let active = -1;
  let ticking = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Give the selected-projects introduction one subtle editorial spring, once per page load.
  if (projectsIntro && !reducedMotion && 'IntersectionObserver' in window) {
    projectsIntro.classList.add('intro-ready');
    const introObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.28) {
          entry.target.classList.add('intro-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: [0, 0.28, 0.55], rootMargin: '0px 0px -8% 0px' });
    introObserver.observe(projectsIntro);
  }

  // Only the project imagery gets a restrained spring as it enters.
  if (!reducedMotion && 'IntersectionObserver' in window) {
    projectCards.forEach((card) => card.classList.add('image-ready'));

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
          entry.target.classList.remove('image-in');
          void entry.target.offsetWidth;
          entry.target.classList.add('image-in');
        } else if (!entry.isIntersecting) {
          entry.target.classList.remove('image-in');
        }
      });
    }, { threshold: [0, 0.12, 0.3], rootMargin: '0px 0px -6% 0px' });

    projectCards.forEach((card) => imageObserver.observe(card));
  }

  function updateHero() {
    if (!story || !stages.length) return;
    const rect = story.getBoundingClientRect();
    const scrollable = Math.max(1, story.offsetHeight - window.innerHeight);
    const travelled = Math.min(scrollable, Math.max(0, -rect.top));
    const progress = travelled / scrollable;
    const next = Math.min(stages.length - 1, Math.floor(progress * stages.length));

    if (next !== active) {
      active = next;
      stages.forEach((stage, index) => stage.classList.toggle('is-active', index === active));
      if (count) count.textContent = String(active + 1).padStart(2, '0');
    }

    if (video && !reducedMotion) {
      const zoom = 1.035 + progress * 0.025;
      video.style.transform = `scale(${zoom.toFixed(3)})`;
    }
  }

  function updateProjects() {
    if (reducedMotion) return;
    const viewH = Math.max(1, window.innerHeight);

    projectCards.forEach((card) => {
      const image = card.querySelector('.project-media');
      if (!image) return;

      const rect = card.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - viewH / 2);
      const range = Math.max(viewH * 1.05, rect.height * 0.52);
      const focus = Math.max(0, Math.min(1, 1 - distance / range));

      // Professional "scroll into the image" effect: a gentle 5.5% push-in near centre.
      // It is deliberately restrained so the photography still feels architectural, not gimmicky.
      const easedFocus = focus * focus * (3 - 2 * focus);
      const scale = 1.025 + easedFocus * 0.055;

      // Very small vertical drift creates depth without making the frame feel floaty.
      const signed = (center - viewH / 2) / viewH;
      const shift = Math.max(-1, Math.min(1, signed)) * -1.6;

      image.style.setProperty('--image-scale', scale.toFixed(4));
      image.style.setProperty('--image-shift', `${shift.toFixed(2)}%`);
    });
  }


  let activeMaterial = 'stone';

  function setActiveMaterial(name) {
    if (!name || name === activeMaterial && materialSteps.some((step) => step.classList.contains('is-active'))) return;
    activeMaterial = name;
    const activeStep = materialSteps.find((step) => step.dataset.material === name);

    materialSteps.forEach((step) => step.classList.toggle('is-active', step.dataset.material === name));
    materialImages.forEach((image) => image.classList.toggle('is-active', image.dataset.materialImage === name));
    materialNavButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.materialTarget === name));

    if (activeStep) {
      if (materialCounter) materialCounter.textContent = activeStep.dataset.number || '01';
      if (materialCaptionKicker) materialCaptionKicker.textContent = activeStep.dataset.kicker || '';
      if (materialCaptionText) materialCaptionText.textContent = activeStep.dataset.caption || '';
    }
  }

  function updateMaterials() {
    if (!materialSteps.length) return;
    const targetY = window.innerHeight * 0.52;
    let closest = materialSteps[0];
    let closestDistance = Infinity;

    materialSteps.forEach((step) => {
      const rect = step.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - targetY);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = step;
      }
    });

    setActiveMaterial(closest.dataset.material);
  }

  let activeProcess = 'discover';

  function setActiveProcess(name) {
    if (!name) return;
    const activeStep = processSteps.find((step) => step.dataset.process === name);
    if (!activeStep) return;

    activeProcess = name;
    processSteps.forEach((step) => step.classList.toggle('is-active', step.dataset.process === name));
    processImages.forEach((image) => image.classList.toggle('is-active', image.dataset.processImage === name));

    const number = activeStep.dataset.number || '01';
    const title = activeStep.dataset.title || '';
    const caption = activeStep.dataset.caption || '';
    if (processCounter) processCounter.textContent = number;
    if (processStageLabel) processStageLabel.textContent = title.toUpperCase();
    if (processCaptionNumber) processCaptionNumber.textContent = number;
    if (processCaptionTitle) processCaptionTitle.textContent = title;
    if (processCaptionText) processCaptionText.textContent = caption;
    if (processProgressFill) {
      const index = Math.max(0, processSteps.indexOf(activeStep));
      processProgressFill.style.height = `${((index + 1) / Math.max(1, processSteps.length)) * 100}%`;
    }
  }

  function updateProcess() {
    if (!processSteps.length) return;
    const targetY = window.innerHeight * 0.52;
    let closest = processSteps[0];
    let closestDistance = Infinity;

    processSteps.forEach((step) => {
      const rect = step.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - targetY);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = step;
      }
    });

    if (closest.dataset.process !== activeProcess) setActiveProcess(closest.dataset.process);
  }

  function update() {
    ticking = false;
    updateHero();
    updateProjects();
    updateMaterials();
    updateProcess();
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  materialNavButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.querySelector(`#material-${button.dataset.materialTarget}`);
      target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
  });

  document.querySelectorAll('.project-open').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.project-card');
      const data = card ? projectData[card.dataset.project] : null;
      if (!data || !dialog || !dialogImage || !dialogTitle || !dialogKicker || !dialogBody) return;
      dialogImage.src = data.image;
      dialogImage.alt = data.title;
      dialogTitle.textContent = data.title;
      dialogKicker.textContent = data.kicker;
      dialogBody.textContent = data.body;
      document.body.classList.add('dialog-open');
      dialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
