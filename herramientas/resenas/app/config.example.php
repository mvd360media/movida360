<?php
// ReseñasMVD360 · configuración
// 1. Copia este archivo como  config.php  FUERA de public_html:
//    domains/movida360.eu/resenas-config.php
// 2. Rellena los huecos en el Administrador de archivos de hPanel.
//    Nunca pegues la contraseña en un chat ni la subas a GitHub.

return [
    'db' => [
        'host'     => 'localhost',
        'nombre'   => 'u000000000_resenas',   // nombre completo con el prefijo u…_
        'usuario'  => 'u000000000_resenas',   // usuario completo con el prefijo u…_
        'clave'    => '',                     // <- la contraseña, solo aquí
        'charset'  => 'utf8mb4',
    ],
    'url_base'     => 'https://movida360.eu',
    'email_admin'  => '',                     // tu email de entrada al panel de administración
    'email_desde'  => '',                     // buzón de Hostinger que envía los emails, p. ej. resenas@movida360.eu
];
