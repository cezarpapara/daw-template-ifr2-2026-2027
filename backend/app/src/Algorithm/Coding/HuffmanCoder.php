<?php

namespace App\Algorithm\Coding;

final class HuffmanCoder
{
    public function encode(string $text): array
    {
        if ($text === '') {
            throw new \InvalidArgumentException('Textul nu poate fi gol.');
        }

        $chars = mb_str_split($text);
        $frequencies = array_count_values($chars);
        ksort($frequencies, SORT_STRING);

        // coada cu prioritati: SplPriorityQueue scoate intai prioritatea MAXIMA,
        // de aceea folosim prioritatea [-frecventa, -ordine] (frecventa mica = prioritate mare)
        $queue = new \SplPriorityQueue();
        $order = 0;
        foreach ($frequencies as $char => $freq) {
            $queue->insert(['symbol' => (string) $char, 'freq' => $freq], [-$freq, -$order++]);
        }

        $merges = [];
        while ($queue->count() > 1) {
            $left = $queue->extract();   // cea mai mica frecventa
            $right = $queue->extract();  // a doua cea mai mica
            $node = ['symbol' => null, 'freq' => $left['freq'] + $right['freq'], 'left' => $left, 'right' => $right];
            $merges[] = self::label($left).' + '.self::label($right).' = '.$node['freq'];
            $queue->insert($node, [-$node['freq'], -$order++]);
        }
        $root = $queue->extract();

        $codes = [];
        self::assignCodes($root, '', $codes);
        ksort($codes, SORT_STRING);

        $encoded = implode('', array_map(fn (string $c) => $codes[$c], $chars));
        $fixedLength = max(1, (int) ceil(log(\count($frequencies), 2)));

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

    private static function assignCodes(array $node, string $prefix, array &$codes): void
    {
        if ($node['symbol'] !== null) {
            $codes[$node['symbol']] = $prefix === '' ? '0' : $prefix; 
            return;
        }
        self::assignCodes($node['left'], $prefix.'0', $codes);
        self::assignCodes($node['right'], $prefix.'1', $codes);
    }

    private static function label(array $node): string
    {
        return $node['symbol'] !== null ? "'{$node['symbol']}'" : 'Node(' . $node['freq'] . ')';
    }
}