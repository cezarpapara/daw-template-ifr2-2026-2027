<?php

namespace App\Entity;

use App\Repository\BookRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: BookRepository::class)]
class Book
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 150)]
    #[Assert\NotBlank(message: 'Titlul este obligatoriu.')]
    #[Assert\Length(
        max: 150,
        maxMessage: 'Titlul poate avea cel mult {{ limit }} de caractere.'
    )]
    private ?string $title = null;

    #[ORM\Column(length: 120)]
    #[Assert\NotBlank(message: 'Autorul este obligatoriu.')]
    #[Assert\Length(
        max: 120,
        maxMessage: 'Autorul poate avea cel mult {{ limit }} de caractere.'
    )]
    private ?string $author = null;

    #[ORM\Column]
    #[Assert\Range(
        min: 1000,
        max: 2100,
        notInRangeMessage: 'Anul trebuie să fie între {{ min }} și {{ max }}.'
    )]
    private ?int $publicationYear = null;

    #[ORM\Column(length: 30)]
    #[Assert\Choice(
        choices: ['De citit', 'În curs', 'Citită'],
        message: 'Selectați o stare validă.'
    )]
    private ?string $status = 'De citit';

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): ?string
    {
        return $this->title;
    }

    public function setTitle(string $title): static
    {
        $this->title = $title;

        return $this;
    }

    public function getAuthor(): ?string
    {
        return $this->author;
    }

    public function setAuthor(string $author): static
    {
        $this->author = $author;

        return $this;
    }

    public function getPublicationYear(): ?int
    {
        return $this->publicationYear;
    }

    public function setPublicationYear(int $publicationYear): static
    {
        $this->publicationYear = $publicationYear;

        return $this;
    }

    public function getStatus(): ?string
    {
        return $this->status;
    }

    public function setStatus(string $status): static
    {
        $this->status = $status;

        return $this;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'author' => $this->author,
            'publicationYear' => $this->publicationYear,
            'status' => $this->status,
        ];
    }
}
