-- Date de exemplu pentru proiectul DAW (Programări)
INSERT INTO appointment (client_name, phone, service, appointment_date, status, notes, created_at)
VALUES
  ('Andrei Ionescu', '0740123456', 'Tuns + Aranjat barbă', '2026-12-20 14:30:00', 'Confirmată', 'Client fidel', NOW()),
  ('Elena Popa', '0755987654', 'Consultanță design', '2026-12-21 10:00:00', 'Nouă', 'Preferă dimineața', NOW()),
  ('Mihai Georgescu', '0722334455', 'Tuns clasic', '2026-12-19 16:00:00', 'Finalizată', NULL, NOW()),
  ('Ioana Radu', '0766112233', 'Vopsit și coafat', '2026-12-22 12:00:00', 'Anulată', 'Reprogramare cerută telefonic', NOW());