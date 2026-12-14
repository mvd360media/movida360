-- EscudoReseñas · esquema de base de datos (MySQL 8 / MariaDB 10.6+, Hostinger)
-- Importar en phpMyAdmin con la base de datos `u..._resenas` seleccionada.
-- Se puede importar varias veces: solo crea lo que no existe.

SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- Negocios clientes (cualquier sector)
CREATE TABLE IF NOT EXISTS negocios (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre          VARCHAR(120) NOT NULL,
  slug            VARCHAR(60)  NOT NULL UNIQUE,
  sector          ENUM('restauracion','clinica','peluqueria','estetica','hotel','comercio','gimnasio','taller','otro') NOT NULL DEFAULT 'otro',
  poblacion       VARCHAR(80)  NULL,
  logo_url        VARCHAR(255) NULL,
  color           CHAR(7)      NOT NULL DEFAULT '#c3317d',
  google_url      VARCHAR(500) NOT NULL,
  umbral          TINYINT UNSIGNED NOT NULL DEFAULT 5,         -- 5 = solo 5 ★ ; 4 = 4 y 5 ★
  modo            ENUM('flexible','estricto') NOT NULL DEFAULT 'flexible',
  promos_activas  TINYINT(1)   NOT NULL DEFAULT 0,
  botones         JSON         NULL,                            -- tour 360, carta, reservar, cita, wifi…
  textos          JSON         NULL,                            -- textos editables de las pantallas
  plan            ENUM('basico','pro') NOT NULL DEFAULT 'basico',
  periodicidad    ENUM('mensual','anual') NOT NULL DEFAULT 'mensual',
  cuota           DECIMAL(7,2) NOT NULL DEFAULT 0,              -- sin IVA
  estado          ENUM('prueba','activo','impago','suspendido','baja') NOT NULL DEFAULT 'prueba',
  proximo_cobro   DATE         NULL,
  impago_desde    DATE         NULL,
  facturacion     JSON         NULL,                            -- razón social, NIF, dirección
  notas_admin     TEXT         NULL,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  baja_fecha      DATETIME     NULL,
  KEY k_estado (estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Personas con acceso: dueño y encargados de cada negocio, y tú (admin, negocio_id NULL)
CREATE TABLE IF NOT EXISTS usuarios (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NULL,
  email           VARCHAR(190) NOT NULL,
  nombre          VARCHAR(80)  NULL,
  rol             ENUM('admin','dueno','encargado') NOT NULL DEFAULT 'encargado',
  avisos          ENUM('email','push','diario','ninguno') NOT NULL DEFAULT 'email',
  push_sub        JSON         NULL,                            -- suscripción de notificaciones del móvil
  activo          TINYINT(1)   NOT NULL DEFAULT 1,
  ultimo_acceso   DATETIME     NULL,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY u_email_negocio (email, negocio_id),
  CONSTRAINT fk_usu_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Enlaces de entrada sin contraseña (se guarda solo el hash del token)
CREATE TABLE IF NOT EXISTS accesos (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT UNSIGNED NOT NULL,
  token_hash      CHAR(64)     NOT NULL UNIQUE,
  caduca          DATETIME     NOT NULL,
  usado           DATETIME     NULL,
  ip              VARCHAR(45)  NULL,
  CONSTRAINT fk_acc_usu FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Lotes de soportes impresos de antemano (stock)
CREATE TABLE IF NOT EXISTS lotes (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tipo            ENUM('pegatina_codigo','pegatina_mesa','tarjeta_nfc') NOT NULL,
  cantidad        SMALLINT UNSIGNED NOT NULL,
  nota            VARCHAR(160) NULL,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Puntos: cada código corto /r/{codigo}. negocio_id NULL = en stock sin asignar
CREATE TABLE IF NOT EXISTS puntos (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo          VARCHAR(12)  NOT NULL UNIQUE,
  negocio_id      INT UNSIGNED NULL,
  lote_id         INT UNSIGNED NULL,
  nombre          VARCHAR(80)  NULL,                            -- «Mesa 4», «Recepción», «Ana»
  tipo            ENUM('pegatina_codigo','pegatina_mesa','tarjeta_nfc','soporte_cliente','otro') NOT NULL DEFAULT 'otro',
  estado          ENUM('stock','activo','pausado','retirado') NOT NULL DEFAULT 'stock',
  nfc_bloqueado   TINYINT(1)   NOT NULL DEFAULT 0,
  asignado        DATETIME     NULL,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY k_negocio (negocio_id),
  CONSTRAINT fk_pun_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE SET NULL,
  CONSTRAINT fk_pun_lot FOREIGN KEY (lote_id) REFERENCES lotes(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Escaneos, sin datos personales
CREATE TABLE IF NOT EXISTS visitas (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  punto_id        INT UNSIGNED NOT NULL,
  negocio_id      INT UNSIGNED NOT NULL,
  fecha           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  origen          ENUM('qr','nfc','enlace') NOT NULL DEFAULT 'enlace',
  KEY k_neg_fecha (negocio_id, fecha),
  KEY k_pun_fecha (punto_id, fecha),
  CONSTRAINT fk_vis_pun FOREIGN KEY (punto_id) REFERENCES puntos(id) ON DELETE CASCADE,
  CONSTRAINT fk_vis_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Valoraciones. El contacto se borra a los 12 meses (contacto_borrado)
CREATE TABLE IF NOT EXISTS valoraciones (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NOT NULL,
  punto_id        INT UNSIGNED NULL,
  estrellas       TINYINT UNSIGNED NOT NULL,
  comentario      TEXT         NULL,
  whatsapp        VARCHAR(20)  NULL,
  email           VARCHAR(190) NULL,
  fue_a_google    TINYINT(1)   NOT NULL DEFAULT 0,
  modo            ENUM('flexible','estricto') NOT NULL,         -- modo vigente al valorar
  estado          ENUM('nueva','pendiente','contactada','resuelta','archivada') NOT NULL DEFAULT 'nueva',
  atendida_por    INT UNSIGNED NULL,
  nota_interna    TEXT         NULL,
  fecha           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  contacto_borrado DATETIME    NULL,
  KEY k_neg_estado (negocio_id, estado),
  KEY k_fecha (fecha),
  CONSTRAINT fk_val_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE,
  CONSTRAINT fk_val_pun FOREIGN KEY (punto_id) REFERENCES puntos(id) ON DELETE SET NULL,
  CONSTRAINT fk_val_usu FOREIGN KEY (atendida_por) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Clientes finales que aceptaron promociones, con la prueba del permiso
CREATE TABLE IF NOT EXISTS contactos_promo (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NOT NULL,
  medio           ENUM('whatsapp','email') NOT NULL,
  contacto        VARCHAR(190) NOT NULL,
  nombre          VARCHAR(80)  NULL,
  texto_aceptado  TEXT         NOT NULL,                        -- texto exacto de la casilla
  punto_id        INT UNSIGNED NULL,
  valoracion_id   BIGINT UNSIGNED NULL,
  ip              VARCHAR(45)  NULL,
  alta            DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  baja            DATETIME     NULL,
  baja_token      CHAR(32)     NOT NULL UNIQUE,
  UNIQUE KEY u_neg_contacto (negocio_id, medio, contacto),
  CONSTRAINT fk_cp_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE,
  CONSTRAINT fk_cp_pun FOREIGN KEY (punto_id) REFERENCES puntos(id) ON DELETE SET NULL,
  CONSTRAINT fk_cp_val FOREIGN KEY (valoracion_id) REFERENCES valoraciones(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Plantillas de promoción (por negocio) y de mensajes (negocio_id NULL = plantilla base tuya)
CREATE TABLE IF NOT EXISTS plantillas (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NULL,
  tipo            ENUM('promo','respuesta','pedir_resena') NOT NULL DEFAULT 'promo',
  titulo          VARCHAR(120) NOT NULL,
  texto           TEXT         NOT NULL,
  imagen_url      VARCHAR(255) NULL,
  caduca_dias     SMALLINT UNSIGNED NULL,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pla_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Envíos de promociones
CREATE TABLE IF NOT EXISTS envios (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NOT NULL,
  plantilla_id    INT UNSIGNED NULL,
  medio           ENUM('whatsapp','email') NOT NULL,
  usuario_id      INT UNSIGNED NULL,
  destinatarios   INT UNSIGNED NOT NULL DEFAULT 0,
  enviados        INT UNSIGNED NOT NULL DEFAULT 0,
  estado          ENUM('en_cola','enviando','terminado') NOT NULL DEFAULT 'en_cola',
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_env_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE,
  CONSTRAINT fk_env_pla FOREIGN KEY (plantilla_id) REFERENCES plantillas(id) ON DELETE SET NULL,
  CONSTRAINT fk_env_usu FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cola de emails (se envían en tandas por el cron para no pasar el límite diario)
CREATE TABLE IF NOT EXISTS cola_emails (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  envio_id        INT UNSIGNED NULL,
  para            VARCHAR(190) NOT NULL,
  asunto          VARCHAR(200) NOT NULL,
  html            MEDIUMTEXT   NOT NULL,
  estado          ENUM('pendiente','enviado','error') NOT NULL DEFAULT 'pendiente',
  intentos        TINYINT UNSIGNED NOT NULL DEFAULT 0,
  creado          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  enviado         DATETIME     NULL,
  KEY k_estado (estado, creado),
  CONSTRAINT fk_col_env FOREIGN KEY (envio_id) REFERENCES envios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cobros (manuales al principio)
CREATE TABLE IF NOT EXISTS pagos (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NOT NULL,
  concepto        ENUM('cuota','implantacion','material') NOT NULL DEFAULT 'cuota',
  periodo         CHAR(7)      NULL,                            -- 2026-12
  importe         DECIMAL(8,2) NOT NULL,                        -- sin IVA
  estado          ENUM('pendiente','pagado','anulado') NOT NULL DEFAULT 'pendiente',
  pagado          DATETIME     NULL,
  nota            VARCHAR(200) NULL,
  KEY k_neg (negocio_id, periodo),
  CONSTRAINT fk_pag_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Aceptaciones firmadas: aviso del modo estricto y contrato de encargo del tratamiento
CREATE TABLE IF NOT EXISTS aceptaciones (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NOT NULL,
  usuario_id      INT UNSIGNED NULL,
  documento       ENUM('aviso_estricto','encargo_tratamiento','condiciones') NOT NULL,
  version         VARCHAR(20)  NOT NULL,
  texto           MEDIUMTEXT   NOT NULL,
  ip              VARCHAR(45)  NULL,
  fecha           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ace_neg FOREIGN KEY (negocio_id) REFERENCES negocios(id) ON DELETE CASCADE,
  CONSTRAINT fk_ace_usu FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registro de cambios, accesos de soporte y códigos inexistentes
CREATE TABLE IF NOT EXISTS registro (
  id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  negocio_id      INT UNSIGNED NULL,
  usuario_id      INT UNSIGNED NULL,
  accion          VARCHAR(60)  NOT NULL,
  detalle         JSON         NULL,
  fecha           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY k_neg_fecha (negocio_id, fecha),
  KEY k_accion (accion, fecha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ajustes generales (clave/valor)
CREATE TABLE IF NOT EXISTS ajustes (
  clave           VARCHAR(60)  PRIMARY KEY,
  valor           TEXT         NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO ajustes (clave, valor) VALUES
  ('dias_gracia', '5'),
  ('meses_conservar_contactos', '12'),
  ('cuota_basico_mensual', '19'),
  ('cuota_pro_mensual', '29'),
  ('cuota_basico_anual', '190'),
  ('cuota_pro_anual', '290'),
  ('limite_emails_dia', '300');
