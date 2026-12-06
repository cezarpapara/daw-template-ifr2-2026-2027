<?php

namespace App\Algorithm\Search;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Cautarea prin interpolare estimeaza pozitia valorii
 * intr-un vector sortat si distribuit aproximativ uniform.
 */
final class InterpolationSearch implements SearchAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'interpolation',
            name: 'Cautare prin interpolare',
            category: 'cautare',
            best: 'O(1)',
            average: 'O(log log n)',
            worst: 'O(n)',
            memory: 'O(1)',
            stable: false,
            inPlace: true,
            description: 'Estimeaza pozitia valorii in functie de valorile de la capetele intervalului.',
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
        $n = \count($a);

        if ($n === 0) {
            return null;
        }

        $low = 0;
        $high = $n - 1;

        while (
            $low <= $high
            && $target >= $a[$low]
            && $target <= $a[$high]
        ) {
            if ($a[$low] === $a[$high]) {
                $result = $counter->compare($a[$low], $target);

                if ($result === 0) {
                    $counter->step(
                        $a,
                        ['found' => [$low]],
                        "Valoarea a fost gasita pe pozitia $low"
                    );

                    return $low;
                }

                return null;
            }

            $position = $low + (int) (
                ($target - $a[$low])
                * ($high - $low)
                / ($a[$high] - $a[$low])
            );

            $position = max($low, min($position, $high));

            $counter->step(
                $a,
                [
                    'range' => range($low, $high),
                    'compare' => [$position],
                ],
                "Intervalul [$low, $high], pozitia estimata $position: a[$position] = {$a[$position]}"
            );

            $result = $counter->compare($a[$position], $target);

            if ($result === 0) {
                $counter->step(
                    $a,
                    ['found' => [$position]],
                    "Valoarea a fost gasita pe pozitia $position"
                );

                return $position;
            }

            if ($result < 0) {
                $low = $position + 1;
            } else {
                $high = $position - 1;
            }
        }

        return null;
    }
}
