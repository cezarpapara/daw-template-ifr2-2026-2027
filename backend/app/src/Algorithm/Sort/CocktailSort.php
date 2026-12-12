<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Cocktail Shaker Sort (Bubble Sort bidirecțional).
 *
 * Ideea de bază:
 * Este o îmbunătățire a lui Bubble Sort: în loc să parcurgă vectorul mereu doar de la stânga la dreapta,
 * îl parcurge alternativ:
 * - de la stânga la dreapta (împingând cel mai mare element la capătul din dreapta),
 * - apoi de la dreapta la stânga (aducând cel mai mic element la capătul din stânga).
 */
final class CocktailSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'cocktail',
            name: 'Cocktail Sort (Bubble bidirecțional)',
            category: 'comparatie',
            best: 'O(n)',
            average: 'O(n²)',
            worst: 'O(n²)',
            memory: 'O(1)',
            stable: true,
            inPlace: true,
            description: 'Parcurge vectorul alternativ de la stânga la dreapta și de la dreapta la stânga, interschimbând vecinii neordonați.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul inițial');

        if ($n <= 1) {
            $counter->step($a, ['sorted' => $n > 0 ? [0] : []], 'Vectorul este sortat');
            return $a;
        }

        $start = 0;
        $end = $n - 1;
        $swapped = true;

        while ($swapped) {
            $swapped = false;

            // 1. Trecere de la stânga la dreapta (maximul ajunge la $end)
            for ($i = $start; $i < $end; ++$i) {
                if ($counter->compare($a[$i], $a[$i + 1]) > 0) {
                    $counter->swap($a, $i, $i + 1);
                    $swapped = true;
                    $counter->step($a, ['swap' => [$i, $i + 1]], 'Interschimbare spre dreapta');
                }
            }

            if (!$swapped) {
                break;
            }

            --$end;
            $swapped = false;

            // 2. Trecere de la dreapta la stânga (minimul ajunge la $start)
            for ($i = $end - 1; $i >= $start; --$i) {
                if ($counter->compare($a[$i], $a[$i + 1]) > 0) {
                    $counter->swap($a, $i, $i + 1);
                    $swapped = true;
                    $counter->step($a, ['swap' => [$i, $i + 1]], 'Interschimbare spre stânga');
                }
            }

            ++$start;
        }

        $counter->step($a, ['sorted' => range(0, $n - 1)], 'Vectorul este complet sortat');

        return $a;
    }
}