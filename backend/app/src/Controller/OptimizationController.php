<?php

namespace App\Controller;

use App\Algorithm\Optimization\AssignmentSolver;
use App\Algorithm\Optimization\Knapsack;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class OptimizationController extends AbstractController
{
    #[Route(
        '/api/algorithms/assignment',
        name: 'api_algorithms_assignment',
        methods: ['POST']
    )]
    public function assignment(
        Request $request,
        AssignmentSolver $solver
    ): JsonResponse {
        $data = json_decode(
            $request->getContent(),
            true
        ) ?? [];

        $cost = $data['cost'] ?? null;
        $n = is_array($cost) ? count($cost) : 0;

        if ($n < 1 || $n > 9) {
            return $this->json(
                [
                    'error' =>
                        'Matricea costurilor trebuie sa fie '
                        .'patratica, cu 1-9 linii.',
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        foreach ($cost as $row) {
            if (
                !is_array($row)
                || count($row) !== $n
                || array_filter(
                    $row,
                    fn ($value) => !is_numeric($value)
                ) !== []
            ) {
                return $this->json(
                    [
                        'error' =>
                            'Fiecare linie trebuie sa aiba exact '
                            .$n.' numere.',
                    ],
                    Response::HTTP_BAD_REQUEST
                );
            }
        }

        $start = hrtime(true);
        $backtracking = $solver->backtracking($cost);
        $backtrackingMs =
            (hrtime(true) - $start) / 1e6;

        $start = hrtime(true);
        $branchAndBound =
            $solver->branchAndBound($cost);
        $branchAndBoundMs =
            (hrtime(true) - $start) / 1e6;

        return $this->json([
            'backtracking' => $backtracking + [
                'timeMs' => round($backtrackingMs, 3),
            ],
            'branchAndBound' => $branchAndBound + [
                'timeMs' => round($branchAndBoundMs, 3),
            ],
        ]);
    }

    #[Route(
        '/api/algorithms/knapsack',
        name: 'api_algorithms_knapsack',
        methods: ['POST']
    )]
    public function knapsack(
        Request $request,
        Knapsack $solver
    ): JsonResponse {
        $data = json_decode(
            $request->getContent(),
            true
        ) ?? [];

        $capacity = $data['capacity'] ?? null;
        $items = $data['items'] ?? null;

        if (
            !is_numeric($capacity)
            || (int) $capacity < 0
            || !is_array($items)
        ) {
            return $this->json(
                [
                    'error' =>
                        'Capacitatea si lista obiectelor '
                        .'nu sunt valide.',
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        foreach ($items as $item) {
            if (
                !is_array($item)
                || !isset(
                    $item['name'],
                    $item['weight'],
                    $item['value']
                )
                || !is_string($item['name'])
                || !is_numeric($item['weight'])
                || !is_numeric($item['value'])
                || (int) $item['weight'] <= 0
            ) {
                return $this->json(
                    [
                        'error' =>
                            'Fiecare obiect trebuie sa aiba nume, '
                            .'greutate pozitiva si valoare.',
                    ],
                    Response::HTTP_BAD_REQUEST
                );
            }
        }

        return $this->json(
            $solver->solve(
                $items,
                (int) $capacity
            )
        );
    }
}

