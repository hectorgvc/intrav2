// ---> [ MÓDULO: MENÚ DEL DÍA ] <---
// Roles que pueden editar: 'it', 'cocina'
// Roles que solo ven: todos los usuarios

let menuRole = null; // null = visitante | 'cocina' | 'it'
let menuSubView = 'menu'; // 'menu' | 'encuestas' | 'manual'
let menuLoggedIn = false;

// ─── RENDER PRINCIPAL ───────────────────────────────────────────────────────
async function renderMenu() {
  await verificarLimpiezaLunes(); // Auto-limpieza los lunes

  const container = document.getElementById('view-menu');
  if (!container) return;

  container.innerHTML = `
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-3xl font-bold text-[#111] uppercase tracking-tight flex items-center gap-3">
          <i data-lucide="utensils" class="w-8 h-8 text-[#00788A]"></i> Menú del Día
        </h2>
        <p class="text-gray-500 mt-1">Comedor institucional PROMESE/CAL</p>
      </div>
      <div id="menuUserBadge"></div>
    </div>

    <!-- Sub-navegación -->
    <div class="flex border-b border-gray-200 mb-6 gap-0">
      <button id="subTabMenu" onclick="switchMenuSubView('menu')"
        class="menu-subtab px-6 py-3 font-semibold text-sm tracking-wide transition border-b-2 ${menuSubView === 'menu' ? 'border-[#00788A] text-[#00788A]' : 'border-transparent text-gray-500 hover:text-[#00788A]'}">
        <i data-lucide="clipboard-list" class="w-4 h-4 inline -mt-0.5 mr-1.5"></i> Menú Semanal
      </button>
      <button id="subTabEncuestas" onclick="switchMenuSubView('encuestas')"
        class="menu-subtab px-6 py-3 font-semibold text-sm tracking-wide transition border-b-2 ${menuSubView === 'encuestas' ? 'border-[#00788A] text-[#00788A]' : 'border-transparent text-gray-500 hover:text-[#00788A]'}">
        <i data-lucide="bar-chart-2" class="w-4 h-4 inline -mt-0.5 mr-1.5"></i> Encuestas
      </button>
      <button id="subTabManual" onclick="switchMenuSubView('manual')"
        class="menu-subtab px-6 py-3 font-semibold text-sm tracking-wide transition border-b-2 ${menuSubView === 'manual' ? 'border-[#00788A] text-[#00788A]' : 'border-transparent text-gray-500 hover:text-[#00788A]'}">
        <i data-lucide="book-open" class="w-4 h-4 inline -mt-0.5 mr-1.5"></i> Manual de Uso
      </button>
    </div>

    <div id="menuSubContent"></div>
  `;

  lucide.createIcons();
  _renderMenuUserBadge();
  await _renderMenuSubContent();
}

function switchMenuSubView(sub) {
  menuSubView = sub;
  renderMenu();
}

