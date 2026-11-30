# Soluciones Integrales

**APK descargable (como Silvia):** https://github.com/deancavero23-ops/SolucionesIntegrales/releases/tag/v1.0.0 · archivo `SolucionesIntegrales-1.0.0.apk` (3.323.658 bytes) · SHA-256 `41D35800B44337B0DB8526F69B0FD3C306E9E0232EDE96DE70C54743700B94C5` · QR `qr-descargar-apk.png`

**App instalable (PWA):** https://deancavero23-ops.github.io/SolucionesIntegrales/app-movil/  
**QR de instalación:** `qr-instalar.png` (cualquier navegador) y `qr-instalar-chrome.png` (Android: abre Chrome directo, ideal para Infinix) · guía: `instalar.html`  

### APK descargable
- Es un **Trusted Web Activity** generado con Bubblewrap (mismo esquema que Lumen y Silvia). Se compila en GitHub Actions (`.github/workflows/apk.yml`) al pushear un tag `v*`.
- La Release `v1.0.0` contiene el APK firmado y `SHA256-APK.txt`.
- QR directo: `qr-descargar-apk.png` → URL del asset. Al escanearse descarga el APK; Android puede pedir habilitar «fuentes desconocidas» para ese archivo.
- Copia local: `descargas/SolucionesIntegrales-1.0.0.apk` (la carpeta `descargas` se ignora en Git).

### Instalar en el celular (no es una descarga)
El QR **abre** la app; para que quede como ícono hay que instalarla desde el menú del navegador:

- **Android + Chrome:** ⋮ → **Instalar app** / **Agregar a pantalla de inicio**.
- **iPhone + Safari:** botón **Compartir** → **Agregar a pantalla de inicio**.
- Si la abriste desde WhatsApp/Facebook/Instagram/Telegram: menú → **Abrir en Chrome** (o Safari) y recién ahí instalar.
- Dentro de la app hay un botón **📲 Instalar app en mi celular** que dispara el instalador nativo o muestra los pasos según el navegador.
- En Android se puede escanear `qr-instalar-chrome.png`: usa un `intent://...package=com.android.chrome` para abrir Chrome directamente desde el escáner (verificado al decodificarlo). Si el escáner no lo respeta, usar `qr-instalar.png` y elegir Chrome en «Abrir con».
  
**Repositorio:** https://github.com/deancavero23-ops/SolucionesIntegrales · automatización comercial

**Negocio:** Soluciones Integrales  
**Contacto:** 387 327 3401  
**Servicios:** mantenimiento y reparación de lavarropas, aires acondicionados y electrodomésticos en general; mantenimiento y actualización de computadoras; aire acondicionado de auto; electricidad; plomería; construcción.

## Objetivo

1. Publicar piezas (flyers/tarjetas web) **cada 2 días** en WhatsApp, Instagram, Facebook y TikTok.
2. Responder automáticamente cuando un cliente escriba, preguntando si el servicio es **a domicilio** o **en el taller**.
3. Generar **informes de reparación** con diagnóstico, trabajos realizados, repuestos, recomendaciones y garantía.
4. Todo con bitácora local, errores controlados y aprobación manual antes de publicar.

## Límites importantes (para que sea profesional y no falle)

- Se usan **solo APIs oficiales**: Meta Graph API (Facebook/Instagram), TikTok Content Posting API y WhatsApp Business Cloud API.
- **No** se automatizan cuentas personales con bots, ni se evitan bloqueos o verificaciones de las plataformas.
- En WhatsApp solo se escribe a contactos que aceptaron recibir mensajes; se usan plantillas aprobadas. Nada de spam.
- Hasta tener las credenciales oficiales, el sistema **prepara** el contenido y las respuestas, pero no publica solo.

## Arquitectura prevista

```
SolucionesIntegrales/
├─ config.example.json      # datos del negocio, teléfono, servicios, reglas
├─ servicios.json           # catálogo usado en publicaciones y respuestas
├─ contenido/               # tarjetas web, flyers, textos por campaña
├─ plantillas/
│  ├─ respuestas.json       # respuestas automáticas por palabra clave
│  └─ informe.html          # plantilla del informe de reparación
├─ src/
│  ├─ programador.js        # calendario cada 2 días
│  ├─ publicador.js         # adaptadores oficiales por red
│  ├─ responder.js          # motor de respuestas + derivación a humano
│  ├─ informes.js           # generación de informes PDF/HTML
│  └─ bitacora.js           # registro local de cada acción
├─ panel.html               # panel de control local
└─ README.md
```

