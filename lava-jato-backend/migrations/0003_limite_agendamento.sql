-- Segurança: limite de agendamentos por conexão, contra robôs que lotam a agenda.
-- Guarda só um HMAC do IP (nunca o IP), por até 1 dia.
CREATE TABLE booking_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX idx_booking_attempts ON booking_attempts(ip_hash, ts);
