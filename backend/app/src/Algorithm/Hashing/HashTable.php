<?php

namespace App\Algorithm\Hashing;

/**
 * Tabela de dispersie (hash table) cu inlantuire (separate chaining).
 *
 * - avem m "galeti" (buckets); fiecare este o lista de perechi [cheie, valoare];
 * - functia de dispersie h(cheie) alege galeata;
 * - daca doua chei ajung in aceeasi galeata avem o coliziune: le punem pe amandoua in lista;
 * - cand factorul de incarcare alfa = n / m depaseste pragul, dublam m si redistribuim cheile.
 */
final class HashTable
{
    /** @var list<list<array{0: string, 1: mixed}>> */
    private array $buckets;
    private int $size = 0;
    // n: cate chei sunt memorate
    public int $collisions = 0;
    // de cate ori am pus o cheie intr-o galeata nevida
    public int $resizes = 0;
    // de cate ori am marit tabela
    public function __construct(private int $capacity = 8, private readonly float $maxLoad = 0.75)
    {
        $this->buckets = array_fill(0, $capacity, []);
    }
    /**
     * Functia de dispersie polinomiala (acelasi polinom ca String.hashCode din Java):
     * h = (c0 * 31^(L-1) + c1 * 31^(L-2) + ... + c(L-1)) mod m, calculata cu schema lui Horner.
     */
    public function hash(string $key): int
    {
        $h = 0;
        for ($i = 0, $len = \strlen($key); $i < $len; ++$i) {
            $h = ($h * 31 + \ord($key[$i])) % 1_000_000_007; // modulo un numar prim mare: evitam depasirea
        }
        return $h % $this->capacity;
    }
    public function put(string $key, mixed $value): void
    {
        $index = $this->hash($key);
        foreach ($this->buckets[$index] as $i => [$existing]) {
            if ($existing === $key) {
                $this->buckets[$index][$i][1] = $value; // cheia exista: actualizam valoarea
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
        foreach ($this->buckets[$this->hash($key)] as [$existing, $value]) {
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
    /** Dublarea tabelei: fiecare cheie se redistribuie, pentru ca h depinde de m. */
    private function resize(int $newCapacity): void
    {
        $old = $this->buckets;
        $this->capacity = $newCapacity;
        $this->buckets = array_fill(0, $newCapacity, []);
        $this->size = 0;
        ++$this->resizes;
        foreach ($old as $bucket) {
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
                fn(array $bucket) => array_map(fn(array $pair) => $pair[0], $bucket),
                $this->buckets,
            ),
        ];
    }
}
