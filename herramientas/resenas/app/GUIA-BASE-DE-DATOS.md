# Crear la base de datos de ReseñasMVD360 en Hostinger

Tiempo: unos 10 minutos. No hace falta tocar WordPress: es una base de datos aparte de la de la web.

## 1. Crear la base de datos y su usuario

1. Entra en **hPanel** → **Sitios web** → **movida360.eu** → **Administrar**.
2. En el menú de la izquierda: **Bases de datos** → **Administración** (a veces aparece como «Bases de datos MySQL»).
3. En «Crear una nueva base de datos MySQL y un usuario» rellena:
   - **Nombre de la base de datos:** `resenas`
   - **Nombre de usuario:** `resenas`
   - **Contraseña:** pulsa el botón de generar contraseña y **guárdala en tu gestor de contraseñas**. No la pegues en ningún chat.
4. Pulsa **Crear**.
5. En la lista de abajo verás el nombre completo con prefijo, algo como `u123456789_resenas`, tanto para la base de datos como para el usuario. Apúntalos: los necesitarás en el paso 3. El prefijo no es secreto.

## 2. Crear las tablas

1. En esa misma lista, junto a `u…_resenas`, pulsa **Entrar a phpMyAdmin** (o el menú **⋮** → phpMyAdmin).
2. Comprueba que a la izquierda está seleccionada `u…_resenas` y no la base de datos de WordPress.
3. Pestaña **Importar** → **Seleccionar archivo** → elige `schema.sql` → abajo, **Importar** (o «Continuar»).
4. Debe salir un mensaje verde y, a la izquierda, 15 tablas: `accesos`, `aceptaciones`, `ajustes`, `cola_emails`, `contactos_promo`, `envios`, `lotes`, `negocios`, `pagos`, `plantillas`, `puntos`, `registro`, `usuarios`, `valoraciones` y `visitas`.

Si importas el archivo dos veces no pasa nada: solo crea lo que falta.

## 3. Guardar la conexión (la contraseña solo va aquí)

1. hPanel → **Archivos** → **Administrador de archivos**.
2. Sube un nivel por encima de `public_html` (carpeta `domains/movida360.eu/`). Ahí los archivos **no** son accesibles desde internet.
3. Sube `config.example.php` y renómbralo a `resenas-config.php`.
4. Ábrelo con el editor y rellena:
   - `nombre` y `usuario`: los nombres completos con prefijo del paso 1.
   - `clave`: la contraseña del paso 1.
   - `email_admin`: el email con el que entrarás al panel de administración.
   - `email_desde`: un buzón de Hostinger que enviará los avisos (por ejemplo `resenas@movida360.eu`; créalo en **Emails** si no existe).
5. Guarda. Avísame en el chat con un simple «hecho», **sin** pegar nada del archivo.

## Qué NO hacer

- No pegues la contraseña en el chat ni en GitHub.
- No pongas `resenas-config.php` dentro de `public_html`.
- No borres ni toques la base de datos de WordPress.
