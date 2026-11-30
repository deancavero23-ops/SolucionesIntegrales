# Guía paso a paso · publicación automática real

**Negocio:** Soluciones Integrales · 387 327 3401

Esta guía es para activar Facebook e Instagram con las **APIs oficiales de Meta**. No se automatizan perfiles personales ni se usan bots.

---

## Decisión tomada

| Red | Dónde publicar | Por qué |
|---|---|---|
| Facebook | **Página de Facebook** | Las APIs no permiten publicar como perfil personal. La Página es gratis y es lo correcto para un negocio. |
| Instagram | **Cuenta Business vinculada a la Página** | Tu cuenta actual se puede *convertir* a Business sin perder seguidores. Solo feed (elegiste esa opción). |
| TikTok | **Cuenta TikTok Business** | Hoy publicás por perfil personal; para API hace falta Business. Las tarjetas son imágenes y TikTok pide video, así que las convertiremos a video corto. |
| WhatsApp | **1:1 con WhatsApp Business Cloud API** para responder consultas | La API oficial **no permite publicar en grupos arbitrarios**. Ver detalle más abajo. |
| Programador | **GitHub Actions en la nube**, cada 2 días | Tu PC no queda encendida. Los tokens se guardan como Secrets de GitHub, nunca en el chat. |

---

## 1. Facebook e Instagram (Meta) — 6 pasos

### Paso 1 · Crear la Página de Facebook

> **Tu caso:** hoy estás como perfil personal *Dean Jesus Cavero Zamorano*. Ese perfil **se queda** y va a ser el **administrador** de la Página. La API **no publica con perfiles personales**, así que las publicaciones automáticas van a salir con el nombre **Soluciones Integrales**, no con tu nombre personal. No me des tu contraseña: hacé estos pasos vos en tu navegador o celular.

### Si Facebook dice «contraseña incorrecta»

1. **Probá primero el autocompletado**: tocá el casillero de contraseña y elegí la sugerencia guardada del navegador; después *Iniciar sesión*.
2. **Chrome**: menú ⋮ → *Contraseñas y autocompletar* → *Administrador de contraseñas de Google* (o escribí `chrome://password-manager/passwords`). Buscá `facebook.com`. Para mostrar la clave te pide el **PIN o contraseña de Windows**.
3. **Edge**: ⋯ → *Configuración* → *Contraseñas* (`edge://settings/passwords`). Igual, pide el PIN de Windows.
4. **Firefox**: `about:logins`.
5. **Windows**: *Panel de control → Administrador de credenciales → Credenciales web* (a veces no aparece nada).
6. Si no está guardada: en Facebook tocá **¿Olvidaste tu contraseña?** y recuperá por **SMS o correo**. Verificá que estés usando el email correcto de *Dean Jesus Cavero Zamorano*.
7. **No instales programas «recuperadores de contraseñas»** que aparecen en internet y **no me pases la clave a mí**.

### Si cambiaste la clave y sigue diciendo «incorrecta»

1. **Probar el identificador correcto**: Facebook pide *correo o número de celular*. Probá con el número completo `+54 9 387 327 3401`, después con `3873273401`, y después con el email exacto. A veces la cuenta está asociada a otro mail.
2. **Escribir la clave nueva a mano** (sin autocompletar): revisá **Mayúsculas/Bloqueo de mayúsculas**, el idioma del teclado (ES/EN) y que no tenga un espacio al principio o al final.
3. **Ventana de incógnito** (`Ctrl + Mayús + N`): entra a `facebook.com` y probá ahí. Si funciona, el problema son cookies viejas del navegador.
4. **Borrar solo las cookies de Facebook**: ícono del candado junto a la dirección → *Cookies* → eliminar las de `facebook.com`. O *Configuración → Privacidad → Borrar datos de navegación → Cookies*, marcando solo las de facebook.
5. **Probar en otro navegador** (Edge) o en la **app de Facebook del celular**.
6. **Esperar 10-15 minutos** después del cambio de clave.
7. Si te sale *cuenta bloqueada/restringida*, es un bloqueo de Facebook y se apela desde ese mismo aviso. Mandame una captura del cartel exacto.

### ¿Crear una cuenta nueva?

