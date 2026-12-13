<?php

namespace App\Controller;

use App\Entity\ServiceEntry;
use App\Repository\ServiceEntryRepository;
use App\Repository\VehicleRepository;
use Doctrine\ORM\EntityManagerInterface;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[OA\Tag(name: 'Intervenții service')]
final class ServiceEntryController extends AbstractController
{
    private const EXAMPLE = ['vehicleId' => 1, 'date' => '2026-11-20', 'mileage' => 250000,
        'type' => 'Revizie', 'description' => 'Schimb ulei și filtre', 'cost' => '650.00',
        'workshop' => 'Service Auto Bacău'];

    public function __construct(
        private EntityManagerInterface $em,
        private ServiceEntryRepository $entries,
        private VehicleRepository $vehicles,
        private ValidatorInterface $validator,
    ) {
    }

    #[Route('/api/vehicles/{vehicleId<\d+>}/services', methods: ['GET'])]
    public function listForVehicle(int $vehicleId): JsonResponse
    {
        if (!$this->vehicles->find($vehicleId)) {
            return $this->json(['error' => 'Vehiculul nu există.'], 404);
        }
        $items = $this->entries->findBy(['vehicle' => $vehicleId], ['date' => 'DESC', 'id' => 'DESC']);
        return $this->json(array_map(fn (ServiceEntry $e) => $e->toArray(), $items));
    }

    #[Route('/api/services', methods: ['POST'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function create(Request $request): JsonResponse
    {
        $entry = new ServiceEntry();
        $errors = $this->fill($entry, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }
        $this->em->persist($entry);
        $this->em->flush();
        return $this->json($entry->toArray(), 201);
    }

    #[Route('/api/services/{id<\d+>}', methods: ['PUT'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function update(int $id, Request $request): JsonResponse
    {
        $entry = $this->entries->find($id);
        if (!$entry) {
            return $this->json(['error' => 'Intervenția nu există.'], 404);
        }
        $errors = $this->fill($entry, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }
        $this->em->flush();
        return $this->json($entry->toArray());
    }

    #[Route('/api/services/{id<\d+>}', methods: ['DELETE'])]
    public function delete(int $id): Response
    {
        $entry = $this->entries->find($id);
        if (!$entry) {
            return $this->json(['error' => 'Intervenția nu există.'], 404);
        }
        $this->em->remove($entry);
        $this->em->flush();
        return new Response(null, 204);
    }

    // Completează intervenția din JSON și o validează; întoarce erorile (câmp => mesaj).
    private function fill(ServiceEntry $entry, Request $request): array
    {
        try {
            $data = $request->toArray();
        } catch (JsonException) {
            return ['body' => 'Corpul cererii trebuie să fie un obiect JSON valid.'];
        }
        $text = fn (string $key): string => is_string($data[$key] ?? null) ? trim($data[$key]) : '';
        $date = \DateTimeImmutable::createFromFormat('!Y-m-d', $text('date'));
        $cost = $data['cost'] ?? null;
        $cost = (is_int($cost) || is_float($cost) || (is_string($cost) && is_numeric($cost)))
            ? number_format((float) $cost, 2, '.', '') : '';
        $description = $text('description');
        $workshop = $text('workshop');

        $entry->setDate($date ?: null)
            ->setMileage(is_int($data['mileage'] ?? null) ? $data['mileage'] : null)
            ->setType($text('type'))
            ->setDescription($description === '' ? null : $description)
            ->setCost($cost === '' ? null : $cost)
            ->setWorkshop($workshop === '' ? null : $workshop)
            ->setVehicle($this->vehicles->find((int) ($data['vehicleId'] ?? 0)));

        $errors = [];
        foreach ($this->validator->validate($entry) as $violation) {
            $errors[$violation->getPropertyPath()] = $violation->getMessage();
        }
        return $errors;
    }
}
