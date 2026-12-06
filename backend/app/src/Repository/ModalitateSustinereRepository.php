<?php

namespace App\Repository;

use App\Entity\ModalitateSustinere;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ModalitateSustinere>
 */
class ModalitateSustinereRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ModalitateSustinere::class);
    }
}