'use strict';
/* Servidor local de Wi-Fi para Soluciones Integrales.
   Sirve la app instalable y permite pasar imágenes del PC al celular sin Bluetooth.
   Uso: node servidor-transferir.js   → abre http://<IP-local>:8777/enviar en la PC
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const BASE = __dirname;
const APP = path.join(BASE, 'app-movil');
const CONTENIDO = path.join(APP, 'contenido');
const PUERTO = 8777;
const MAX = 20 * 1024 * 1024;

function ipLocal() {
  const nics = os.networkInterfaces();
  for (const nombre of Object.keys(nics)) {
    for (const n of nics[nombre]) {
      if (n.family === 'IPv4' && !n.internal && /^192\.168\.|^10\.|^172\./.test(n.address) && !/^192\.168\.56\./.test(n.address) && !/^169\.254\./.test(n.address)) return n.address;
    }
  }
  return '127.0.0.1';
}
const IP = ipLocal();
const URL_APP = 'http://' + IP + ':' + PUERTO + '/';

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml' };

function json(res, obj, code) {
  const b = Buffer.from(JSON.stringify(obj));
  res.writeHead(code || 200, { 'Content-Type': MIME['.json'], 'Content-Length': b.length, 'Cache-Control': 'no-store' });
  res.end(b);
}
function seguro(p) { return path.normalize(p).startsWith(BASE); }

function listar() {
  try {
    return fs.readdirSync(CONTENIDO).filter(f => /\.(png|jpe?g|webp)$/i.test(f)).sort().map(f => ({
      archivo: 'contenido/' + encodeURIComponent(f),
      nombre: f.replace(/\.[^.]+$/, '').replace(/-/g, ' '),
      texto: 'Mantenimiento y reparación de electrodomésticos, aires, computadoras y más. Soluciones Integrales · 387 327 3401'
    }));
  } catch (e) { return []; }
}

function servirArchivo(res, archivo) {
  if (!seguro(archivo) || !fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('No encontrado'); return;
  }
  const ext = path.extname(archivo).toLowerCase();
  const b = fs.readFileSync(archivo);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': b.length });
  res.end(b);
}

const servidor = http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url, URL_APP); } catch (e) { res.writeHead(400); res.end(); return; }
  const ruta = decodeURIComponent(url.pathname);

  if (ruta === '/api/tarjetas') return json(res, listar());
  if (ruta === '/api/info') return json(res, { ip: IP, url: URL_APP, puerto: PUERTO });

  if (ruta === '/api/subir' && req.method === 'POST') {
    let cuerpo = '';
    req.on('data', c => {
      cuerpo += c.toString('utf8');
      if (cuerpo.length > MAX) { res.writeHead(413); res.end('Archivo demasiado grande'); req.destroy(); }
    });
    req.on('end', () => {
      try {
        const d = JSON.parse(cuerpo);
        if (!d.datos || !/^data:image\/(png|jpeg|webp);base64,/.test(d.datos)) throw new Error('Formato de imagen no válido');
        const bytes = Buffer.from(d.datos.split(',')[1], 'base64');
        let nombre = String(d.nombre || 'tarjeta').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
        if (!/\.(png|jpe?g|webp)$/i.test(nombre)) nombre += '.png';
        const destino = path.join(CONTENIDO, nombre);
        fs.writeFileSync(destino, bytes);
        json(res, { ok: true, archivo: 'contenido/' + encodeURIComponent(nombre), total: listar().length });
        console.log('Recibida: ' + nombre + ' (' + bytes.length + ' bytes)');
      } catch (e) { json(res, { ok: false, error: e.message }, 400); }
    });
    return;
  }

  if (ruta === '/' || ruta === '/index.html') return servirArchivo(res, path.join(APP, 'index.html'));
  if (ruta === '/enviar') return servirArchivo(res, path.join(BASE, 'enviar.html'));
  if (ruta === '/qr.png') return servirArchivo(res, path.join(BASE, 'qr-wifi.png'));

  let archivo = path.join(APP, ruta.replace(/^\/+/, ''));
  if (ruta.startsWith('/contenido/')) archivo = path.join(CONTENIDO, ruta.replace('/contenido/', ''));
  servirArchivo(res, archivo);
});

servidor.listen(PUERTO, '0.0.0.0', () => {
  console.log('========================================');
  console.log(' Soluciones Integrales · servidor Wi-Fi');
  console.log('========================================');
  console.log('URL para el celular: ' + URL_APP);
  console.log('Panel para cargar imágenes desde la PC: ' + URL_APP + 'enviar');
  console.log('Tarjetas actuales: ' + listar().length);
  console.log('Presioná Ctrl+C para detener.');
});
servidor.on('error', e => { console.error('Error al iniciar:', e.message); process.exit(1); });
