<?php

namespace App\Entity;

use App\Repository\AppointmentRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: AppointmentRepository::class)]
class Appointment
{
    public const STATUSES = ['Nouă', 'Confirmată', 'Finalizată', 'Anulată'];

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 100)]
    #[Assert\NotBlank(message: 'Numele clientului este obligatoriu.')]
    #[Assert\Length(
        min: 2,
        max: 100,
        minMessage: 'Numele trebuie să aibă cel puțin {{ limit }} caractere.',
        maxMessage: 'Cel mult {{ limit }} caractere.'
    )]
    private ?string $clientName = null;

    #[ORM\Column(length: 20)]
    #[Assert\NotBlank(message: 'Numărul de telefon este obligatoriu.')]
    #[Assert\Regex(
        pattern: '/^[0-9+\-\s]{7,20}$/',
        message: 'Introduceți un număr de telefon valid (7–20 cifre).'
    )]
    private ?string $phone = null;

    #[ORM\Column(length: 100)]
    #[Assert\NotBlank(message: 'Serviciul este obligatoriu.')]
    #[Assert\Length(
        min: 2,
        max: 100,
        minMessage: 'Serviciul trebuie să aibă cel puțin {{ limit }} caractere.',
        maxMessage: 'Cel mult {{ limit }} caractere.'
    )]
    private ?string $service = null;

    #[ORM\Column(type: Types::DATETIME_IMMUTABLE)]
    #[Assert\NotNull(message: 'Data și ora programării sunt obligatorii.')]
    private ?\DateTimeImmutable $appointmentDate = null;

    #[ORM\Column(length: 20)]
    #[Assert\Choice(
        choices: self::STATUSES,
        message: 'Statusul ales nu este valid.'
    )]
    private string $status = 'Nouă';

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    #[Assert\Length(
        max: 500,
        maxMessage: 'Observațiile pot avea cel mult {{ limit }} caractere.'
    )]
    private ?string $notes = null;

    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }
    public function getClientName(): ?string { return $this->clientName; }
    public function getPhone(): ?string { return $this->phone; }
    public function getService(): ?string { return $this->service; }
    public function getAppointmentDate(): ?\DateTimeImmutable { return $this->appointmentDate; }
    public function getStatus(): string { return $this->status; }
    public function getNotes(): ?string { return $this->notes; }
    public function getCreatedAt(): ?\DateTimeImmutable { return $this->createdAt; }

    public function setClientName(string $clientName): static
    {
        $this->clientName = $clientName;
        return $this;
    }

    public function setPhone(string $phone): static
    {
        $this->phone = $phone;
        return $this;
    }

    public function setService(string $service): static
    {
        $this->service = $service;
        return $this;
    }

    public function setAppointmentDate(?\DateTimeImmutable $appointmentDate): static
    {
        $this->appointmentDate = $appointmentDate;
        return $this;
    }

    public function setStatus(string $status): static
    {
        $this->status = $status;
        return $this;
    }

    public function setNotes(?string $notes): static
    {
        $this->notes = $notes;
        return $this;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'clientName' => $this->clientName,
            'phone' => $this->phone,
            'service' => $this->service,
            'appointmentDate' => $this->appointmentDate?->format('Y-m-d\TH:i'),
            'status' => $this->status,
            'notes' => $this->notes,
            'createdAt' => $this->createdAt?->format('Y-m-d H:i'),
        ];
    }
}