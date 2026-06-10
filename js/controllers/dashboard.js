// ---> [ MÓDULO: DASHBOARD (THE TRUST STYLE) ] <---

// Hero Slider State
let heroSlideIndex = 0;
let heroSlideInterval = null;

const HERO_SLIDES = [
  'assets/hero/fachada-promese.png',
  'assets/hero/farmacia-sample.png'
];

function rotateHeroSlide() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;

  // Calcular siguiente slide
  const prevIndex = heroSlideIndex;
  heroSlideIndex = (heroSlideIndex + 1) % HERO_SLIDES.length;

  const prevSlide = slides[prevIndex];
  const nextSlide = slides[heroSlideIndex];

  // Fade Out suave de la imagen actual (0.5s)
  prevSlide.style.transition = 'opacity 0.5s ease-in-out';
  prevSlide.style.opacity = '0';

  // Fade In suave de la imagen nueva (0.5s)
  nextSlide.style.transition = 'opacity 0.5s ease-in-out';
  nextSlide.style.opacity = '1';
}

function startHeroSlider() {
  if (heroSlideInterval) clearInterval(heroSlideInterval);
  heroSlideInterval = setInterval(rotateHeroSlide, 7000);
}

async function renderDashboard() {
  noticias = await getNoticias();
  const container = document.getElementById('dashboardContent');
  if (!container) return;

  const h = new Date().getHours();
  let saludo = 'Buenas noches';
  if (h >= 5 && h < 12) saludo = 'Buenos días';
  else if (h >= 12 && h < 18) saludo = 'Buenas tardes';

  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  container.innerHTML = `
    <!-- HERO BANNER CON IMAGEN -->
    <div class="hero-banner shadow-lg">
      <div class="hero-content w-full md:w-1/2 text-center md:text-left px-4 md:px-8 flex flex-col justify-center">
        <div class="relative z-10 w-full max-w-sm rounded-full bg-white flex items-center px-4 py-2.5 border border-gray-200 shadow-sm transition hover:shadow-md focus-within:shadow-md focus-within:border-[#00788A] mb-4">
          <i data-lucide="search" class="w-5 h-5 text-gray-400 mr-3"></i>
          <input type="text" placeholder="Buscar portales o contactos..." class="flex-1 bg-transparent border-none outline-none text-sm font-medium text-black placeholder-gray-500" onkeydown="if(event.key==='Enter') navigateTo('directorio')">
        </div>
        <h1 class="text-4xl md:text-5xl font-extrabold mb-1 tracking-tight" style="color: white;">${saludo}, Equipo!</h1>
        <h2 class="text-3xl md:text-4xl font-bold italic mb-3" style="color: #EB2027; font-size: 2.25rem;">Intranet Institucional</h2>
        <p class="mb-8" style="font-family: 'Monotype Corsiva', 'Comic Sans MS', cursive; font-size: 24px; font-style: italic; color: white; max-width: 28rem; line-height: 1.6; text-shadow: 0 1px 2px rgba(0,0,0,0.1);">Un espacio creado para conectarnos, informarnos y trabajar mejor.</p>
        <button onclick="showProximamenteModal()" class="bg-[#00788A] text-white font-bold py-3.5 px-8 rounded-full transition shadow-md hover:shadow-lg hover:bg-[#005a66] text-sm tracking-wide w-full md:w-auto">VER MENÚ DEL DÍA</button>
      </div>
      <div class="hero-slider border-l-8 border-[#005a66] w-full md:w-1/2 h-48 md:h-96">
        <div class="hero-overlay"></div>
        ${HERO_SLIDES.map((src, i) => `
          <div class="hero-slide" style="opacity: ${i === 0 ? '1' : '0'};">
            <img src="${src}" alt="Slide ${i + 1}" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        `).join('')}
      </div>
    </div>

    <!-- BANDA DE ACCESOS RÁPIDOS -->
    <div class="quick-links-band shadow-sm mb-12">
      <div class="ql-item hover:bg-[#006575]" onclick="window.open('https://mesadeayuda.promesecal.gob.do/front/central.php', '_blank')">
        <div class="ql-circle"><i data-lucide="headphones" class="w-7 h-7 text-white"></i></div>
        <span class="text-[11px] font-bold tracking-widest uppercase mt-1">Mesa de Ayuda</span>
      </div>
      <div class="ql-item hover:bg-[#00788A]" onclick="navigateTo('directorio')">
        <div class="ql-circle"><i data-lucide="users" class="w-6 h-6 text-white"></i></div>
        <span class="text-[11px] font-bold tracking-widest uppercase mt-1">Directorio</span>
      </div>
      <div class="ql-item hover:bg-[#66949F]" onclick="window.open('https://outlook.cloud.microsoft/mail/', '_blank')">
        <div class="ql-circle"><i data-lucide="mail" class="w-6 h-6 text-white"></i></div>
        <span class="text-[11px] font-bold tracking-widest uppercase mt-1">Correo</span>
      </div>
      <div class="ql-item hover:bg-[#7aabb5]" onclick="window.open('https://promesecal1.sharepoint.com/Documentos%20compartidos/Forms/AllItems.aspx', '_blank')">
        <div class="ql-circle"><i data-lucide="file-text" class="w-6 h-6 text-white"></i></div>
        <span class="text-[11px] font-bold tracking-widest uppercase mt-1">Documentos</span>
      </div>
    </div>

    <!-- IMAGEN INSTITUCIONAL & CALENDARIO -->
    <div class="grid grid-cols-1 xl:grid-cols-3 gap-10 mb-12">
      <div class="xl:col-span-2">
        <h2 class="text-2xl font-extrabold uppercase tracking-tight mb-6" style="color: #00788A;">Sobre PROMESE/CAL</h2>
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <img src="assets/hero/home-promesecal.jpg" alt="PROMESE/CAL" style="width:100%;height:auto;max-height:260px;object-fit:cover;display:block;" />
          <div class="p-8">
            <p style="color:#4b5563;font-size:15px;line-height:1.75;">
              Bienvenido a la <span style="color:#00788A;font-weight:700;">Intranet Institucional de PROMESE/CAL</span>. Este es tu espacio para acceder a información, herramientas y servicios clave de la organización. Explora las diferentes secciones y aprende más sobre nuestras <span style="color:#EB2027;font-weight:600;">iniciativas y comunicados internos</span>.
            </p>
          </div>
        </div>
      </div>

      <div>
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-7 xl:sticky xl:top-24">
          <div class="cal-header text-gray-700">
            <i data-lucide="chevron-left" class="w-5 h-5 cursor-pointer text-gray-400 hover:text-black" onclick="calPrevMonth()"></i>
            <span class="text-[15px] capitalize">${meses[calMonth]} ${calYear}</span>
            <i data-lucide="chevron-right" class="w-5 h-5 cursor-pointer text-gray-400 hover:text-black" onclick="calNextMonth()"></i>
          </div>
          <div class="cal-grid">
            <div class="cal-day-name">D</div><div class="cal-day-name">L</div><div class="cal-day-name">M</div><div class="cal-day-name">M</div><div class="cal-day-name">J</div><div class="cal-day-name">V</div><div class="cal-day-name">S</div>
            ${generateCalendarDays()}
          </div>
          <div class="mt-8 border-t border-gray-100 pt-6">
            ${generateFeriadosList()}
          </div>
        </div>
      </div>
    </div>

    <!-- 3 CUADRITOS: MISIÓN, VISIÓN, VALORES -->
    <div class="cards-container">

      <div class="card-item">
        <div class="card-header"><span>MISIÓN</span></div>
        <div class="card-content show">
          <div class="card-text">Somos la única central de suministro de medicamentos, productos, insumos sanitarios y reactivos de laboratorio que satisface la demanda del Sistema Público Nacional de Salud, así como los requerimientos de los programas y servicios del Ministerio de Salud Pública y Asistencia Social incluyendo todos los medicamentos de alto costo; y realiza dispensación farmacéutica ambulatoria del Cuadro Básico de Medicamentos Esenciales a través de las Farmacias del Pueblo a toda la población.</div>
        </div>
      </div>

      <div class="card-item">
        <div class="card-header"><span>VISIÓN</span></div>
        <div class="card-content show">
          <div class="card-text">Ser una institución certificada, reconocida como modelo regional de gestión transparente y eficiente en el manejo de los recursos, líder en logística de suministro y dispensación de productos farmacéuticos y dispositivos médicos de calidad garantizada, que satisfaga la demanda del Sistema Público Nacional de Salud.</div>
        </div>
      </div>

      <div class="card-item">
        <div class="card-header"><span>VALORES</span></div>
        <div class="card-content show">
          <div class="card-text values-list">
            <p>• Vocación de Servicio</p>
            <p>• Calidad</p>
            <p>• Integridad</p>
            <p>• Transparencia</p>
            <p>• Liderazgo</p>
            <p>• Eficiencia</p>
          </div>
        </div>
      </div>

    </div>

    <!-- KPIs -->
    <div class="kpi-band">
      <div class="kpi-card bg-[#00788A] relative group cursor-help">
        <h4>Total Empleados</h4>
        <div class="val">${directorio.length}<small>activos (con acceso PC)</small></div>
        <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-10">
          Usuarios con acceso a equipos y sistemas internos
        </div>
      </div>
      <div class="kpi-card bg-[#005a66]">
        <h4>Noticias Activas</h4>
        <div class="val">${noticias.length}<small>activas</small></div>
      </div>
      <div class="kpi-card bg-[#eab308] text-[#111]">
        <h4>Sistemas Conectados</h4>
        <div class="val text-[#111]">${portales.length}<small class="text-[#111]">int.</small></div>
      </div>
      <div class="kpi-card bg-[#66949F]">
        <h4>Capacitaciones</h4>
        <div class="val">${getCapacitacionesCount()}<small>disponibles</small></div>
      </div>
    </div>
  `;

  if (typeof lucide !== 'undefined') lucide.createIcons();
  startHeroSlider();
}

