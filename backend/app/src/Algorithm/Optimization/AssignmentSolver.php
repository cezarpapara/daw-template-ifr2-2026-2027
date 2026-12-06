<?php

namespace App\Algorithm\Optimization;

/**
 * Problema alocarii: n lucratori, n sarcini.
 * cost[i][j] este costul pentru ca lucratorul i
 * sa execute sarcina j.
 */
final class AssignmentSolver
{
    private int $nodes = 0;

    public function backtracking(array $cost): array
    {
        $this->nodes = 0;

        $best = [
            'cost' => INF,
            'assignment' => [],
        ];

        $this->extend(
            $cost,
            [],
            [],
            0,
            $best,
            false
        );

        return $best + [
            'nodes' => $this->nodes,
            'method' => 'backtracking',
        ];
    }

    public function branchAndBound(array $cost): array
    {
        $this->nodes = 0;

        $best = [
            'cost' => INF,
            'assignment' => [],
        ];

        $this->extend(
            $cost,
            [],
            [],
            0,
            $best,
            true
        );

        return $best + [
            'nodes' => $this->nodes,
            'method' => 'branch and bound',
        ];
    }

    private function extend(
        array $cost,
        array $assignment,
        array $usedTasks,
        int|float $partial,
        array &$best,
        bool $prune
    ): void {
        ++$this->nodes;

        $n = count($cost);
        $row = count($assignment);

        if ($row === $n) {
            if ($partial < $best['cost']) {
                $best = [
                    'cost' => $partial,
                    'assignment' => $assignment,
                ];
            }

            return;
        }

        if (
            $prune
            && $partial + $this->lowerBound(
                $cost,
                $row,
                $usedTasks
            ) >= $best['cost']
        ) {
            return;
        }

        for ($task = 0; $task < $n; ++$task) {
            if (isset($usedTasks[$task])) {
                continue;
            }

            $assignment[] = $task;
            $usedTasks[$task] = true;

            $this->extend(
                $cost,
                $assignment,
                $usedTasks,
                $partial + $cost[$row][$task],
                $best,
                $prune
            );

            array_pop($assignment);
            unset($usedTasks[$task]);
        }
    }

    private function lowerBound(
        array $cost,
        int $fromRow,
        array $usedTasks
    ): int|float {
        $bound = 0;
        $n = count($cost);

        for ($i = $fromRow; $i < $n; ++$i) {
            $min = INF;

            for ($j = 0; $j < $n; ++$j) {
                if (!isset($usedTasks[$j])) {
                    $min = min(
                        $min,
                        $cost[$i][$j]
                    );
                }
            }

            $bound += $min;
        }

        return $bound;
    }
}

