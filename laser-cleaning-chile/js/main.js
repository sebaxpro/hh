document.addEventListener('DOMContentLoaded', () => {
  // 0. Secuencia automática de demostraciones en Hero (Óxido / Carrocería / Madera / Ladrillo)
  const rawReelItems = [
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
      videoSrc: './videos/carroceria.mp4'
    },
    {
      headline: 'Limpieza y Restauración de Madera',
      detail: 'Elimina barnices viejos, hollín o capas superficiales respetando la veta y textura natural previa evaluación.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: './videos/madera.mp4'
    },
    {
      headline: 'Limpieza y Restauración de Ladrillo',
      detail: 'Elimina partículas y pintura.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: './videos/ladrillo.mp4'
    },
    {
      headline: 'Limpieza y Restauración de Herramienta',
      detail: 'Elimina barnices viejos, hollín o capas superficiales respetando la veta y textura natural previa evaluación.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: './videos/herramienta.mp4'
    },
     {
      headline: 'Limpieza y Restauración de engranajes',
      detail: 'Elimina partículas de ollin.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: './videos/engranaje.mp4'
    },
     {
      headline: 'Limpieza y Restauración de paredes',
      detail: 'Elimina partículas de spray y aerosoles de pintura.',
      bgClass: 'from-stone-900/80 via-slate-900 to-brand-navy',
      videoSrc: './videos/graffiti.mp4'
    }
   
  ];

  // Solo los elementos con videoSrc activo entran en la secuencia
  const reelItems = rawReelItems.filter((item) => Boolean(item.videoSrc));

  const reelCards = document.querySelectorAll('.reel-card');
  const reelHeadline = document.getElementById('reelHeadline');
  const reelDetail = document.getElementById('reelDetail');
  const reelVisualBg = document.getElementById('reelVisualBg');
  const reelScanLine = document.getElementById('reelScanLine');
  const reelProgressBar = document.getElementById('reelProgressBar');
  const toggleAutoReelBtn = document.getElementById('toggleAutoReelBtn');
  const reelVideo = document.getElementById('reelVideo');
  const reelSource = document.getElementById('reelSource');
  const reelAudioBtn = document.getElementById('reelAudioBtn');
  const reelAudioIcon = document.getElementById('reelAudioIcon');
  const reelAudioLabel = document.getElementById('reelAudioLabel');

  if (reelVideo && reelItems.length) {
    const MODERATE_VOLUME = 0.35; // 35% de volumen moderado
    let activeIndex = 0;
    let isPlaying = true;
    let silenciadoPorUsuario = false;
    let progress = 0;
    let lastSwitchTime = 0;
    let slideStartedAt = Date.now();
    const stepMs = 150;
    const maxSlideDurationMs = 18000;

    reelVideo.volume = MODERATE_VOLUME;

    const actualizarBotonAudio = () => {
      if (!reelAudioBtn) return;
      const estaSilenciado = reelVideo.muted || reelVideo.volume === 0;
      reelAudioBtn.setAttribute('aria-pressed', String(estaSilenciado));
      if (reelAudioIcon) reelAudioIcon.textContent = estaSilenciado ? '🔇' : '🔊';
      if (reelAudioLabel) reelAudioLabel.textContent = estaSilenciado ? 'Activar sonido' : 'Silenciar';
    };

    const goToNextSlide = () => {
      if (!isPlaying) return;
      renderReelSlide(activeIndex + 1, true);
    };

    const ejecutarPlayConAudio = async () => {
      if (!reelVideo || !isPlaying) return;
      reelVideo.loop = false;
      reelVideo.playsInline = true;
      reelVideo.volume = MODERATE_VOLUME;
      reelVideo.muted = silenciadoPorUsuario;

      try {
        reelVideo.currentTime = 0;
      } catch (_) {}

      try {
        await reelVideo.play();
        actualizarBotonAudio();
      } catch (_) {
        // Si el navegador bloquea el autoplay con sonido antes de interactuar, inicia en silencio
        // y desbloquea automáticamente al primer gesto del usuario
        if (!silenciadoPorUsuario) {
          reelVideo.muted = true;
          actualizarBotonAudio();
          try {
            await reelVideo.play();
            return;
          } catch (__ ) {}
        }
        setTimeout(() => {
          if (reelVideo.paused && isPlaying) goToNextSlide();
        }, 3000);
      }
    };

    const playVideoFromStart = () => {
      if (!reelVideo || !isPlaying) return;
      if (reelVideo.readyState >= 2) {
        ejecutarPlayConAudio();
      } else {
        reelVideo.addEventListener('canplay', ejecutarPlayConAudio, { once: true });
      }
    };

    const setVideoSource = (src) => {
      if (!reelVideo) return;
      if (reelSource) {
        reelSource.src = src;
      }
      reelVideo.removeAttribute('src');
      reelVideo.src = src;
      reelVideo.load();
    };

    const renderReelSlide = (index, force = false) => {
      const now = Date.now();
      if (!force && now - lastSwitchTime < 250) return;
      lastSwitchTime = now;
      slideStartedAt = now;

      const safeIndex = ((index % reelItems.length) + reelItems.length) % reelItems.length;
      activeIndex = safeIndex;
      progress = 0;

      const item = reelItems[activeIndex];
      if (!item) return;

      if (reelHeadline) reelHeadline.textContent = item.headline;
      if (reelDetail) reelDetail.textContent = item.detail;

      reelVideo.classList.remove('hidden');
      const desiredSrc = new URL(item.videoSrc, window.location.href).href;
      if (reelVideo.src !== desiredSrc) {
        setVideoSource(item.videoSrc);
      }
      playVideoFromStart();

      if (reelVisualBg) {
        reelVisualBg.className = 'hidden';
      }

      if (reelScanLine) {
        reelScanLine.className = 'hidden';
      }

      if (reelCards.length) {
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
      }

      if (reelProgressBar) {
        reelProgressBar.style.width = '0%';
      }
    };

    if (reelAudioBtn) {
      reelAudioBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (reelVideo.muted || reelVideo.volume === 0) {
          reelVideo.muted = false;
          reelVideo.volume = MODERATE_VOLUME;
          silenciadoPorUsuario = false;
          if (reelVideo.paused && isPlaying) {
            reelVideo.play().catch(() => {});
          }
        } else {
          reelVideo.muted = true;
          silenciadoPorUsuario = true;
        }
        actualizarBotonAudio();
      });
    }

    const activarSonidoTrasInteraccion = () => {
      if (!silenciadoPorUsuario && reelVideo.muted) {
        reelVideo.muted = false;
        reelVideo.volume = MODERATE_VOLUME;
        if (reelVideo.paused && isPlaying) {
          reelVideo.play().catch(() => {});
        }
        actualizarBotonAudio();
      }
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((evt) => {
        document.removeEventListener(evt, activarSonidoTrasInteraccion);
      });
    };

    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((evt) => {
      document.addEventListener(evt, activarSonidoTrasInteraccion, { passive: true });
    });

    if (reelCards.length) {
      reelCards.forEach((card) => {
        card.addEventListener('click', (e) => {
          e.preventDefault();
          const idx = Number(card.dataset.reelIndex);
          if (!Number.isNaN(idx) && reelItems[idx]) {
            renderReelSlide(idx, true);
          }
        });
      });
    }

    if (toggleAutoReelBtn) {
      toggleAutoReelBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleAutoReelBtn.textContent = isPlaying ? 'Pausar secuencia' : 'Reanudar secuencia';
        if (isPlaying) {
          slideStartedAt = Date.now();
          playVideoFromStart();
        } else {
          reelVideo.pause();
        }
      });
    }

    reelVideo.addEventListener('ended', () => {
      goToNextSlide();
    });

    reelVideo.addEventListener('error', () => {
      goToNextSlide();
    });

    renderReelSlide(0, true);

    setInterval(() => {
      if (!isPlaying) return;

      const now = Date.now();
      const hasDuration = !Number.isNaN(reelVideo.duration) && reelVideo.duration > 0;

      if (hasDuration) {
        progress = (reelVideo.currentTime / reelVideo.duration) * 100;
        if (reelVideo.ended || reelVideo.currentTime >= reelVideo.duration - 0.25) {
          goToNextSlide();
          return;
        }
      }

      // Si el video no logra reproducir ni reportar avance en un tiempo prudente, avanza al siguiente
      if (now - slideStartedAt > maxSlideDurationMs) {
        goToNextSlide();
      }

      if (reelProgressBar) {
        reelProgressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
      }
    }, stepMs);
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
      desc: 'Removemos óxido superficial y adherido en estructuras, piezas mecánicas y soportes metálicos sin rebajar el espesor del material base ni usar abrasivos.',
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
      title: 'Preparación de zonas de unión y acondicionamiento de cordones',
      desc: 'Ayudamos a acondicionar áreas antes de soldar y a trabajar cordones de manera limpia y focalizada.',
      preset: 'Servicio en taller para piezas, moldes o matrices'
    },
    carroceria: {
      badge: 'DECAPADO Y RESTAURACIÓN',
      title: 'Intervención controlada en carrocerías y superficies de madera',
      desc: 'Retiramos recubrimientos o capas superficiales cuidando la chapa, contornos o veta según el material y previa evaluación.',
      preset: 'Prueba de limpieza con pieza de muestra'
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
