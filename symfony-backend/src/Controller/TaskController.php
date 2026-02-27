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
        $usuarioId = $request->query->get('usuarioId');
        $usuario = $this->entityManager->getRepository(Usuario::class)->find($usuarioId);
        if (!$usuario) return new JsonResponse(['error' => 'Usuario no encontrado'], 404);

        $data = json_decode($request->getContent(), true);
        $tarea = $this->tareaManager->crearTarea($data, $usuario);

        return new JsonResponse(['id' => $tarea->getId(), 'status' => 'Tarea creada'], 201);
    }

    #[Route('/{id}/status', name: 'change_status', methods: ['PATCH'])]
    public function changeStatus(int $id, Request $request): JsonResponse
    {
        $tarea = $this->entityManager->getRepository(Tarea::class)->find($id);
        if (!$tarea) return new JsonResponse(['error' => 'Tarea no encontrada'], 404);

        $data = json_decode($request->getContent(), true);
        $tarea->setEstado($data['estado'] ?? 'pendiente');
        
        $this->entityManager->flush();

        return new JsonResponse(['id' => $tarea->getId(), 'nuevo_estado' => $tarea->getEstado()]);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $tarea = $this->entityManager->getRepository(Tarea::class)->find($id);
        if (!$tarea) return new JsonResponse(['error' => 'Tarea no encontrada'], 404);

        $this->entityManager->remove($tarea);
        $this->entityManager->flush();

        return new JsonResponse(['status' => 'Tarea eliminada']);
    }

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $usuarioId = $request->query->get('usuarioId');
        $usuario = $this->entityManager->getRepository(Usuario::class)->find($usuarioId);
        if (!$usuario) return new JsonResponse(['error' => 'Usuario no encontrado'], 404);

        $tareas = $this->entityManager->getRepository(Tarea::class)->findBy(['usuario' => $usuario]);
        return new JsonResponse(array_map(fn($t) => ['id' => $t->getId(), 'titulo' => $t->getTitulo(), 'estado' => $t->getEstado()], $tareas));
    }
}
