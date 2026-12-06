<?php

namespace App\Controller;

use App\Entity\Curs;
use App\Repository\CursRepository;
use App\Repository\ModalitateSustinereRepository;
use Doctrine\ORM\EntityManagerInterface;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/cursuri')]
#[OA\Tag(name: 'Oferta Cursuri')]
class CursController extends AbstractController
{
    // GET /api/cursuri -> lista tuturor cursurilor
    #[Route('', name: 'curs_list', methods: ['GET'])]
    #[OA\Response(response: 200, description: 'Lista cursurilor')]
    public function list(CursRepository $cursRepository): JsonResponse
    {
        $cursuri = $cursRepository->findAllWithModalitate();

        return $this->json(array_map(fn (Curs $curs) => $curs->toArray(), $cursuri));
    }

    // GET /api/cursuri/5 -> un singur curs, dupa id
    #[Route('/{id}', name: 'curs_show', methods: ['GET'], requirements: ['id' => '\d+'])]
    #[OA\Response(response: 200, description: 'Cursul cerut')]
    #[OA\Response(response: 404, description: 'Cursul nu exista')]
    public function show(int $id, CursRepository $cursRepository): JsonResponse
    {
        $curs = $cursRepository->find($id);

        if ($curs === null) {
            return $this->json(['error' => 'Cursul nu exista.'], Response::HTTP_NOT_FOUND);
        }

        return $this->json($curs->toArray());
    }

    // POST /api/cursuri -> adauga un curs nou
    #[Route('', name: 'curs_create', methods: ['POST'])]
    #[OA\RequestBody(
        required: true,
        content: new OA\JsonContent(
            required: ['denumire', 'durata', 'pret', 'modalitateId'],
            properties: [
                new OA\Property(property: 'denumire', type: 'string', example: 'Dezvoltare Web cu Symfony si React'),
                new OA\Property(property: 'durata', type: 'integer', example: 40),
                new OA\Property(property: 'pret', type: 'string', example: '1200.00'),
                new OA\Property(property: 'modalitateId', type: 'integer', example: 1),
            ]
        )
    )]
    #[OA\Response(response: 201, description: 'Cursul a fost creat')]
    #[OA\Response(response: 400, description: 'Date invalide')]
    public function create(
        Request $request,
        ModalitateSustinereRepository $modalitateRepository,
        EntityManagerInterface $entityManager,
    ): JsonResponse {
        $data = json_decode($request->getContent(), true) ?? [];

        $denumire = trim($data['denumire'] ?? '');
        $durata = $data['durata'] ?? null;
        $pret = $data['pret'] ?? null;
        $modalitate = $modalitateRepository->find($data['modalitateId'] ?? 0);

        if ($denumire === '') {
            return $this->json(['error' => 'Denumirea cursului este obligatorie.'], Response::HTTP_BAD_REQUEST);
        }
        if (!is_numeric($durata) || (int) $durata <= 0) {
            return $this->json(['error' => 'Durata trebuie sa fie un numar intreg pozitiv (in ore).'], Response::HTTP_BAD_REQUEST);
        }
        if (!is_numeric($pret) || (float) $pret < 0) {
            return $this->json(['error' => 'Pretul trebuie sa fie un numar pozitiv.'], Response::HTTP_BAD_REQUEST);
        }
        if ($modalitate === null) {
            return $this->json(['error' => 'Modalitatea de sustinere aleasa nu exista.'], Response::HTTP_BAD_REQUEST);
        }

        $curs = new Curs();
        $curs->setDenumire($denumire);
        $curs->setDurata((int) $durata);
        $curs->setPret(number_format((float) $pret, 2, '.', ''));
        $curs->setModalitateSustinere($modalitate);

        $entityManager->persist($curs);
        $entityManager->flush();

        return $this->json($curs->toArray(), Response::HTTP_CREATED);
    }

    // PUT /api/cursuri/5 -> modifica un curs existent
    #[Route('/{id}', name: 'curs_update', methods: ['PUT'], requirements: ['id' => '\d+'])]
    #[OA\Response(response: 200, description: 'Cursul a fost actualizat')]
    #[OA\Response(response: 400, description: 'Date invalide')]
    #[OA\Response(response: 404, description: 'Cursul nu exista')]
    public function update(
        int $id,
        Request $request,
        CursRepository $cursRepository,
        ModalitateSustinereRepository $modalitateRepository,
        EntityManagerInterface $entityManager,
    ): JsonResponse {
        $curs = $cursRepository->find($id);
        if ($curs === null) {
            return $this->json(['error' => 'Cursul nu exista.'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true) ?? [];

        $denumire = trim($data['denumire'] ?? '');
        $durata = $data['durata'] ?? null;
        $pret = $data['pret'] ?? null;
        $modalitate = $modalitateRepository->find($data['modalitateId'] ?? 0);

        if ($denumire === '') {
            return $this->json(['error' => 'Denumirea cursului este obligatorie.'], Response::HTTP_BAD_REQUEST);
        }
        if (!is_numeric($durata) || (int) $durata <= 0) {
            return $this->json(['error' => 'Durata trebuie sa fie un numar intreg pozitiv (in ore).'], Response::HTTP_BAD_REQUEST);
        }
        if (!is_numeric($pret) || (float) $pret < 0) {
            return $this->json(['error' => 'Pretul trebuie sa fie un numar pozitiv.'], Response::HTTP_BAD_REQUEST);
        }
        if ($modalitate === null) {
            return $this->json(['error' => 'Modalitatea de sustinere aleasa nu exista.'], Response::HTTP_BAD_REQUEST);
        }

        $curs->setDenumire($denumire);
        $curs->setDurata((int) $durata);
        $curs->setPret(number_format((float) $pret, 2, '.', ''));
        $curs->setModalitateSustinere($modalitate);

        $entityManager->flush();

        return $this->json($curs->toArray());
    }

    // DELETE /api/cursuri/5 -> sterge un curs
    #[Route('/{id}', name: 'curs_delete', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    #[OA\Response(response: 204, description: 'Cursul a fost sters')]
    #[OA\Response(response: 404, description: 'Cursul nu exista')]
    public function delete(int $id, CursRepository $cursRepository, EntityManagerInterface $entityManager): Response
    {
        $curs = $cursRepository->find($id);

        if ($curs === null) {
            return $this->json(['error' => 'Cursul nu exista.'], Response::HTTP_NOT_FOUND);
        }

        $entityManager->remove($curs);
        $entityManager->flush();

        return new Response(null, Response::HTTP_NO_CONTENT);
    }
}