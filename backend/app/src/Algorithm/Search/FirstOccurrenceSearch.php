<?php

namespace App\Algorithm\Search;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Cautarea primei aparitii a unei valori intr-un vector sortat.
 */
final class FirstOccurrenceSearch implements SearchAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'first-occurrence',
            name: 'Prima aparitie',
            category: 'cautare',
            best: 'O(1)',
            average: 'O(log n)',
            worst: 'O(log n)',
            memory: 'O(1)',
            stable: false,
            inPlace: true,
            description: 'Gaseste prima aparitie a valorii prin cautare binara.',
        );
    }

    public function requiresSorted(): bool
    {
        return true;
    }

    public function search(
        array $values,
        int|float $target,
        OperationCounter $counter
    ): ?int {
        $a = array_values($values);
        $low = 0;
        $high = \count($a) - 1;
        $answer = null;

        while ($low <= $high) {
            $mid = $low + intdiv($high - $low, 2);

            $counter->step(
                $a,
                [
                    'range' => range($low, $high),
                    'compare' => [$mid],
                ],
                "Intervalul [$low, $high], mijlocul $mid: a[$mid] = {$a[$mid]}"
            );

            $result = $counter->compare($a[$mid], $target);

            if ($result === 0) {
                $answer = $mid;
                $high = $mid - 1;
            } elseif ($result < 0) {
                $low = $mid + 1;
            } else {
                $high = $mid - 1;
            }
        }

        if ($answer !== null) {
            $counter->step(
                $a,
                ['found' => [$answer]],
                "Prima aparitie este pe pozitia $answer"
            );
        }

        return $answer;
    }
}