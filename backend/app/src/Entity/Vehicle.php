<?php

namespace App\Entity;

use App\Repository\VehicleRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Bridge\Doctrine\Validator\Constraints\UniqueEntity;
use Symfony\Component\Validator\Constraints as Assert;

// Tabela "vehicle"
#[ORM\Entity(repositoryClass: VehicleRepository::class)]
#[UniqueEntity(fields: ['plate'], message: 'Există deja un vehicul cu acest număr de înmatriculare.')]
class Vehicle
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    #[Assert\NotBlank(message: 'Marca este obligatorie.')]
    #[Assert\Length(max: 50, maxMessage: 'Marca are cel mult {{ limit }} caractere.')]
    private ?string $make = null;

    #[ORM\Column(length: 50)]
    #[Assert\NotBlank(message: 'Modelul este obligatoriu.')]
    #[Assert\Length(max: 50, maxMessage: 'Modelul are cel mult {{ limit }} caractere.')]
    private ?string $model = null;

    #[ORM\Column]
    #[Assert\NotNull(message: 'Anul este obligatoriu.')]
    #[Assert\Range(min: 1950, max: 2100, notInRangeMessage: 'Anul trebuie să fie între {{ min }} și {{ max }}.')]
    private ?int $year = null;

    #[ORM\Column(length: 20, unique: true)]
    #[Assert\NotBlank(message: 'Numărul de înmatriculare este obligatoriu.')]
    #[Assert\Length(max: 20, maxMessage: 'Numărul de înmatriculare are cel mult {{ limit }} caractere.')]
    private ?string $plate = null;

    // Seria de sasiu (VIN): optionala, 17 caractere cand este completata
    #[ORM\Column(length: 17, nullable: true)]
    #[Assert\Length(min: 17, max: 17, exactMessage: 'Seria de șasiu (VIN) are exact {{ limit }} caractere.')]
    private ?string $vin = null;

    // Un vehicul are mai multe interventii de service (relatie 1 - N)
    /** @var Collection<int, ServiceEntry> */
    #[ORM\OneToMany(targetEntity: ServiceEntry::class, mappedBy: 'vehicle')]
    private Collection $serviceEntries;

    public function __construct()
    {
        $this->serviceEntries = new ArrayCollection();
    }

    public function getId(): ?int { return $this->id; }
    public function getMake(): ?string { return $this->make; }
    public function getModel(): ?string { return $this->model; }
    public function getYear(): ?int { return $this->year; }
    public function getPlate(): ?string { return $this->plate; }
    public function getVin(): ?string { return $this->vin; }

    /** @return Collection<int, ServiceEntry> */
    public function getServiceEntries(): Collection { return $this->serviceEntries; }

    public function setMake(string $make): static { $this->make = $make; return $this; }
    public function setModel(string $model): static { $this->model = $model; return $this; }
    public function setYear(?int $year): static { $this->year = $year; return $this; }
    public function setPlate(string $plate): static { $this->plate = $plate; return $this; }
    public function setVin(?string $vin): static { $this->vin = $vin; return $this; }

    public function toArray(): array
    {
        $total = 0.0;
        foreach ($this->serviceEntries as $entry) {
            $total += (float) $entry->getCost();
        }

        return [
            'id' => $this->id,
            'make' => $this->make,
            'model' => $this->model,
            'year' => $this->year,
            'plate' => $this->plate,
            'vin' => $this->vin,
            'serviceCount' => $this->serviceEntries->count(),
            'totalCost' => number_format($total, 2, '.', ''),
        ];
    }
}
