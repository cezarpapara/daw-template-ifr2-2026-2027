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
## Proiect individual – MateFișe

Autor: Săvescu Bianca Marina
Disciplina: Dezvoltarea aplicațiilor web

### Descriere

MateFișe este o bibliotecă digitală de fișe de
matematică pentru clasele V–VIII.

### Tehnologii utilizate

- React – frontend
- Symfony și PHP – backend
- PostgreSQL – bază de date
- Doctrine ORM
- Docker
- Git și GitHub

### Funcționalități

- Afișarea fișelor din baza de date
- Adăugarea fișelor
- Modificarea fișelor
- Ștergerea cu confirmare
- Filtrarea după clasă
- Accesarea documentelor PDF
- Validarea datelor și mesaje de confirmare

### Accesarea aplicației

- Laboratoare DAW: http://localhost:5173
- MateFișe: http://localhost:5173/matefise

### Dezvoltări ulterioare

- Încărcarea directă a documentelor PDF
- Autentificarea utilizatorilor
Pașii pentru prima pornire a containerelor, modul de lucru cu Git și structura proiectului sunt descriși în documentul **Metodologie de lucru și template de proiect** și în îndrumarele de laborator, disponibile pe grupul Microsoft Teams al disciplinei.
