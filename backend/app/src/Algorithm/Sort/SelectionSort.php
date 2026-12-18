<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Insertion Sort (sortarea prin insertie).
 * Ca la cartile de joc: luam pe rand cate un element si il inseram la locul lui
 * in partea din stanga, care este deja sortata.
 */
final class SelectionSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'selection',
            name: 'Selection Sort (sortare prin selectie)',
            category: 'comparatie',
            best: 'O(n²)',
            average: 'O(n²)',
            worst: 'O(n²)',
            memory: 'O(1)',
            stable: true,
            inPlace: true,
            description: 'pasul i se determină minimul secvenței a[i..n−1] și se aduce pe poziția i printr-o interschimbare',
        );
    }
    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);
        $counter->step($a, [], 'Vectorul initial');
        for ($i = 0; $i < $n - 1; ++$i) {
            $min = $i; // pozitia minimului gasit pana acum
            for ($j = $i + 1; $j < $n; ++$j) {
                if ($counter->compare($a[$j], $a[$min]) < 0) {
                    $min = $j;
                }
            }
            if ($min !== $i) {
                $counter->swap($a, $i, $min);
            }
            $counter->step(
                $a,
                ['swap' => [$i, $min], 'sorted' => range(0, $i)],
                "Minimul din a[$i.." . ($n - 1) . "] este {$a[$i]}; l-am adus pe pozitia $i"
            );
        }
        return $a;
    }
}
