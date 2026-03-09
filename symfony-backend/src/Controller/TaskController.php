<?php

namespace App\Controller;

use App\Entity\Tarea;
use App\Entity\Usuario;
use App\Service\TareaManager;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/tasks', name: 'api_tasks_')]
class TaskController extends AbstractController
{
    private $tareaManager;
    private $entityManager;

    public function __construct(TareaManager $tareaManager, EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
        $this->tareaManager = $tareaManager;
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $usuario = $this->getUser();
        if (!$usuario) {
            return new JsonResponse(['error' => 'Usuario no identificado por JWT'], 401);
        }

        $data = json_decode($request->getContent(), true);


        $payload = [
            'titulo'      => $data['titulo'] ?? $data['title'] ?? null,
            'descripcion' => $data['descripcion'] ?? $data['description'] ?? null,
            'estado'      => $data['estado'] ?? 'pendiente',
            'fechaLimite' => $data['fechaLimite'] ?? null
        ];

        try {

            $tarea = $this->tareaManager->crear($payload, $usuario);

            return new JsonResponse([
                'id' => $tarea->getId(),
                'status' => 'Tarea creada',
                'titulo' => $tarea->getTitulo()
            ], 201);
        } catch (\Exception $e) {
            return new JsonResponse(['error' => $e->getMessage()], 400);
        }
    }

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $usuario = $this->getUser();
        if (!$usuario) {
            return new JsonResponse(['error' => 'No autorizado'], 401);
        }


        $tareas = $this->entityManager->getRepository(Tarea::class)->findBy(['usuario' => $usuario]);

        return new JsonResponse(array_map(fn($t) => [
            'id' => $t->getId(),
            'titulo' => $t->getTitulo(),
            'estado' => $t->getEstado(),
            'descripcion' => $t->getDescripcion()
        ], $tareas));
    }
}

