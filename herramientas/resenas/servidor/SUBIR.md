# Cómo subir EscudoReseñas al hosting

El zip `escudoresenas-servidor.zip` reproduce `public_html/`. Contiene:

- `app/` → panel del negocio (`/app/`), administración (`/app/admin/`) y API de la prueba gratis (`/app/api/`).
- `r/` → página que ve el cliente al escanear (`/r/{codigo}`).
- `herramientas/resenas/index.html` → landing con la prueba gratis (sustituye a la actual).

## Pasos (hPanel → Administrador de archivos)

1. Entra en `public_html/` y sube el zip.
2. Clic derecho sobre el zip → **Extraer** → destino `public_html` (no crees subcarpeta). Si pregunta, **sobrescribe** `index.html`.
3. Borra el zip.
4. Edita `domains/movida360.eu/resenas-config.php` (fuera de public_html) y comprueba:
   - `'url_base' => 'https://movida360.eu'`
   - `'email_admin' => '<tu email de administración>'`
   - `'email_desde' => '<un buzón real del dominio, p. ej. no-responder@movida360.eu>'` (créalo en hPanel → Emails si no existe; si no, los emails pueden acabar en spam o no salir).
5. No toques el `.htaccess` de la raíz (es de WordPress).

## Comprobaciones

- `https://movida360.eu/app/` muestra «Entra en tu panel».
- `https://movida360.eu/app/inc/lib.php` da **403** (protegido).
- `https://movida360.eu/r/zzzzz` muestra «Este código no existe».
