<?php

namespace App\Entity;

use App\Repository\ModalitateSustinereRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: ModalitateSustinereRepository::class)]
class ModalitateSustinere
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    // Valori posibile: fizic, on-line, hibrid
    #[ORM\Column(length: 50, unique: true)]
    private ?string $nume = null;

    /**
     * @var Collection<int, Curs>
     */
    #[ORM\OneToMany(targetEntity: Curs::class, mappedBy: 'modalitateSustinere')]
    private Collection $cursuri;

    public function __construct()
    {
        $this->cursuri = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getNume(): ?string
    {
        return $this->nume;
    }

    public function setNume(string $nume): static
    {
        $this->nume = $nume;

        return $this;
    }

    /**
     * @return Collection<int, Curs>
     */
    public function getCursuri(): Collection
    {
        return $this->cursuri;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'nume' => $this->nume,
        ];
    }
}