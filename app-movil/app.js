'use strict';

/* ---------- Estado local (a prueba de errores) ---------- */
const CLAVE = 'soluciones-integrales-v1';
const POR_DEFECTO = {
  negocio: { nombre: 'Soluciones Integrales', telefono: '3873273401' },
  cadaDias: 2,
  ultimaPublicacion: null,
  tarjetas: [
    { archivo: 'contenido/tarjeta-01.png', nombre: 'Tarjeta 01', texto: 'Mantenimiento y reparación de electrodomésticos, aires, computadoras y más. Soluciones Integrales · 387 327 3401' },
    { archivo: 'contenido/tarjeta-02-propaganda.png', nombre: 'Propaganda 2', texto: 'Soluciones Integrales · Mantenimiento, reparación y construcción. Escribinos al 387 327 3401.' },
    { archivo: 'contenido/tarjeta-03-servicios.png', nombre: 'Servicios integrales', texto: 'Lavarropas, aires, electrodomésticos, computadoras, electricidad, plomería y construcción. Soluciones Integrales · 387 327 3401' },
    { archivo: 'contenido/tarjeta-04.jpg', nombre: 'Tarjeta 04', texto: 'Soluciones Integrales · Tu servicio técnico integral. Consultanos al 387 327 3401.' },
    { archivo: 'contenido/tarjeta-05.jpeg', nombre: 'Tarjeta 05', texto: 'Soluciones Integrales · Trabajos a domicilio o en el taller. Llamanos al 387 327 3401.' },
    { archivo: 'contenido/tarjeta-06.jpg', nombre: 'Tarjeta 06', texto: 'Soluciones Integrales · Reparaciones y mantenimiento con garantía. 387 327 3401.' },
    { archivo: 'contenido/tarjeta-07.png', nombre: 'Tarjeta 07', texto: 'Soluciones Integrales · Aire acondicionado, electrodomésticos y más. 387 327 3401.' }
  ],
  informes: 0,
  grupos: []
};

function cargar() {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (!raw) return JSON.parse(JSON.stringify(POR_DEFECTO));
    const d = JSON.parse(raw);
    return Object.assign(JSON.parse(JSON.stringify(POR_DEFECTO)), d);
  } catch (e) {
    console.warn('No se pudo leer el estado local:', e);
    return JSON.parse(JSON.stringify(POR_DEFECTO));
  }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); return true; }
  catch (e) { aviso('No se pudo guardar en el celular: ' + e.message); return false; }
}
let estado = cargar();

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
function aviso(texto) {
  const t = $('toast');
  t.textContent = texto;
  t.classList.add('visible');
  clearTimeout(aviso._t);
  aviso._t = setTimeout(() => t.classList.remove('visible'), 3200);
}
/* ---------- Instalación de la PWA (no es una descarga) ---------- */
let promptInstalar = null;
function yaInstalada() {
  return window.matchMedia && window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}
