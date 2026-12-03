document.addEventListener('DOMContentLoaded', () => {
  // 1. Simulador de ablación láser (Before/After slider)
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

  // 2. Selector interactivo de potencia y aplicación
  const recommendations = {
    oxido: {
      badge: 'RECOMENDACIÓN: 2000W – 3000W CONTINUO',
      title: 'Alta velocidad de barrido en estructuras metálicas y corrosión gruesa',
      desc: 'Para vigas, estanques, maestranza y superficies extensas donde prima el rendimiento por m²/hora, los sistemas continuos de 2000W y 3000W ofrecen máxima productividad.',
      preset: 'Compra de equipo 2000W Continuo'
    },
    pintura: {
      badge: 'RECOMENDACIÓN: 300W PULSADO O 2000W CONTINUO',
      title: 'Decapado selectivo sin dañar el metal base ni generar residuos abrasivos',
      desc: 'Para espesores industriales gruesos se recomienda 2000W continuo; para capas finas sobre aluminio o piezas de precisión se recomienda 300W pulsado.',
      preset: 'Servicio de limpieza en faena / taller'
    },
    moldes: {
      badge: 'RECOMENDACIÓN: 300W PULSADO (AIRE)',
      title: 'Limpieza de alta precisión con cero aporte térmico ni desgaste dimensional',
      desc: 'El láser pulsado de 300W limpia moldes de inyección, caucho y matricería sin erosionar aristas ni texturas críticas.',
      preset: 'Compra de equipo 300W Pulsado'
    },
    soldadura: {
      badge: 'RECOMENDACIÓN: 300W PULSADO',
      title: 'Preparación previa y limpieza de cordones en inoxidable y aluminio',
      desc: 'Elimina óxidos previos a la soldadura para evitar porosidad y remueve el tinte térmico posterior sin necesidad de pastas decapantes.',
      preset: 'Compra de equipo 300W Pulsado'
    },
    grasa: {
      badge: 'RECOMENDACIÓN: 300W PULSADO / SERVICIO EN PLANTA',
      title: 'Desengrase seco sin solventes químicos ni generación de riles',
      desc: 'Vaporiza aceites, grasas adheridas y residuos carbonosos en engranajes y componentes mecánicos montados en línea.',
      preset: 'Servicio de limpieza en faena / taller'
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
      btn.classList.add('active');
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

  // Botones directos de tarjetas de equipos
  document.querySelectorAll('.preset-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (modalidadSelect && link.dataset.preset) {
        modalidadSelect.value = link.dataset.preset;
      }
    });
  });

  // 3. Envío de formulario directo a WhatsApp + confirmación visual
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

      const textoWhatsApp = `Hola Sebastián, te contacto desde la web de *Láser Cleaning Chile*:%0A` +
        `• *Nombre:* ${encodeURIComponent(nombre)}%0A` +
        `• *Correo:* ${encodeURIComponent(email)}%0A` +
        `• *Teléfono:* ${encodeURIComponent(telefono)}%0A` +
        `• *Interés:* ${encodeURIComponent(modalidad)}%0A` +
        `• *Detalle:* ${encodeURIComponent(mensaje)}`;

      formFeedback.textContent = 'Solicitud preparada. Abriendo WhatsApp directo con Sebastián Lara...';
      formFeedback.classList.remove('hidden');

      window.open(`https://wa.me/56990863283?text=${textoWhatsApp}`, '_blank', 'noopener');
    });
  }
});
