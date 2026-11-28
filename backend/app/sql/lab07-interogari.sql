-- Laboratorul 07: interogari pentru DBeaver (SQL Editor -> New SQL script)
-- Se ruleaza dupa ce migrarea cu tabela review a fost aplicata.

-- 1. Produsele existente (notati un id)
SELECT id, name FROM product;

-- 2. Recenzii de test (se folosesc numele produselor, nu id-uri scrise de mana)
INSERT INTO review (author, rating, comment, created_at, product_id) VALUES
  ('Ana Popescu',   5, 'Foarte mulțumită, recomand.', NOW(), (SELECT id FROM product WHERE name = 'Laptop')),
  ('Mihai Ionescu', 3, NULL,                          NOW(), (SELECT id FROM product WHERE name = 'Laptop')),
  -- Exercitiul 1: inca patru recenzii, pentru cel putin doua produse, note diferite
  ('Elena Marin',   4, 'Sunet bun, baterie buna.',    NOW(), (SELECT id FROM product WHERE name = 'Casti wireless')),
  ('Radu Stan',     2, 'Se conecteaza greu.',         NOW(), (SELECT id FROM product WHERE name = 'Casti wireless')),
  ('Ioana Pop',     5, 'Explicatii foarte clare.',    NOW(), (SELECT id FROM product WHERE name = 'Invata PHP')),
  ('Vlad Neagu',    4, NULL,                          NOW(), (SELECT id FROM product WHERE name = 'Laptop'));

-- 3. JOIN: lângă fiecare recenzie apare numele produsului
SELECT r.id, r.author, r.rating, r.comment, p.name AS produs
FROM review r
JOIN product p ON p.id = r.product_id
ORDER BY r.id;

-- 4. Exercitiul 2: numarul de recenzii si nota medie pentru fiecare produs.
--    LEFT JOIN (nu JOIN) pastreaza si produsele FARA recenzii (count = 0, media NULL);
--    cu JOIN simplu, aceste produse ar disparea din rezultat.
SELECT p.id, p.name,
       COUNT(r.id)            AS nr_recenzii,
       ROUND(AVG(r.rating), 2) AS nota_medie
FROM product p
LEFT JOIN review r ON r.product_id = p.id
GROUP BY p.id, p.name
ORDER BY p.name;

-- 5. Exercitiul 3 (optional): produs inexistent -> PostgreSQL refuza inserarea.
--    Mesajul vine de la constrangerea FOREIGN KEY (violates foreign key constraint).
-- INSERT INTO review (author, rating, comment, created_at, product_id)
-- VALUES ('Test', 3, NULL, NOW(), 9999);
