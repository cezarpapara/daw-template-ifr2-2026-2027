<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Tree Sort foloseste un arbore binar de cautare.
 * Valorile sunt introduse in arbore, apoi sunt citite in inordine.
 */
final class TreeSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'tree',
            name: 'Tree Sort (sortare cu arbore binar)',
            category: 'comparatie',
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n²)',
            memory: 'O(n)',
            stable: false,
            inPlace: false,
            description: 'Insereaza valorile intr-un arbore binar de cautare si le parcurge inordine.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);
        $root = null;

        $counter->step($a, [], 'Vectorul initial');

        foreach ($a as $value) {
            $this->insert($root, $value, $counter);
        }

        $result = [];
        $this->inOrder($root, $result, $counter);

        $counter->step(
            $result,
            ['sorted' => $n > 0 ? range(0, $n - 1) : []],
            'Parcurgerea inordine produce vectorul sortat'
        );

        return $result;
    }

    private function insert(
        ?array &$node,
        mixed $value,
        OperationCounter $counter
    ): void {
        if ($node === null) {
            $node = [
                'value' => $value,
                'left' => null,
                'right' => null,
            ];

            $counter->assign();

            return;
        }

        if ($counter->compare($value, $node['value']) < 0) {
            $this->insert($node['left'], $value, $counter);
        } else {
            $this->insert($node['right'], $value, $counter);
        }
    }

    private function inOrder(
        ?array $node,
        array &$result,
        OperationCounter $counter
    ): void {
        if ($node === null) {
            return;
        }

        $this->inOrder($node['left'], $result, $counter);

        $result[] = $node['value'];
        $counter->assign();

        $this->inOrder($node['right'], $result, $counter);
    }
}