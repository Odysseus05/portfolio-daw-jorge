<?php

namespace App\Repository;

use App\Entity\Usuario;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class UsuarioRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Usuario::class);
    }

    public function buscarPorEmailONombre(?string $term): array
    {
        if ($term === null || trim($term) === '') {
            return $this->createQueryBuilder('u')
                ->orderBy('u.id', 'ASC')
                ->getQuery()
                ->getResult();
        }

        $normalizado = '%' . mb_strtolower($term) . '%';

        return $this->createQueryBuilder('u')
            ->andWhere('LOWER(u.email) LIKE :term OR LOWER(u.nombre) LIKE :term')
            ->setParameter('term', $normalizado)
            ->orderBy('u.nombre', 'ASC')
            ->getQuery()
            ->getResult();
    }
}
