<?php

namespace App\Algorithm\Coding;

final class HuffmanCoder
{
    public function encode(string $text): array
    {
        if ($text === '') {
            throw new \InvalidArgumentException(
                'Textul nu poate fi gol.'
            );
        }

        $chars = mb_str_split($text);
        $frequencies = array_count_values($chars);

        ksort($frequencies, SORT_STRING);

        $queue = new \SplPriorityQueue();
        $order = 0;

        foreach ($frequencies as $char => $frequency) {
            $queue->insert(
                [
                    'symbol' => (string) $char,
                    'freq' => $frequency,
                ],
                [-$frequency, -$order++]
            );
        }

        $merges = [];

        while ($queue->count() > 1) {
            $left = $queue->extract();
            $right = $queue->extract();

            $node = [
                'symbol' => null,
                'freq' => $left['freq'] + $right['freq'],
                'left' => $left,
                'right' => $right,
            ];

            $merges[] =
                self::label($left)
                .' + '
                .self::label($right)
                .' = '
                .$node['freq'];

            $queue->insert(
                $node,
                [-$node['freq'], -$order++]
            );
        }

        $root = $queue->extract();
        $codes = [];

        self::assignCodes($root, '', $codes);

        ksort($codes, SORT_STRING);

        $encoded = implode(
            '',
            array_map(
                fn (string $char) => $codes[$char],
                $chars
            )
        );

        $fixedLength = max(
            1,
            (int) ceil(log(\count($frequencies), 2))
        );

        return [
            'text' => $text,
            'frequencies' => $frequencies,
            'merges' => $merges,
            'codes' => $codes,
            'encoded' => $encoded,
            'bits' => \strlen($encoded),
            'fixedLengthBits' => \count($chars) * $fixedLength,
            'asciiBits' => \count($chars) * 8,
            'tree' => $root,
        ];
    }

    public function decode(string $bits, array $tree): string
    {
        if ($tree['symbol'] !== null) {
            if (strspn($bits, '0') !== \strlen($bits)) {
                throw new \InvalidArgumentException(
                    'Sirul codificat contine biti invalizi.'
                );
            }

            return str_repeat(
                $tree['symbol'],
                \strlen($bits)
            );
        }

        $result = '';
        $node = $tree;
        $atRoot = true;

        for ($i = 0, $length = \strlen($bits); $i < $length; ++$i) {
            $bit = $bits[$i];

            if ($bit !== '0' && $bit !== '1') {
                throw new \InvalidArgumentException(
                    'Sirul codificat trebuie sa contina numai 0 si 1.'
                );
            }

            $node = $bit === '0'
                ? $node['left']
                : $node['right'];

            $atRoot = false;

            if ($node['symbol'] !== null) {
                $result .= $node['symbol'];
                $node = $tree;
                $atRoot = true;
            }
        }

        if (!$atRoot) {
            throw new \InvalidArgumentException(
                'Sirul codificat se termina in interiorul unui cod.'
            );
        }

        return $result;
    }

    private static function assignCodes(
        array $node,
        string $prefix,
        array &$codes
    ): void {
        if ($node['symbol'] !== null) {
            $codes[$node['symbol']] =
                $prefix === '' ? '0' : $prefix;

            return;
        }

        self::assignCodes(
            $node['left'],
            $prefix.'0',
            $codes
        );

        self::assignCodes(
            $node['right'],
            $prefix.'1',
            $codes
        );
    }

    private static function label(array $node): string
    {
        if ($node['symbol'] !== null) {
            return "'{$node['symbol']}' ({$node['freq']})";
        }

        return "nod ({$node['freq']})";
    }
}