function pasosSegunNavegador() {
  const ua = navigator.userAgent || '';
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const dentroDeApp = /WhatsApp|FBAN|FBAV|Instagram|Telegram|Messenger|Snapchat|TikTok/i.test(ua);
  if (dentroDeApp) return '<ol><li>Tocá el menú <b>⋮</b> o <b>Compartir</b> de la app donde estás.</li><li>Elegí <b>Abrir en Chrome</b> (en iPhone, <b>Abrir en Safari</b>).</li><li>Volvé a abrir esta app desde el ícono y tocá <b>Instalar</b>.</li></ol>';
  if (ios) return '<ol><li>Tocá el botón de <b>Compartir</b> (cuadrado con flecha hacia arriba).</li><li>Deslizá y elegí <b>Agregar a pantalla de inicio</b>.</li><li>Confirmá con <b>Agregar</b>. Ya vas a tener el ícono.</li></ol>';
  return '<ol><li>Tocá el menú <b>⋮</b> de Chrome (arriba a la derecha).</li><li>Elegí <b>Instalar app</b> o <b>Agregar a pantalla de inicio</b>.</li><li>Confirmá con <b>Instalar</b>. Buscá el ícono en la pantalla.</li></ol>';
}
function mostrarPasos() {
  $('pasosInstalar').innerHTML = pasosSegunNavegador();
  $('modalInstalar').hidden = false;
}
$('btnCerrarInstalar').addEventListener('click', () => { $('modalInstalar').hidden = true; });
$('modalInstalar').addEventListener('click', e => { if (e.target === $('modalInstalar')) $('modalInstalar').hidden = true; });
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  promptInstalar = e;
  $('estadoInstalar').textContent = 'Tu navegador ya puede instalarla. Tocá el botón para confirmar.';
});
$('btnInstalar').addEventListener('click', async () => {
  if (yaInstalada()) { aviso('La app ya está instalada ✅'); return; }
  if (promptInstalar) {
    try {
      await promptInstalar.prompt();
      const r = await promptInstalar.userChoice;
      if (r && r.outcome === 'accepted') { aviso('App instalada ✅'); $('estadoInstalar').textContent = 'Instalada. Buscá el ícono en la pantalla.'; }
      promptInstalar = null;
      return;
    } catch (err) { /* si falla, mostramos los pasos */ }
  }
  mostrarPasos();
});
if (yaInstalada()) $('estadoInstalar').textContent = 'Ya está instalada en este dispositivo ✅';

function ir(a) {
  document.querySelectorAll('.seccion').forEach(s => s.classList.toggle('activa', s.id === a));
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('activo', b.dataset.ir === a));
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => ir(b.dataset.ir)));
$('btnDemo').addEventListener('click', () => window.open('demo-publicacion.html', '_blank'));
$('btnDemoConsulta').addEventListener('click', () => window.open('demo-consulta.html', '_blank'));
$('btnDemoInforme').addEventListener('click', () => window.open('demo-informe.html', '_blank'));

async function copiar(texto) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
    } else {
      const ta = document.createElement('textarea');
      ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    aviso('Texto copiado ✅');
  } catch (e) { aviso('No se pudo copiar: ' + e.message); }
}

const PLATAFORMAS = [
  { id: 'whatsapp', nombre: 'WhatsApp', ico: '💬', url: t => 'https://wa.me/?text=' + encodeURIComponent(t) },
  { id: 'instagram', nombre: 'Instagram', ico: '📸', url: null },
  { id: 'facebook', nombre: 'Facebook', ico: '👥', url: t => 'https://www.facebook.com/?text=' + encodeURIComponent(t) },
  { id: 'tiktok', nombre: 'TikTok', ico: '🎵', url: null }
];

