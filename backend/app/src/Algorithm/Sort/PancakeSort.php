<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Pancake Sort (sortarea prin rasturnare).
 * Singura operatie de deplasare este inversarea unui prefix.
 */
final class PancakeSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'pancake',
            name: 'Pancake Sort (sortare prin rasturnare)',
            category: 'comparatie',
            best: 'O(n²)',
            average: 'O(n²)',
            worst: 'O(n²)',
            memory: 'O(1)',
            stable: false,
            inPlace: true,
            description: 'Aduce maximul in fata si apoi il muta pe pozitia finala prin rasturnari de prefix.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul initial');

        for ($size = $n; $size > 1; --$size) {
            $maxIndex = 0;

            for ($i = 1; $i < $size; ++$i) {
                if ($counter->compare($a[$i], $a[$maxIndex]) > 0) {
                    $maxIndex = $i;
                }
            }

            if ($maxIndex === $size - 1) {
                continue;
            }

            if ($maxIndex !== 0) {
                $this->flip($a, $maxIndex, $counter);

                $counter->step(
                    $a,
                    ['range' => range(0, $maxIndex)],
                    "Maximul a fost adus in fata prin rasturnarea primelor ".($maxIndex + 1).' elemente'
                );
            }

            $this->flip($a, $size - 1, $counter);

            $counter->step(
                $a,
                [
                    'range' => range(0, $size - 1),
                    'sorted' => range($size - 1, $n - 1),
                ],
                "Maximul a fost mutat pe pozitia ".($size - 1)
            );
        }

        $counter->step(
            $a,
            ['sorted' => $n > 0 ? range(0, $n - 1) : []],
            'Vectorul este sortat'
        );

        return $a;
    }

    private function flip(
        array &$a,
        int $end,
        OperationCounter $counter
    ): void {
        $left = 0;
        $right = $end;

        while ($left < $right) {
            $counter->swap($a, $left, $right);
            ++$left;
            --$right;
        }
    }
}