## Identidad visual

Logo propio del negocio en `logo.png` (2048×2048). Se usa en la cabecera de la app, en el ícono instalable (`icon-192.png` / `icon-512.png`) y en la página de carga por Wi-Fi.

**Colores de marca:** naranja `#F07010` (extraído del logo), negro `#1A1A1A` y blanco `#FFFFFF`. Aplicados a cabecera, botones, estados, informes y `theme-color`.

## App instalable para el celular (ya armada)

Carpeta: `app-movil/`. Es una **PWA**: se instala desde Chrome con *Agregar a pantalla de inicio* y funciona **sin internet** (service worker + datos en el teléfono).

Incluye:
- **Calendario cada 2 días**: muestra cuándo toca publicar y permite registrar la publicación.
- **Compartir hoy**: botones para WhatsApp, Instagram, Facebook y TikTok (usa el menú de compartir del celular; si no, copia el texto).
- **Tarjetas**: galería de las imágenes cargadas.
- **Responder**: sugiere respuestas automáticas y siempre pregunta *¿a domicilio o en el taller?*; el texto se copia o se abre WhatsApp. **No envía solo**.
- **Informes**: formulario que genera **PDF** (botón Guardar PDF) y **texto listo para WhatsApp**, con diagnóstico, trabajos, repuestos, recomendaciones y garantía.

### Pasar las tarjetas desde la PC al celular (sin Bluetooth)

1. Doble clic en **`Iniciar servidor Wi-Fi.bat`** (necesita Node.js). Deja la ventana abierta.
2. En la PC abrí `http://192.168.31.83:8777/enviar` (o la IP que indique la ventana).
3. Escaneá el **QR** con el celular (o escribí `http://192.168.31.83:8777/` en Chrome).
4. En el celular: ⋮ → **Agregar a pantalla de inicio**.
5. Desde la PC arrastrá las imágenes en la página `/enviar` y tocá **Enviar al celular**. Aparecen solas en la app (se sincronizan cada 30 s).

> El QR (`qr-wifi.png`) apunta a la IP actual de la Wi-Fi. Si cambia la IP, tocá **Regenerar QR** en la página.

## Demo automática de publicación

`app-movil/demo-publicacion.html` (acceso directo **Soluciones Integrales - Demo.lnk** en el Escritorio; también botón **▶ Ver demo** en la app).

Recorre automáticamente las 4 redes con la tarjeta de turno cada 2 días:
- Calendario con fecha y estado por publicación.
- Vista simulada de WhatsApp, Instagram, Facebook y TikTok iluminándose una por una.
- Bitácora en vivo: *preparando → enviando → publicado*.
- Manejo de errores: en el primer ciclo TikTok muestra un error de red temporal y **reintenta solo** hasta publicar.
- Controles: iniciar, pausar/continuar, reiniciar y velocidad.

> **Es solo simulación.** No llama a ninguna API ni publica de verdad; está marcado bien visible en la pantalla.

## Demo de informe PDF → WhatsApp

`app-movil/demo-informe.html` (acceso directo **Soluciones Integrales - Demo informe**; botón **▶ Demo informe** en Inicio).

- Informe **real en PDF**: `informes/ejemplo-informe.pdf` (2,2 MB), generado con Chrome headless desde `informes/ejemplo-informe.html`.
- Datos del ejemplo: **lavarropas Drean 6 kg**, cambio de bomba de desagote + servicio completo, **$ 80.000**, **repuesto lo compra el cliente aparte**, recomendaciones y garantía de 30 días.
- La demo muestra el chat: el cliente pide el informe → se adjunta el PDF → **✅ Entregado (simulado)**.
- Incluye **vista previa en HTML dentro de la página** (para que se vea siempre, incluso si el navegador no muestra PDF incrustado), botón **Abrir PDF** y **Descargar**.
- Verificada: llega al 100% sin errores. La entrega por WhatsApp es simulada; en la app real se descarga y se adjunta manualmente (el número no se migra a la API).

## Llenado del informe y dictado

