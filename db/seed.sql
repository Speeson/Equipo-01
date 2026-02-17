USE repoprojects_db;

-- NOTA: Sustituir 'HASH_BCRYPT_123456' por un hash bcrypt real en el hackatón
INSERT INTO usuarios (nombre, email, hash_password, rol) VALUES
('Alumno Demo', 'alumno@demo.com', 'HASH_BCRYPT_123456', 'ALUMNO'),
('Docente Demo', 'docente@demo.com', 'HASH_BCRYPT_123456', 'DOCENTE'),
('Admin Demo',  'admin@demo.com',  'HASH_BCRYPT_123456', 'ADMIN');

-- Proyectos demo opcionales (cuando haya usuario_id real)
-- INSERT INTO proyectos (...) VALUES (...);
