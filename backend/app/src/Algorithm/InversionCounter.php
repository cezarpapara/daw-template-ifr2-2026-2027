<?php

namespace App\Algorithm;

final class InversionCounter
{
    public function count(array $values): int
    {
        $a = array_values($values);
        $n = \count($a);

        if ($n < 2) {
            return 0;
        }

        return $this->mergeSort($a, 0, $n - 1);
    }

    private function mergeSort(array &$a, int $lo, int $hi): int
    {
        if ($lo >= $hi) {
            return 0;
        }

        $mid = intdiv($lo + $hi, 2);

        $inversions = $this->mergeSort($a, $lo, $mid);
        $inversions += $this->mergeSort($a, $mid + 1, $hi);
        $inversions += $this->merge($a, $lo, $mid, $hi);

        return $inversions;
    }

    private function merge(array &$a, int $lo, int $mid, int $hi): int
    {
        $left = \array_slice($a, $lo, $mid - $lo + 1);
        $right = \array_slice($a, $mid + 1, $hi - $mid);

        $i = 0;
        $j = 0;
        $k = $lo;
        $inversions = 0;

        while ($i < \count($left) && $j < \count($right)) {
            if ($left[$i] <= $right[$j]) {
                $a[$k] = $left[$i];
                ++$i;
            } else {
                $a[$k] = $right[$j];
                ++$j;

                $inversions += \count($left) - $i;
            }

            ++$k;
        }

        while ($i < \count($left)) {
            $a[$k] = $left[$i];
            ++$i;
            ++$k;
        }

        while ($j < \count($right)) {
            $a[$k] = $right[$j];
            ++$j;
            ++$k;
        }

        return $inversions;
    }
}
