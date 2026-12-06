# Template de proiect – Dezvoltarea Aplicațiilor Web (IFR)

Proiect de pornire pentru laboratorul disciplinei **Dezvoltarea Aplicațiilor Web**, Informatică, frecvență redusă (IFR), anul II, Facultatea de Științe, Universitatea „Vasile Alecsandri” din Bacău, anul universitar 2026–2027.

Cadru didactic (curs, laborator, examen): Asist. univ. drd. asoc. Cezar-Marian Papară

Proiectul este format din două aplicații separate, care comunică prin API:

- **backend** – PHP Symfony, cu bază de date PostgreSQL;
- **frontend** – React.

Totul rulează în containere Docker; nu este nevoie să instalați PHP, Node.js sau PostgreSQL pe calculator.

## Pornire rapidă

```bash
git clone https://github.com/cezarpapara/daw-template-ifr2-2026-2027.git
cd daw-template-ifr2-2026-2027
git checkout -b nume.prenume
git push -u origin nume.prenume
```

Pașii pentru prima pornire a containerelor, modul de lucru cu Git și structura proiectului sunt descriși în documentul **Metodologie de lucru și template de proiect** și în îndrumarele de laborator, disponibile pe grupul Microsoft Teams al disciplinei.

## Proiect Individual: Ofertă Cursuri

Aplicație web full-stack pentru gestionarea unei oferte de cursuri, dezvoltată cu **PHP Symfony** (backend REST API), **PostgreSQL** (bază de date relațională) și **React** (interfață utilizator), rulată în containere **Docker**.

### Structura bazei de date
Datele sunt normalizate în două tabele relaționale (relație `Many-to-One`):
* `modalitate_sustinere` (`id`, `nume`) – conține opțiunile *fizic*, *on-line* și *hibrid*.
* `curs` (`id`, `denumire`, `durata`, `pret`, `modalitate_sustinere_id`) – stochează detaliile fiecărui curs și referința către modalitatea de susținere.

### Funcționalități și rute API
* `GET /api/modalitati` – returnează lista modalităților de susținere.
* `GET /api/cursuri` – returnează lista tuturor cursurilor (cu `INNER JOIN` pe modalitate).
* `POST /api/cursuri` – adaugă un curs nou după validarea datelor.
* `PUT /api/cursuri/{id}` – actualizează un curs existent.
* `DELETE /api/cursuri/{id}` – șterge un curs din baza de date.

### Interfața React (`/cursuri`)
Pagina **Ofertă Cursuri** permite afișarea cursurilor într-un tabel responsive, filtrarea în timp real după denumire sau modalitate, adăugarea, modificarea și ștergerea cursurilor, cu afișarea stărilor de încărcare, confirmare și eroare.