async function compartir(texto, plataforma) {
  const dato = { title: 'Soluciones Integrales', text: texto };
  if (navigator.share) {
    try { await navigator.share(dato); aviso('Listo para compartir en ' + plataforma.nombre); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const u = plataforma.url ? plataforma.url(texto) : null;
  if (u) { window.open(u, '_blank', 'noopener'); aviso('Abrí ' + plataforma.nombre + ' y pegá el texto'); }
  else { await copiar(texto); aviso('Instagram/TikTok: abrí la app y pegá el texto y la imagen'); }
}

/* ---------- Calendario cada 2 días ---------- */
function diasEntre(a, b) { return Math.floor((b - a) / 86400000); }
function actualizarCalendario() {
  const años = estado.cadaDias || 2;
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  let prox = null, resto = años;
  if (estado.ultimaPublicacion) {
    const u = new Date(estado.ultimaPublicacion + 'T00:00:00');
    prox = new Date(u); prox.setDate(prox.getDate() + años);
    resto = Math.max(0, diasEntre(hoy, prox));
  }
  $('diasRestantes').textContent = estado.ultimaPublicacion ? String(resto) : 'Hoy';
  const el = $('estadoPublicacion');
  if (!estado.ultimaPublicacion || resto <= 0) {
    el.className = 'estado ok';
    el.textContent = '✅ TOCA PUBLICAR HOY';
  } else {
    el.className = 'estado alerta';
    el.textContent = '⏳ Faltan ' + resto + ' día' + (resto === 1 ? '' : 's');
  }
  const tarjeta = estado.tarjetas[0];
  $('detallePublicacion').textContent = (estado.ultimaPublicacion
    ? 'Última publicación: ' + estado.ultimaPublicacion + '. '
    : 'Todavía no registraste publicaciones. ') +
    'Sugerencia: ' + (tarjeta ? tarjeta.nombre : 'sin tarjeta');
}
$('btnMarcarPublicado').addEventListener('click', () => {
  const hoy = new Date();
  estado.ultimaPublicacion = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  guardar(); actualizarCalendario();
  aviso('Registrado. Próxima publicación en ' + estado.cadaDias + ' días ✅');
});

/* ---------- Compartir hoy ---------- */
function actualizarCompartir() {
  const c = $('compartirHoy');
  c.innerHTML = '';
  const t = (estado.tarjetas[0] && estado.tarjetas[0].texto) || '';
  PLATAFORMAS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'boton ' + (p.id === 'whatsapp' ? 'verde' : p.id === 'instagram' ? 'ambar' : 'gris');
    b.textContent = p.ico + ' ' + p.nombre;
    b.addEventListener('click', () => compartir(t, p));
    c.appendChild(b);
  });
}

/* ---------- Galería ---------- */
function actualizarGaleria() {
  const g = $('galeria');
  g.innerHTML = '';
  if (!estado.tarjetas.length) { g.textContent = 'No hay tarjetas cargadas todavía.'; return; }
  estado.tarjetas.forEach((t, i) => {
    const c = document.createElement('div');
    c.className = 'tarjeta-imagen';
    const img = document.createElement('img');
    img.src = t.archivo; img.alt = t.nombre; img.loading = 'lazy';
    img.addEventListener('click', () => window.open(t.archivo, '_blank'));
    const cuerpo = document.createElement('div'); cuerpo.className = 'cuerpo';
    const n = document.createElement('div'); n.className = 'n'; n.textContent = t.nombre;
    const b = document.createElement('button'); b.className = 'boton verde pequeno ancho'; b.textContent = '📤 Compartir';
    b.addEventListener('click', () => compartir(t.texto, PLATAFORMAS[0]));
    cuerpo.appendChild(n); cuerpo.appendChild(b);
    c.appendChild(img); c.appendChild(cuerpo);
    g.appendChild(c);
  });
}

