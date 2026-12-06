<?php

namespace App\Entity;

use App\Repository\CursRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: CursRepository::class)]
class Curs
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 150)]
    private ?string $denumire = null;

    // Durata cursului exprimata in ore
    #[ORM\Column]
    private ?int $durata = null;

    // Pretul se pastreaza ca DECIMAL(10,2) in PostgreSQL
    #[ORM\Column(type: Types::DECIMAL, precision: 10, scale: 2)]
    private ?string $pret = null;

    // Mai multe cursuri apartin unei modalitati de sustinere (relatie N - 1)
    #[ORM\ManyToOne(inversedBy: 'cursuri')]
    #[ORM\JoinColumn(nullable: false)]
    private ?ModalitateSustinere $modalitateSustinere = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getDenumire(): ?string
    {
        return $this->denumire;
    }

    public function setDenumire(string $denumire): static
    {
        $this->denumire = $denumire;

        return $this;
    }

    public function getDurata(): ?int
    {
        return $this->durata;
    }

    public function setDurata(int $durata): static
    {
        $this->durata = $durata;

        return $this;
    }

    public function getPret(): ?string
    {
        return $this->pret;
    }

    public function setPret(string $pret): static
    {
        $this->pret = $pret;

        return $this;
    }

    public function getModalitateSustinere(): ?ModalitateSustinere
    {
        return $this->modalitateSustinere;
    }

    public function setModalitateSustinere(?ModalitateSustinere $modalitateSustinere): static
    {
        $this->modalitateSustinere = $modalitateSustinere;

        return $this;
    }

    // Datele trimise ca JSON catre frontend
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'denumire' => $this->denumire,
            'durata' => $this->durata,
            'pret' => $this->pret,
            'modalitateSustinere' => [
                'id' => $this->modalitateSustinere?->getId(),
                'nume' => $this->modalitateSustinere?->getNume(),
            ],
        ];
    }
}