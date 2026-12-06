<?php

namespace App\Algorithm\Optimization;

/**
 * Problema rucsacului 0/1 rezolvata
 * prin programare dinamica.
 *
 * Complexitate: O(n * C).
 */
final class Knapsack
{
    /**
     * @param list<array{
     *     name: string,
     *     weight: int,
     *     value: int
     * }> $items
     */
    public function solve(
        array $items,
        int $capacity
    ): array {
        $n = count($items);

        $best = array_fill(
            0,
            $n + 1,
            array_fill(0, $capacity + 1, 0)
        );

        for ($i = 1; $i <= $n; ++$i) {
            [
                'weight' => $weight,
                'value' => $value,
            ] = $items[$i - 1];

            for ($c = 0; $c <= $capacity; ++$c) {
                $best[$i][$c] = $best[$i - 1][$c];

                if (
                    $weight <= $c
                    && $best[$i - 1][$c - $weight]
                        + $value
                        > $best[$i][$c]
                ) {
                    $best[$i][$c] =
                        $best[$i - 1][$c - $weight]
                        + $value;
                }
            }
        }

        $chosen = [];
        $c = $capacity;

        for ($i = $n; $i > 0; --$i) {
            if (
                $best[$i][$c]
                !== $best[$i - 1][$c]
            ) {
                $chosen[] = $items[$i - 1]['name'];
                $c -= $items[$i - 1]['weight'];
            }
        }

        return [
            'value' => $best[$n][$capacity],
            'chosen' => array_reverse($chosen),
            'table' => $best,
        ];
    }
}

