<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Selection Sort (Sortarea prin selecție).
 *
 * Ideea de bază:
 * Împărțim vectorul în două părți: partea stângă (deja sortată) și partea dreaptă (nesortată).
 * La fiecare pas i, căutăm cel mai mic element din partea nesortată a[i .. n-1]
 * și îl aducem pe poziția i printr-o singură interschimbare.
 */

final class SelectionSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'selection',
            name: 'Selection Sort (sortarea prin selecție)',
            category: 'comparatie',
            best: 'O(n²)',
            average: 'O(n²)',
            worst: 'O(n²)',
            memory: 'O(1)',
            stable: false, // nu este stabilă: interschimbarea la distanță poate schimba ordinea elementelor egale
            inPlace: true, // lucrează direct pe vector, fără memorie auxiliară
            description: 'Caută cel mai mic element din partea nesortată și îl aduce pe pozitia curenta.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
            // Creeam o copie cu indici de la 0 la n-1
        $a = array_values($values);
        $n = \count($a);

        // Salvam starea initiala pentru animatia din interfata React
        $counter->step($a, [], 'Vectorul initial');

        // Parcurgem fiecare pozitie i de la 0 la n-2 (ultimul element va fi deja la locul lui)
        for ($i = 0; $i < $n - 1; ++$i) {
            $minIndex = $i; // presupunem ca cel mai mic element este la pozitia i
            for ($j = $i + 1; $j < $n; ++$j) {
                // folosim counter->compare pentru a numara comparatiile
                if ($counter->compare($a[$j], $a[$minIndex]) < 0) {
                    $minIndex = $j; // am gasit un element mai mic
                }
            }
            // Daca am gasit un element mai mic, il interschimbam cu a[i]
            if ($minIndex !== $i) {
                $counter->swap($a, $i, $minIndex);
            }

            // Salvam starea dupa fiecare pas pentru animatie
            $counter->step($a, [
                'swap' => $minIndex !== $i ? [$i, $minIndex] : [],
                'sorted' => range(0, $i), // primele i+1 element
            ],
            "Minimul din subvectorul ramas ({a[$i]}) a fost plasat pe pozitia $i"
            );
        }

            // Marcam tot vectorul ca fiind sortat

            $counter->step($a,['sorted' => $n > 0 ? range(0, $n - 1) : []], 'Vectorul este sortat');

            return $a;
            
    }

}
