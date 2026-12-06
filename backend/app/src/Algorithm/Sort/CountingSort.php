<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Counting Sort (sortarea prin numarare).
 * Accepta numere intregi nenegative.
 */
final class CountingSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'counting',
            name: 'Counting Sort (sortare prin numarare)',
            category: 'distributie',
            best: 'O(n + k)',
            average: 'O(n + k)',
            worst: 'O(n + k)',
            memory: 'O(n + k)',
            stable: true,
            inPlace: false,
            description: 'Numara aparitiile fiecarei valori si calculeaza direct pozitia fiecarui element; k = valoarea maxima.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        foreach ($a as $value) {
            if (!\is_int($value) || $value < 0) {
                throw new \InvalidArgumentException(
                    'Counting Sort accepta doar numere intregi nenegative.'
                );
            }
        }

        if ($n === 0) {
            return [];
        }

        $counter->step($a, [], 'Vectorul initial');

        $k = max($a);
        $count = array_fill(0, $k + 1, 0);

        foreach ($a as $value) {
            ++$count[$value];
            $counter->assign();
        }

        for ($v = 1; $v <= $k; ++$v) {
            $count[$v] += $count[$v - 1];
            $counter->assign();
        }

        $output = array_fill(0, $n, 0);

        for ($i = $n - 1; $i >= 0; --$i) {
            $value = $a[$i];
            $output[--$count[$value]] = $value;
            $counter->assign(2);
        }

        $counter->step(
            $output,
            ['sorted' => range(0, $n - 1)],
            "Fiecare element a fost pus direct in zona lui (k = $k)"
        );

        return $output;
    }
}
