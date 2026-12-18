<?php

namespace App\Controller;

use App\Algorithm\Coding\HammingCode;
use App\Algorithm\Coding\HuffmanCoder;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/coding', name: 'api_coding_')]
final class CodingController extends AbstractController
{
    #[Route('/hamming/encode', name: 'hamming_encode', methods: ['POST'])]
    public function hammingEncode(Request $request, HammingCode $hammingCode): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $bits = $data['bits'] ?? '';

        try {
            $encoded = $hammingCode->encode($bits);
            return $this->json(['success' => true, 'encoded' => $encoded]);
        } catch (\InvalidArgumentException $e) {
            return $this->json(['success' => false, 'error' => $e->getMessage()], 400);
        }
    }

    #[Route('/hamming/decode', name: 'hamming_decode', methods: ['POST'])]
    public function hammingDecode(Request $request, HammingCode $hammingCode): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $received = $data['received'] ?? '';

        try {
            $result = $hammingCode->decode($received);
            return $this->json(['success' => true, 'result' => $result]);
        } catch (\InvalidArgumentException $e) {
            return $this->json(['success' => false, 'error' => $e->getMessage()], 400);
        }
    }

    #[Route('/huffman/encode', name: 'huffman_encode', methods: ['POST'])]
    public function huffmanEncode(Request $request, HuffmanCoder $huffmanCoder): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $text = $data['text'] ?? '';

        try {
            $result = $huffmanCoder->encode($text);
            return $this->json(['success' => true, 'result' => $result]);
        } catch (\InvalidArgumentException $e) {
            return $this->json(['success' => false, 'error' => $e->getMessage()], 400);
        }
    }
}