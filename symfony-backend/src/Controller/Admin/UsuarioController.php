<?php

namespace App\Controller\Admin;

use App\Service\AdministradorUsuarioService;
use App\Entity\Usuario;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/admin/users', name: 'api_admin_users_')]
class UsuarioController extends AbstractController
{
    private $usuarioService;
    private $entityManager;

    public function __construct(AdministradorUsuarioService $usuarioService, EntityManagerInterface $entityManager)
    {
        $this->usuarioService = $usuarioService;
        $this->entityManager = $entityManager;
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create($request): JsonResponse { /* ... lógica que ya tienes ... */ }

    #[Route('/{id}/reset-password', name: 'reset_password', methods: ['POST'])]
    public function resetPassword(int $id): JsonResponse
    {
        $usuario = $this->entityManager->getRepository(Usuario::class)->find($id);
        if (!$usuario) return new JsonResponse(['error' => 'Usuario no encontrado'], 404);

        // Generamos una clave aleatoria simple para la práctica
        $nuevaClave = bin2hex(random_bytes(4)) . '!';
        $usuario->setPassword($nuevaClave);
        $this->entityManager->flush();

        return new JsonResponse([
            'status' => 'Password reseteado con éxito',
            'nueva_password_provisional' => $nuevaClave
        ]);
    }
}
