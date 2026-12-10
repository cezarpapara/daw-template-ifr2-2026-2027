// problema rucsacului (varianta 0/1, fiecare obiect se ia o data sau deloc).
// rezolvare cu programare dinamica.
//
// tabel[i][c] = valoarea maxima pe care o putem obtine
//               folosind doar primele i obiecte si o capacitate c.

export function rucsac(obiecte, capacitate) {
  const n = obiecte.length;
  let comparatii = 0;

  // construim tabelul plin cu 0, cu n+1 randuri si capacitate+1 coloane
  const tabel = [];
  for (let i = 0; i <= n; i++) {
    const rand = [];
    for (let c = 0; c <= capacitate; c++) {
      rand.push(0);
    }
    tabel.push(rand);
  }

  for (let i = 1; i <= n; i++) {
    const greutate = obiecte[i - 1].greutate;
    const valoare = obiecte[i - 1].valoare;

    for (let c = 0; c <= capacitate; c++) {
      // varianta 1: nu luam obiectul i
      tabel[i][c] = tabel[i - 1][c];

      // varianta 2: luam obiectul i (doar daca incape)
      if (greutate <= c) {
        comparatii++;
        if (tabel[i - 1][c - greutate] + valoare > tabel[i][c]) {
          tabel[i][c] = tabel[i - 1][c - greutate] + valoare;
        }
      }
    }
  }

  // mergem inapoi prin tabel ca sa aflam ce obiecte am luat
  const alese = [];
  let c = capacitate;
  for (let i = n; i > 0; i--) {
    if (tabel[i][c] !== tabel[i - 1][c]) {
      alese.push(obiecte[i - 1]);
      c = c - obiecte[i - 1].greutate;
    }
  }
  alese.reverse();

  return { valoareMaxima: tabel[n][capacitate], alese: alese, comparatii: comparatii };
}
