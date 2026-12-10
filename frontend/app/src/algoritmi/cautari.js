// algoritmi de cautare
// fiecare functie intoarce { pozitie, comparatii }, pozitie = -1 daca nu am gasit

// cautare secventiala
// luam elementele pe rand de la inceput
export function cautareSecventiala(vector, x) {
  let comparatii = 0;
  for (let i = 0; i < vector.length; i++) {
    comparatii++;
    if (vector[i] === x) {
      return { pozitie: i, comparatii: comparatii };
    }
  }
  return { pozitie: -1, comparatii: comparatii };
}

// cautare binara
// vectorul trebuie sa fie sortat, ne uitam la mijloc si pastram jumatatea buna
export function cautareBinara(vector, x) {
  let st = 0;
  let dr = vector.length - 1;
  let comparatii = 0;

  while (st <= dr) {
    const mij = Math.floor((st + dr) / 2);
    comparatii++;
    if (vector[mij] === x) {
      return { pozitie: mij, comparatii: comparatii };
    }
    comparatii++;
    if (vector[mij] < x) {
      st = mij + 1;
    } else {
      dr = mij - 1;
    }
  }
  return { pozitie: -1, comparatii: comparatii };
}

// prima aparitie
// ca la binara, dar cand gasim nu ne oprim, cautam si mai in stanga
export function primaAparitie(vector, x) {
  let st = 0;
  let dr = vector.length - 1;
  let gasit = -1;
  let comparatii = 0;

  while (st <= dr) {
    const mij = Math.floor((st + dr) / 2);
    comparatii++;
    if (vector[mij] === x) {
      gasit = mij;
      dr = mij - 1; // mergem in stanga
    } else {
      comparatii++;
      if (vector[mij] < x) {
        st = mij + 1;
      } else {
        dr = mij - 1;
      }
    }
  }
  return { pozitie: gasit, comparatii: comparatii };
}
