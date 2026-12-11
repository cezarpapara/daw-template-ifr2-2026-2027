<?php 

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Heap Sort (Sortarea cu ansamble / arbori max-heap).
 *
 * Ideea de bază:
 * Privim vectorul ca pe un arbore binar complet în care fiecare părinte este >= decât copiii săi (max-heap).
 * Asta garantează că cel mai mare element din tot vectorul se află mereu în vârf, pe poziția 0!
 *
 * Algoritmul are 2 etape:
 * 1. Construim max-heap-ul din vectorul inițial.
 * 2. Mutăm repetat vârful (maximul din a[0]) la sfârșitul zonei nesortate,
 *    micșorăm heap-ul cu 1 și refacem proprietatea de max-heap (cernere în jos).
 */

final class HeapSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'heap',
            name: 'Heap Sort (sortarea cu ansamble / arbori max-heap)',
            category: 'comparatie',
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n log n)',
            memory: 'O(1)',
            stable: false,
            inPlace: true,
            description: 'Construim un max-heap și mutăm repetat vârful la sfârșitul zonei nesortate, refăcând proprietatea de max-heap.',
        );
    }
    public function sort (array $values, OperationCounter $counter ): array
    {
        $a = array_values($values);
        $n = \count($a);

        $counter->step($a, [], 'Vectorul initial');

        if($n <= 1){
            $counter->step($a, ['sorted' => $n > 0 ? [0] : []], 'Vectorul este sortat');
            return $a;
        }

        // Etapa 1 : Construim max-heap-ul pornind de la ultimul parinte ( intdiv($n, 2)) spre radacina (0)
        for ($i = intdiv($n, 2)-1; $i >= 0; --$i )
        {
            $this-> siftDown($a, $i, $n, $counter);

        }

        $counter->step($a,['range' => range(0, $n-1)], 'Max-heap construit');

        // Etapa 2: Extragem pe rând maximul din a[0] și îl punem la sfârșit ($end)

        for($end = $n -1; $end > 0; --$end)
        {
            // Trimitem maximul din rădăcină pe poziția lui finală la coadă
            $counter->swap($a, 0, $end);

            // Refacem max-heap-ul pe elementele rămase a[0 .. $end - 1]
            $this-> siftDown($a, 0, $end, $counter);

            $counter->step(
                $a,
                [
                    'swap' => [0, $end],
                    'sorted' => range($end, $n - 1),
                ],
                "Am mutat maximul pe poziția $end și am refăcut max-heap-ul"
            );
        }
        $counter->step($a, ['sorted' => range(0, $n - 1)], 'Vectorul este sortat');

        return $a;


    }
    /**
     * Cernerea în jos (sift-down): coboară elementul de pe poziția $i până când
     * redevine mai mare sau egal cu ambii săi copii.
     */
    private function siftDown(array &$a, int $i, int $size, OperationCounter $counter): void
    {
        while (true) {
            $largest = $i;
            $left = 2 * $i + 1;  // copilul stâng în vector
            $right = 2 * $i + 2; // copilul drept în vector

            // Verificăm dacă există copil stâng și este mai mare decât părintele
            if ($left < $size && $counter->compare($a[$left], $a[$largest]) > 0) {
                $largest = $left;
            }

            // Verificăm dacă există copil drept și este și mai mare
            if ($right < $size && $counter->compare($a[$right], $a[$largest]) > 0) {
                $largest = $right;
            }

            // Dacă părintele este deja cel mai mare, arborele e valid și ne oprim
            if ($largest === $i) {
                return;
            }

            // Altfel, schimbăm părintele cu copilul mai mare și continuăm în jos
            $counter->swap($a, $i, $largest);
            $i = $largest;
        }
    }
}