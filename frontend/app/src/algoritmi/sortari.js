// algoritmi de sortare
// fiecare functie primeste un vector si intoarce { rezultat, comparatii, interschimbari }
// la merge, counting, insertion si shell numaram la interschimbari mutarile

let comparatii = 0;
let interschimbari = 0;

// interschimba doua elemente din vector
function schimba(v, i, j) {
  const aux = v[i];
  v[i] = v[j];
  v[j] = aux;
  interschimbari++;
}

// selection sort
// cautam minimul si il punem pe pozitia i
export function selectionSort(vector) {
  const v = [...vector]; // copie, ca sa nu stricam vectorul primit
  comparatii = 0;
  interschimbari = 0;

  for (let i = 0; i < v.length - 1; i++) {
    let pozMinim = i;
    for (let j = i + 1; j < v.length; j++) {
      comparatii++;
      if (v[j] < v[pozMinim]) {
        pozMinim = j;
      }
    }
    if (pozMinim !== i) {
      schimba(v, i, pozMinim);
    }
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// insertion sort
// luam fiecare element si il bagam la locul lui in partea sortata
export function insertionSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;

  for (let i = 1; i < v.length; i++) {
    const x = v[i];
    let j = i - 1;
    while (j >= 0) {
      comparatii++;
      if (v[j] > x) {
        v[j + 1] = v[j]; // mutam la dreapta
        interschimbari++;
        j--;
      } else {
        break;
      }
    }
    v[j + 1] = x;
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// merge sort
// impartim in doua, sortam fiecare jumatate si apoi le interclasam
function interclasare(stanga, dreapta) {
  const rez = [];
  let i = 0;
  let j = 0;

  while (i < stanga.length && j < dreapta.length) {
    comparatii++;
    if (stanga[i] <= dreapta[j]) {
      rez.push(stanga[i]);
      i++;
    } else {
      rez.push(dreapta[j]);
      j++;
    }
    interschimbari++;
  }
  // ce a ramas se pune la final
  while (i < stanga.length) {
    rez.push(stanga[i]);
    i++;
    interschimbari++;
  }
  while (j < dreapta.length) {
    rez.push(dreapta[j]);
    j++;
    interschimbari++;
  }
  return rez;
}

function mergeSortRecursiv(v) {
  if (v.length <= 1) {
    return v;
  }
  const mijloc = Math.floor(v.length / 2);
  const stanga = mergeSortRecursiv(v.slice(0, mijloc));
  const dreapta = mergeSortRecursiv(v.slice(mijloc));
  return interclasare(stanga, dreapta);
}

export function mergeSort(vector) {
  comparatii = 0;
  interschimbari = 0;
  const rezultat = mergeSortRecursiv([...vector]);
  return { rezultat: rezultat, comparatii: comparatii, interschimbari: interschimbari };
}

// quick sort
// pivotul e ultimul element, mai micii merg in stanga lui, mai marii in dreapta
function partitie(v, st, dr) {
  const pivot = v[dr];
  let i = st - 1;
  for (let j = st; j < dr; j++) {
    comparatii++;
    if (v[j] < pivot) {
      i++;
      schimba(v, i, j);
    }
  }
  schimba(v, i + 1, dr);
  return i + 1;
}

function quickSortRecursiv(v, st, dr) {
  if (st < dr) {
    const p = partitie(v, st, dr);
    quickSortRecursiv(v, st, p - 1);
    quickSortRecursiv(v, p + 1, dr);
  }
}

export function quickSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;
  quickSortRecursiv(v, 0, v.length - 1);
  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// heap sort
// facem un max-heap (maximul sus), apoi mutam maximul la final si refacem heap-ul
function coboara(v, n, i) {
  let maxim = i;
  const stanga = 2 * i + 1;
  const dreapta = 2 * i + 2;

  if (stanga < n) {
    comparatii++;
    if (v[stanga] > v[maxim]) {
      maxim = stanga;
    }
  }
  if (dreapta < n) {
    comparatii++;
    if (v[dreapta] > v[maxim]) {
      maxim = dreapta;
    }
  }
  if (maxim !== i) {
    schimba(v, i, maxim);
    coboara(v, n, maxim);
  }
}

export function heapSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;
  const n = v.length;

  // facem heap-ul
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    coboara(v, n, i);
  }
  // scoatem maximul pe rand
  for (let i = n - 1; i > 0; i--) {
    schimba(v, 0, i);
    coboara(v, i, 0);
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// counting sort
// numaram de cate ori apare fiecare numar si rescriem vectorul in ordine
// merge doar cu numere intregi
export function countingSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;
  if (v.length === 0) {
    return { rezultat: v, comparatii: 0, interschimbari: 0 };
  }

  // minimul si maximul
  let min = v[0];
  let max = v[0];
  for (let i = 1; i < v.length; i++) {
    comparatii++;
    if (v[i] < min) {
      min = v[i];
    }
    comparatii++;
    if (v[i] > max) {
      max = v[i];
    }
  }

  // frecventa[k] = de cate ori apare k + min
  const frecventa = [];
  for (let k = 0; k <= max - min; k++) {
    frecventa.push(0);
  }
  for (let i = 0; i < v.length; i++) {
    frecventa[v[i] - min]++;
  }

  // rescriem vectorul
  let poz = 0;
  for (let k = 0; k < frecventa.length; k++) {
    while (frecventa[k] > 0) {
      v[poz] = k + min;
      poz++;
      frecventa[k]--;
      interschimbari++;
    }
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// shell sort
// ca insertion sort dar cu pas, pasul se injumatateste pana la 1
export function shellSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;
  const n = v.length;

  for (let pas = Math.floor(n / 2); pas > 0; pas = Math.floor(pas / 2)) {
    for (let i = pas; i < n; i++) {
      const x = v[i];
      let j = i;
      while (j >= pas) {
        comparatii++;
        if (v[j - pas] > x) {
          v[j] = v[j - pas];
          interschimbari++;
          j = j - pas;
        } else {
          break;
        }
      }
      v[j] = x;
    }
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// cocktail sort
// bubble sort in ambele sensuri, la dus maximul merge la dreapta, la intors minimul la stanga
export function cocktailSort(vector) {
  const v = [...vector];
  comparatii = 0;
  interschimbari = 0;
  let inceput = 0;
  let sfarsit = v.length - 1;
  let schimbat = true;

  while (schimbat) {
    schimbat = false;
    // la dus
    for (let i = inceput; i < sfarsit; i++) {
      comparatii++;
      if (v[i] > v[i + 1]) {
        schimba(v, i, i + 1);
        schimbat = true;
      }
    }
    if (!schimbat) {
      break;
    }
    sfarsit--;

    schimbat = false;
    // la intors
    for (let i = sfarsit - 1; i >= inceput; i--) {
      comparatii++;
      if (v[i] > v[i + 1]) {
        schimba(v, i, i + 1);
        schimbat = true;
      }
    }
    inceput++;
  }

  return { rezultat: v, comparatii: comparatii, interschimbari: interschimbari };
}

// numele sortarilor pentru select si pentru tabel
export const numeSortari = [
  { id: 'selection', nume: 'Selection Sort' },
  { id: 'insertion', nume: 'Insertion Sort' },
  { id: 'merge', nume: 'Merge Sort' },
  { id: 'quick', nume: 'Quick Sort' },
  { id: 'heap', nume: 'Heap Sort' },
  { id: 'counting', nume: 'Counting Sort' },
  { id: 'shell', nume: 'Shell Sort' },
  { id: 'cocktail', nume: 'Cocktail Sort' },
];

// alege sortarea dupa id
export function sorteaza(id, vector) {
  if (id === 'selection') {
    return selectionSort(vector);
  } else if (id === 'insertion') {
    return insertionSort(vector);
  } else if (id === 'merge') {
    return mergeSort(vector);
  } else if (id === 'quick') {
    return quickSort(vector);
  } else if (id === 'heap') {
    return heapSort(vector);
  } else if (id === 'counting') {
    return countingSort(vector);
  } else if (id === 'shell') {
    return shellSort(vector);
  } else {
    return cocktailSort(vector);
  }
}
