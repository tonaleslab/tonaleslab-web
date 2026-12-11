# Tonales Lab · sitio web

Página de una sola sección para Tonales Lab (agentes de IA, Chilpancingo y Acapulco).
HTML, CSS y un poco de JavaScript, sin instalaciones ni comandos de build.

Basado en la *Guía operativa de creación y publicación de una página web* (modelo Cirianes del Valle).
Aquí solo está lo que cambia para Tonales. Para el detalle de cada paso, usen esa guía.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página |
| `styles.css` | Colores, letras y diseño para celular y computadora |
| `script.js` | **Número de WhatsApp y correo** (se cambian solo aquí) |
| `aviso-de-privacidad.html` | Borrador del aviso de privacidad |
| `assets/logo.svg` | Logo (versión D) para fondo claro: encabezado |
| `assets/logo-claro.svg` | Logo (versión D) para fondo oscuro: pie de página |
| `assets/favicon.svg` | Ícono de la pestaña (el ícono del logo en fondo verde) |
| `assets/og-image.png` | Imagen que aparece al compartir el enlace en WhatsApp o Facebook |
| `.gitignore` | Evita subir secretos y archivos de trabajo |

## Antes de publicar (pendientes)

- [x] **Correo:** tonaleslab@gmail.com (ya está en la página y en el aviso).
- [x] **WhatsApp:** 747 165 6735 (en `script.js`; para cambiarlo, editar solo ahí).
- [x] **Logo:** versión D ("es" en terracota) en encabezado, pie, pestaña e imagen para compartir. Originales en `Agencia IA/tonales-logo/`.
- [ ] **Dominio:** la página usa `https://tonaleslab.com/` en 3 lugares de `index.html` (`canonical`, `og:url` y `og:image`). Si compran solo el `.mx`, cambiarlo ahí.
- [ ] **Caso Cirianes:** confirmar que el texto de la sección "Ya trabaja en un negocio real" describe bien lo que hace el agente.
- [x] **Aviso de privacidad:** datos llenados el 3/12/2026 (responsables Sherlyn Claudio y Eduardo Blanco).
- [ ] **Aviso de privacidad:** pedir que un especialista lo revise.
- [ ] **Redes:** crear @tonaleslab en Instagram, Facebook y TikTok; los enlaces del pie ya apuntan ahí.
- [ ] Revisar textos y probar todos los botones en el celular.

## Decisiones para Tonales (cambios respecto a Cirianes)

1. **Dominio:** `tonaleslab.com` (la guía prefiere `.com`); si alcanza, también `tonaleslab.mx` redirigido al `.com`. Ambos estaban libres el 28/11/2026. Se compran en NEUBOX igual que Cirianes (guía, sección 4), **solo el dominio, sin hosting**.
2. **Correo y cuentas:** registrar todo con un correo del negocio, no con el personal de uno de los dos. Activar verificación en dos pasos.
3. **GitHub:** crear una **organización** `tonaleslab` (gratis) y dar acceso a Eduardo y a Sherlyn con sus cuentas personales. No mezclar con la cuenta de Cirianes. El repositorio puede ser **privado**.
4. **Hosting: no GitHub Pages.** La guía advierte que GitHub Pages limita el uso para negocios, y Tonales es un negocio. Se sigue la **Ruta A** de la guía con un hosting que permita uso comercial en su plan gratuito:
   - **Netlify (recomendado):** se conecta al repositorio y permite dejar los DNS en NEUBOX.
   - Cloudflare Pages: también gratis, pero para usar el dominio raíz pide mover los nameservers a Cloudflare.
   - Evitar Vercel en plan Hobby, que es solo para uso no comercial.
   Revisen las condiciones del plan al contratar.

## Publicación paso a paso (Ruta A con Netlify)

1. Comprar `tonaleslab.com` en NEUBOX, verificar el correo del registrante (IRTP) y activar la renovación.
2. En GitHub: crear la organización `tonaleslab` y el repositorio `tonaleslab-web` (rama `main`, privado).
3. Subir estos archivos sin Git: *Add file › Upload files*, arrastrar todo el contenido de esta carpeta (incluida `assets/`) y *Commit changes*.
4. En Netlify: crear cuenta con el correo del negocio › *Add new site › Import from Git* › GitHub › autorizar **solo** el repositorio `tonaleslab-web`.
5. Configuración: rama `main`, *Build command* vacío, *Publish directory* vacío o `/`. Publicar y revisar la dirección temporal `….netlify.app`.
6. *Domain management › Add domain:* `tonaleslab.com`. Netlify mostrará los registros DNS que necesita.
7. En NEUBOX › zona DNS de `tonaleslab.com`: guardar una copia de los registros actuales y luego agregar **exactamente** los registros que indicó Netlify (normalmente uno para el dominio raíz y un CNAME para `www`). No cambiar nameservers ni borrar registros de correo (MX, TXT).
8. Esperar la propagación (puede tardar hasta 24 h). En Netlify, activar HTTPS cuando esté disponible.
9. Probar `https://tonaleslab.com` y `https://www.tonaleslab.com` en celular y computadora (guía, secciones 8 y 9).

## Cómo actualizar

Editar el archivo en GitHub (ícono de lápiz) › *Commit changes*. Netlify publica solo el cambio en uno o dos minutos.
Para regresar a una versión anterior: revertir el commit en GitHub (guía, sección 10).

**Nunca** subir contraseñas, tokens de n8n, archivos `.env` ni datos de clientes.

## Ficha de entrega (llenar al publicar)

- Dominio: tonaleslab.com · Registrador: NEUBOX
- Fecha de compra / renovación: 29/11/2026 · vence 29/11/2027 (renovación automática apagada: no hay tarjeta guardada)
- Costo inicial / renovación / IVA: $199.90 MXN el primer año · $269.90 MXN al año después · pagado con PayPal
- Correo administrador (sin contraseña): tonaleslab@gmail.com
- Organización GitHub: tonaleslab · Repositorio: tonaleslab/tonaleslab-web (público: Netlify gratis no publica repos privados de organizaciones)
- Hosting y plan: Netlify (gratis), proyecto `tonaleslab`, equipo Tonales Lab. Protección de visitantes desactivada para que la página sea pública.
- URL pública: https://tonaleslab.com (también https://tonaleslab.netlify.app)
- Registros DNS configurados: A `@` → 75.2.60.5 · CNAME `www` → tonaleslab.netlify.app (MX, mail, ftp y NS sin cambios).
- Estado de HTTPS: activo en tonaleslab.com y www.tonaleslab.com desde 30/11/2026 (Let's Encrypt, se renueva solo), Force HTTPS activado. `www` redirige al dominio principal.
- Responsable de mantenimiento:
- Fecha de publicación: 29/11/2026 en netlify.app · 30/11/2026 en tonaleslab.com con HTTPS

## Rama de rediseño (desde el 11/12/2026)

- Los cambios del rediseño se trabajan en la rama `rediseno`, no en `main`.
- Netlify publica cada versión de esta rama en una dirección de prueba (Deploy Preview) que no afecta a tonaleslab.com y no gasta créditos.
- Cuando el rediseño esté aprobado, se une `rediseno` a `main` y Netlify lo publica en tonaleslab.com en una sola publicación (15 créditos).
