<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Insertion Sort (Sortarea prin inserție).
 *
 * Ideea de bază (ca la aranjarea cărților de joc în mână):
 * Considerăm primul element ca fiind deja sortat. Apoi luăm pe rând fiecare element
 * din dreapta ($key) și îl inserăm la locul potrivit în partea stângă (deja sortată),
 * mutând spre dreapta elementele strict mai mari decât el.
 */


final class InsertionSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'insertion',
            name: 'Insertion Sort (sortarea prin inserție)',
            category: 'comparatie',
            best: 'O(n)',  //pe un vector deja sortat face n-1 comparatii
            average: 'O(n²)',
            worst: 'O(n²)', //pe un vector sortat decrescator
            memory: 'O(1)',
            stable: true, // este stabilă: elementele egale își păstrează ordinea relativă
            inPlace: true, // lucrează direct pe vector, fără memorie auxiliară
            description: 'Parcurge vectorul și inserează fiecare element la locul potrivit în partea sortată.',
        );
    }

    public function sort (array $values, OperationCounter $counter) : array
    {
        $a= array_values($values);
        $n = \count($a);
        $counter->step($a, [], 'Vectorul initial');

        // Pornim de la al doilea element (indice 1) , deoarece a[0] singur este deja sortat
        for ($i = 1; $i < $n; ++$i) {
            // Retinem elementul curent pe care vrem sa il inseram in partea stanga
            $key = $a[$i];
            $counter->assign();

            $j = $i - 1;

            // Cât timp nu am ajuns la începutul vectorului și elementul din stânga este mai mare decât $key,
            // îl deplasăm cu o poziție spre dreapta pentru a face loc

            while($j >= 0 && $counter->compare($a[$j], $key) > 0) {
                $a[$j + 1] = $a[$j];
                $counter->assign();
                $j--;
            }
            // Am gasit pozitia corecta ($j +1) si asezam elementul acolo
            $a[$j + 1] = $key;
            $counter->assign();

            // Inregistram pasul pentru animatie : prefixul 0 ...1 este acum ordonat
            $counter->step(
                $a,[
                    'write' => [$j + 1],
                    'range' => range(0, $i),
                ], "Am inserat elementul $key la pozitia ".($j + 1)
            );
    }
    $counter->step($a, ['sorted' => $n > 0 ? range(0, $n - 1) : []], 'Vectorul este sortat');
    return $a;
    }
}