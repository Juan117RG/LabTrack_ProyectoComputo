-- Datos de demostración. Repetir el archivo conserva los equipos y préstamos existentes.
INSERT INTO equipment (name, description, status)
SELECT demo.name, demo.description, 'available'
FROM (
  VALUES
    ('Microscopio', 'Microscopio óptico con objetivos de 4x, 10x y 40x. Incluye funda y cable.'),
    ('Multímetro', 'Multímetro digital para medir voltaje, corriente y resistencia. Incluye puntas.'),
    ('Osciloscopio', 'Osciloscopio de dos canales para prácticas de electrónica. Incluye dos sondas.'),
    ('Proyector', 'Proyector para exposiciones. Incluye control remoto, cable HDMI y alimentación.'),
    ('Laptop', 'Computadora portátil para prácticas. Incluye cargador y funda de transporte.'),
    ('Arduino Uno', 'Kit Arduino Uno con cable USB, protoboard, resistencias y cables de conexión.'),
    ('Fuente de poder', 'Fuente de alimentación regulable para laboratorio. Incluye cables de conexión.'),
    ('Generador de señales', 'Generador de funciones para prácticas. Incluye cable BNC y alimentación.'),
    ('Balanza digital', 'Balanza digital para prácticas de laboratorio. Incluye adaptador y bandeja.'),
    ('Cámara digital', 'Cámara para documentar experimentos. Incluye batería, cargador y tarjeta SD.')
) AS demo(name, description)
WHERE NOT EXISTS (
  SELECT 1
  FROM equipment AS existing
  WHERE lower(existing.name) = lower(demo.name)
);
