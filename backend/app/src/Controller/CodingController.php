<?php

namespace App\Controller;

use App\Algorithm\Coding\HuffmanCoder;
use App\Algorithm\Coding\HammingCode;
use OpenApi\Attributes as OA;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[OA\Tag(name: 'Algoritmi - coduri')]
class CodingController extends AbstractController
{
    #[Route(
        '/api/algorithms/coding/huffman',
        name: 'coding_huffman',
        methods: ['POST']
    )]
    #[OA\RequestBody(
        required: true,
        content: new OA\JsonContent(
            required: ['text'],
            properties: [
                new OA\Property(
                    property: 'text',
                    type: 'string',
                    example: 'MISSISSIPPI'
                ),
            ]
        )
    )]
    #[OA\Response(
        response: 200,
        description: 'Codurile Huffman si textul codificat'
    )]
    #[OA\Response(
        response: 400,
        description: 'Text invalid'
    )]
    public function huffman(
        Request $request,
        HuffmanCoder $coder
    ): JsonResponse {
        $data = json_decode(
            $request->getContent(),
            true
        ) ?? [];

        $text = (string) ($data['text'] ?? '');

        if (mb_strlen($text) > 10000) {
            return $this->json(
                [
                    'error' => 'Textul poate avea cel mult 10000 de caractere.',
                ],
                Response::HTTP_BAD_REQUEST
            );
        }

        try {
            $result = $coder->encode($text);
        } catch (\InvalidArgumentException $exception) {
            return $this->json(
                ['error' => $exception->getMessage()],
                Response::HTTP_BAD_REQUEST
            );
        }

        $result['decodedOk'] =
            $coder->decode(
                $result['encoded'],
                $result['tree']
            ) === $text;

        return $this->json($result);
    }
     #[Route(
        '/api/algorithms/coding/hamming',
        name: 'api_algorithms_coding_hamming',
        methods: ['POST']
    )]
    public function hamming(
        Request $request,
        HammingCode $coder
    ): JsonResponse {
        $payload = $request->toArray();

        $data = (string) ($payload['data'] ?? '');
        $received = (string) ($payload['received'] ?? '');

        try {
            $encoded = $coder->encode($data);

            if ($received === '') {
                $received = $encoded;
            }

            $decoded = $coder->decode($received);
        } catch (\InvalidArgumentException $exception) {
            return $this->json(
                ['error' => $exception->getMessage()],
                Response::HTTP_BAD_REQUEST
            );
        }

        return $this->json([
            'data' => $data,
            'encoded' => $encoded,
            'received' => $received,
            'decoded' => $decoded,
        ]);
    }

}
