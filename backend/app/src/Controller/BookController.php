<?php

namespace App\Controller;

use App\Entity\Book;
use App\Repository\BookRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/books')]
class BookController
{
    public function __construct(
        private EntityManagerInterface $em,
        private BookRepository $books,
        private ValidatorInterface $validator,
    ) {
    }

    #[Route('', methods: ['GET'])]
    public function index(): JsonResponse
    {
        $books = array_map(
            fn (Book $book) => $book->toArray(),
            $this->books->findBy([], ['id' => 'DESC'])
        );

        return new JsonResponse($books);
    }

    #[Route('/{id}', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function show(int $id): JsonResponse
    {
        $book = $this->books->find($id);

        if (!$book) {
            return new JsonResponse(
                ['message' => 'Cartea nu a fost găsită.'],
                Response::HTTP_NOT_FOUND
            );
        }

        return new JsonResponse($book->toArray());
    }

    #[Route('', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $book = new Book();
        $errors = $this->fill($book, $request);

        if ($errors !== []) {
            return new JsonResponse(
                [
                    'message' => 'Datele introduse nu sunt valide.',
                    'fields' => $errors,
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        $this->em->persist($book);
        $this->em->flush();

        return new JsonResponse(
            $book->toArray(),
            Response::HTTP_CREATED
        );
    }

    #[Route('/{id}', requirements: ['id' => '\d+'], methods: ['PUT'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $book = $this->books->find($id);

        if (!$book) {
            return new JsonResponse(
                ['message' => 'Cartea nu a fost găsită.'],
                Response::HTTP_NOT_FOUND
            );
        }

        $errors = $this->fill($book, $request);

        if ($errors !== []) {
            return new JsonResponse(
                [
                    'message' => 'Datele introduse nu sunt valide.',
                    'fields' => $errors,
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        $this->em->flush();

        return new JsonResponse($book->toArray());
    }

    #[Route('/{id}', requirements: ['id' => '\d+'], methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $book = $this->books->find($id);

        if (!$book) {
            return new JsonResponse(
                ['message' => 'Cartea nu a fost găsită.'],
                Response::HTTP_NOT_FOUND
            );
        }

        $this->em->remove($book);
        $this->em->flush();

        return new JsonResponse(null, Response::HTTP_NO_CONTENT);
    }

    private function fill(Book $book, Request $request): array
    {
        try {
            $data = $request->toArray();
        } catch (JsonException) {
            return [
                'body' => 'Corpul cererii trebuie să fie un obiect JSON valid.',
            ];
        }

        $title = is_string($data['title'] ?? null)
            ? trim($data['title'])
            : '';

        $author = is_string($data['author'] ?? null)
            ? trim($data['author'])
            : '';

        $publicationYear = is_int($data['publicationYear'] ?? null)
            ? $data['publicationYear']
            : 0;

        $status = is_string($data['status'] ?? null)
            ? trim($data['status'])
            : '';

        $book->setTitle($title)
            ->setAuthor($author)
            ->setPublicationYear($publicationYear)
            ->setStatus($status);

        $errors = [];

        foreach ($this->validator->validate($book) as $violation) {
            $errors[$violation->getPropertyPath()] =
                $violation->getMessage();
        }

        return $errors;
    }
}