function getCapacitacionesCount() {
  return (typeof capacitaciones !== 'undefined' ? capacitaciones.length : 0);
}

function toggleCard(button) {
  const content = button.nextElementSibling;
  const isOpen = content.classList.contains('show');
  if (!isOpen) {
    content.classList.add('show');
    button.classList.add('active');
  } else {
    content.classList.remove('show');
    button.classList.remove('active');
  }
}

function calPrevMonth() {
  calMonth--;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderDashboard();
}

function calNextMonth() {
  calMonth++;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderDashboard();
}

function generateCalendarDays() {
  let html = '';
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date();

  for(let i=0; i<firstDay; i++) html += '<div></div>';
  for(let i=1; i<=daysInMonth; i++) {
    const isToday = i === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
    const feriado = getFeriado(calYear, calMonth, i);

    const className = `cal-day ${isToday ? 'active' : ''} ${feriado ? 'feriado' : ''}`.trim();
    const tooltip = feriado ? `title="${feriado.nombre}"` : '';

    html += `<div class="${className}" ${tooltip}>${i}</div>`;
  }
  return html;
}

function sanitizeNewsHtml(html) {
  const raw = String(html || '');
  const doc = new DOMParser().parseFromString(raw, 'text/html');

  const container = document.createElement('template');
  container.innerHTML = doc.body ? doc.body.innerHTML : raw;

  const allowed = new Set([
    'P', 'BR', 'STRONG', 'EM', 'UL', 'OL', 'LI', 'A',
    'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'IMG'
  ]);

  const all = container.content.querySelectorAll('*');

  all.forEach(el => {
    if (!allowed.has(el.tagName)) {
      const txt = document.createTextNode(el.textContent || '');
      el.replaceWith(txt);
      return;
    }

    [...el.attributes].forEach(attr => {
      const name = attr.name.toLowerCase();
      const value = String(attr.value || '');

      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
        return;
      }

      if (name === 'style') {
        el.removeAttribute('style');
        return;
      }

      if (el.tagName === 'A') {
        if (name === 'href') {
          const safe = /^https?:\/\//i.test(value) || value.startsWith('mailto:') || value.startsWith('#');
          if (!safe || /^javascript:/i.test(value)) el.removeAttribute('href');
        } else if (!['href', 'target', 'rel'].includes(name)) {
          el.removeAttribute(attr.name);
        }
        return;
      }

      if (el.tagName === 'IMG') {
        if (name === 'src') {
          const safeImg = /^https?:\/\//i.test(value) || value.startsWith('data:image/');
          if (!safeImg || /^javascript:/i.test(value)) el.removeAttribute('src');
        } else if (name !== 'alt') {
          el.removeAttribute(attr.name);
        }
        return;
      }

      // Para el resto, no permitir atributos
      el.removeAttribute(attr.name);
    });

    if (el.tagName === 'A') {
      if (!el.getAttribute('target')) el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }

    if (el.tagName === 'IMG' && !el.getAttribute('alt')) {
      el.setAttribute('alt', 'Imagen de noticia');
    }
  });

  return container.innerHTML;
}

