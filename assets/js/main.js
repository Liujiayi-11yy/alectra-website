/* Alectra.com — interactions, progressive enhancement, zero dependencies */
(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header state + scroll progress ---------- */
  let scrollTicking = false;
  const updateScrollUI = () => {
    const y = window.scrollY || root.scrollTop || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progressBar) {
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    scrollTicking = false;
  };
  const requestScrollUI = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  };
  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI);
  updateScrollUI();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Process trace line ---------- */
  const processSection = document.getElementById('process');
  if (processSection) {
    if ('IntersectionObserver' in window) {
      const processObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            processSection.classList.add('in-view');
            observer.disconnect();
          }
        });
      }, { threshold: 0.12 });
      processObserver.observe(processSection);
    } else {
      processSection.classList.add('in-view');
    }
  }

  /* ---------- Stats count-up ---------- */
  const counters = Array.from(document.querySelectorAll('.stat-number[data-count]'));
  const numberFormatter = new Intl.NumberFormat('en-US');
  const showFinalCounters = () => {
    counters.forEach((el) => {
      el.textContent = numberFormatter.format(Number(el.dataset.count || 0));
    });
  };
  if (counters.length) {
    const statsSection = document.querySelector('.stats');
    if (reducedMotion.matches || !('IntersectionObserver' in window) || !window.requestAnimationFrame) {
      showFinalCounters();
    } else if (statsSection) {
      let countersStarted = false;
      const animateCounters = () => {
        if (countersStarted) return;
        countersStarted = true;
        const duration = 1500;
        const startTime = performance.now();
        counters.forEach((el) => { el.textContent = '0'; });
        const step = (now) => {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          counters.forEach((el) => {
            const target = Number(el.dataset.count || 0);
            el.textContent = numberFormatter.format(Math.round(target * eased));
          });
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            showFinalCounters();
          }
        };
        window.requestAnimationFrame(step);
      };
      const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      }, { threshold: 0.35 });
      statsObserver.observe(statsSection);
    }
  }

  /* ---------- Product portfolio filter ---------- */
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const productCards = Array.from(document.querySelectorAll('.product-card'));
  const filterStatus = document.getElementById('filter-status');
  if (filterButtons.length && productCards.length) {
    const applyFilter = (filter) => {
      let shown = 0;
      productCards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
        const match = filter === 'all' || categories.includes(filter);
        card.hidden = !match;
        if (match) shown += 1;
      });
      filterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', button.dataset.filter === filter ? 'true' : 'false');
      });
      if (filterStatus) {
        filterStatus.textContent = `Showing ${shown} of ${productCards.length} builds`;
      }
    };
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
    });
  }

  /* ---------- Mobile menu ---------- */
  const mobileMenu = document.getElementById('mobile-menu');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  if (mobileMenu && menuToggle && menuClose) {
    const openMenu = () => {
      if (typeof mobileMenu.showModal === 'function') {
        mobileMenu.showModal();
      } else {
        mobileMenu.setAttribute('open', '');
      }
      root.classList.add('menu-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuClose.focus();
    };
    const closeMenu = () => {
      if (typeof mobileMenu.close === 'function' && mobileMenu.open) {
        mobileMenu.close();
      } else {
        mobileMenu.removeAttribute('open');
        root.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    };
    menuToggle.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    mobileMenu.addEventListener('click', (event) => {
      if (event.target === mobileMenu) closeMenu();
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    mobileMenu.addEventListener('close', () => {
      root.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1040 && mobileMenu.open) mobileMenu.close();
    });
  }

  /* ---------- Project brief: validate, then deliver it to the inquiry inbox ---------- */
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    const formStatus = document.getElementById('form-status');
    const fields = {
      name: {
        el: quoteForm.querySelector('#name'),
        error: quoteForm.querySelector('#name-error'),
      },
      email: {
        el: quoteForm.querySelector('#email'),
        error: quoteForm.querySelector('#email-error'),
      },
      details: {
        el: quoteForm.querySelector('#details'),
        error: quoteForm.querySelector('#details-error'),
      },
    };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const validators = {
      name: (value) => value.trim() ? '' : 'Please tell us your name.',
      email: (value) => {
        const clean = value.trim();
        if (!clean) return 'Please add your work email.';
        return emailPattern.test(clean) ? '' : 'That email address does not look right.';
      },
      details: (value) => value.trim() ? '' : 'Add a few project details so we can route your brief.',
    };
    const setFieldError = (key, message) => {
      const field = fields[key];
      if (!field) return;
      const wrapper = field.el.closest('.field');
      field.error.textContent = message;
      if (message) {
        field.el.setAttribute('aria-invalid', 'true');
        wrapper.classList.add('has-error');
      } else {
        field.el.removeAttribute('aria-invalid');
        wrapper.classList.remove('has-error');
      }
    };
    const validateField = (key) => {
      const message = validators[key](fields[key].el.value);
      setFieldError(key, message);
      return !message;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener('input', () => {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') validateField(key);
      });
      fields[key].el.addEventListener('blur', () => {
        if (fields[key].el.value.trim()) validateField(key);
      });
    });

    // Product links carry their context in the fragment so the clean contact
    // URL remains the single indexable page. Legacy ?interest= links still work.
    const query = new URLSearchParams(window.location.search);
    const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const getPrefill = (key) => query.get(key) || fragment.get(key) || '';
    const interestMap = {
      pcb: 'PCB fabrication',
      pcba: 'SMT / PCBA assembly',
      testing: 'Testing & inspection',
      turnkey: 'Full turnkey & box build',
      general: 'Not sure yet',
    };
    const interest = getPrefill('interest');
    const needSelect = quoteForm.querySelector('#need');
    if (needSelect && Object.prototype.hasOwnProperty.call(interestMap, interest)) {
      needSelect.value = interest;
    }
    const productInterest = getPrefill('product').trim().slice(0, 120);
    const detailsField = quoteForm.querySelector('#details');
    if (detailsField && productInterest && !detailsField.value.trim()) {
      detailsField.value = `Product interest: ${productInterest}\n\n`;
    }
    if (fragment.has('interest') || fragment.has('product')) {
      window.requestAnimationFrame(() => {
        quoteForm.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      });
    }

    const INQUIRY_EMAIL = '2280910143@qq.com';
    const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_EMAIL)}`;
    const INQUIRY_OWNER = '刘佳怡';
    const CLASS_INQUIRY_ENDPOINT = 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry';
    const deliveryTimeout = (ms) => {
      const controller = new AbortController();
      window.setTimeout(() => controller.abort(), ms);
      return controller.signal;
    };
    const submitButton = quoteForm.querySelector('button[type="submit"]');
    const submitLabel = quoteForm.querySelector('.form-submit-label');
    const defaultLabel = submitLabel ? submitLabel.textContent : '';
    const setStatus = (state, text) => {
      formStatus.classList.remove('is-pending', 'is-success', 'is-warning', 'is-error');
      if (state) formStatus.classList.add(`is-${state}`);
      formStatus.textContent = text;
    };

    quoteForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submitButton && submitButton.disabled) return;

      setStatus('', '');

      // Honeypot submissions are dropped silently without contacting the provider.
      const honey = quoteForm.elements.namedItem('_honey');
      if (honey && String(honey.value || '').trim()) return;

      let firstInvalid = null;
      Object.keys(fields).forEach((key) => {
        const valid = validateField(key);
        if (!valid && !firstInvalid) firstInvalid = fields[key].el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const getValue = (name) => String(quoteForm.elements.namedItem(name)?.value || '').trim();
      const getOptionText = (name) => {
        const select = quoteForm.elements.namedItem(name);
        if (!select || !select.options || select.selectedIndex < 0) return '';
        return String(select.options[select.selectedIndex].textContent || '').trim();
      };
      const name = getValue('name');
      const email = getValue('email');
      const company = getValue('company');
      const stage = getOptionText('stage') || 'Not specified';
      const need = getOptionText('need') || 'Not specified';
      const details = getValue('details');
      const subject = `Project inquiry — ${company || name} — ${need}`.replace(/[\r\n]+/g, ' ').slice(0, 180);

      // The fallback uses the visitor's own mail client; the form itself uses AJAX.
      const bodyLines = [
        'Hello Alectra.com team,',
        '',
        "I'd like to discuss a project.",
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        `Project stage: ${stage}`,
        `Capability needed: ${need}`,
        '',
        'Project details:',
        details,
        '',
        'Thank you.',
        name,
      ].filter((line) => line !== null);
      const fallbackHref = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\r\n'))}`;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
      }
      if (submitLabel) submitLabel.textContent = 'Sending…';
      setStatus('pending', 'Sending your inquiry…');

      try {
        const emailDelivery = fetch(INQUIRY_ENDPOINT, {
          method: 'POST',
          signal: deliveryTimeout(20000),
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            company,
            stage,
            need,
            message: details,
            _replyto: email,
            _subject: `New inquiry — ${subject}`,
            _template: 'table',
            _captcha: 'false',
            site_url: window.location.origin,
            page: window.location.pathname,
          }),
        }).then(async (response) => {
          let result = null;
          try {
            result = await response.json();
          } catch (_) {
            // A non-JSON response is handled as a delivery failure.
          }
          if (!(response.ok && result && (result.success === true || result.success === 'true'))) {
            throw new Error('Email delivery was not accepted.');
          }
          return result;
        });

        // The class system attributes this submission to the owner's real name.
        const classDelivery = fetch(CLASS_INQUIRY_ENDPOINT, {
          method: 'POST',
          signal: deliveryTimeout(15000),
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            source: INQUIRY_OWNER,
            name,
            email,
            company,
            message: details,
            stage,
            need,
            site_url: window.location.origin,
            page: window.location.pathname,
            _honey: '',
          }),
        }).then(async (response) => {
          let result = null;
          try {
            result = await response.json();
          } catch (_) {
            // A non-JSON response is handled as a class-system failure.
          }
          return {
            accepted: Boolean(response.ok && result && (result.success === true || result.success === 'true')),
            message: result && result.message ? String(result.message) : '',
          };
        }).catch(() => ({ accepted: false, message: 'Network error' }));

        const [emailResult, classResult] = await Promise.allSettled([emailDelivery, classDelivery]);
        const emailAccepted = emailResult.status === 'fulfilled';
        const classAccepted = classResult.status === 'fulfilled' && classResult.value.accepted;

        if (emailAccepted && classAccepted) {
          setStatus('success', 'Thank you — your inquiry has been sent. We will be in touch soon.');
          quoteForm.reset();
        } else if (emailAccepted) {
          // The visitor's inquiry reached the inbox; never encourage a duplicate send.
          const detail = classResult.status === 'fulfilled' ? classResult.value.message : '';
          console.warn('Inquiry was emailed, but the class-system submission was not confirmed.', detail);
          setStatus('warning', 'Thank you — your inquiry has been sent by email. We will be in touch soon.');
          quoteForm.reset();
        } else {
          throw new Error('Email delivery was not accepted.');
        }
      } catch (_) {
        setStatus('error', 'We could not send your inquiry. Please try again, or ');
        const fallbackLink = document.createElement('a');
        fallbackLink.href = fallbackHref;
        fallbackLink.textContent = `email us at ${INQUIRY_EMAIL}`;
        formStatus.append(fallbackLink, '.');
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute('aria-busy');
        }
        if (submitLabel) submitLabel.textContent = defaultLabel;
        formStatus.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      }
    });
  }
})();

