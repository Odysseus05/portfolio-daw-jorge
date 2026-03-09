<?php

namespace App\Service;

use App\Entity\Tarea;
use App\Entity\Usuario;
use App\Repository\TareaRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class TareaManager
{

    private const ESTADOS_VALIDOS = ['pendiente', 'en_progreso', 'completada'];

    public function __construct(
        private readonly TareaRepository $tareaRepository,
        private readonly EntityManagerInterface $entityManager
    ) {
    }


    public function crear(array $payload, Usuario $usuario): Tarea
    {
        $titulo = $payload['titulo'] ?? null;
        $estado = $payload['estado'] ?? 'pendiente';


        if ($estado === 'en progreso') {
            $estado = 'en_progreso';
        }

        if (!$titulo) {
            throw new BadRequestHttpException('El título es obligatorio.');
        }

        if (!in_array($estado, self::ESTADOS_VALIDOS, true)) {
            throw new BadRequestHttpException("Estado no válido: $estado");
        }

        $tarea = (new Tarea())
            ->setTitulo($titulo)
            ->setDescripcion($payload['descripcion'] ?? null)
            ->setEstado($estado)
           // ->setFechaCreacion(new \DateTimeImmutable())
            ->setUsuario($usuario);

        $this->entityManager->persist($tarea);
        $this->entityManager->flush();

        return $tarea;
    }


    public function listarPorUsuario(Usuario $usuario): array
    {
        return $this->tareaRepository->findBy(['usuario' => $usuario]);
    }


    public function actualizar(Tarea $tarea, array $payload): Tarea
    {
        if (isset($payload['titulo']) && empty($payload['titulo'])) {
            throw new BadRequestHttpException('El título no puede estar vacío.');
        }

        $tarea->setTitulo($payload['titulo'] ?? $tarea->getTitulo());
        $tarea->setDescripcion($payload['descripcion'] ?? $tarea->getDescripcion());

        if (isset($payload['estado'])) {
            $estado = $payload['estado'] === 'en progreso' ? 'en_progreso' : $payload['estado'];
            if (in_array($estado, self::ESTADOS_VALIDOS, true)) {
                $tarea->setEstado($estado);
            }
        }

        $this->entityManager->flush();

        return $tarea;
    }


    public function eliminar(Tarea $tarea): void
    {
        $this->entityManager->remove($tarea);
        $this->entityManager->flush();
    }
}
