<?php

namespace App\Controller;

use App\Entity\Vehicle;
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

#[OA\Tag(name: 'Vehicule')]
final class VehicleController extends AbstractController
{
    private const EXAMPLE = ['make' => 'BMW', 'model' => '320d', 'year' => 2012,
        'plate' => 'BC 12 ABC', 'vin' => null];

    public function __construct(
        private EntityManagerInterface $em,
        private VehicleRepository $vehicles,
        private ValidatorInterface $validator,
    ) {
    }

    #[Route('/api/vehicles', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $items = $this->vehicles->findBy([], ['make' => 'ASC', 'model' => 'ASC']);
        return $this->json(array_map(fn (Vehicle $v) => $v->toArray(), $items));
    }

    #[Route('/api/vehicles/{id<\d+>}', methods: ['GET'])]
    public function show(int $id): JsonResponse
    {
        $vehicle = $this->vehicles->find($id);
        if (!$vehicle) {
            return $this->json(['error' => 'Vehiculul nu există.'], 404);
        }
        return $this->json($vehicle->toArray());
    }

    #[Route('/api/vehicles', methods: ['POST'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function create(Request $request): JsonResponse
    {
        $vehicle = new Vehicle();
        $errors = $this->fill($vehicle, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }
        $this->em->persist($vehicle);
        $this->em->flush();
        return $this->json($vehicle->toArray(), 201);
    }

    #[Route('/api/vehicles/{id<\d+>}', methods: ['PUT'])]
    #[OA\RequestBody(content: new OA\JsonContent(example: self::EXAMPLE))]
    public function update(int $id, Request $request): JsonResponse
    {
        $vehicle = $this->vehicles->find($id);
        if (!$vehicle) {
            return $this->json(['error' => 'Vehiculul nu există.'], 404);
        }
        $errors = $this->fill($vehicle, $request);
        if ($errors) {
            return $this->json(['errors' => $errors], 400);
        }
        $this->em->flush();
        return $this->json($vehicle->toArray());
    }

    // Intervențiile vehiculului se șterg automat (ON DELETE CASCADE)
    #[Route('/api/vehicles/{id<\d+>}', methods: ['DELETE'])]
    public function delete(int $id): Response
    {
        $vehicle = $this->vehicles->find($id);
        if (!$vehicle) {
            return $this->json(['error' => 'Vehiculul nu există.'], 404);
        }
        $this->em->remove($vehicle);
        $this->em->flush();
        return new Response(null, 204);
    }

    // Completează vehiculul din JSON și îl validează; întoarce erorile (câmp => mesaj).
    private function fill(Vehicle $vehicle, Request $request): array
    {
        try {
            $data = $request->toArray();
        } catch (JsonException) {
            return ['body' => 'Corpul cererii trebuie să fie un obiect JSON valid.'];
        }
        $text = fn (string $key): string => is_string($data[$key] ?? null) ? trim($data[$key]) : '';
        $vin = strtoupper($text('vin'));
        $vehicle->setMake($text('make'))
            ->setModel($text('model'))
            ->setYear(is_int($data['year'] ?? null) ? $data['year'] : null)
            ->setPlate(strtoupper(preg_replace('/\s+/', ' ', $text('plate'))))
            ->setVin($vin === '' ? null : $vin);

        $errors = [];
        foreach ($this->validator->validate($vehicle) as $violation) {
            $errors[$violation->getPropertyPath()] = $violation->getMessage();
        }
        return $errors;
    }
}
