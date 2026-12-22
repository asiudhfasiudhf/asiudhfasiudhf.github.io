document.addEventListener('DOMContentLoaded', () => {
  const images = [
    'img/big-smoke-CJ.png',
    'img/game2.png',
    'img/game3.png',
    'img/game4.png'
  ];

  function initSlider(root, img, dots, start = 0) {
    if (!root || !img || !dots.length) return;
    let current = start;

    function render() {
      img.src = images[current];
      dots.forEach((d, i) => {
        d.style.backgroundColor = i === current ? '#4ade80' : '#070707';
        d.style.border = '1px solid #4ade80';
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        current = i;
        render();
      });
    });
    render();
  }

  initSlider(
    document.querySelector('.desktop'),
    document.getElementById('sliderMain'),
    Array.from(document.querySelectorAll('.desktop .group-7 nav button')),
    0
  );

  initSlider(
    document.querySelector('.tablet'),
    document.getElementById('sliderMainTablet'),
    Array.from(document.querySelectorAll('.tablet .group-9 > span')),
    0
  );

  const forms = [
    document.getElementById('contactForm'),
    document.getElementById('contactFormTablet')
  ].filter(Boolean);

  forms.forEach(form => {
    const status = form.querySelector('.form-status');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fd = new FormData(form);
      const name = (fd.get('name') || '').trim();
      const email = (fd.get('email') || '').trim();
      const message = (fd.get('message') || '').trim();

      if (name.length < 2) return (status.textContent = 'Имя слишком короткое');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (status.textContent = 'Некорректный email');
      if (message.length < 10) return (status.textContent = 'Сообщение слишком короткое');

      status.textContent = 'Отправка…';

      try {
        const res = await fetch('https://formspree.io/f/mljnpedr', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: fd
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          status.textContent = 'Сообщение отправлено!';
          form.reset();
        } else {
          status.textContent = 'Ошибка: ' + (data.error || res.status);
        }
      } catch (err) {
        status.textContent = 'Ошибка сети: ' + err.message;
      }
    });
  });

  const formMobile = document.getElementById('contactFormMobile');
  const statusMobile = document.getElementById('formStatusMobile');

  if (formMobile && statusMobile) {
    formMobile.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fd = new FormData(formMobile);
      const name = (fd.get('name') || '').trim();
      const email = (fd.get('email') || '').trim();
      const message = (fd.get('message') || '').trim();

      if (name.length < 2) return (statusMobile.textContent = 'Имя слишком короткое');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (statusMobile.textContent = 'Некорректный email');
      if (message.length < 10) return (statusMobile.textContent = 'Сообщение слишком короткое');

      statusMobile.textContent = 'Отправка…';

      try {
        const res = await fetch('https://formspree.io/f/mljnpedr', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: fd
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          statusMobile.textContent = 'Сообщение отправлено!';
          formMobile.reset();
        } else {
          statusMobile.textContent = 'Ошибка: ' + (data.error || res.status);
        }
      } catch (err) {
        statusMobile.textContent = 'Ошибка сети: ' + err.message;
      }
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!lightbox || !lightboxImg) return;

  const galleryImages = [
    'img/big-smoke-CJ.png',
    'img/game2.png',
    'img/game3.png',
    'img/game4.png'
  ];

  let lbIndex = 0;

  function showImage(i) {
    lbIndex = (i + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[lbIndex];
  }

  function openLightbox(i) {
    showImage(i);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  const desktopImg = document.getElementById('sliderMain');
  const tabletImg = document.getElementById('sliderMainTablet');

  if (desktopImg) {
    desktopImg.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = galleryImages.indexOf(desktopImg.getAttribute('src')) !== -1
        ? galleryImages.indexOf(desktopImg.getAttribute('src'))
        : 0;
      openLightbox(idx);
    });
  }

  if (tabletImg) {
    tabletImg.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = galleryImages.indexOf(tabletImg.getAttribute('src')) !== -1
        ? galleryImages.indexOf(tabletImg.getAttribute('src'))
        : 0;
      openLightbox(idx);
    });
  }

  document.querySelectorAll('.mobile .m-photo img').forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = img.getAttribute('src');
      const idx = galleryImages.indexOf(src) !== -1 ? galleryImages.indexOf(src) : 0;
      openLightbox(idx);
    });
  });

  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(lbIndex - 1);
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(lbIndex + 1);
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(lbIndex - 1);
    if (e.key === 'ArrowRight') showImage(lbIndex + 1);
  });
});