function toPlainTextFromHtml(html) {
  const div = document.createElement('div');
  div.innerHTML = sanitizeNewsHtml(html);
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function openNoticiaModal(id) {
  const n = (noticias || []).find(x => x.id === id);
  if (!n) return showToast('⚠️ Noticia no encontrada');

  const old = document.getElementById('noticiaModal');
  if (old) old.remove();

  const detalle = (n.detalle && n.detalle.trim())
    ? sanitizeNewsHtml(n.detalle)
    : `Novedades y comunicados internos desde el departamento de ${n.autor}.`;

  const modal = document.createElement('div');
  modal.id = 'noticiaModal';
  modal.style.position = 'fixed';
  modal.style.inset = '0';
  modal.style.background = 'rgba(0,0,0,.65)';
  modal.style.zIndex = '1000';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.padding = '20px';

  modal.innerHTML = `
    <div style="background:#fff;border-radius:12px;max-width:920px;width:100%;max-height:90vh;overflow:auto;position:relative;padding:16px;">
      <button onclick="document.getElementById('noticiaModal').remove()" style="position:absolute;top:10px;right:10px;border:none;background:#e5e7eb;border-radius:999px;width:32px;height:32px;font-weight:700;cursor:pointer;">✕</button>
      <img src="${n.imagen}" alt="${n.titulo}" style="width:100%;height:auto;max-height:320px;object-fit:cover;border-radius:8px;border:1px solid #e5e7eb;margin-bottom:12px;" />
      <h3 style="font-size:20px;font-weight:800;margin:0 0 8px 0;color:#00788A;">${n.titulo}</h3>
      <p style="font-size:13px;color:#6b7280;margin:0 0 14px 0;">${n.autor} · ${n.fecha}</p>
      <div class="news-rich-content" style="font-size:15px;line-height:1.7;color:#111;">${detalle}</div>
    </div>
  `;

  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
}

function showProximamenteModal() {
  const old = document.getElementById('proximamenteModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'proximamenteModal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;';

  modal.innerHTML = `
    <div style="background:#00788A;border-radius:16px;max-width:400px;width:100%;padding:40px 32px;text-align:center;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.4);">
      <button onclick="document.getElementById('proximamenteModal').remove()" style="position:absolute;top:12px;right:12px;border:none;background:rgba(255,255,255,.2);border-radius:999px;width:32px;height:32px;font-size:16px;font-weight:700;cursor:pointer;color:white;">✕</button>
      <i data-lucide="calendar-clock" style="width:56px;height:56px;color:white;margin:0 auto 16px;display:block;"></i>
      <h2 style="font-size:28px;font-weight:800;color:white;margin:0 0 10px 0;">Próximamente</h2>
      <p style="font-size:15px;color:rgba(255,255,255,.85);margin:0 0 28px 0;line-height:1.6;">Esta sección estará disponible pronto.</p>
      <button onclick="document.getElementById('proximamenteModal').remove()" style="background:#EB2027;color:white;border:none;border-radius:8px;padding:12px 32px;font-size:15px;font-weight:700;cursor:pointer;width:100%;">Cerrar</button>
    </div>
  `;

  modal.addEventListener('click', function(e) {
    if (e.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* MENÚ DEL DÍA POPUP — desactivado temporalmente, restaurar cuando esté listo
async function openMenuDelDiaPopup() {
  const menuHoy = await getMenuHoy();
  const menuLegacy = getMenuDelDia();

  // Si no hay nada, redirigir al módulo
  if (!menuHoy && (!menuLegacy || !menuLegacy.src)) {
    navigateTo('menu', document.querySelector('[data-view="menu"]'));
    showToast('ℹ️ No hay menú publicado hoy');
    return;
  }

  const old = document.getElementById('menuDiaModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'menuDiaModal';
  modal.style.position = 'fixed';
  modal.style.inset = '0';
  modal.style.background = 'rgba(0,0,0,.65)';
  modal.style.zIndex = '1000';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.padding = '20px';

  let content = '';

  if (menuHoy && menuHoy.platos && menuHoy.platos.length) {
    const hoy = new Date();
    const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const fechaLabel = `${hoy.getDate()} de ${meses[hoy.getMonth()]}`;
    content = `
      <h3 style="font-size:20px;font-weight:700;margin:0 0 4px 0;color:#00788A;">🍽️ Menú del Día</h3>
      <p style="font-size:13px;color:#888;margin:0 0 20px 0;">${fechaLabel} · Publicado a las ${menuHoy.hora}</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${menuHoy.platos.map((p, i) => `
          <div style="display:flex;align-items:center;gap:12px;padding:10px 14px;background:#f8fdfe;border:1px solid #e0f5f6;border-radius:8px;">
            <span style="width:26px;height:26px;background:#00788A;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">${i+1}</span>
            <span style="font-size:16px;font-weight:600;color:#111;">${p.nombre}</span>
            <span style="margin-left:auto;font-size:12px;color:#888;background:#e0f5f6;padding:2px 8px;border-radius:999px;">${p.categoria || ''}</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (menuLegacy && menuLegacy.src) {
    content = `
      <h3 style="font-size:18px;font-weight:700;margin:0 0 10px 0;color:#00788A;">Menú del Día</h3>
      <img src="${menuLegacy.src}" alt="Menú del Día" style="width:100%;height:auto;border-radius:8px;border:1px solid #e5e7eb;" />
    `;
  }

  modal.innerHTML = `
    <div style="background:#fff;border-radius:12px;max-width:520px;width:100%;max-height:90vh;overflow:auto;position:relative;padding:28px;">
      <button onclick="document.getElementById('menuDiaModal').remove()" style="position:absolute;top:10px;right:10px;border:none;background:#e5e7eb;border-radius:999px;width:32px;height:32px;font-weight:700;cursor:pointer;font-size:16px;">✕</button>
      ${content}
      <div style="margin-top:20px;text-align:center;">
        <button onclick="document.getElementById('menuDiaModal').remove();navigateTo('menu',document.querySelector('[data-view=menu]'))"
          style="border:1.5px solid #00788A;color:#00788A;background:transparent;border-radius:8px;padding:8px 20px;font-size:13px;font-weight:600;cursor:pointer;">
          Ver historial semanal →
        </button>
      </div>
    </div>
  `;

  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
}
*/ // FIN: openMenuDelDiaPopup desactivado

function generateFeriadosList() {
  // Filter holidays for current calendar month/year
  const monthFeriados = feriados.filter(f => {
    const fDate = new Date(f.fecha);
    return fDate.getFullYear() === calYear && fDate.getMonth() === calMonth;
  });

  const mesesCortos = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

  if (monthFeriados.length === 0) {
    return '<p class="text-sm text-gray-400 italic">Sin feriados este mes.</p>';
  }

  return monthFeriados.map(f => {
    const fDate = new Date(f.fecha);
    const day = fDate.getDate();
    const monthShort = mesesCortos[fDate.getMonth()];
    return `
      <div class="cal-event">
        <div class="cal-event-date text-[#EB2027]">
          <div class="cal-event-day">${day}</div>
          <div class="cal-event-month">${monthShort}</div>
        </div>
        <div class="cal-event-info">
          <div class="flex justify-between items-start mb-1.5">
            <div class="cal-event-title text-[14px]">${f.nombre}</div>
            <div class="cal-event-badge bg-[#EB2027]">Feriado</div>
          </div>
          <div class="cal-event-time font-medium">Todo el día</div>
        </div>
      </div>
    `;
  }).join('');
}

function mvvToggle(id) {
  const body = document.querySelector('.mvv-body-' + id);
  const icon = document.querySelector('.mvv-icon-' + id);
  if (!body || !icon) return;
  const isOpen = body.style.display === 'block';
  body.style.display = isOpen ? 'none' : 'block';
  icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
}
