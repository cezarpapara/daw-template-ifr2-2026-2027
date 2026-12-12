<?php

declare(strict_types=1);

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Radix Sort (Sortarea pe cifre, varianta LSD - de la cifra unităților spre stânga).
 *
 * Ideea de bază:
 * Sortează numerele întregi nenegative cifră cu cifră: mai întâi după unități,
 * apoi după zeci, apoi după sute etc. La fiecare cifră folosește o sortare
 * prin numărare (Counting Sort cu 10 "cutii" pentru cifrele 0..9), care este stabilă.
 */
final class RadixSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'radix',
            name: 'Radix Sort (sortare pe cifre)',
            category: 'distributie',
            best: 'O(d(n + b))',
            average: 'O(d(n + b))',
            worst: 'O(d(n + b))', // d = numărul de cifre, b = 10 (baza)
            memory: 'O(n + b)',
            stable: true,
            inPlace: false,
            description: 'Sortează stabil numerele cifră cu cifră, începând de la cifra unităților.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        foreach ($a as $value) {
            if (!is_int($value) || $value < 0) {
                throw new \InvalidArgumentException('Radix Sort acceptă doar numere întregi nenegative.');
            }
        }

        if ($n === 0) {
            return [];
        }

        $counter->step($a, [], 'Vectorul inițial');

        $maxVal = max($a);

        // $exp reprezintă poziția cifrei curente: 1 (unități), 10 (zeci), 100 (sute)...
        for ($exp = 1; intdiv($maxVal, $exp) > 0; $exp *= 10) {
            $a = $this->countingByDigit($a, $exp, $counter);
            $counter->step($a, ['range' => range(0, $n - 1)], "Am sortat stabil după cifra corespunzătoare lui exp = $exp");
        }

        $counter->step($a, ['sorted' => range(0, $n - 1)], 'Vectorul este complet sortat');

        return $a;
    }

    /**
     * Sortează stabil vectorul $a doar după cifra indicată de $exp (în baza 10).
     */
    private function countingByDigit(array $a, int $exp, OperationCounter $counter): array
    {
        $n = \count($a);
        $count = array_fill(0, 10, 0);

        // Numărăm aparițiile fiecărei cifre (0..9)
        foreach ($a as $value) {
            $digit = intdiv($value, $exp) % 10;
            ++$count[$digit];
            $counter->assign();
        }

        // Sume parțiale
        for ($d = 1; $d < 10; ++$d) {
            $count[$d] += $count[$d - 1];
            $counter->assign();
        }

        // Construim vectorul ordonat după cifra curentă
        $output = array_fill(0, $n, 0);
        for ($i = $n - 1; $i >= 0; --$i) {
            $digit = intdiv($a[$i], $exp) % 10;
            $output[--$count[$digit]] = $a[$i];
            $counter->assign(2);
        }

        return $output;
    }
}