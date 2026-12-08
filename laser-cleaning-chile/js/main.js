document.addEventListener('DOMContentLoaded', () => {
 // 0. Secuencia automática de demostraciones en Hero (Óxido / Carrocería / Madera)
  const reelItems = [
    {
      headline: 'Remoción de Óxido y Corrosión en Acero y Estructuras',
      detail: 'El haz limpia capas de óxido superficial y adherido dejando el metal base limpio y sin rebajar espesores ni usar arena.',
      bgClass: 'from-amber-950/60 via-slate-900 to-brand-navy',
      videoSrc: './videos/oxido.mp4'
    },
    {
      headline: 'Decapado de Pintura y Recubrimientos en Carrocería',
      detail: 'Retira capas de pintura o masilla cuidando la chapa y los contornos sin deformar ni rayar con abrasivos.',
      bgClass: 'from-sky-950/60 via-slate-900 to-brand-navy',
      videoSrc: null
    },
    {
      headline: 'Limpieza y Restauración de Madera',
      detail: 'Elimina barnices viejos, hollín o capas superficiales respetando la veta y textura natural previa evaluación.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: null
    }
  ];

  const reelCards = document.querySelectorAll('.reel-card');
  const reelHeadline = document.getElementById('reelHeadline');
  const reelDetail = document.getElementById('reelDetail');
  const reelVisualBg = document.getElementById('reelVisualBg');
  const reelScanLine = document.getElementById('reelScanLine');
  const reelProgressBar = document.getElementById('reelProgressBar');
  const toggleAutoReelBtn = document.getElementById('toggleAutoReelBtn');
  const reelVideo = document.getElementById('reelVideo');
  const reelSource = document.getElementById('reelSource');

  if (reelCards.length && reelHeadline && reelDetail) {
    let activeIndex = 0;
    let isPlaying = true;
    let progress = 0;
    let lastSwitchTime = 0;
    const stepMs = 100;
    const fallbackDurationMs = 5500;

    const playVideoFromStart = () => {
      if (!reelVideo || !isPlaying) return;
      reelVideo.loop = false;
      reelVideo.muted = true;

      const runPlay = () => {
        try {
          reelVideo.currentTime = 0;
        } catch (_) {}
        const p = reelVideo.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      };

      if (reelVideo.readyState >= 2) {
        runPlay();
      } else {
        reelVideo.addEventListener('canplay', runPlay, { once: true });
        reelVideo.load();
      }
    };

    const renderReelSlide = (index, force = false) => {
      const now = Date.now();
      if (!force && now - lastSwitchTime < 250) return;
      lastSwitchTime = now;

      const safeIndex = ((index % reelItems.length) + reelItems.length) % reelItems.length;
      activeIndex = safeIndex;
      progress = 0;

      const item = reelItems[activeIndex];
      if (!item) return;

      reelHeadline.textContent = item.headline;
      reelDetail.textContent = item.detail;

      const hasVideo = Boolean(item.videoSrc);

      if (reelVideo && reelSource) {
        if (hasVideo) {
          reelVideo.classList.remove('hidden');
          const desiredSrc = new URL(item.videoSrc, window.location.href).href;
          if (reelSource.src !== desiredSrc) {
            reelSource.src = item.videoSrc;
            reelVideo.load();
          }
          playVideoFromStart();
        } else {
          reelVideo.pause();
          reelVideo.classList.add('hidden');
        }
      }

      if (reelVisualBg) {
        reelVisualBg.className = `${hasVideo ? 'hidden' : 'block'} absolute inset-0 bg-gradient-to-br ${item.bgClass} transition-all duration-500`;
      }

      if (reelScanLine) {
        reelScanLine.className = `${hasVideo ? 'hidden' : 'block'} absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-brand-cyan/35 to-transparent blur-md animate-laser-scan pointer-events-none`;
      }

      reelCards.forEach((card, idx) => {
        const label = card.querySelector('span.font-mono.font-bold');
        if (idx === activeIndex) {
          card.classList.remove('border-slate-700/80', 'bg-slate-900/60');
          card.classList.add('border-brand-cyan', 'bg-brand-cyan/15');
          if (label) {
            label.classList.remove('text-slate-300');
            label.classList.add('text-brand-cyan');
          }
        } else {
          card.classList.remove('border-brand-cyan', 'bg-brand-cyan/15');
          card.classList.add('border-slate-700/80', 'bg-slate-900/60');
          if (label) {
            label.classList.remove('text-brand-cyan');
            label.classList.add('text-slate-300');
          }
        }
      });

      if (reelProgressBar) {
        reelProgressBar.style.width = '0%';
      }
    };

    const goToNextSlide = () => {
      if (!isPlaying) return;
      renderReelSlide(activeIndex + 1, true);
    };

    reelCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = Number(card.dataset.reelIndex);
        if (!Number.isNaN(idx)) {
          renderReelSlide(idx, true);
        }
      });
    });

    if (toggleAutoReelBtn) {
      toggleAutoReelBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleAutoReelBtn.textContent = isPlaying ? 'Pausar secuencia' : 'Reanudar secuencia';
        if (isPlaying && reelItems[activeIndex]?.videoSrc) {
          playVideoFromStart();
        } else if (!isPlaying && reelVideo) {
          reelVideo.pause();
        }
      });
    }

    if (reelVideo) {
      reelVideo.addEventListener('ended', () => {
        goToNextSlide();
      });
    }

    renderReelSlide(0, true);

    setInterval(() => {
      if (!isPlaying) return;

      const currentItem = reelItems[activeIndex];
      const hasActiveVideo = Boolean(
        currentItem?.videoSrc &&
        reelVideo &&
        !reelVideo.classList.contains('hidden') &&
        !Number.isNaN(reelVideo.duration) &&
        reelVideo.duration > 0
      );

      if (hasActiveVideo) {
        progress = (reelVideo.currentTime / reelVideo.duration) * 100;
        if (reelVideo.ended || reelVideo.currentTime >= reelVideo.duration - 0.15) {
          goToNextSlide();
        }
      } else {
        progress += (stepMs / fallbackDurationMs) * 100;
        if (progress >= 100) {
          goToNextSlide();
        }
      }

      if (reelProgressBar) {
        reelProgressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
      }
    }, stepMs);
  }

    if (reelVideo) {
      reelVideo.addEventListener('ended', () => {
        if (!isPlaying) return;
        const nextIdx = (activeIndex + 1) % reelItems.length;
        renderReelSlide(nextIdx);
      });
    }
  }

  // 1. Simulador visual de limpieza (Before/After slider)
  const slider = document.getElementById('laserSlider');
  const rustOverlay = document.getElementById('rustOverlay');
  const laserBeam = document.getElementById('laserBeam');
  const sliderPct = document.getElementById('sliderPct');

  if (slider && rustOverlay && laserBeam && sliderPct) {
    slider.addEventListener('input', (e) => {
      const val = e.target.value;
      rustOverlay.style.width = `${val}%`;
      laserBeam.style.left = `${val}%`;
      sliderPct.textContent = `${val}%`;
    });
  }

  // 2. Selector interactivo orientado al servicio según el caso
  const recommendations = {
    oxido: {
      badge: 'SERVICIO EN FAENA O TALLER',
      title: 'Recuperación de superficies metálicas afectadas por corrosión y óxido',
      desc: 'Removemos óxido superficial y adherido en estructuras, piezas mecánicas y soportes metálicos sin rebajar el espesor del material base ni dejar residuos de arena.',
      preset: 'Servicio de limpieza láser en faena / planta'
    },
    pintura: {
      badge: 'DECAPADO CONTROLADO',
      title: 'Retiro selectivo de pinturas y recubrimientos sin dañar la base',
      desc: 'Ideal para preparar superficies antes de repintar, reparar o realizar inspecciones sin el desgaste mecánico ni el desorden de otros métodos.',
      preset: 'Servicio de limpieza láser en faena / planta'
    },
    moldes: {
      badge: 'SERVICIO EN TALLER O EVALUACIÓN',
      title: 'Limpieza de moldes y matrices cuidando geometría y detalles',
      desc: 'Abordamos moldes y componentes donde la precisión dimensional y el cuidado de bordes son clave, evitando abrasivos que desgasten la pieza.',
      preset: 'Servicio en taller para piezas, moldes o matrices'
    },
    soldadura: {
      badge: 'APOYO A SOLDADURA Y MAESTRANZA',
      title: 'Preparación de zonas de unión y limpieza posterior de cordones',
      desc: 'Ayudamos a acondicionar áreas antes de soldar y a limpiar residuos o marcas posteriores en cordones de manera limpia y focalizada.',
      preset: 'Servicio en taller para piezas, moldes o matrices'
    },
    grasa: {
      badge: 'LIMPIEZA SECA EN OPERACIÓN',
      title: 'Remoción de grasa, aceite y contaminantes adheridos sin solventes',
      desc: 'Ejecutamos limpieza seca de contaminantes industriales en piezas y equipos sin generar riles líquidos ni depender de químicos agresivos.',
      preset: 'Visita técnica y levantamiento en terreno'
    }
  };

  let currentPreset = recommendations.oxido.preset;
  const appButtons = document.querySelectorAll('.app-btn');
  const recBadge = document.getElementById('recBadge');
  const recTitle = document.getElementById('recTitle');
  const recDesc = document.getElementById('recDesc');
  const applyToQuoteBtn = document.getElementById('applyToQuoteBtn');
  const modalidadSelect = document.getElementById('modalidadSelect');

  appButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appButtons.forEach((b) => {
        b.classList.remove('active', 'bg-brand-cyan', 'text-brand-navy');
        b.classList.add('bg-slate-800', 'text-slate-200');
      });
      btn.classList.add('active', 'bg-brand-cyan', 'text-brand-navy');
      btn.classList.remove('bg-slate-800', 'text-slate-200');

      const key = btn.dataset.app;
      const data = recommendations[key];
      if (data) {
        recBadge.textContent = data.badge;
        recTitle.textContent = data.title;
        recDesc.textContent = data.desc;
        currentPreset = data.preset;
      }
    });
  });

  if (applyToQuoteBtn && modalidadSelect) {
    applyToQuoteBtn.addEventListener('click', () => {
      modalidadSelect.value = currentPreset;
      document.getElementById('cotizar').scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.preset-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (modalidadSelect && link.dataset.preset) {
        modalidadSelect.value = link.dataset.preset;
      }
    });
  });

  // 3. Envío de solicitud de servicio a WhatsApp
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(quoteForm);
      const nombre = formData.get('nombre');
      const email = formData.get('email');
      const telefono = formData.get('telefono');
      const modalidad = formData.get('modalidad');
      const mensaje = formData.get('mensaje');

      const textoWhatsApp = `Hola Sebastián, te contacto desde la web de *Láser Cleaning Chile* por un servicio:%0A` +
        `• *Nombre:* ${encodeURIComponent(nombre)}%0A` +
        `• *Correo:* ${encodeURIComponent(email)}%0A` +
        `• *Teléfono:* ${encodeURIComponent(telefono)}%0A` +
        `• *Servicio:* ${encodeURIComponent(modalidad)}%0A` +
        `• *Detalle:* ${encodeURIComponent(mensaje)}`;

      formFeedback.textContent = 'Solicitud lista. Abriendo WhatsApp directo con Sebastián Lara...';
      formFeedback.classList.remove('hidden');

      window.open(`https://wa.me/56990863283?text=${textoWhatsApp}`, '_blank', 'noopener');
    });
  }
});
