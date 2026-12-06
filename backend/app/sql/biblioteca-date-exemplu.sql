
INSERT INTO book (title, author, publication_year, status)
SELECT
    date_carti.title,
    date_carti.author,
    date_carti.publication_year,
    date_carti.status
FROM (
    VALUES
        -- ANUL 1
        ('Teoria generală a dreptului', 'Nicolae Popa', 2020, 'Citită'),
        ('Drept roman', 'Emil Molcuț', 2011, 'Citită'),
        ('Drept constituțional și instituții politice. Volumul I', 'Ioan Muraru și Elena Simina Tănăsescu', 2022, 'În curs'),
        ('Drept civil. Partea generală', 'Gabriel Boroi și Carla Alexandra Anghelescu', 2022, 'În curs'),
        ('Istoria statului și dreptului românesc', 'Emil Cernea și Emil Molcuț', 2013, 'De citit'),
        ('Constituția României. Comentariu pe articole', 'Ioan Muraru și Elena Simina Tănăsescu', 2019, 'De citit'),
        ('Introducere în dreptul civil', 'Ovidiu Ungureanu', 2013, 'De citit'),
        ('Organizarea sistemului judiciar', 'Cristi Danileț', 2020, 'De citit'),

        -- ANUL 2
        ('Drept administrativ. Volumul I', 'Dana Apostol Tofan', 2020, 'De citit'),
        ('Drept penal român. Partea generală', 'Constantin Mitrache și Cristian Mitrache', 2022, 'De citit'),
        ('Drept civil. Persoanele', 'Ovidiu Ungureanu și Cornelia Munteanu', 2015, 'De citit'),
        ('Drept civil. Drepturile reale principale', 'Corneliu Bîrsan', 2017, 'De citit'),
        ('Drept internațional public', 'Raluca Miga-Beșteliu', 2014, 'De citit'),
        ('Dreptul Uniunii Europene', 'Augustin Fuerea', 2016, 'De citit'),
        ('Criminologie', 'Valerian Cioclei', 2019, 'De citit'),
        ('Drept financiar și fiscal', 'Dan Drosu Șaguna', 2017, 'De citit'),

        -- ANUL 3
        ('Drept civil. Teoria generală a obligațiilor', 'Liviu Pop, Ionuț-Florin Popa și Stelian Ioan Vidu', 2020, 'De citit'),
        ('Contracte civile speciale', 'Francisc Deak, Lucian Mihai și Romeo Popescu', 2017, 'De citit'),
        ('Drept penal român. Partea specială', 'Tudorel Toader', 2020, 'De citit'),
        ('Procedură penală. Partea generală', 'Mihail Udroiu', 2023, 'De citit'),
        ('Drept procesual civil. Volumul I', 'Gabriel Boroi și Mirela Stancu', 2020, 'De citit'),
        ('Drept comercial român', 'Stanciu D. Cărpenaru', 2019, 'De citit'),
        ('Dreptul muncii', 'Alexandru Țiclea', 2022, 'De citit'),
        ('Dreptul familiei', 'Marieta Avram', 2022, 'De citit'),

        -- ANUL 4
        ('Procedură penală. Partea specială', 'Mihail Udroiu', 2023, 'De citit'),
        ('Drept procesual civil. Volumul II', 'Gabriel Boroi și Mirela Stancu', 2020, 'De citit'),
        ('Drept internațional privat', 'Ioan Macovei', 2017, 'De citit'),
        ('Tratat de criminalistică', 'Emilian Stancu', 2015, 'De citit'),
        ('Dreptul proprietății intelectuale', 'Viorel Roș', 2016, 'De citit'),
        ('Drept execuțional penal', 'Ioan Chiș', 2015, 'De citit'),
        ('Convenția europeană a drepturilor omului', 'Corneliu Bîrsan', 2010, 'De citit'),
        ('Dreptul mediului', 'Mircea Duțu', 2010, 'De citit')
) AS date_carti(title, author, publication_year, status)
WHERE NOT EXISTS (
    SELECT 1
    FROM book
    WHERE book.title = date_carti.title
      AND book.author = date_carti.author
);
