<?php
 
namespace App\Algorithm\Coding;
 
/**
 * Codul Hamming (7,4): 4 biti de date + 3 biti de control; corecteaza orice eroare pe un singur bit.
 *
 * Pozitiile 1..7:  p1 p2 d1 p4 d2 d3 d4   (bitii de control stau pe puterile lui 2: 1, 2, 4)
 *   p1 controleaza pozitiile 1, 3, 5, 7  (cele care au bitul 1 setat in scrierea binara)
 *   p2 controleaza pozitiile 2, 3, 6, 7  (bitul 2)
 *   p4 controleaza pozitiile 4, 5, 6, 7  (bitul 4)
 * Fiecare grup trebuie sa aiba un numar PAR de biti 1 (XOR-ul lor = 0).
 */
final class HammingCode
{
    /** "1011" -> cuvantul de cod de 7 biti */
    public function encode(string $data): string
    {
        if (!preg_match('/^[01]{4}$/', $data)) {
            throw new \InvalidArgumentException('Datele trebuie sa fie exact 4 biti, de exemplu 1011.');
        }
        [$d1, $d2, $d3, $d4] = array_map('intval', str_split($data));
 
        $p1 = $d1 ^ $d2 ^ $d4;   // pozitiile 3, 5, 7
        $p2 = $d1 ^ $d3 ^ $d4;   // pozitiile 3, 6, 7
        $p4 = $d2 ^ $d3 ^ $d4;   // pozitiile 5, 6, 7
 
        return implode('', [$p1, $p2, $d1, $p4, $d2, $d3, $d4]);
    }
 
    /** Primeste 7 biti, gaseste si corecteaza (daca exista) bitul gresit. */
    public function decode(string $received): array
    {
        if (!preg_match('/^[01]{7}$/', $received)) {
            throw new \InvalidArgumentException('Cuvantul primit trebuie sa fie exact 7 biti.');
        }
        $b = array_merge([0], array_map('intval', str_split($received))); // b[1..7], ca in teorie
 
        $s1 = $b[1] ^ $b[3] ^ $b[5] ^ $b[7];
        $s2 = $b[2] ^ $b[3] ^ $b[6] ^ $b[7];
        $s4 = $b[4] ^ $b[5] ^ $b[6] ^ $b[7];
        $syndrome = 4 * $s4 + 2 * $s2 + $s1;  // 0 = fara eroare; altfel, pozitia bitului gresit
 
        if ($syndrome !== 0) {
            $b[$syndrome] ^= 1; // inversam bitul gresit
        }
        $corrected = implode('', \array_slice($b, 1));
        $data = $b[3].$b[5].$b[6].$b[7];
 
        return [
            'received' => $received,
            'syndrome' => $syndrome,
            'errorPosition' => $syndrome === 0 ? null : $syndrome,
            'corrected' => $corrected,
            'data' => $data,
            'dataDecimal' => bindec($data),
        ];
    }
}