/* ---------- Get a Quote: validate, then deliver the RFQ to the inquiry inbox ---------- */
(() => {
  'use strict';

  const form = document.getElementById('quote-request-form');
  if (!form) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const status = document.getElementById('quote-request-status');
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = form.querySelector('.form-submit-label');
  const defaultLabel = submitLabel ? submitLabel.textContent : '';
  const INQUIRY_EMAIL = '2280910143@qq.com';
  const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_EMAIL)}`;
  const INQUIRY_OWNER = '刘佳怡';
  const CLASS_INQUIRY_ENDPOINT = 'https://inquiry-proxy.cpu152650311.workers.dev/inquiry';
  const deliveryTimeout = (ms) => {
    const controller = new AbortController();
    window.setTimeout(() => controller.abort(), ms);
    return controller.signal;
  };
  const setStatus = (state, text) => {
    status.classList.remove('is-pending', 'is-success', 'is-warning', 'is-error');
    if (state) status.classList.add(`is-${state}`);
    status.textContent = text;
  };
  const text = (value) => String(value || '').trim();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton && submitButton.disabled) return;
    setStatus('', '');

    const honey = form.elements.namedItem('_honey');
    if (honey && text(honey.value)) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const getValue = (name) => text(form.elements.namedItem(name)?.value);
    const name = getValue('name');
    const email = getValue('email');
    const company = getValue('company');
    const quantity = getValue('quantity');
    const layers = getValue('layers');
    const size = getValue('size');
    const thickness = getValue('thickness');
    const finish = getValue('finish');
    const leadtime = getValue('leadtime');
    const gerber = text(form.querySelector('input[name="gerber"]:checked')?.value);
    const notes = getValue('notes');
    const subject = `Quote request — ${company || name} — ${layers} layers / ${quantity} pcs`.replace(/[\r\n]+/g, ' ').slice(0, 180);
    const bodyLines = [
      'Hello Alectra.com team,',
      '',
      'I would like to request a quote.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      '',
      'Project specification:',
      `Quantity: ${quantity}`,
      `Layers: ${layers}`,
      `Board dimensions: ${size}`,
      `Board thickness: ${thickness}`,
      `Surface finish: ${finish}`,
      `Lead time: ${leadtime}`,
      `Gerber files available: ${gerber}`,
      '',
      'Project notes:',
      notes || '—',
      '',
      'Thank you.',
      name,
    ].filter((line) => line !== null);
    const message = bodyLines.join('\n');
    const fallbackHref = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\r\n'))}`;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
    }
    if (submitLabel) submitLabel.textContent = 'Sending…';
    setStatus('pending', 'Sending your quote request…');

    try {
      const emailDelivery = fetch(INQUIRY_ENDPOINT, {
        method: 'POST',
        signal: deliveryTimeout(20000),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          _replyto: email,
          _subject: `New quote request — ${subject}`,
          _template: 'table',
          _captcha: 'false',
          site_url: window.location.origin,
          page: window.location.pathname,
        }),
      }).then(async (response) => {
        let result = null;
        try {
          result = await response.json();
        } catch (_) {
          // A non-JSON response is handled as a delivery failure.
        }
        if (!(response.ok && result && (result.success === true || result.success === 'true'))) {
          throw new Error('Email delivery was not accepted.');
        }
        return result;
      });

      const classDelivery = fetch(CLASS_INQUIRY_ENDPOINT, {
        method: 'POST',
        signal: deliveryTimeout(15000),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          source: INQUIRY_OWNER,
          name,
          email,
          company,
          message,
          stage: 'Quote request',
          need: `${layers} layers / ${finish}`,
          site_url: window.location.origin,
          page: window.location.pathname,
          _honey: '',
        }),
      }).then(async (response) => {
        let result = null;
        try {
          result = await response.json();
        } catch (_) {
          // A non-JSON response is handled as a class-system failure.
        }
        return {
          accepted: Boolean(response.ok && result && (result.success === true || result.success === 'true')),
          message: result && result.message ? String(result.message) : '',
        };
      }).catch(() => ({ accepted: false, message: 'Network error' }));

      const [emailResult, classResult] = await Promise.allSettled([emailDelivery, classDelivery]);
      const emailAccepted = emailResult.status === 'fulfilled';
      const classAccepted = classResult.status === 'fulfilled' && classResult.value.accepted;

      if (emailAccepted && classAccepted) {
        setStatus('success', 'Thank you — your quote request has been sent. We will review it and reply by email.');
        form.reset();
      } else if (emailAccepted) {
        const detail = classResult.status === 'fulfilled' ? classResult.value.message : '';
        console.warn('Quote request was emailed, but the class-system submission was not confirmed.', detail);
        setStatus('warning', 'Thank you — your quote request has been sent by email. We will review it and reply soon.');
        form.reset();
      } else {
        throw new Error('Email delivery was not accepted.');
      }
    } catch (_) {
      setStatus('error', 'We could not send your quote request. Please try again, or ');
      const fallbackLink = document.createElement('a');
      fallbackLink.href = fallbackHref;
      fallbackLink.textContent = `email us at ${INQUIRY_EMAIL}`;
      status.append(fallbackLink, '.');
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
      }
      if (submitLabel) submitLabel.textContent = defaultLabel;
      status.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
  });
})();

