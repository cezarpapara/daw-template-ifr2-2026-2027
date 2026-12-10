<?php

namespace App\Controller;

use App\Entity\Workout;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/workouts')]
class WorkoutController extends AbstractController
{
    #[Route('', name: 'workouts_list', methods: ['GET'])]
    public function list(EntityManagerInterface $em): JsonResponse
    {
        $workouts = $em->getRepository(Workout::class)->findBy([], ['id' => 'DESC']);
        $data = array_map(fn(Workout $w) => $this->serialize($w), $workouts);

        return $this->json($data, 200);
    }

    #[Route('', name: 'workouts_create', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $payload = json_decode($request->getContent(), true);
        if (!is_array($payload)) {
            return $this->json(['error' => 'Format JSON invalid.'], 400);
        }

        $errors = $this->validatePayload($payload);
        if (!empty($errors)) {
            return $this->json(['error' => implode(' ', $errors), 'errors' => $errors], 400);
        }

        $workout = new Workout();
        $this->applyPayload($workout, $payload);

        $em->persist($workout);
        $em->flush();

        return $this->json([
            'message' => 'Antrenamentul a fost adăugat cu succes.',
            'data' => $this->serialize($workout),
        ], 201);
    }

    #[Route('/{id}', name: 'workouts_update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, EntityManagerInterface $em): JsonResponse
    {
        $workout = $em->getRepository(Workout::class)->find($id);
        if (!$workout) {
            return $this->json(['error' => 'Antrenamentul nu a fost găsit.'], 404);
        }

        $payload = json_decode($request->getContent(), true);
        if (!is_array($payload)) {
            return $this->json(['error' => 'Format JSON invalid.'], 400);
        }

        $errors = $this->validatePayload($payload);
        if (!empty($errors)) {
            return $this->json(['error' => implode(' ', $errors), 'errors' => $errors], 400);
        }

        $this->applyPayload($workout, $payload);
        $em->flush();

        return $this->json([
            'message' => 'Antrenamentul a fost actualizat cu succes.',
            'data' => $this->serialize($workout),
        ], 200);
    }

    #[Route('/{id}', name: 'workouts_delete', methods: ['DELETE'])]
    public function delete(int $id, EntityManagerInterface $em): JsonResponse
    {
        $workout = $em->getRepository(Workout::class)->find($id);
        if (!$workout) {
            return $this->json(['error' => 'Antrenamentul nu a fost găsit.'], 404);
        }

        $em->remove($workout);
        $em->flush();

        return $this->json([
            'message' => 'Antrenamentul a fost șters cu succes.',
        ], 200);
    }

    private function validatePayload(array $payload): array
    {
        $errors = [];

        $title = trim((string)($payload['title'] ?? ''));
        if ($title === '') {
            $errors[] = 'Titlul antrenamentului este obligatoriu.';
        }

        $duration = $payload['durationMinutes'] ?? null;
        if (!is_numeric($duration) || (int)$duration <= 0) {
            $errors[] = 'Durata trebuie să fie un număr mai mare de 0 minute.';
        }

        $date = trim((string)($payload['workoutDate'] ?? ''));
        if ($date === '') {
            $errors[] = 'Data antrenamentului este obligatorie.';
        }

        return $errors;
    }

    private function applyPayload(Workout $workout, array $payload): void
    {
        $workout->setTitle(trim((string)$payload['title']));
        $workout->setCategory(trim((string)($payload['category'] ?? 'General')) ?: 'General');
        $workout->setDurationMinutes((int)$payload['durationMinutes']);
        $workout->setWorkoutDate(trim((string)$payload['workoutDate']));

        $notes = isset($payload['notes']) ? trim((string)$payload['notes']) : null;
        $workout->setNotes($notes !== '' ? $notes : null);
    }
    private function serialize(Workout $workout): array
    {
        return [
            'id' => $workout->getId(),
            'title' => $workout->getTitle(),
            'category' => $workout->getCategory(),
            'durationMinutes' => $workout->getDurationMinutes(),
            'workoutDate' => $workout->getWorkoutDate(),
            'notes' => $workout->getNotes(),
        ];
    }
}

