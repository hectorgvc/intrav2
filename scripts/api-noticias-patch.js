// =========================================================================
// PATCH para /var/www/html/api-menu.js
//
// Agregar estas rutas en el mismo bloque de if/else if donde están
// las rutas de /api/menu. El archivo de datos se crea automáticamente
// en /var/www/html/noticias_data.json.
//
// Las funciones readData / writeData / sendJSON / getBody ya existen
// en api-menu.js — no se definen aquí.
// =========================================================================

const NOTICIAS_FILE = path.join(__dirname, 'noticias_data.json');

// GET /api/noticias
if (method === 'GET' && url === '/api/noticias') {
  return sendJSON(res, readData(NOTICIAS_FILE));
}

// POST /api/noticias — agrega o reemplaza noticia por id (máx. 4)
if (method === 'POST' && url === '/api/noticias') {
  const noticia = await getBody(req);
  let arr = readData(NOTICIAS_FILE);
  const idx = arr.findIndex(n => n.id === noticia.id);
  if (idx >= 0) arr[idx] = noticia;
  else arr.unshift(noticia);
  if (arr.length > 4) arr = arr.slice(0, 4);
  writeData(NOTICIAS_FILE, arr);
  return sendJSON(res, arr);
}

// POST /api/noticias/delete — elimina noticia por { id }
if (method === 'POST' && url === '/api/noticias/delete') {
  const { id } = await getBody(req);
  const arr = readData(NOTICIAS_FILE).filter(n => n.id !== id);
  writeData(NOTICIAS_FILE, arr);
  return sendJSON(res, arr);
}

// POST /api/noticias/update — actualiza noticia existente por id
if (method === 'POST' && url === '/api/noticias/update') {
  const noticia = await getBody(req);
  const arr = readData(NOTICIAS_FILE);
  const idx = arr.findIndex(n => n.id === noticia.id);
  if (idx >= 0) arr[idx] = noticia;
  writeData(NOTICIAS_FILE, arr);
  return sendJSON(res, arr);
}
