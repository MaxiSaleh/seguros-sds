/**
 * Lógica principal de SDS – Silvio Darío Saleh, Productor Asesor de Seguros.
 * Sin dependencias externas, 100% compatible con GitHub Pages.
 */
(function () {
  'use strict';

  var config = window.SDS_CONFIG || {
    whatsappUrl: 'https://wa.me/543515740101'
  };
  var categories = Array.isArray(window.SEGUROS_DATA) ? window.SEGUROS_DATA : [];

  var headerEl = document.getElementById('site-header');
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var catalogGrid = document.getElementById('catalog-grid');
  var quoteForm = document.getElementById('whatsapp-quote-form');
  var yearEl = document.getElementById('current-year');

  // Modal elements
  var modalBackdrop = document.getElementById('category-modal');
  var modalCloseBtn = document.getElementById('modal-close-btn');
  var modalImage = document.getElementById('modal-image');
  var modalTitle = document.getElementById('modal-title');
  var modalDesc = document.getElementById('modal-description');
  var modalCoverages = document.getElementById('modal-coverages');
  var modalWaLink = document.getElementById('modal-wa-link');
  var lastFocusedElement = null;

  function buildWhatsAppUrl(message) {
    var encoded = encodeURIComponent(message);
    return config.whatsappUrl + '?text=' + encoded;
  }

  // Sticky header shadow on scroll
  function handleScroll() {
    if (!headerEl) return;
    if (window.scrollY > 12) {
      headerEl.classList.add('is-scrolled');
    } else {
      headerEl.classList.remove('is-scrolled');
    }
  }

  // Mobile navigation drawer
  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute(
      'aria-label',
      open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    mobileDrawer.hidden = !open;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });

    var mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });
  }

  // Render insurance catalog cards
  function renderCatalog() {
    if (!catalogGrid || categories.length === 0) return;

    var fragment = document.createDocumentFragment();

    categories.forEach(function (cat) {
      var card = document.createElement('article');
      card.className = 'insurance-card';

      var media = document.createElement('div');
      media.className = 'card-media';

      var img = document.createElement('img');
      img.src = cat.imagen;
      img.alt = cat.imagenAlt || cat.nombre;
      img.loading = 'lazy';
      media.appendChild(img);

      var body = document.createElement('div');
      body.className = 'card-body';

      var title = document.createElement('h3');
      title.className = 'card-title';
      title.textContent = cat.nombre;

      var desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = cat.descripcionBreve;

      var coveragesList = document.createElement('ul');
      coveragesList.className = 'card-coverages';
      coveragesList.setAttribute('aria-label', 'Tipos de coberturas de ' + cat.nombre);

      cat.coberturas.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'coverage-tag';
        li.textContent = item;
        coveragesList.appendChild(li);
      });

      var actions = document.createElement('div');
      actions.className = 'card-actions';

      var waBtn = document.createElement('a');
      waBtn.href = buildWhatsAppUrl(cat.whatsappMensaje);
      waBtn.target = '_blank';
      waBtn.rel = 'noopener noreferrer';
      waBtn.className = 'btn btn-whatsapp btn-sm btn-block';
      waBtn.textContent = 'CONSULTAR POR WHATSAPP';

      var detailBtn = document.createElement('button');
      detailBtn.type = 'button';
      detailBtn.className = 'btn btn-outline-navy btn-sm btn-block';
      detailBtn.textContent = 'VER DETALLES';
      detailBtn.addEventListener('click', function () {
        openModal(cat);
      });

      actions.appendChild(waBtn);
      actions.appendChild(detailBtn);

      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(coveragesList);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      fragment.appendChild(card);
    });

    catalogGrid.innerHTML = '';
    catalogGrid.appendChild(fragment);
  }

  // Modal controls
  function openModal(cat) {
    if (!modalBackdrop) return;
    lastFocusedElement = document.activeElement;

    modalImage.src = cat.imagen;
    modalImage.alt = cat.imagenAlt || cat.nombre;
    modalTitle.textContent = cat.nombre;
    modalDesc.textContent = cat.descripcionModal || cat.descripcionBreve;
    modalWaLink.href = buildWhatsAppUrl(cat.whatsappMensaje);

    modalCoverages.innerHTML = '';
    cat.coberturas.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      modalCoverages.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeModal();
      setMobileMenu(false);
    }
  });

  // Frontend WhatsApp Quote Form
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var categoryEl = document.getElementById('quote-category');
      var nameEl = document.getElementById('quote-name');
      var messageEl = document.getElementById('quote-message');

      var category = categoryEl ? categoryEl.value.trim() : '';
      var name = nameEl ? nameEl.value.trim() : '';
      var msg = messageEl ? messageEl.value.trim() : '';

      var composed =
        'Hola Silvio, soy ' +
        name +
        '. Quisiera consultar por un seguro de ' +
        category +
        '. Detalle: ' +
        msg;

      window.open(buildWhatsAppUrl(composed), '_blank', 'noopener,noreferrer');
    });
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  renderCatalog();
})();
