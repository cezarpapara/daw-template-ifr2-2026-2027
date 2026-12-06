<?php

namespace App\Algorithm\Sort;

use App\Algorithm\AlgorithmInfo;
use App\Algorithm\OperationCounter;

/**
 * Bucket Sort (sortarea pe pachete).
 * Distribuie valorile in pachete, sorteaza fiecare pachet
 * prin insertie si apoi concateneaza pachetele.
 */
final class BucketSort implements SortAlgorithmInterface
{
    public function info(): AlgorithmInfo
    {
        return new AlgorithmInfo(
            key: 'bucket',
            name: 'Bucket Sort (sortare pe pachete)',
            category: 'distributie',
            best: 'O(n + k)',
            average: 'O(n + k)',
            worst: 'O(n²)',
            memory: 'O(n + k)',
            stable: true,
            inPlace: false,
            description: 'Distribuie valorile in pachete, sorteaza fiecare pachet si le concateneaza.',
        );
    }

    public function sort(array $values, OperationCounter $counter): array
    {
        $a = array_values($values);
        $n = \count($a);

        foreach ($a as $value) {
            if (!\is_int($value) || $value < 0) {
                throw new \InvalidArgumentException(
                    'Bucket Sort accepta doar numere intregi nenegative.'
                );
            }
        }

        if ($n === 0) {
            return [];
        }

        $counter->step($a, [], 'Vectorul initial');

        $max = max($a);
        $buckets = array_fill(0, $n, []);

        foreach ($a as $value) {
            $index = intdiv($value * $n, $max + 1);
            $buckets[$index][] = $value;
            $counter->assign();
        }

        foreach ($buckets as &$bucket) {
            $this->insertionSort($bucket, $counter);
        }

        unset($bucket);

        $result = [];

        foreach ($buckets as $bucket) {
            foreach ($bucket as $value) {
                $result[] = $value;
                $counter->assign();
            }
        }

        $counter->step(
            $result,
            ['sorted' => range(0, $n - 1)],
            'Pachetele sortate au fost concatenate'
        );

        return $result;
    }

    private function insertionSort(
        array &$bucket,
        OperationCounter $counter
    ): void {
        $n = \count($bucket);

        for ($i = 1; $i < $n; ++$i) {
            $key = $bucket[$i];
            $counter->assign();

            $j = $i - 1;

            while (
                $j >= 0
                && $counter->compare($bucket[$j], $key) > 0
            ) {
                $bucket[$j + 1] = $bucket[$j];
                $counter->assign();
                --$j;
            }

            $bucket[$j + 1] = $key;
            $counter->assign();
        }
    }
}