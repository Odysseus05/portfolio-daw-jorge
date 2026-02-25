<?php

namespace App\Service;

use App\Entity\Tarea;
use App\Entity\Usuario;
use App\Repository\TareaRepository;
use Doctrine\ORM\EntityManagerInterface;

class TareaManager
{
    private $entityManager;
    private $tareaRepository;

    public function __construct(EntityManagerInterface $entityManager, TareaRepository $tareaRepository)
    {
        $this->entityManager = $entityManager;
        $this->tareaRepository = $tareaRepository;
    }

    public function crearTarea(array $data, Usuario $usuario): Tarea
    {
        $tarea = new Tarea();
        $tarea->setTitulo($data['titulo']);
        $tarea->setDescripcion($data['descripcion'] ?? null);
        $tarea->setEstado('pendiente');
        $tarea->setUsuario($usuario);

        if (isset($data['fechaLimite'])) {
            $tarea->setFechaLimite(new \DateTime($data['fechaLimite']));
        }

        $this->entityManager->persist($tarea);
        $this->entityManager->flush();

        return $tarea;
    }

    public function listarTareas(Usuario $usuario): array
    {
        return $this->tareaRepository->findBy(['usuario' => $usuario]);
    }
}
