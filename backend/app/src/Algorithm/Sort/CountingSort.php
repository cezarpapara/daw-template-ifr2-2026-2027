<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Counting Sort (Sortarea prin numărare) - sortare prin distribuție, FĂRĂ comparații!
 *
 * Ideea de bază:
 * Funcționează pentru numere întregi nenegative (0, 1, 2, ..., k).
 * În loc să comparăm elementele între ele, numărăm într-un vector de frecvență ($count)
 * de câte ori apare fiecare valoare, apoi calculăm poziția directă a fiecărui număr
 * în vectorul rezultat.
 */
final class CountingSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'counting',
            name: 'Counting Sort (sortare prin numărare)',
            category: 'distributie',
            best: 'O(n + k)',
            average: 'O(n + k)',
            worst: 'O(n + k)',
            memory: 'O(n + k)',
            stable: true,   // parcurgerea de la dreapta la stânga păstrează ordinea elementelor egale
            inPlace: false, // folosește vectorii auxiliari $count și $output
            description: 'Numără aparițiile fiecărei valori întregi nenegative și calculează direct poziția ei finală, fără comparații.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        // Verificăm ca toate elementele să fie numere întregi >= 0
        foreach ($a as $value) {
            if (!is_int($value) || $value < 0) {
                throw new \InvalidArgumentException('Counting Sort acceptă doar numere întregi nenegative.');
            }
        }

        if ($n === 0) {
            return [];
        }

        $counter->step($a, [], 'Vectorul inițial');

        // Aflăm valoarea maximă k pentru a ști cât de mare facem vectorul de frecvențe
        $k = max($a);
        $count = array_fill(0, $k + 1, 0);

        // 1. Numărăm de câte ori apare fiecare valoare
        foreach ($a as $value) {
            ++$count[$value];
            $counter->assign();
        }

        // 2. Sume parțiale: $count[$v] va reține câte elemente sunt <= $v (unde se termină zona lui $v)
        for ($v = 1; $v <= $k; ++$v) {
            $count[$v] += $count[$v - 1];
            $counter->assign();
        }

        // 3. Plasăm elementele în $output parcurgând de la dreapta la stânga (pentru stabilitate)
        $output = array_fill(0, $n, 0);
        for ($i = $n - 1; $i >= 0; --$i) {
            $value = $a[$i];
            $output[--$count[$value]] = $value;
            $counter->assign(2);
        }

        $counter->step($output, ['sorted' => range(0, $n - 1)], "Fiecare element a fost plasat direct pe poziția sa (max k = $k)");

        return $output;
    }
}