/* ---------- Motor de respuestas ---------- */
const RESPUESTAS = {
  saludo: '¡Hola! Gracias por escribir a Soluciones Integrales 👋 ¿En qué te podemos ayudar hoy?',
  modalidad: '¿Querés que el servicio sea a domicilio o lo traés a nuestro taller?',
  domicilio: 'Perfecto. ¿Podés pasarme la dirección y un horario que te venga bien? Coordinamos la visita.',
  taller: 'Listo. ¿Podés traer el equipo al taller? Te pasamos la dirección y el horario de atención.',
  presupuesto: 'Para darte un presupuesto necesito el tipo de equipo, la falla y si es a domicilio o en el taller.',
  fuera: 'Ahora estamos fuera del horario de atención. Dejá tu consulta y te respondemos al abrir. Gracias.',
  humano: 'Voy a pasar tu consulta a una persona del equipo para que te atienda 👍',
  horarios: 'Atendemos de lunes a viernes de 09:00 a 18:00. Si escribís fuera de ese horario, te respondemos al abrir. Gracias.',
  garantia: 'Los trabajos tienen garantía de 30 días. Al terminar te entregamos un informe con diagnóstico, trabajos realizados, repuestos y recomendaciones.',
  contacto: 'Soluciones Integrales · 387 327 3401. Hacemos lavarropas, aires, electrodomésticos, computadoras, aire de auto, electricidad, plomería y construcción.',
  derivar: 'Voy a pasar tu consulta a una persona del equipo para que te atienda 👍 En breve te respondemos.',
  ubicacion: '¿Podés compartir la ubicación? En WhatsApp tocá el clip 📎 → Ubicación → elegí un punto del mapa o «Compartir ubicación en vivo». Con eso coordinamos la visita. Presupuesto sin compromiso.',
  ausente: '¡Hola! Gracias por escribir a Soluciones Integrales 👋 ¿El servicio lo querés a domicilio o lo traés al taller? Hacemos lavarropas, aires, electrodomésticos, computadoras, electricidad, plomería y construcción. Presupuesto sin compromiso. Te respondemos al 387 327 3401.'
};
function detectar(texto) {
  const t = (texto || '').toLowerCase();
  if (!t.trim()) return '';
  if (/hola|buenas|buen d[ií]a|consulto/.test(t) && t.length < 24) return RESPUESTAS.saludo + '\n\n' + RESPUESTAS.modalidad;
  if (/taller/.test(t)) return RESPUESTAS.taller;
  if (/domicilio|casa|mi casa|visita/.test(t)) return RESPUESTAS.domicilio;
  if (/precio|presupuesto|cuanto|costo|valor/.test(t)) return RESPUESTAS.presupuesto + '\n\n' + RESPUESTAS.modalidad;
  if (/lavarropas|aire|computadora|pc|electrodomestico|plomeria|electricidad|construccion|auto/.test(t))
    return 'Entendido 👍 ' + RESPUESTAS.presupuesto + '\n\n' + RESPUESTAS.modalidad;
  return RESPUESTAS.saludo + '\n\n' + RESPUESTAS.modalidad;
}
$('btnAnalizar').addEventListener('click', () => {
  $('respuestaSugerida').value = detectar($('mensajeCliente').value);
  aviso('Respuesta sugerida ✅');
});
document.querySelectorAll('#palabrasClave .chip').forEach(c => c.addEventListener('click', () => {
  $('mensajeCliente').value = c.dataset.palabra;
  $('respuestaSugerida').value = detectar(c.dataset.palabra);
  document.querySelectorAll('#palabrasClave .chip').forEach(x => x.classList.remove('activo'));
  c.classList.add('activo');
}));
document.querySelectorAll('#respuestasRapidas .chip').forEach(c => c.addEventListener('click', () => {
  const texto = RESPUESTAS[c.dataset.respuesta] || '';
  $('respuestaSugerida').value = texto;
  $('mensajeCliente').value = c.dataset.respuesta;
  document.querySelectorAll('#respuestasRapidas .chip').forEach(x => x.classList.remove('activo'));
  c.classList.add('activo');
  aviso('Respuesta lista para copiar');
}));
$('btnCopiarRespuesta').addEventListener('click', () => copiar($('respuestaSugerida').value || RESPUESTAS.modalidad));
$('btnMensajeAusente').addEventListener('click', async () => {
  await copiar(RESPUESTAS.ausente);
  aviso('Pegalo en WhatsApp Business → Mensaje ausente');
});
$('btnPedirUbicacion').addEventListener('click', async () => {
  $('respuestaSugerida').value = RESPUESTAS.ubicacion;
  await copiar(RESPUESTAS.ubicacion);
  aviso('Texto listo: pedí el 📎 → Ubicación en WhatsApp');
});
$('btnWhatsApp').addEventListener('click', () => {
  const t = $('respuestaSugerida').value || RESPUESTAS.modalidad;
  window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
});

