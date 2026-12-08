document.addEventListener('DOMContentLoaded', () => {
  // 0. Selector interactivo de videos en Hero (Óxido / Carrocería / Madera)
  const videoButtons = document.querySelectorAll('.hero-video-btn');
  const heroBgVideo = document.getElementById('heroBgVideo');
  const heroBgSource = document.getElementById('heroBgSource');
  const showcaseVideo = document.getElementById('showcaseVideo');
  const showcaseSource = document.getElementById('showcaseSource');
  const activeVideoBadge = document.getElementById('activeVideoBadge');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');

  if (videoButtons.length && heroBgVideo && showcaseVideo) {
    videoButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        videoButtons.forEach((b) => {
          b.classList.remove('active', 'border-brand-cyan', 'bg-brand-cyan/20', 'text-white');
          b.classList.add('border-slate-700', 'bg-slate-900/70', 'text-slate-200');
        });
        btn.classList.remove('border-slate-700', 'bg-slate-900/70', 'text-slate-200');
        btn.classList.add('active', 'border-brand-cyan', 'bg-brand-cyan/20', 'text-white');

        const src = btn.dataset.video;
        if (heroBgSource && showcaseSource && src) {
          heroBgSource.src = src;
          showcaseSource.src = src;
          heroBgVideo.load();
          showcaseVideo.load();
          heroBgVideo.play().catch(() => {});
          showcaseVideo.play().catch(() => {});
        }

        if (activeVideoBadge) activeVideoBadge.textContent = btn.dataset.badge || '';
        if (showcaseTitle) showcaseTitle.textContent = btn.dataset.title || '';
        if (showcaseDesc) showcaseDesc.textContent = btn.dataset.desc || '';
      });
    });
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
