<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Quick Sort (sortarea rapida), cu partitionarea Lomuto si pivotul = ultimul element.
 *
 * 1. Alegem un pivot.
 * 2. Partitionam: elementele <= pivot ajung in stanga lui, cele > pivot in dreapta.
 *
Dupa partitionare, pivotul este pe pozitia lui finala.
 * 3. Sortam recursiv partea stanga si partea dreapta.
 */
final class QuickSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'quick',
            name: 'Quick Sort (sortare rapida)',
            category: 'comparatie',
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n²)',
            memory: 'O(log n) in medie (stiva recursivitatii)',
            stable: false,
            inPlace: true,
            description: 'Partitioneaza vectorul in jurul unui pivot, apoi sorteaza recursiv cele doua
parti.',
        );
    }
    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);
        $counter->step($a, [], 'Vectorul initial');
        $this->quickSort($a, 0, $n - 1, $counter);
        $counter->step($a, ['sorted' => $n > 0 ? range(0, $n - 1) : []], 'Vectorul este sortat');
        return $a;
    }
    private function quickSort(array &$a, int $lo, int $hi, OperationCounter $counter): void
    {
        if ($lo >= $hi) {
            return; // 0 sau 1 element: deja sortat
        }
        $p = $this->partition($a, $lo, $hi, $counter);
        $this->quickSort($a, $lo, $p - 1, $counter); // stanga pivotului
        $this->quickSort($a, $p + 1, $hi, $counter); // dreapta pivotului
    }
    /** Partitionarea Lomuto: intoarce pozitia finala a pivotului. */
    private function partition(array &$a, int $lo, int $hi, OperationCounter $counter): int
    {
        $pivot = $a[$hi];
        $i = $lo; // a[lo..i-1] contine elementele <= pivot gasite pana acum
        for ($j = $lo; $j < $hi; ++$j) {
            if ($counter->compare($a[$j], $pivot) <= 0) {
                if ($i !== $j) {
                    $counter->swap($a, $i, $j);
                }
                ++$i;
            }
        }
        $counter->swap($a, $i, $hi); // pivotul ajunge intre cele doua zone
        $counter->step(
            $a,
            ['pivot' => [$i], 'range' => range($lo, $hi)],
            "Pivotul $pivot a ajuns pe pozitia $i: in stanga lui sunt valori <= $pivot, in dreapta
valori > $pivot"
        );
        return $i;
    }
}
