CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- weekday: 0 = domingo ... 6 = sábado
CREATE TABLE hours (
  weekday INTEGER PRIMARY KEY,
  enabled INTEGER NOT NULL DEFAULT 0,
  open_time TEXT NOT NULL DEFAULT '08:00',
  close_time TEXT NOT NULL DEFAULT '17:00',
  break_start TEXT,
  break_end TEXT
);

CREATE TABLE services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  duration_min INTEGER NOT NULL DEFAULT 60,
  active INTEGER NOT NULL DEFAULT 1,
  sort INTEGER NOT NULL DEFAULT 0
);

-- start_time/end_time nulos = dia inteiro
CREATE TABLE blocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  start_time TEXT,
  end_time TEXT,
  reason TEXT
);
CREATE INDEX idx_blocks_date ON blocks(date);

CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES services(id),
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  slot_no INTEGER NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Garante que dois clientes nunca fiquem com a mesma vaga do mesmo horário.
CREATE UNIQUE INDEX uq_booking_slot ON bookings(date, time, slot_no) WHERE status = 'confirmed';
CREATE INDEX idx_bookings_date ON bookings(date);

-- Valores PROVISÓRIOS: o dono ajusta tudo no painel (/painel).
INSERT INTO settings (key, value) VALUES
  ('slot_minutes', '60'),
  ('capacity', '2'),
  ('max_days', '30'),
  ('min_lead_minutes', '60');

INSERT INTO hours (weekday, enabled, open_time, close_time, break_start, break_end) VALUES
  (0, 0, '08:00', '12:00', NULL, NULL),
  (1, 1, '08:00', '17:00', '12:00', '13:00'),
  (2, 1, '08:00', '17:00', '12:00', '13:00'),
  (3, 1, '08:00', '17:00', '12:00', '13:00'),
  (4, 1, '08:00', '17:00', '12:00', '13:00'),
  (5, 1, '08:00', '17:00', '12:00', '13:00'),
  (6, 1, '08:00', '14:00', NULL, NULL);

INSERT INTO services (id, name, price_cents, duration_min, active, sort) VALUES
  ('carro', 'Lavagem de carro', 7000, 60, 1, 1),
  ('moto', 'Lavagem de moto', 4000, 30, 1, 2);
