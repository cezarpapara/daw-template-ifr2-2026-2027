<?php

namespace App\Controller;

use App\Entity\Worksheet;
use App\Repository\WorksheetRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\Request;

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
           #[Route('', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if (!is_array($data)) {
            return $this->json([
                'error' => 'Date JSON invalide.'
            ], 400);
        }

        $title = $data['title'] ?? '';
        $grade = $data['grade'] ?? null;
        $chapter = $data['chapter'] ?? '';

        if (!is_string($title) || trim($title) === ''
            || !is_int($grade) || $grade < 5 || $grade > 8
            || !is_string($chapter) || trim($chapter) === '') {
            return $this->json([
                'error' => 'Verificați titlul, clasa și capitolul.'
            ], 400);
        }

        $worksheet = new Worksheet();
        $worksheet->setTitle(trim($title));
        $worksheet->setGrade($grade);
        $worksheet->setChapter(trim($chapter));
        $worksheet->setDescription($data['description'] ?? null);
        $worksheet->setPdfUrl($data['pdfUrl'] ?? null);

        $em->persist($worksheet);
        $em->flush();

        return $this->json([
            'id' => $worksheet->getId(),
            'message' => 'Fișa a fost adăugată cu succes!'
        ], 201);
    }
        #[Route('/{id}', requirements: ['id' => '\d+'], methods: ['PUT'])]
    public function update(
        int $id,
        Request $request,
        WorksheetRepository $repository,
        EntityManagerInterface $em
    ): JsonResponse {
        $worksheet = $repository->find($id);

        if (!$worksheet) {
            return $this->json([
                'error' => 'Fișa nu a fost găsită.'
            ], 404);
        }

        $data = json_decode($request->getContent(), true);

        if (!is_array($data)) {
            return $this->json([
                'error' => 'Date JSON invalide.'
            ], 400);
        }

        $title = $data['title'] ?? '';
        $grade = $data['grade'] ?? null;
        $chapter = $data['chapter'] ?? '';

        if (!is_string($title) || trim($title) === ''
            || !is_int($grade) || $grade < 5 || $grade > 8
            || !is_string($chapter) || trim($chapter) === '') {
            return $this->json([
                'error' => 'Verificați titlul, clasa și capitolul.'
            ], 400);
        }

        $worksheet->setTitle(trim($title));
        $worksheet->setGrade($grade);
        $worksheet->setChapter(trim($chapter));
        $worksheet->setDescription($data['description'] ?? null);
        $worksheet->setPdfUrl($data['pdfUrl'] ?? null);

        $em->flush();

        return $this->json([
            'message' => 'Fișa a fost modificată cu succes!'
        ]);
    }
        #[Route('/{id}', requirements: ['id' => '\d+'], methods: ['DELETE'])]
    public function delete(
        int $id,
        WorksheetRepository $repository,
        EntityManagerInterface $em
    ): JsonResponse {
        $worksheet = $repository->find($id);

        if (!$worksheet) {
            return $this->json([
                'error' => 'Fișa nu a fost găsită.'
            ], 404);
        }

        $em->remove($worksheet);
        $em->flush();

        return $this->json([
            'message' => 'Fișa a fost ștearsă cu succes!'
        ], 200);
    }
}