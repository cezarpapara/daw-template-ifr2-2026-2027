<?php

namespace App\Controller;

use App\Entity\Appointment;
use App\Repository\AppointmentRepository;
use Doctrine\ORM\EntityManagerInterface;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[OA\Tag(name: 'Appointments')]
final class AppointmentController extends AbstractController
{
    private const EXAMPLE = [
        'clientName' => 'Andrei Ionescu',
        'phone' => '0740123456',
        'service' => 'Tuns + Aranjat barbă',
        'appointmentDate' => '2026-12-20T14:30',
        'status' => 'Nouă',
        'notes' => 'Client fidel',
    ];

    public function __construct(
        private EntityManagerInterface $em,
        private AppointmentRepository $appointments,
        private ValidatorInterface $validator,
    ) {
    }

    #[Route('/api/appointments', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $status = trim((string) $request->query->get('status', ''));
        $criteria = $status !== '' ? ['status' => $status] : [];

        $items = $this->appointments->findBy($criteria, ['appointmentDate' => 'ASC']);

        return $this->json(array_map(fn (Appointment $a) => $a->toArray(), $items));
    }

    #[Route('/api/appointments/{id<\d+>}', methods: ['GET'])]
    public function show(int $id): JsonResponse
    {
        $appointment = $this->appointments->find($id);
        if (!$appointment) {
            return $this->json(['error' => 'Programarea nu există.'], 404);
        }

        return $this->json($appointment->toArray());
    }

    #[Route('/api/appointments', methods: ['POST'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function create(Request $request): JsonResponse
    {
        $appointment = new Appointment();
        $errors = $this->fill($appointment, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }

        $this->em->persist($appointment);
        $this->em->flush();

        return $this->json($appointment->toArray(), 201);
    }

    #[Route('/api/appointments/{id<\d+>}', methods: ['PUT'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function update(int $id, Request $request): JsonResponse
    {
        $appointment = $this->appointments->find($id);
        if (!$appointment) {
            return $this->json(['error' => 'Programarea nu există.'], 404);
        }

        $errors = $this->fill($appointment, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }

        $this->em->flush();

        return $this->json($appointment->toArray());
    }

    #[Route('/api/appointments/{id<\d+>}', methods: ['DELETE'])]
    public function delete(int $id): Response
    {
        $appointment = $this->appointments->find($id);
        if (!$appointment) {
            return $this->json(['error' => 'Programarea nu există.'], 404);
        }

        $this->em->remove($appointment);
        $this->em->flush();

        return new Response(null, 204);
    }

    private function fill(Appointment $appointment, Request $request): array
    {
        try {
            $data = $request->toArray();
        } catch (JsonException) {
            return ['body' => 'Corpul cererii trebuie să fie un obiect JSON valid.'];
        }

        $clientName = is_string($data['clientName'] ?? null) ? trim($data['clientName']) : '';
        $phone = is_string($data['phone'] ?? null) ? trim($data['phone']) : '';
        $service = is_string($data['service'] ?? null) ? trim($data['service']) : '';
        $status = is_string($data['status'] ?? null) && trim($data['status']) !== ''
            ? trim($data['status'])
            : 'Nouă';
        $notes = is_string($data['notes'] ?? null) ? trim($data['notes']) : '';

        $rawDate = is_string($data['appointmentDate'] ?? null) ? trim($data['appointmentDate']) : '';
        $parsedDate = null;
        if ($rawDate !== '') {
            try {
                $parsedDate = new \DateTimeImmutable($rawDate);
            } catch (\Exception) {
                $parsedDate = null;
            }
        }

        $appointment->setClientName($clientName)
            ->setPhone($phone)
            ->setService($service)
            ->setAppointmentDate($parsedDate)
            ->setStatus($status)
            ->setNotes($notes === '' ? null : $notes);

        $errors = [];
        foreach ($this->validator->validate($appointment) as $violation) {
            $errors[$violation->getPropertyPath()] = $violation->getMessage();
        }

        return $errors;
    }
}