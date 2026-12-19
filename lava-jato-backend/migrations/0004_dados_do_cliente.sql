-- Regras e preços informados pelo cliente em 18/12/2026. O dono pode ajustar tudo no painel.

-- Um veículo por vez e no máximo 4 por dia.
UPDATE settings SET value = '1' WHERE key = 'capacity';
INSERT INTO settings (key, value) VALUES ('max_per_day', '4')
  ON CONFLICT(key) DO UPDATE SET value = excluded.value;

-- Segunda a sexta: 05:00–17:00, pausa 10:00–10:15. Sábado: 06:00–15:15, pausa 10:00–10:15.
-- Domingo fora do agendamento (só emergência, pelo WhatsApp).
UPDATE hours SET enabled = 1, open_time = '05:00', close_time = '17:00', break_start = '10:00', break_end = '10:15'
  WHERE weekday BETWEEN 1 AND 5;
UPDATE hours SET enabled = 1, open_time = '06:00', close_time = '15:15', break_start = '10:00', break_end = '10:15'
  WHERE weekday = 6;
UPDATE hours SET enabled = 0 WHERE weekday = 0;

-- Preços: carro R$ 50,00; moto R$ 40,00.
UPDATE services SET price_cents = 5000 WHERE id = 'carro';
UPDATE services SET price_cents = 4000 WHERE id = 'moto';
