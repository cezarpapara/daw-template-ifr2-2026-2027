<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Heap Sort (sortarea cu ansamble).
 * Construieste un max-heap, apoi muta repetat maximul la final.
 */
final class HeapSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'heap',
            name: 'Heap Sort (sortare cu ansamble)',
            category: 'comparatie',
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n log n)',
            memory: 'O(1)',
            stable: false,
            inPlace: true,
            description: 'Construieste un max-heap si extrage repetat elementul maxim.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul initial');

        for ($i = intdiv($n, 2) - 1; $i >= 0; --$i) {
            $this->siftDown($a, $i, $n, $counter);
        }

        $counter->step(
            $a,
            ['range' => $n > 0 ? range(0, $n - 1) : []],
            'Max-heap construit: maximul este in a[0]'
        );

        for ($end = $n - 1; $end > 0; --$end) {
            $counter->swap($a, 0, $end);

            $this->siftDown($a, 0, $end, $counter);

            $counter->step(
                $a,
                [
                    'swap' => [0, $end],
                    'sorted' => range($end, $n - 1),
                ],
                "Maximul a ajuns pe pozitia $end; heap-ul are acum $end elemente"
            );
        }

        $counter->step(
            $a,
            ['sorted' => $n > 0 ? range(0, $n - 1) : []],
            'Vectorul este sortat'
        );

        return $a;
    }

    private function siftDown(
        array &$a,
        int $i,
        int $size,
        OperationCounter $counter
    ): void {
        while (true) {
            $largest = $i;
            $left = 2 * $i + 1;
            $right = 2 * $i + 2;

            if (
                $left < $size
                && $counter->compare($a[$left], $a[$largest]) > 0
            ) {
                $largest = $left;
            }

            if (
                $right < $size
                && $counter->compare($a[$right], $a[$largest]) > 0
            ) {
                $largest = $right;
            }

            if ($largest === $i) {
                return;
            }

            $counter->swap($a, $i, $largest);
            $i = $largest;
        }
    }
}
