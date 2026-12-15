# Sistem de gestionare programări — Proiect DAW 2026–2027

Aplicație web full-stack pentru gestionarea produselor, recenziilor și a programărilor clienților. Modulul propriu de programări permite adăugarea, listarea, filtrarea după status, căutarea, editarea și ștergerea programărilor, cu validare server-side în Symfony și mesaje de eroare/confirmare în React.

## Tehnologii
Symfony 8 (PHP 8.5), PostgreSQL 18, Doctrine ORM, Symfony Validator, React 19 + Vite, Docker Compose.

## Rulare
1. `git clone https://github.com/cezarpapara/daw-template-ifr2-2026-2027.git`
2. `git checkout bujor.richard`
3. `docker compose -f backend/compose.yaml up -d --build`
4. `docker compose -f frontend/compose.yaml up -d --build`
5. `docker exec -it daw-php composer install`
6. `docker exec -it daw-php php bin/console doctrine:migrations:migrate`
7. Date de exemplu: `backend/app/sql/date-exemplu.sql` (rulat în DBeaver)
8. Interfață: http://localhost:5173 | Documentație API (Swagger): http://localhost:8080/api/doc

## Captură de ecran
![Pagina de programări](docs/capturi/programari.png)

## Audit Lighthouse (Desktop, `/programari`)
- **Înainte:** Performance: 59 | Accessibility: 100 | Best Practices: 100 | SEO: 82
- **După:** Performance: 60 | Accessibility: 100 | Best Practices: 100 | SEO: 91
- **Îmbunătățiri aplicate:** adăugat `lang="ro"` și `<meta name="description">` în `index.html`, adăugat `<title>` dedicat în paginile React, etichete `<label>` și `aria-invalid` pe toate câmpurile de formular.

## Autor
Bujor Richard — Informatică IFR, anul II (proiect individual).