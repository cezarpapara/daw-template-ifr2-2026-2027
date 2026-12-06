<?php

namespace App\Controller;

use App\Entity\ModalitateSustinere;
use App\Repository\ModalitateSustinereRepository;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/modalitati')]
#[OA\Tag(name: 'Modalități de susținere')]
class ModalitateSustinereController extends AbstractController
{
    #[Route('', name: 'modalitate_list', methods: ['GET'])]
    #[OA\Response(response: 200, description: 'Lista modalităților de susținere')]
    public function list(ModalitateSustinereRepository $repository): JsonResponse
    {
        $modalitati = $repository->findBy([], ['id' => 'ASC']);

        return $this->json(array_map(fn (ModalitateSustinere $m) => $m->toArray(), $modalitati));
    }
}