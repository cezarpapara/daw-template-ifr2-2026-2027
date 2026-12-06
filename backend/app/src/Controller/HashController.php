<?php

namespace App\Controller;

use App\Algorithm\Hashing\HashTable;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[OA\Tag(name: 'Algoritmi - dispersie')]
class HashController extends AbstractController
{
    #[Route(
        '/api/algorithms/hash',
        name: 'hash_run',
        methods: ['POST']
    )]
    #[OA\RequestBody(
        required: true,
        content: new OA\JsonContent(
            required: ['keys'],
            properties: [
                new OA\Property(
                    property: 'keys',
                    type: 'array',
                    items: new OA\Items(type: 'string'),
                    example: ['ana', 'mere', 'pere', 'prune', 'caise']
                ),
                new OA\Property(
                    property: 'capacity',
                    type: 'integer',
                    example: 4
                ),
                new OA\Property(
                    property: 'maxLoad',
                    type: 'number',
                    example: 0.75
                ),
            ]
        )
    )]
    #[OA\Response(
        response: 200,
        description: 'Galetile tabelei, factorul de incarcare si coliziunile'
    )]
    #[OA\Response(
        response: 400,
        description: 'Date invalide'
    )]
    public function run(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];

        $keys = $data['keys'] ?? null;
        $capacity = (int) ($data['capacity'] ?? 8);
        $maxLoad = (float) ($data['maxLoad'] ?? 0.75);

        if (
            !\is_array($keys)
            || $keys === []
            || \count($keys) > 1000
        ) {
            return $this->json(
                [
                    'error' => 'Campul "keys" trebuie sa fie o lista cu 1-1000 de chei (text).',
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        if (
            $capacity < 1
            || $capacity > 1024
            || $maxLoad <= 0
        ) {
            return $this->json(
                [
                    'error' => 'Capacitatea trebuie sa fie intre 1 si 1024, iar pragul pozitiv.',
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        $table = new HashTable($capacity, $maxLoad);

        foreach ($keys as $index => $key) {
            $table->put((string) $key, $index);
        }

        $hashes = [];

        foreach ($keys as $key) {
            $hashes[(string) $key] = $table->hash((string) $key);
        }

        return $this->json(
            $table->toArray() + ['hashes' => $hashes]
        );
    }
}