/* ---------- Fotos y videos (solo vista previa local) ---------- */
$('mediosTrabajo').addEventListener('change', e => {
  const c = $('vistaMedios'); c.innerHTML = '';
  Array.from(e.target.files || []).forEach(f => {
    const caja = document.createElement('div'); caja.className = 'tarjeta-imagen';
    const url = URL.createObjectURL(f);
    if (f.type.startsWith('video/')) {
      const v = document.createElement('video'); v.src = url; v.controls = true;
      v.style.cssText = 'width:100%;height:180px;object-fit:cover;background:#000'; caja.appendChild(v);
    } else {
      const img = document.createElement('img'); img.src = url; img.alt = f.name;
      img.style.cssText = 'width:100%;height:180px;object-fit:cover'; caja.appendChild(img);
    }
    const pie = document.createElement('div'); pie.className = 'cuerpo';
    const nom = document.createElement('div'); nom.className = 'n'; nom.textContent = f.name.slice(0, 26);
    pie.appendChild(nom); caja.appendChild(pie); c.appendChild(caja);
  });
  if ((e.target.files || []).length) aviso('Vista previa lista ✅');
});

/* ---------- Grupos de WhatsApp ---------- */
function renderizarGrupos() {
  const c = $('listaGrupos');
  c.innerHTML = '';
  if (!estado.grupos.length) { c.innerHTML = '<p class="aviso">Todavía no cargaste grupos.</p>'; return; }
  estado.grupos.forEach((g, i) => {
    const fila = document.createElement('label');
    fila.style.cssText = 'display:flex;align-items:center;gap:8px;padding:9px;border-bottom:1px solid #dcdcdc;font-size:15px';
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.checked = true; chk.dataset.grupo = String(i);
    chk.style.cssText = 'width:22px;height:22px;flex-shrink:0';
    const txt = document.createElement('span');
    txt.textContent = g.nombre + (g.ultimoEnvio ? ' · enviado ' + g.ultimoEnvio : ' · sin enviar');
    txt.style.flex = '1';
    const del = document.createElement('button');
    del.className = 'boton gris pequeno'; del.textContent = '✕'; del.style.cssText = 'min-height:32px;padding:4px 10px';
    del.addEventListener('click', () => {
      estado.grupos.splice(i, 1); guardar(); renderizarGrupos();
    });
    fila.appendChild(chk); fila.appendChild(txt); fila.appendChild(del);
    c.appendChild(fila);
  });
}
$('btnAgregarGrupo').addEventListener('click', () => {
  const nombre = $('nuevoGrupo').value.trim();
  if (!nombre) { aviso('Escribí el nombre del grupo'); return; }
  if (estado.grupos.some(g => g.nombre.toLowerCase() === nombre.toLowerCase())) { aviso('Ese grupo ya está'); return; }
  estado.grupos.push({ nombre, ultimoEnvio: null });
  $('nuevoGrupo').value = ''; guardar(); renderizarGrupos();
  aviso('Grupo agregado ✅');
});
$('btnPrepararGrupos').addEventListener('click', async () => {
  const t = $('mensajeGrupo').value.trim();
  if (!t) { aviso('Escribí el mensaje primero'); return; }
  await copiar(t);
  window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
  aviso('Elegí el grupo en WhatsApp y pegá el texto');
});
$('btnMarcarEnviados').addEventListener('click', () => {
  const seleccionados = Array.from(document.querySelectorAll('#listaGrupos input:checked'));
  if (!seleccionados.length) { aviso('Marcá al menos un grupo'); return; }
  const hoy = new Date().toLocaleDateString('es-AR');
  seleccionados.forEach(chk => { estado.grupos[parseInt(chk.dataset.grupo, 10)].ultimoEnvio = hoy; });
  guardar(); renderizarGrupos();
  aviso(seleccionados.length + ' grupo(s) marcado(s) como enviados ✅');
});

/* ---------- Informes ---------- */
/* Dictado opcional con el reconocedor del navegador (puede usar internet).
   El resto de la app sigue siendo local/offline. */
