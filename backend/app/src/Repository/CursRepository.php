<?php

namespace App\Repository;

use App\Entity\Curs;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Curs>
 */
class CursRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Curs::class);
    }

    /**
     * @return Curs[]
     */
    public function findAllWithModalitate(): array
    {
        return $this->createQueryBuilder('c')
            ->innerJoin('c.modalitateSustinere', 'm')
            ->addSelect('m')
            ->orderBy('c.id', 'DESC')
            ->getQuery()
            ->getResult();
    }
}