<?php

namespace App\Algorithm\Hashing;

/**
 * Tabela de dispersie cu inlantuire.
 */
final class HashTable
{
    /**
     * @var list<list<array{0: string, 1: mixed}>>
     */
    private array $buckets;

    private int $size = 0;

    public int $collisions = 0;

    public int $resizes = 0;

    public function __construct(
        private int $capacity = 8,
        private readonly float $maxLoad = 0.75
    ) {
        $this->buckets = array_fill(0, $capacity, []);
    }

    /**
     * Functia de dispersie polinomiala.
     */
    public function hash(string $key): int
    {
        $hash = 0;

        for ($i = 0, $length = \strlen($key); $i < $length; ++$i) {
            $hash = ($hash * 31 + \ord($key[$i])) % 1_000_000_007;
        }

        return $hash % $this->capacity;
    }

    public function put(string $key, mixed $value): void
    {
        $index = $this->hash($key);

        foreach ($this->buckets[$index] as $i => [$existing]) {
            if ($existing === $key) {
                $this->buckets[$index][$i][1] = $value;

                return;
            }
        }

        if ($this->buckets[$index] !== []) {
            ++$this->collisions;
        }

        $this->buckets[$index][] = [$key, $value];
        ++$this->size;

        if ($this->loadFactor() > $this->maxLoad) {
            $this->resize(2 * $this->capacity);
        }
    }

    public function get(string $key): mixed
    {
        foreach (
            $this->buckets[$this->hash($key)]
            as [$existing, $value]
        ) {
            if ($existing === $key) {
                return $value;
            }
        }

        return null;
    }

    public function remove(string $key): bool
    {
        $index = $this->hash($key);

        foreach ($this->buckets[$index] as $i => [$existing]) {
            if ($existing === $key) {
                array_splice($this->buckets[$index], $i, 1);
                --$this->size;

                return true;
            }
        }

        return false;
    }

    public function loadFactor(): float
    {
        return $this->size / $this->capacity;
    }

    private function resize(int $newCapacity): void
    {
        $oldBuckets = $this->buckets;

        $this->capacity = $newCapacity;
        $this->buckets = array_fill(0, $newCapacity, []);
        $this->size = 0;
        ++$this->resizes;

        foreach ($oldBuckets as $bucket) {
            foreach ($bucket as [$key, $value]) {
                $this->buckets[$this->hash($key)][] = [$key, $value];
                ++$this->size;
            }
        }
    }

    public function toArray(): array
    {
        return [
            'capacity' => $this->capacity,
            'size' => $this->size,
            'loadFactor' => round($this->loadFactor(), 3),
            'collisions' => $this->collisions,
            'resizes' => $this->resizes,
            'buckets' => array_map(
                fn (array $bucket) => array_map(
                    fn (array $pair) => $pair[0],
                    $bucket
                ),
                $this->buckets
            ),
        ];
    }
}
