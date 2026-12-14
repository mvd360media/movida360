<?php
declare(strict_types=1);
require __DIR__ . '/inc/lib.php';
sesion();
$_SESSION = [];
session_destroy();
header('Location: /app/', true, 303);
