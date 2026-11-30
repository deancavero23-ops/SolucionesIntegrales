'use strict';
/* Publicador oficial de Facebook e Instagram (Meta Graph API).
   Modo real: usa META_TOKEN, PAGE_ID e IG_ID desde variables de entorno.
   Modo prueba: node scripts/publicar-meta.js --dry-run
   Nunca imprime tokens. Los errores se registran y se reintentan. */

const fs = require('fs');
const path = require('path');

const BASE = path.resolve(__dirname, '..');
const ARCHIVO = path.join(BASE, 'contenido', 'tarjetas.json');
const VERSION = 'v20.0';
const API = 'https://graph.facebook.com/' + VERSION;
const MODO_PRUEBA = process.argv.includes('--dry-run') || (process.env.MODO || '') !== 'real';

function dormir(ms) { return new Promise(r => setTimeout(r, ms)); }

function configuracion() {
  const token = process.env.META_TOKEN || '';
  const pageId = process.env.PAGE_ID || '';
  const igId = process.env.IG_ID || '';
  if (MODO_PRUEBA) return { token: '', pageId: 'PAGE_ID', igId: 'IG_ID' };
  const faltan = [];
  if (!token) faltan.push('META_TOKEN');
  if (!pageId) faltan.push('PAGE_ID');
  if (!igId) faltan.push('IG_ID');
  if (faltan.length) throw new Error('Faltan Secrets: ' + faltan.join(', '));
  return { token, pageId, igId };
}

function tarjetaDelDia() {
  const lista = JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'));
  if (!Array.isArray(lista) || !lista.length) throw new Error('No hay tarjetas en contenido/tarjetas.json');
  const dia = Math.floor(Date.now() / 86400000);
  return lista[dia % lista.length];
}

async function llamar(ruta, parametros, token, reintentos = 3) {
  let ultimo;
  for (let intento = 1; intento <= reintentos; intento++) {
    try {
      const cuerpo = new URLSearchParams(Object.assign({}, parametros, { access_token: token }));
      const r = await fetch(API + ruta, { method: 'POST', body: cuerpo });
      const texto = await r.text();
      let datos;
      try { datos = JSON.parse(texto); } catch (e) { throw new Error('Respuesta no válida de Meta: ' + texto.slice(0, 200)); }
      if (!r.ok || datos.error) {
        const mensaje = datos.error ? datos.error.message : 'HTTP ' + r.status;
        throw new Error(mensaje);
      }
      return datos;
    } catch (e) {
      ultimo = e;
      console.log('  Intento ' + intento + ' fallido: ' + e.message);
      if (intento < reintentos) await dormir(1000 * intento * 2);
    }
  }
  throw ultimo;
}

async function publicarFacebook(t, cfg) {
  console.log('Facebook: publicando en la Página…');
  if (MODO_PRUEBA) return console.log('  [simulación] POST /' + cfg.pageId + '/photos { url, message }');
  await llamar('/' + cfg.pageId + '/photos', { url: t.url, message: t.texto }, cfg.token);
  console.log('  ✅ Facebook publicado');
}

async function publicarInstagram(t, cfg) {
  console.log('Instagram: creando media…');
  if (MODO_PRUEBA) {
    console.log('  [simulación] POST /' + cfg.igId + '/media { image_url, caption }');
    return console.log('  [simulación] POST /' + cfg.igId + '/media_publish { creation_id }');
  }
  const creado = await llamar('/' + cfg.igId + '/media', { image_url: t.url, caption: t.texto }, cfg.token);
  await dormir(1500);
  await llamar('/' + cfg.igId + '/media_publish', { creation_id: creado.id }, cfg.token);
  console.log('  ✅ Instagram publicado');
}

(async () => {
  try {
    const cfg = configuracion();
    const t = tarjetaDelDia();
    console.log((MODO_PRUEBA ? 'MODO PRUEBA (no publica)' : 'MODO REAL') + ' · ' + new Date().toISOString());
    console.log('Tarjeta: ' + t.nombre);
    console.log('Imagen: ' + t.url);
    await publicarFacebook(t, cfg);
    await publicarInstagram(t, cfg);
    console.log('Campaña finalizada ✅');
  } catch (e) {
    console.error('ERROR: ' + e.message);
    process.exitCode = 1;
  }
})();
