// face din "5, 3, 8, 1" un vector de numere
// ce nu e numar se sare
export function citesteNumere(text) {
  const bucati = text.split(',');
  const numere = [];
  for (let i = 0; i < bucati.length; i++) {
    const x = parseInt(bucati[i]);
    if (!isNaN(x)) {
      numere.push(x);
    }
  }
  return numere;
}

// vector cu n numere la intamplare intre 0 si 99
export function vectorAleator(n) {
  const v = [];
  for (let i = 0; i < n; i++) {
    v.push(Math.floor(Math.random() * 100));
  }
  return v;
}
