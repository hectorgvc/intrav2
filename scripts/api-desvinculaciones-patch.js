// =========================================================================
// PATCH para /var/www/html/api-menu.js
//
// Agregar estas rutas en el mismo bloque de if/else if donde están
// las rutas de /api/menu y /api/noticias.
// Archivo de datos: /var/www/html/desvinculaciones_data.json
// =========================================================================

const DESVINC_FILE = path.join(__dirname, 'desvinculaciones_data.json');

// GET /api/desvinculaciones
if (method === 'GET' && url === '/api/desvinculaciones') {
  return sendJSON(res, readData(DESVINC_FILE));
}

// POST /api/desvinculaciones — agrega o reemplaza por id
if (method === 'POST' && url === '/api/desvinculaciones') {
  const obj = await getBody(req);
  const arr = readData(DESVINC_FILE);
  const idx = arr.findIndex(r => String(r.id) === String(obj.id));
  if (idx >= 0) arr[idx] = obj; else arr.unshift(obj);
  writeData(DESVINC_FILE, arr);
  return sendJSON(res, { ok: true });
}

// POST /api/desvinculaciones/delete — elimina por { id }
if (method === 'POST' && url === '/api/desvinculaciones/delete') {
  const { id } = await getBody(req);
  const arr = readData(DESVINC_FILE).filter(r => String(r.id) !== String(id));
  writeData(DESVINC_FILE, arr);
  return sendJSON(res, { ok: true });
}

// POST /api/desvinculaciones/update — actualiza por id
if (method === 'POST' && url === '/api/desvinculaciones/update') {
  const obj = await getBody(req);
  const arr = readData(DESVINC_FILE);
  const idx = arr.findIndex(r => String(r.id) === String(obj.id));
  if (idx >= 0) arr[idx] = obj;
  writeData(DESVINC_FILE, arr);
  return sendJSON(res, { ok: true });
}
