<?php

namespace App\Entity;

use App\Repository\ServiceEntryRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

// Tabela "service_entry": o interventie de service pentru un vehicul
#[ORM\Entity(repositoryClass: ServiceEntryRepository::class)]
class ServiceEntry
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::DATE_IMMUTABLE)]
    #[Assert\NotNull(message: 'Data este obligatorie și trebuie să fie validă (AAAA-LL-ZZ).')]
    #[Assert\LessThanOrEqual('today', message: 'Data nu poate fi în viitor.')]
    private ?\DateTimeImmutable $date = null;

    #[ORM\Column]
    #[Assert\NotNull(message: 'Kilometrajul este obligatoriu.')]
    #[Assert\PositiveOrZero(message: 'Kilometrajul nu poate fi negativ.')]
    private ?int $mileage = null;

    #[ORM\Column(length: 50)]
    #[Assert\NotBlank(message: 'Tipul intervenției este obligatoriu.')]
    #[Assert\Length(max: 50, maxMessage: 'Tipul are cel mult {{ limit }} caractere.')]
    private ?string $type = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    #[Assert\Length(max: 1000, maxMessage: 'Descrierea are cel mult {{ limit }} caractere.')]
    private ?string $description = null;

    // Costul se pastreaza ca DECIMAL(10,2); in PHP este un string (ex: "350.00")
    #[ORM\Column(type: Types::DECIMAL, precision: 10, scale: 2)]
    #[Assert\NotBlank(message: 'Costul trebuie să fie un număr.')]
    #[Assert\PositiveOrZero(message: 'Costul nu poate fi negativ.')]
    private ?string $cost = null;

    #[ORM\Column(length: 100, nullable: true)]
    #[Assert\Length(max: 100, maxMessage: 'Atelierul are cel mult {{ limit }} caractere.')]
    private ?string $workshop = null;

    // Mai multe interventii apartin unui vehicul (relatie N - 1)
    #[ORM\ManyToOne(inversedBy: 'serviceEntries')]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    #[Assert\NotNull(message: 'Vehiculul indicat nu există.')]
    private ?Vehicle $vehicle = null;

    public function getId(): ?int { return $this->id; }
    public function getDate(): ?\DateTimeImmutable { return $this->date; }
    public function getMileage(): ?int { return $this->mileage; }
    public function getType(): ?string { return $this->type; }
    public function getDescription(): ?string { return $this->description; }
    public function getCost(): ?string { return $this->cost; }
    public function getWorkshop(): ?string { return $this->workshop; }
    public function getVehicle(): ?Vehicle { return $this->vehicle; }

    public function setDate(?\DateTimeImmutable $date): static { $this->date = $date; return $this; }
    public function setMileage(?int $mileage): static { $this->mileage = $mileage; return $this; }
    public function setType(string $type): static { $this->type = $type; return $this; }
    public function setDescription(?string $description): static { $this->description = $description; return $this; }
    public function setCost(?string $cost): static { $this->cost = $cost; return $this; }
    public function setWorkshop(?string $workshop): static { $this->workshop = $workshop; return $this; }
    public function setVehicle(?Vehicle $vehicle): static { $this->vehicle = $vehicle; return $this; }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'date' => $this->date?->format('Y-m-d'),
            'mileage' => $this->mileage,
            'type' => $this->type,
            'description' => $this->description,
            'cost' => $this->cost,
            'workshop' => $this->workshop,
            'vehicleId' => $this->vehicle?->getId(),
        ];
    }
}
