<?php

namespace App\Algorithm\Search;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Cautarea binara - EXEMPLU COMPLET. Cere un vector SORTAT crescator.
 *
 * Pastram un interval [low, high] in care se poate afla valoarea. Comparam valoarea cautata
 * cu elementul din mijloc: daca e mai mare, cautam doar in dreapta; daca e mai mica, doar in
 * stanga. La fiecare pas intervalul se injumatateste, deci facem cel mult ~log2(n) + 1 pasi.
 */
final class FirstOccuranceSearch implements SearchAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'first occurance',
            name: 'Prima aparitie',
            category: 'cautare',
            best: 'O(1)',
            average: 'O(log n)',
            worst: 'O(log n)',
            memory: 'O(1)',
            description: 'Injumatateste la fiecare pas intervalul in care se poate afla valoarea; cere un vector sortat.',
        );
    }

    public function requiresSorted(): bool
    {
        return true;
    }

    public function search(array $values, int|float $target, OperationCounter $counter): ?int
    {
        $a = array_values($values);
        $low = 0;
        $high = \count($a) - 1;
        $answer = null;
        while ($low <= $high) {
            $mid = $low + intdiv($high - $low, 2);
            $counter->step(
                $a,
                ['range' => range($low, $high), 'compare' => [$mid]],
                "Intervalul [$low, $high], mijlocul $mid: a[$mid] = {$a[$mid]}"
            );
            $result = $counter->compare($a[$mid], $target);
            if ($result === 0) {
                $answer = $mid;
                // o aparitie; poate exista una mai la stanga
                $high = $mid - 1;
            } elseif ($result < 0) {
                $low = $mid + 1;
            } else {
                $high = $mid - 1;
            }
        }
        if ($answer !== null) {
            $counter->step($a, ['found' => [$answer]], "Prima aparitie este pe pozitia $answer");
        }
        return $answer;
    }
}
