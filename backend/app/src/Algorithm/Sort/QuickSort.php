<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Quick Sort (Sortarea rapidă) - metoda Divide et Impera.
 *
 * Ideea de bază (partiționarea Lomuto):
 * 1. Alegem un element numit PIVOT (aici, ultimul element din subvector).
 * 2. Rearanjăm subvectorul astfel încât toate valorile mai mici sau egale cu pivotul
 *    să ajungă în stânga lui, iar cele mai mari în dreapta lui.
 * 3. După acest pas, pivotul este exact pe poziția lui finală!
 * 4. Repetăm recursiv același proces pentru bucata din stânga și bucata din dreapta pivotului.
 */
final class QuickSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'quick',
            name: 'Quick Sort (sortare rapidă)',
            category: 'comparatie',
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n²)',  // apare dacă pivotul e mereu minimul/maximul (ex: vector deja sortat)
            memory: 'O(log n)',
            stable: false,
            inPlace: true,
            description: 'Alege un pivot, mută elementele mai mici în stânga și cele mai mari în dreapta, apoi sortează recursiv cele două părți.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul inițial');

        if ($n > 1) {
            $this->quickSort($a, 0, $n - 1, $counter);
        }

        $counter->step($a, ['sorted' => $n > 0 ? range(0, $n - 1) : []], 'Vectorul este complet sortat');

        return $a;
    }

    /**
     * Sortează recursiv subvectorul cuprins între indicii $lo și $hi.
     */
    private function quickSort(array &$a, int $lo, int $hi, OperationCounter $counter): void
    {
        // Cazul de bază: un subvector cu 0 sau 1 elemente este deja sortat
        if ($lo >= $hi) {
            return;
        }

        // Împărțim subvectorul în jurul pivotului și aflăm poziția finală $p a pivotului
        $p = $this->partition($a, $lo, $hi, $counter);

        // Sortăm recursiv partea din stânga pivotului și partea din dreapta pivotului
        $this->quickSort($a, $lo, $p - 1, $counter);
        $this->quickSort($a, $p + 1, $hi, $counter);
    }

    /**
     * Partiționarea Lomuto: pune pivotul (ultimul element) la locul lui final.
     */
    private function partition(array &$a, int $lo, int $hi, OperationCounter $counter): int
    {
        $pivot = $a[$hi];
        // $i marchează granița zonei cu elemente <= pivot
        $i = $lo;

        for ($j = $lo; $j < $hi; ++$j) {
            if ($counter->compare($a[$j], $pivot) <= 0) {
                if ($i !== $j) {
                    $counter->swap($a, $i, $j);
                }
                ++$i;
            }
        }

        // Aducem pivotul (care stătea la $hi) exact pe granița $i dintre cele două zone
        if ($i !== $hi) {
            $counter->swap($a, $i, $hi);
        }

        $counter->step(
            $a,
            [
                'pivot' => [$i],
                'range' => range($lo, $hi),
            ],
            "Pivotul $pivot a ajuns pe poziția finală $i (stânga <= $pivot, dreapta > $pivot)"
        );

        return $i;
    }
}