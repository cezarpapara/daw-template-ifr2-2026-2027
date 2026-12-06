<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Quick Sort (sortarea rapida), cu partitionarea Lomuto
 * si pivotul egal cu ultimul element.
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
            description: 'Partitioneaza vectorul in jurul unui pivot, apoi sorteaza recursiv cele doua parti.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul initial');

        $this->quickSort($a, 0, $n - 1, $counter);

        $counter->step(
            $a,
            ['sorted' => $n > 0 ? range(0, $n - 1) : []],
            'Vectorul este sortat'
        );

        return $a;
    }

    private function quickSort(
        array &$a,
        int $lo,
        int $hi,
        OperationCounter $counter
    ): void {
        if ($lo >= $hi) {
            return;
        }

        $p = $this->partition($a, $lo, $hi, $counter);

        $this->quickSort($a, $lo, $p - 1, $counter);
        $this->quickSort($a, $p + 1, $hi, $counter);
    }

    private function partition(
        array &$a,
        int $lo,
        int $hi,
        OperationCounter $counter
    ): int {
        $pivot = $a[$hi];
        $i = $lo;

        for ($j = $lo; $j < $hi; ++$j) {
            if ($counter->compare($a[$j], $pivot) <= 0) {
                if ($i !== $j) {
                    $counter->swap($a, $i, $j);
                }

                ++$i;
            }
        }

        $counter->swap($a, $i, $hi);

        $counter->step(
            $a,
            [
                'pivot' => [$i],
                'range' => range($lo, $hi),
            ],
            "Pivotul $pivot a ajuns pe pozitia $i: in stanga lui sunt valori <= $pivot, in dreapta valori > $pivot"
        );

        return $i;
    }
}
