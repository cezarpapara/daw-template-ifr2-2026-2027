<?php

namespace App\Controller;

use App\Entity\Worksheet;
use App\Repository\WorksheetRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/worksheets')]
class WorksheetController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function index(WorksheetRepository $repository): JsonResponse
    {
        $worksheets = $repository->findAll();

        $data = array_map(fn (Worksheet $worksheet) => [
            'id' => $worksheet->getId(),
            'title' => $worksheet->getTitle(),
            'grade' => $worksheet->getGrade(),
            'chapter' => $worksheet->getChapter(),
            'description' => $worksheet->getDescription(),
            'pdfUrl' => $worksheet->getPdfUrl(),
        ], $worksheets);

        return $this->json($data);
    }
}