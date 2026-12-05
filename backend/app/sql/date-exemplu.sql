
INSERT INTO category (name)
VALUES
    ('Electronice'),
    ('Carti'),
    ('Sport');

INSERT INTO product (name, description, price, category_id)
VALUES
    (
        'Casti wireless',
        'Casti Bluetooth cu anularea zgomotului',
        299.50,
        (
            SELECT id
            FROM category
            WHERE name = 'Electronice'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Dezvoltarea aplicatiilor',
        'Carte pentru studiul dezvoltarii aplicatiilor web',
        120.00,
        (
            SELECT id
            FROM category
            WHERE name = 'Carti'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Invata PHP',
        'Carte introductiva pentru programarea in PHP',
        79.90,
        (
            SELECT id
            FROM category
            WHERE name = 'Carti'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Laptop',
        'Laptop pentru programare si activitati universitare',
        3499.99,
        (
            SELECT id
            FROM category
            WHERE name = 'Electronice'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Minge de fotbal',
        'Minge pentru antrenament',
        120.00,
        (
            SELECT id
            FROM category
            WHERE name = 'Sport'
            ORDER BY id DESC
            LIMIT 1
        )
    );

INSERT INTO review (author, rating, comment, created_at, product_id)
VALUES
    (
        'Ana',
        5,
        'Produs foarte bun.',
        CURRENT_TIMESTAMP,
        (
            SELECT id
            FROM product
            WHERE name = 'Casti wireless'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Mihai',
        4,
        'Raport bun intre calitate si pret.',
        CURRENT_TIMESTAMP,
        (
            SELECT id
            FROM product
            WHERE name = 'Casti wireless'
            ORDER BY id DESC
            LIMIT 1
        )
    ),
    (
        'Ioana',
        5,
        'Cartea este usor de urmarit.',
        CURRENT_TIMESTAMP,
        (
            SELECT id
            FROM product
            WHERE name = 'Dezvoltarea aplicatiilor'
            ORDER BY id DESC
            LIMIT 1
        )
    );