**No es lo recomendable.** Facebook pide **una cuenta por persona**; crear otra para esquivar un bloqueo puede terminar bloqueada también. Y perdés amigos e historial.

Orden correcto:
1. Si **seguís con sesión iniciada en la app del celular**, cambiá la clave desde ahí: *Configuración → Seguridad y acceso → Contraseña*. Es lo más fácil.
2. Si no, *¿Olvidaste tu contraseña?* → número `3873273401` o correo → código por **SMS** o link al **correo**. Usá siempre el **código más reciente** (los anteriores vencen).
3. Recién si nada de eso funciona, se evalúa una cuenta nueva **como último recurso**, sabiendo que se pierde el perfil anterior. Para el negocio, lo importante es la **Página**; se puede crear desde otra cuenta, pero no es lo ideal.

**Si no te aparece «Crear Página»** (caso reportado por Dean), probá en este orden:

1. En el **Chrome de la PC**, abrí directo: **https://www.facebook.com/pages/create/**
   (escribilo en la barra de direcciones; no hace falta buscarlo).
2. Si te lleva al inicio, arriba a la derecha tocá **+ → Crear → Página**.
3. En el celular: **Menú ☰ → Páginas → Crear** (a veces está en *Ver todo*).
4. Si sigue sin aparecer: abrí una ventana **incógnita**, desactivá VPN/proxy y probá otra red.
5. Revisá **Configuración → Estado de la cuenta**: si dice *restringida*, ahí está el bloqueo y hay que apelar desde ese aviso.
6. Mandame una captura de la pantalla donde estás y te indico el toque exacto.

> No crees otra cuenta personal para saltar el bloqueo: se resuelve desde la cuenta actual.

1. Entrá a **business.facebook.com**.
2. **Crear → Página**.
3. Nombre: `Soluciones Integrales`. Categoría: *Servicio técnico* / *Empresa local*.
4. Poné el logo, el teléfono `387 327 3401`, la zona y el horario.
5. En **Configuración → Verificación de página**, verificá la Página (pide un documento del negocio). Esto da más confianza y desbloquea permisos.

### Paso 2 · Convertir tu Instagram a Business

> **Tu caso:** hoy estás como *dean jesus cavero*. Es la misma cuenta: al pasarla a **Empresa** **no perdés seguidores, fotos ni el usuario**. Solo cambia el tipo de cuenta. Recomiendo poner el nombre visible *Soluciones Integrales* y, si podés, el usuario `solucionesintegrales...`; si ya tenés seguidores con el usuario actual, podés conservarlo.

1. En la app de Instagram: **Configuración → Cuenta → Cambiar a cuenta profesional → Empresa**.
2. Elegí categoría y datos de contacto (mismo teléfono).
3. **Cuentas vinculadas → Facebook → vinculá la Página** del Paso 1.
   > No perdés seguidores ni publicaciones: es la misma cuenta con otro tipo.

### Paso 3 · Meta Business Manager
1. En **business.facebook.com → Configuración empresarial**.
2. En **Cuentas → Páginas**, agregá la Página (si no aparece).
3. En **Cuentas → Cuentas de Instagram**, agregá la cuenta Business.
4. Confirmá que ambas estén en el mismo portafolio.

### Paso 4 · App de Meta for Developers
1. Entrá a **developers.facebook.com → Mis apps → Crear app → Empresa**.
2. Agregá los productos **Facebook Graph API** e **Instagram Graph API**.
3. En Business Settings → **Usuarios del sistema → Agregar**, creá un usuario del sistema.
4. Asignale estas tareas/permisos:
   - `pages_manage_posts`
   - `pages_read_engagement`
   - `pages_manage_engagement`
   - `pages_messaging`
   - `instagram_basic`
   - `instagram_content_publish`
   - `business_management`
5. Generá el **token de acceso del usuario del sistema** y guardalo en un lugar seguro. **No me lo pongas en el chat.**

### Paso 5 · IDs
- **Page ID**: Business Settings → Páginas → tu Página → copiar ID.
- **Instagram ID**: Business Settings → Cuentas de Instagram → copiar ID de cuenta de IG.

### Paso 6 · Datos que yo necesito (solo como Secrets de GitHub)
```
META_TOKEN   = token del usuario del sistema
PAGE_ID      = ID de la Página
IG_ID        = ID de la cuenta de Instagram
```

