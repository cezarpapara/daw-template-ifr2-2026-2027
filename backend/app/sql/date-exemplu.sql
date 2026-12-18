-- Date demonstrative pentru DAW si MateFise
-- Se ruleaza dupa migrari, pe o baza de date goala.

BEGIN;

-- 1. Categorii
INSERT INTO category (name)
VALUES ('Electronice'), ('Carti'), ('Sport');

-- 2. Produse
INSERT INTO product (name, description, price, category_id)
VALUES
('Laptop', 'Laptop 15 inch, 16 GB RAM', 3499.99,
 (SELECT id FROM category WHERE name = 'Electronice')),

('Invata PHP', 'Carte de programare', 79.90,
 (SELECT id FROM category WHERE name = 'Carti')),

('Minge de fotbal', 'Minge pentru antrenament', 120.00,
 (SELECT id FROM category WHERE name = 'Sport'));

-- 3. Recenzii
INSERT INTO review (author, rating, comment, created_at, product_id)
VALUES
('Ana Popescu', 5, 'Recomand!', CURRENT_TIMESTAMP,
 (SELECT id FROM product WHERE name = 'Laptop')),

('Mihai Ionescu', 4, 'Produs bun.', CURRENT_TIMESTAMP,
 (SELECT id FROM product WHERE name = 'Laptop'));

-- 4. Fise de matematica - MateFise
INSERT INTO worksheet (title, grade, chapter, description, pdf_url)
VALUES
('Divizibilitatea numerelor naturale', 5, 'Divizibilitate',
 'Exercitii de recapitulare.',
 'http://localhost:5173/pdfs/divizibilitate.pdf'),

('Proportii', 6, 'Rapoarte si proportii',
 'Exercitii de consolidare.', NULL),

('Triunghiul dreptunghic', 7, 'Geometrie',
 'Aplicatii ale teoremei lui Pitagora.', NULL),

('Calcul algebric', 8, 'Algebra',
 'Exercitii pentru Evaluarea Nationala.', NULL);

COMMIT;