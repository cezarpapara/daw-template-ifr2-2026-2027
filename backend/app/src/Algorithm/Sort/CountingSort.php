<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Counting Sort (sortarea prin numarare). Nu compara elementele intre ele!
 * Cerinta: numere intregi, nenegative, cu valoarea maxima k nu prea mare.
 * 1. Numaram aparitiile fiecarei valori.
 * 2. Sume partiale: count[v] = cate elemente sunt <= v (adica unde se termina zona lui v).
 * 3. Parcurgem vectorul de la dreapta la stanga si punem fiecare element in zona lui (stabil).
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
            description: 'Numara aparitiile fiecarei valori si calculeaza direct pozitia fiecarui
element; k = valoarea maxima.',
        );
    }
    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);
        foreach ($a as $value) {
            if (!\is_int($value) || $value < 0) {
                throw new \InvalidArgumentException('Counting Sort accepta doar numere intregi
nenegative.');
            }
        }
        if ($n === 0) {
            return [];
        }
        $counter->step($a, [], 'Vectorul initial');
        $k = max($a);
        $count = array_fill(0, $k + 1, 0);
        foreach ($a as $value) {
            // 1. numararea
            ++$count[$value];
            $counter->assign();
        }
        for ($v = 1; $v <= $k; ++$v) {
            // 2. sumele partiale
            $count[$v] += $count[$v - 1];
            $counter->assign();
        }
        $output = array_fill(0, $n, 0);
        for ($i = $n - 1; $i >= 0; --$i) { // 3. plasarea, de la dreapta la stanga
            $value = $a[$i];
            $output[--$count[$value]] = $value;
            $counter->assign(2);
        }
        $counter->step($output, ['sorted' => range(0, $n - 1)], "Fiecare element a fost pus direct in
zona lui (k = $k)");
        return $output;
    }
}