---

## 2. Las imágenes deben tener URL pública

Meta **no acepta archivos locales**: necesita una URL `https` accesible.

Plan propuesto: crear un repositorio público de GitHub, por ejemplo
`deancavero23-ops/SolucionesIntegrales-contenido`, y subir las 7 tarjetas.
Las URLs quedan así:

```
https://raw.githubusercontent.com/deancavero23-ops/SolucionesIntegrales-contenido/main/tarjeta-01.png
```

Alternativas: Cloudflare R2, S3 o un hosting propio. GitHub es gratis y ya tenés cuenta.

---

## 3. Programador (GitHub Actions)

Archivo listo en `.github/workflows/publicar-cada-2-dias.yml`.
Corre con cron `0 9 */2 * *` (días 1, 3, 5… a las 09:00). También se puede disparar a mano con *Run workflow*.

> GitHub puede retrasar unos minutos las tareas programadas; es normal y aceptable.

---

## 4. WhatsApp: qué se puede y qué no

### ✅ Decisión final para el 387 327 3401

> El número es **personal y de trabajo a la vez**. **No se migra.** Se queda en la app de WhatsApp Business. Así se conservan los grupos, los contactos y el uso personal.

**Respuesta automática sin API** (la recomendada, gratis y sin cortes):

1. En WhatsApp Business: **Ajustes → Herramientas para empresas → Mensaje ausente**.
2. Activarlo y elegir el horario (todo el día, o fuera del horario de atención).
3. Pegar este texto (también está en la app, botón **💬 Mensaje ausente**):

> ¡Hola! Gracias por escribir a Soluciones Integrales 👋 ¿El servicio lo querés a domicilio o lo traés al taller? Hacemos lavarropas, aires, electrodomésticos, computadoras, electricidad, plomería y construcción. Presupuesto sin compromiso. Te respondemos al 387 327 3401.

4. En **Respuestas rápidas** cargar: *domicilio*, *taller*, *presupuesto*, *horarios*, *gracias*.
5. En nuestra app usar **Responder** (sugerencias por palabra clave) y **Elegir grupos de WhatsApp** (campañas).

Si más adelante se quiere respuesta automática **inteligente 24/7**, recién ahí se agrega una **línea secundaria dedicada** a la Cloud API y se pone ese número en las tarjetas.

### ✅ Se puede (API oficial, solo con número dedicado)
- **Responder consultas 1 a 1**: cuando un cliente escribe, se le puede contestar con texto libre durante las **24 horas** posteriores a su mensaje.
- Fuera de esa ventana, hace falta una **plantilla aprobada** por Meta.
- Requiere: WhatsApp Business Cloud API, el número verificado, y plantillas aprobadas.

### ❌ No se puede
- Publicar automáticamente en **grupos de WhatsApp**. La API oficial no tiene ese endpoint.
- automatizar WhatsApp personal con bots.

### Alternativas honestas
1. El panel **Elegir grupos de WhatsApp** (dentro de *Responder* en la app) guarda tus grupos, deja elegir cuáles van en cada campaña, copia el texto y abre WhatsApp para que vos lo envíes. Después marcás cuáles se enviaron. Ya está funcionando.
2. **Listas de difusión** de la app WhatsApp Business: se envía a contactos que te agregaron, de forma manual.
3. Para consultas 1:1, sí se puede responder automáticamente con la Cloud API.

---

## 5. TikTok

1. Crear cuenta en **business.tiktok.com**.
2. Vincular el perfil y pedir acceso a **Content Posting API** (revisión de TikTok; puede tardar días).
3. Obtener `access token` y `open id`.
4. Guardar como Secrets: `TIKTOK_TOKEN`, `TIKTOK_OPEN_ID`.
5. Las imágenes se convierten a video corto antes de subir.

---

## Orden recomendado

1. Página de Facebook + verificación.
2. Instagram → Business y vinculación.
3. Meta Business Manager + app + token + IDs.
4. Repo público de imágenes.
5. GitHub Actions con los Secrets.
6. WhatsApp Business API (consultas 1:1).
7. TikTok Business + revisión de API.

Cuando termines el paso 1 y 2, avisame y armamos el paso 3 juntos.