/* ---------- Get a Quote: load a configuration from the price calculator ---------- */
(() => {
  'use strict';

  const form = document.getElementById('quote-request-form');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get('from') !== 'calculator') return;

  const setSelect = (id, value) => {
    const select = form.querySelector(`#${id}`);
    if (!select) return;
    const valid = Array.from(select.options).some((option) => option.value === value);
    if (valid) select.value = value;
  };
  const setValue = (id, value) => {
    const field = form.querySelector(`#${id}`);
    if (field) field.value = value;
  };

  const layers = params.get('layers') || '';
  const thickness = params.get('thickness') || '';
  const finish = params.get('finish') || '';
  const width = Number.parseFloat(params.get('width') || '');
  const height = Number.parseFloat(params.get('height') || '');
  const quantityNumber = Number.parseInt(params.get('quantity') || '', 10);

  setSelect('quote-layers', layers);
  setSelect('quote-thickness', thickness);
  setSelect('quote-finish', finish);
  if (Number.isFinite(quantityNumber) && quantityNumber >= 1 && quantityNumber <= 10000) {
    setValue('quote-quantity', String(quantityNumber));
  }
  if (Number.isFinite(width) && Number.isFinite(height)) {
    setValue('quote-size', `${Math.round(width)} × ${Math.round(height)} mm`);
  }

  const price = params.get('price') || '';
  const range = params.get('range') || '';
  const days = params.get('days') || '';
  const note = form.querySelector('#quote-notes');
  if (note && !note.value.trim()) {
    const lines = ['Loaded from the online price calculator.'];
    if (/^\d+$/.test(price)) lines.push(`Reference estimate: USD ${price}${/^\d+-\d+$/.test(range) ? ` (range USD ${range.replace('-', '–')})` : ''}.`);
    if (/^\d+-\d+$/.test(days)) lines.push(`Estimated production window: ${days.replace('-', '–')} business days, before transit.`);
    lines.push('These figures are indicative only and are subject to engineering review and a written quotation.');
    note.value = lines.join('\n') + '\n\n';
  }

  const head = form.querySelector('.form-head');
  if (head) {
    const notice = document.createElement('p');
    notice.className = 'calc-prefill-note';
    notice.setAttribute('role', 'status');
    notice.innerHTML = '<strong>Calculator selections loaded.</strong> Review the prefilled details below, add your contact information and project notes, then submit for a formal quotation.';
    head.insertAdjacentElement('afterend', notice);
  }
})();
