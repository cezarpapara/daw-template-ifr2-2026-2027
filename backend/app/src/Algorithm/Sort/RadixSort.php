<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Radix Sort LSD, in baza 10.
 * Sorteaza stabil dupa unitati, zeci, sute si asa mai departe.
 */
final class RadixSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'radix',
            name: 'Radix Sort',
            category: 'distributie',
            best: 'O(d(n + b))',
            average: 'O(d(n + b))',
            worst: 'O(d(n + b))',
            memory: 'O(n + b)',
            stable: true,
            inPlace: false,
            description: 'Sorteaza stabil numerele dupa fiecare cifra, de la unitati spre cifra cea mai semnificativa.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        foreach ($a as $value) {
            if (!\is_int($value) || $value < 0) {
                throw new \InvalidArgumentException(
                    'Radix Sort accepta doar numere intregi nenegative.'
                );
            }
        }

        if ($n === 0) {
            return [];
        }

        $counter->step($a, [], 'Vectorul initial');

        $max = max($a);

        for ($exp = 1; intdiv($max, $exp) > 0; $exp *= 10) {
            $a = $this->countingByDigit($a, $exp, $counter);

            $counter->step(
                $a,
                ['range' => range(0, $n - 1)],
                "Sortare stabila dupa cifra corespunzatoare lui $exp"
            );
        }

        $counter->step(
            $a,
            ['sorted' => range(0, $n - 1)],
            'Vectorul este sortat'
        );

        return $a;
    }

    private function countingByDigit(
        array $a,
        int $exp,
        OperationCounter $counter
    ): array {
        $n = \count($a);
        $count = array_fill(0, 10, 0);

        foreach ($a as $value) {
            ++$count[intdiv($value, $exp) % 10];
            $counter->assign();
        }

        for ($digit = 1; $digit < 10; ++$digit) {
            $count[$digit] += $count[$digit - 1];
        }

        $output = array_fill(0, $n, 0);

        for ($i = $n - 1; $i >= 0; --$i) {
            $digit = intdiv($a[$i], $exp) % 10;
            $output[--$count[$digit]] = $a[$i];
            $counter->assign(2);
        }

        return $output;
    }
}