let campoDictado = null;
let reconocedor = null;
let dictando = false;
document.querySelectorAll('#informes input, #informes textarea').forEach(el => {
  el.addEventListener('focus', () => { campoDictado = el; });
});
$('btnDictarInforme').addEventListener('mousedown', e => e.preventDefault());
$('btnDictarInforme').addEventListener('click', () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { aviso('Dictado no disponible en este navegador'); return; }
  if (dictando) { try { reconocedor.stop(); } catch (e) {} return; }
  const activo = document.activeElement;
  const campo = (activo && 'value' in activo && activo.closest('#informes')) ? activo : campoDictado;
  if (!campo || !campo.closest('#informes')) { aviso('Tocá primero un campo del informe'); return; }
  reconocedor = new SR();
  reconocedor.lang = 'es-AR';
  reconocedor.interimResults = false;
  reconocedor.continuous = false;
  reconocedor.onstart = () => { dictando = true; $('btnDictarInforme').textContent = '⏹ Detener dictado'; aviso('Escuchando…'); };
  reconocedor.onresult = e => {
    const texto = Array.from(e.results).map(r => r[0].transcript).join(' ').trim();
    if (!texto) return;
    campo.value = (campo.value ? campo.value.replace(/\s+$/, '') + ' ' : '') + texto;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    aviso('Texto agregado ✅');
  };
  reconocedor.onerror = e => { aviso('No se pudo dictar: ' + (e.error || 'error')); };
  reconocedor.onend = () => { dictando = false; $('btnDictarInforme').textContent = '🎙️ Dictar en el campo activo'; };
  try { reconocedor.start(); } catch (err) { aviso('No se pudo iniciar el dictado'); }
});
function escapar(s) { return String(s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
$('btnGenerarInforme').addEventListener('click', async () => {
  const campos = ['Numero','Cliente','Telefono','Equipo','Modalidad','Diagnostico','Trabajos','Repuestos','Recomendaciones','Garantia'];
  const datos = {};
  campos.forEach(c => { datos[c] = $('inf' + c).value.trim(); });
  if (!datos.Cliente && !datos.Equipo) { aviso('Completá al menos cliente y equipo'); return; }
  estado.informes = (estado.informes || 0) + 1;
  guardar();
  const numero = datos.Numero || String(estado.informes).padStart(4, '0');
  const fecha = new Date().toLocaleDateString('es-AR');
  const datosVista = Object.assign({}, datos, { Numero: numero });
  const plantilla = await (await fetch('plantillas/informe.html')).text();
  const html = plantilla
    .replace('{{numero}}', escapar(numero))
    .replace('{{fecha}}', escapar(fecha))
    .replace('{{cliente}}', escapar(datos.Cliente))
    .replace('{{telefono}}', escapar(datos.Telefono))
    .replace('{{equipo}}', escapar(datos.Equipo))
    .replace('{{modalidad}}', escapar(datos.Modalidad))
    .replace('{{diagnostico}}', escapar(datos.Diagnostico))
    .replace('{{trabajos}}', escapar(datos.Trabajos))
    .replace('{{repuestos}}', escapar(datos.Repuestos))
    .replace('{{recomendaciones}}', escapar(datos.Recomendaciones))
    .replace('{{garantia}}', escapar(datos.Garantia));
  $('informePDF').innerHTML = html;
  const textoInforme =
    '📄 *INFORME DE REPARACIÓN · Soluciones Integrales*\n' +
    'Nº ' + numero + ' · ' + fecha + '\n' +
    'Cliente: ' + datos.Cliente + '\nEquipo: ' + datos.Equipo + '\nModalidad: ' + datos.Modalidad + '\n\n' +
    '*Diagnóstico:* ' + datos.Diagnostico + '\n' +
    '*Trabajos:* ' + datos.Trabajos + '\n' +
    '*Repuestos:* ' + datos.Repuestos + '\n' +
    '*Recomendaciones:* ' + datos.Recomendaciones + '\n' +
    '*Garantía:* ' + datos.Garantia + '\n\n' +
    'Tel. 387 327 3401';
  $('resultadoInforme').innerHTML =
    '<h3>Listo ✅</h3>' +
    '<div class="opciones">' +
    '<button class="boton verde pequeno" id="btnImprimir">🖨️ Guardar PDF</button>' +
    '<button class="boton pequeno" id="btnInfoWhats">📲 Enviar por WhatsApp</button>' +
    '<button class="boton gris pequeno" id="btnCopiarInfo">📋 Copiar texto</button>' +
    '</div><textarea id="textoInforme" readonly>' + escapar(textoInforme) + '</textarea>';
  $('btnImprimir').addEventListener('click', () => window.print());
  $('btnInfoWhats').addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent(textoInforme), '_blank', 'noopener'));
  $('btnCopiarInfo').addEventListener('click', () => copiar(textoInforme));
  $('estadoInforme').className = 'estado ok';
  $('estadoInforme').textContent = 'Informe ' + numero + ' generado. Guardalo en PDF o envialo por WhatsApp.';
});

