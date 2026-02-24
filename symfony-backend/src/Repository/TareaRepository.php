<?php

use App\Repository;

use App\Entity\Tarea;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Tarea>
 */
class TareaRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Tarea::class);
    }
    //    public function findPendientesPorVencer(int $usuarioId, \DateInterval $intervalo): array
    //    {
    //        $fechaLimiteMax = new \DateTime();
    //        $fechaLimiteMax->add($intervalo);
    //
    //        return $this->createQueryBuilder('t')
    //            ->andWhere('t.usuario = :usuarioId')
    //            ->andWhere('t.estado = :estado')
    //            ->andWhere('t.fecha_limite <= :maxima')
    //            ->setParameter('usuarioId', $usuarioId)
    //            ->setParameter('estado', 'pendiente')
    //            ->setParameter('maxima', $fechaLimiteMax)
    //            ->orderBy('t.fecha_limite', 'ASC')
    //            ->getQuery()
    //            ->getResult();
    //    }
    //}

    //    public function findOneBySomeField($value): ?Tarea
    //    {
    //        return $this->createQueryBuilder('t')
    //            ->andWhere('t.exampleField = :val')
    //            ->setParameter('val', $value)
    //            ->getQuery()
    //            ->getOneOrNullResult()
    //        ;
    //    }
}