- Los campos se llenan **manualmente** por defecto. Garantía configurable (el ejemplo usa **30 días**).
- Botón **🎙️ Dictar en el campo activo**: usa el reconocedor del navegador (`SpeechRecognition`/`webkitSpeechRecognition`, `es-AR`). El texto se agrega al campo que tenés enfocado.
- **Aviso visible:** el dictado del navegador pide permiso de micrófono y **puede enviar audio al servicio del navegador (internet)**. El resto de la app sigue funcionando sin internet. Para dictar sin internet, usá el micrófono del teclado del celular.
- Probado con un reconocedor simulado: escribe en el campo y el botón pasa a *⏹ Detener dictado*.

## Fotos y videos

- Las fotos/videos que te envíe un cliente se ven en **WhatsApp** (no llegan a esta app sin la API).
- En la demo de consulta, el cliente manda una **foto del equipo** dibujada en el chat.
- En la app real, **Responder → Fotos y videos del trabajo** permite elegir archivos locales y ver una vista previa sin subirlos a internet.

## Demo de consulta (cliente → respuesta sugerida)

`app-movil/demo-consulta.html` (acceso directo **Soluciones Integrales - Demo consulta** en el Escritorio; botón **▶ Demo consulta** en Inicio).

- Yo hago de cliente: escribo la consulta en un chat de WhatsApp simulado.
- La app detecta la palabra clave (*domicilio, presupuesto, horarios*) y muestra la **respuesta sugerida**.
- La respuesta **no se envía sola**: hay que tocar **✅ Simular envío**; después el cliente **comparte su ubicación con una tarjeta de mapa y un pin** (igual a WhatsApp) y se sugiere el cierre.
- 4 consultas distintas, control de velocidad, barra de progreso y reinicio.
- Probada completa: llega al 100% sin errores en consola. Es solo simulación visual.

## Enlace directo a WhatsApp

- Botón **💬 Abrir chat con Soluciones Integrales** en *Inicio*.
- Botón flotante **💬** disponible en toda la app (arriba de la barra de navegación).
- Teléfono clickeable en la cabecera (`tel:+5493873273401`).
- Enlace: `https://wa.me/5493873273401?text=Hola%20Soluciones%20Integrales%2C%20tengo%20una%20consulta`
- Verificado: los dos enlaces abren `wa.me` con el número correcto y sin errores en consola.

## WhatsApp (grupos y consultas)

Dentro de **Responder** hay un panel **Elegir grupos de WhatsApp**:
- Cargás los grupos una vez y quedan guardados en el celular.
- Elegís cuáles van en cada campaña, editás el mensaje y tocás **Abrir WhatsApp** (se copia el texto y se abre la app).
- Vos elegís el grupo y tocás enviar; después marcás **✅ Marcar enviados** para la bitácora.

> La API oficial de WhatsApp **no permite publicar en grupos**. Este panel es semiautomático y depende del celular, sin bots ni cuentas personales automatizadas. Las **respuestas 1 a 1** sí pueden automatizarse con WhatsApp Business Cloud API (ventana de 24 h y plantillas aprobadas).

## Fases

### Fase 1 · sin permisos de plataformas (se puede arrancar ya)

- Panel local con calendario de publicaciones cada 2 días.
- Carga de tarjetas web y textos; vista previa por red.
- Respuestas automáticas **sugeridas** (copiar/pegar) con la pregunta domicilio/taller.
- Generador de informes de reparación en HTML/PDF.
- Bitácora local y modo "simulación" para probar sin publicar.

### Fase 2 · con credenciales oficiales

- Facebook e Instagram: publicación programada vía Meta Graph API (página y cuenta Business).
- TikTok: publicación vía Content Posting API (requiere acceso aprobado).
- WhatsApp Business Cloud API: respuestas y mensajes a contactos con consentimiento, con plantillas aprobadas.
- Reintentos, control de errores y alertas ante fallos de token o de red.

## Datos que faltan para arrancar

1. Las **tarjetas web** que ofreciste enviar (HTML, PNG o PDF).
2. ¿Tenés **Meta Business**, **TikTok Business** y **WhatsApp Business API**, o solo las apps de celular?
3. ¿La PC va a quedar encendida para correr el programador, o preferís que el panel solo prepare el contenido?
4. ¿Querés que el informe salga en PDF, WhatsApp o ambos?

> Lo armamos por fases para que quede funcionando y no dependa de permisos que todavía no tenés.