/* ---------- Ajustes ---------- */
function actualizarAjustes() {
  $('ajNombre').value = estado.negocio.nombre;
  $('ajTelefono').value = estado.negocio.telefono;
  $('ajDias').value = estado.cadaDias;
  $('estadoSistema').textContent =
    'Tarjetas: ' + estado.tarjetas.length + ' · Informes generados: ' + (estado.informes || 0) +
    ' · Modo: ' + (navigator.onLine ? 'con conexión' : 'sin conexión (offline)') +
    ' · Instalado: ' + (window.matchMedia('(display-mode: standalone)').matches ? 'sí' : 'no');
}
$('btnGuardarAjustes').addEventListener('click', () => {
  estado.negocio.nombre = $('ajNombre').value.trim() || 'Soluciones Integrales';
  estado.negocio.telefono = $('ajTelefono').value.trim() || '3873273401';
  estado.cadaDias = Math.max(1, Math.min(30, parseInt($('ajDias').value, 10) || 2));
  guardar(); actualizarCalendario(); actualizarAjustes();
  aviso('Ajustes guardados ✅');
});
$('btnReiniciar').addEventListener('click', () => {
  if (!confirm('¿Borrar tarjetas, fechas e informes guardados en este celular?')) return;
  localStorage.removeItem(CLAVE);
  estado = cargar();
  actualizarTodo(); aviso('Datos reiniciados');
});

/* ---------- Sincronización con el servidor de Wi-Fi ---------- */
async function sincronizarTarjetas() {
  if (!location.protocol.startsWith('http')) return;
  try {
    const r = await fetch('/api/tarjetas', { cache: 'no-store' });
    if (!r.ok) return;
    const lista = await r.json();
    let cambio = false;
    (lista || []).forEach(t => {
      if (!estado.tarjetas.some(x => x.archivo === t.archivo)) {
        estado.tarjetas.push(t); cambio = true;
      }
    });
    if (cambio) { guardar(); actualizarGaleria(); actualizarCompartir(); }
  } catch (e) { console.warn('Sincronización no disponible (modo offline):', e.message); }
}

/* ---------- Arranque ---------- */
function actualizarTodo() {
  actualizarCalendario(); actualizarCompartir(); actualizarGaleria();
  actualizarAjustes();
  renderizarGrupos();
  $('respuestaSugerida').value = RESPUESTAS.modalidad;
  $('mensajeGrupo').value = (estado.tarjetas[0] && estado.tarjetas[0].texto) || '';
}
actualizarTodo();
sincronizarTarjetas();
setInterval(sincronizarTarjetas, 30000);
window.addEventListener('online', actualizarAjustes);
window.addEventListener('offline', actualizarAjustes);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('Service worker no registrado:', e));
}
