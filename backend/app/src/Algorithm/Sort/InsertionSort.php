<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Insertion Sort (sortarea prin insertie).
 * Ca la cartile de joc: luam pe rand cate un element si il inseram la locul lui
 * in partea din stanga, care este deja sortata.
 */
final class InsertionSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'insertion',
            name: 'Insertion Sort (sortare prin insertie)',
            category: 'comparatie',
            best: 'O(n)',
            average: 'O(n²)',
            worst: 'O(n²)',
            memory: 'O(1)',
            stable: true,
            inPlace: true,
            description: 'Insereaza fiecare element la locul lui in prefixul deja sortat.',
        );
    }
    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);
        $counter->step($a, [], 'Vectorul initial');
        for ($i = 1; $i < $n; ++$i) {
            $key = $a[$i];
            // elementul pe care il inseram
            $counter->assign();
            $j = $i - 1;
            // mutam spre dreapta elementele mai mari decat $key
            while ($j >= 0 && $counter->compare($a[$j], $key) > 0) {
                $a[$j + 1] = $a[$j];
                $counter->assign();
                --$j;
            }
            $a[$j + 1] = $key;
            // locul liber este pozitia lui $key
            $counter->assign();
            $counter->step(
                $a,
                ['write' => [$j + 1], 'range' => range(0, $i)],
                "Am inserat $key pe pozitia " . ($j + 1) . ": a[0..$i] este sortat"
            );
        }
        $counter->step($a, ['sorted' => $n > 0 ? range(0, $n - 1) : []], 'Vectorul este sortat');
        return $a;
    }
}