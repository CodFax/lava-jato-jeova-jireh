-- LGPD: registro do aceite (data/hora e versão do texto aceito).
ALTER TABLE bookings ADD COLUMN consent_at TEXT;
ALTER TABLE bookings ADD COLUMN consent_version TEXT;

-- Segurança: limite de tentativas de login (guarda só um hash do IP, não o IP em si).
CREATE TABLE login_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX idx_login_attempts ON login_attempts(ip_hash, ts);

CREATE INDEX idx_bookings_phone ON bookings(phone);
