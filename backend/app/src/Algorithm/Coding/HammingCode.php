<?php

namespace App\Algorithm\Coding;

/**
 * Codul Hamming (7,4): 4 biți de date și 3 biți de control.
 * Pozițiile sunt: p1 p2 d1 p4 d2 d3 d4.
 */
final class HammingCode
{
    public function encode(string $data): string
    {
        if (!preg_match('/^[01]{4}$/', $data)) {
            throw new \InvalidArgumentException(
                'Datele trebuie să fie exact 4 biți, de exemplu 1011.'
            );
        }

        [$d1, $d2, $d3, $d4] = array_map(
            'intval',
            str_split($data)
        );

        $p1 = $d1 ^ $d2 ^ $d4;
        $p2 = $d1 ^ $d3 ^ $d4;
        $p4 = $d2 ^ $d3 ^ $d4;

        return implode(
            '',
            [$p1, $p2, $d1, $p4, $d2, $d3, $d4]
        );
    }

    public function decode(string $received): array
    {
        if (!preg_match('/^[01]{7}$/', $received)) {
            throw new \InvalidArgumentException(
                'Cuvântul primit trebuie să fie exact 7 biți.'
            );
        }

        $b = array_merge(
            [0],
            array_map('intval', str_split($received))
        );

        $s1 = $b[1] ^ $b[3] ^ $b[5] ^ $b[7];
        $s2 = $b[2] ^ $b[3] ^ $b[6] ^ $b[7];
        $s4 = $b[4] ^ $b[5] ^ $b[6] ^ $b[7];

        $syndrome = 4 * $s4 + 2 * $s2 + $s1;

        if ($syndrome !== 0) {
            $b[$syndrome] ^= 1;
        }

        $corrected = implode(
            '',
            array_slice($b, 1)
        );

        $data = $b[3].$b[5].$b[6].$b[7];

        return [
            'received' => $received,
            'syndrome' => $syndrome,
            'errorPosition' => $syndrome === 0
                ? null
                : $syndrome,
            'corrected' => $corrected,
            'data' => $data,
            'dataDecimal' => bindec($data),
        ];
    }
}