// ─── BADGE DE USUARIO ────────────────────────────────────────────────────────
function _renderMenuUserBadge() {
  const badge = document.getElementById('menuUserBadge');
  if (!badge) return;

  if (menuLoggedIn) {
    const roleLabel = menuRole === 'it' ? 'DTIC' : 'Cocina';
    badge.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="bg-[#e0f5f6] text-[#00788A] font-bold text-sm px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <i data-lucide="chef-hat" class="w-4 h-4"></i> ${roleLabel}
        </span>
        <button onclick="logoutMenu()" class="btn-outline text-sm flex items-center gap-1.5">
          <i data-lucide="log-out" class="w-4 h-4"></i> Salir
        </button>
      </div>
    `;
  } else {
    badge.innerHTML = `
      <button onclick="openMenuLogin()" class="btn-outline text-sm flex items-center gap-1.5">
        <i data-lucide="lock" class="w-4 h-4"></i> Acceso Cocina / DTIC
      </button>
    `;
  }
  lucide.createIcons();
}

// ─── SUB-CONTENIDO ───────────────────────────────────────────────────────────
async function _renderMenuSubContent() {
  const container = document.getElementById('menuSubContent');
  if (!container) return;

  if (menuSubView === 'menu') {
    container.innerHTML = await _buildMenuSemanalHTML();
  } else if (menuSubView === 'encuestas') {
    container.innerHTML = _buildEncuestasHTML();
  } else if (menuSubView === 'manual') {
    container.innerHTML = _buildManualHTML();
  }
  lucide.createIcons();
}

// ─── VISTA: MENÚ SEMANAL ─────────────────────────────────────────────────────
async function _buildMenuSemanalHTML() {
  const historial = await getHistorialSemanaActual();
  const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const hoy = new Date();
  const hoyStr = hoy.toISOString().split('T')[0];

  // Construir mapa fecha->menu para la semana actual
  const menuPorFecha = {};
  historial.forEach(m => { menuPorFecha[m.fecha] = m; });

  // Calcular las fechas Lun-Vie de la semana actual
  const diasSemanaFechas = _getFechasSemana(hoy);

  const canEdit = menuLoggedIn && (menuRole === 'it' || menuRole === 'cocina');

  let html = '';

  // Panel de edición (solo para cocina/IT)
  if (canEdit) {
    const menuHoy = menuPorFecha[hoyStr];
    html += `
    <div class="card p-6 mb-6 border border-[#e0f5f6] bg-[#f8fdfe]">
      <h3 class="font-bold text-[#00788A] text-lg mb-4 flex items-center gap-2">
        <i data-lucide="edit-3" class="w-5 h-5"></i>
        ${menuHoy ? 'Actualizar Menú de Hoy' : 'Publicar Menú de Hoy'}
        <span class="text-sm font-normal text-gray-500 ml-2">${_formatFecha(hoyStr)}</span>
      </h3>
      <div id="platosEditor">
        ${_buildPlatosEditor(menuHoy ? menuHoy.platos : _platosDefault())}
      </div>
      <div class="flex gap-3 mt-4 flex-wrap">
        <button onclick="agregarPlato()" class="btn-outline text-sm flex items-center gap-1.5">
          <i data-lucide="plus-circle" class="w-4 h-4"></i> Agregar plato
        </button>
        <button onclick="guardarMenuDesdeEditor()" class="btn-primary text-sm flex items-center gap-1.5">
          <i data-lucide="save" class="w-4 h-4"></i> Guardar menú
        </button>
        ${menuHoy ? `<button onclick="eliminarMenuHoy()" class="btn-outline text-sm text-red-500 border-red-300 hover:border-red-400 flex items-center gap-1.5">
          <i data-lucide="trash-2" class="w-4 h-4"></i> Limpiar
        </button>` : ''}
      </div>
    </div>
    `;
  }

  // Tabla de menú semanal (vista pública)
  html += `
  <div class="card overflow-hidden border border-gray-200">
    <div class="bg-[#00788A] text-white px-6 py-4 flex items-center justify-between">
      <h3 class="font-bold text-lg flex items-center gap-2">
        <i data-lucide="calendar-days" class="w-5 h-5"></i> Semana Actual
      </h3>
      <span class="text-[#b2e8ee] text-sm font-medium">${_getSemanaLabel()}</span>
    </div>
    <div class="overflow-x-auto">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:130px">Día</th>
            <th style="width:100px">Fecha</th>
            <th>Platos del Almuerzo</th>
            <th style="width:160px">Publicado</th>
          </tr>
        </thead>
        <tbody>
          ${diasSemanaFechas.map((fecha, i) => {
            const m = menuPorFecha[fecha];
            const esHoy = fecha === hoyStr;
            return `
              <tr class="${esHoy ? 'bg-[#f0fbfc]' : ''}">
                <td class="font-bold ${esHoy ? 'text-[#00788A]' : 'text-[#111]'} text-[16px]">
                  ${esHoy ? `<span class="inline-flex items-center gap-1.5"><i data-lucide="star" class="w-4 h-4 fill-[#00788A] text-[#00788A]"></i>${diasSemana[i]}</span>` : diasSemana[i]}
                </td>
                <td class="text-gray-500 text-[15px] font-mono">${_formatFechaCorta(fecha)}</td>
                <td>
                  ${m && m.platos && m.platos.length
                    ? `<div class="flex flex-wrap gap-2">
                        ${m.platos.map(p => `<span class="inline-block bg-[#e0f5f6] text-[#00788A] px-3 py-1 rounded-full text-[14px] font-medium">${p.nombre}</span>`).join('')}
                       </div>`
                    : `<span class="text-gray-400 italic text-[14px]">Sin publicar</span>`}
                </td>
                <td class="text-[14px] text-gray-400 font-mono">
                  ${m ? `<span class="text-gray-600">${m.hora}</span><br><span class="text-xs text-gray-400">${m.creadoPor}</span>` : '—'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>
  `;

  // Historial de semanas anteriores (solo DTIC/cocina)
  if (canEdit) {
    const todasSemanas = await getHistorialSemanas();
    const semanaActualKey = _getSemanaKey(new Date());
    const semanasAnteriores = Object.keys(todasSemanas).filter(s => s !== semanaActualKey).sort().reverse();

    if (semanasAnteriores.length > 0) {
      html += `
      <div class="mt-6">
        <h4 class="font-bold text-[#111] text-base mb-3 flex items-center gap-2">
          <i data-lucide="history" class="w-4 h-4 text-gray-400"></i> Historial de semanas anteriores
        </h4>
        ${semanasAnteriores.map(semana => {
          const entradasSemana = todasSemanas[semana];
          return `
          <details class="card border border-gray-200 mb-2">
            <summary class="px-5 py-3 cursor-pointer font-semibold text-gray-600 hover:text-[#00788A] flex items-center gap-2 text-sm">
              <i data-lucide="chevron-right" class="w-4 h-4"></i> Semana ${semana} (${entradasSemana.length} día${entradasSemana.length !== 1 ? 's' : ''})
            </summary>
            <div class="px-5 pb-4 pt-2">
              ${entradasSemana.map(m => `
                <div class="flex gap-3 py-1.5 border-b border-gray-100 last:border-0">
                  <span class="font-mono text-sm text-gray-500 w-24 shrink-0">${_formatFechaCorta(m.fecha)}</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${m.platos.map(p => `<span class="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-sm">${p.nombre}</span>`).join('')}
                  </div>
                  <span class="text-xs text-gray-400 ml-auto shrink-0">${m.hora}</span>
                </div>
              `).join('')}
            </div>
          </details>
          `;
        }).join('')}
      </div>
      `;
    }
  }

  return html;
}

// ─── EDITOR DE PLATOS ────────────────────────────────────────────────────────
function _platosDefault() {
  return [
    { id: 1, nombre: '' },
    { id: 2, nombre: '' },
    { id: 3, nombre: '' },
    { id: 4, nombre: '' }
  ];
}

function _buildPlatosEditor(platos) {
  return `
    <div id="platosLista" class="flex flex-col gap-2">
      ${platos.map((p, i) => _buildPlatoRow(p, i)).join('')}
    </div>
  `;
}

function _buildPlatoRow(plato, index) {
  const categorias = ['Arroz / Vianda', 'Proteína', 'Ensalada', 'Bebida / Postre', 'Otro'];
  return `
    <div class="plato-row flex items-center gap-2" data-id="${plato.id || index}">
      <span class="w-6 h-6 flex-shrink-0 bg-[#00788A] text-white rounded-full text-xs flex items-center justify-center font-bold">${index + 1}</span>
      <input type="text" value="${plato.nombre || ''}" placeholder="Nombre del plato..."
        class="input-field flex-1 text-[16px]" oninput="this.dataset.changed='1'">
      <select class="input-field w-36 text-sm">
        ${categorias.map(c => `<option ${plato.categoria === c ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
      <button onclick="this.closest('.plato-row').remove()" class="text-gray-400 hover:text-red-400 transition p-1 rounded">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `;
}

function agregarPlato() {
  const lista = document.getElementById('platosLista');
  if (!lista) return;
  const count = lista.querySelectorAll('.plato-row').length + 1;
  const div = document.createElement('div');
  div.innerHTML = _buildPlatoRow({ id: Date.now(), nombre: '' }, count - 1);
  lista.appendChild(div.firstElementChild);
  lucide.createIcons();
}

async function guardarMenuDesdeEditor() {
  const lista = document.getElementById('platosLista');
  if (!lista) return;

  const rows = lista.querySelectorAll('.plato-row');
  const platos = [];
  rows.forEach((row, i) => {
    const nombre = row.querySelector('input')?.value?.trim();
    const categoria = row.querySelector('select')?.value;
    if (nombre) platos.push({ id: i + 1, nombre, categoria });
  });

  if (platos.length === 0) {
    showToast('⚠️ Agrega al menos un plato');
    return;
  }

  const btn = document.querySelector('[onclick="guardarMenuDesdeEditor()"]');
  if (btn) { btn.disabled = true; btn.innerHTML = 'Guardando...'; }

  const usuario = menuRole === 'it' ? 'DTIC' : 'Cocina';
  await guardarMenuHoy(platos, usuario);

  if (btn) { btn.disabled = false; btn.innerHTML = '<i data-lucide="save" class="w-4 h-4 inline -mt-0.5 mr-1"></i> Guardar menú'; }
  showToast('✅ Menú publicado correctamente');
  renderMenu();
}

async function eliminarMenuHoy() {
  if (!confirm('¿Eliminar el menú de hoy?')) return;
  const hoy = new Date().toISOString().split('T')[0];
  await deleteMenuHoy(hoy);
  showToast('🗑️ Menú eliminado');
  renderMenu();
}

// ─── VISTA: MANUAL DE USO ────────────────────────────────────────────────────
function _buildManualHTML() {
  return `
    <div class="card overflow-hidden border border-gray-200" style="height:78vh;min-height:520px;">
      <iframe
        src="manual-cocina.html"
        style="width:100%;height:100%;border:none;display:block;"
        title="Manual de uso del Módulo Menú del Día"
        loading="lazy">
      </iframe>
    </div>
  `;
}

// ─── VISTA: ENCUESTAS ────────────────────────────────────────────────────────
function _buildEncuestasHTML() {
  const formUrl = 'https://forms.cloud.microsoft/pages/responsepage.aspx?id=I7gDBQMiskCaVnFg4RngfkaaUrrBh_1FrCJgmfycIW1UNTA3WU9KRE9SMVlRVDJVUkpKV1BOWUFIVS4u&route=shorturl';
  return `
    <div class="card border border-gray-200 overflow-hidden">
      <div class="bg-[#00788A] text-white px-6 py-4 flex items-center justify-between flex-wrap gap-2">
        <h3 class="font-bold text-lg flex items-center gap-2">
          <i data-lucide="bar-chart-2" class="w-5 h-5"></i>
          Encuesta de Satisfacción — Beneficio de Almuerzo
        </h3>
        <a href="${formUrl}" target="_blank"
           style="color:white;font-size:13px;opacity:0.85;text-decoration:underline;">
          Abrir en nueva pestaña ↗
        </a>
      </div>
      <div style="width:100%;min-height:650px;">
        <iframe
          src="${formUrl}"
          width="100%"
          height="650"
          style="border:none;display:block;"
          allowfullscreen>
        </iframe>
      </div>
    </div>
  `;
}

// ─── LOGIN DEL MÓDULO ────────────────────────────────────────────────────────
function openMenuLogin() {
  const old = document.getElementById('menuLoginModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'menuLoginModal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:12px;max-width:380px;width:100%;padding:32px;position:relative;">
      <button onclick="document.getElementById('menuLoginModal').remove()" style="position:absolute;top:12px;right:12px;border:none;background:#f3f4f6;border-radius:999px;width:30px;height:30px;font-weight:700;cursor:pointer;color:#666;">✕</button>
      <div style="text-align:center;margin-bottom:24px;">
        <div style="width:52px;height:52px;background:#e0f5f6;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00788A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 11h.01M11 11h.01"/><path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><path d="M10 16s.8 2 2 2 2-2 2-2"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/></svg>
        </div>
        <h3 style="font-weight:700;font-size:18px;color:#111;margin:0 0 4px;">Acceso al Módulo</h3>
        <p style="color:#888;font-size:14px;margin:0;">Cocina o DTIC</p>
      </div>
      <input type="password" id="menuLoginPw" placeholder="Contraseña" onkeydown="if(event.key==='Enter') loginMenu()"
        style="width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:10px 14px;font-size:15px;box-sizing:border-box;margin-bottom:8px;outline:none;" />
      <div id="menuLoginError" style="color:#EB2027;font-size:13px;margin-bottom:8px;display:none;">Contraseña incorrecta</div>
      <button onclick="loginMenu()" style="width:100%;background:#00788A;color:white;border:none;border-radius:8px;padding:12px;font-size:15px;font-weight:700;cursor:pointer;transition:background 0.2s;" onmouseover="this.style.background='#005a66'" onmouseout="this.style.background='#00788A'">
        Ingresar
      </button>
    </div>
  `;
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
  setTimeout(() => document.getElementById('menuLoginPw')?.focus(), 100);
}

function loginMenu() {
  const pw = document.getElementById('menuLoginPw')?.value?.trim();
  const err = document.getElementById('menuLoginError');

  const pwCocina = (typeof ADMIN_PASSWORDS !== 'undefined' && ADMIN_PASSWORDS.cocina)
                   ? ADMIN_PASSWORDS.cocina : 'Cocina2026';
  const pwIT     = (typeof ADMIN_PASSWORDS !== 'undefined' && ADMIN_PASSWORDS.it)
                   ? ADMIN_PASSWORDS.it     : 'dtic2025';

  if (pw === pwCocina) {
    menuRole = 'cocina';
    menuLoggedIn = true;
  } else if (pw === pwIT) {
    menuRole = 'it';
    menuLoggedIn = true;
  } else {
    if (err) err.style.display = 'block';
    return;
  }

  document.getElementById('menuLoginModal')?.remove();
  showToast(`✅ Bienvenido — ${menuRole === 'it' ? 'DTIC' : 'Cocina'}`);
  renderMenu();
}

function logoutMenu() {
  menuRole = null;
  menuLoggedIn = false;
  renderMenu();
}

// ─── UTILIDADES DE FECHA ─────────────────────────────────────────────────────
function _getFechasSemana(fecha) {
  const d = new Date(fecha);
  const day = d.getDay(); // 0=Dom, 1=Lun...
  const diff = (day === 0) ? -6 : 1 - day; // Ajustar al lunes
  const lunes = new Date(d);
  lunes.setDate(d.getDate() + diff);
  return Array.from({ length: 5 }, (_, i) => {
    const dia = new Date(lunes);
    dia.setDate(lunes.getDate() + i);
    return dia.toISOString().split('T')[0];
  });
}

function _getSemanaKey(date) {
  const d = date || new Date();
  const tmp = new Date(d);
  tmp.setHours(0, 0, 0, 0);
  tmp.setDate(tmp.getDate() + 3 - (tmp.getDay() + 6) % 7);
  const week1 = new Date(tmp.getFullYear(), 0, 4);
  const week = 1 + Math.round(((tmp - week1) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
  return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

function _getSemanaLabel() {
  const fechas = _getFechasSemana(new Date());
  return `${_formatFechaCorta(fechas[0])} — ${_formatFechaCorta(fechas[4])}`;
}

function _formatFecha(fechaStr) {
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const d = new Date(fechaStr + 'T12:00:00');
  return `${d.getDate()} de ${meses[d.getMonth()]} ${d.getFullYear()}`;
}

function _formatFechaCorta(fechaStr) {
  const d = new Date(fechaStr + 'T12:00:00');
  return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
}
