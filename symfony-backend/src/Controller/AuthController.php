<?php
namespace App\Controller;

use App\Entity\Usuario;
use App\Service\NotificacionUsuario;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;

final class AuthController extends AbstractController
{
    public function __construct(
        private readonly UserPasswordHasherInterface $passwordHasher,
        private readonly EntityManagerInterface $entityManager,
        private readonly NotificacionUsuario $notificacionUsuario
    ) {}

    #[Route('/api/auth/register', name: 'api_auth_register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $payload = json_decode($request->getContent(), true) ?? [];

        if (!isset($payload['email'], $payload['password'])) {
            throw new BadRequestHttpException('Faltan campos obligatorios.');
        }

        $usuario = (new Usuario())
            ->setEmail($payload['email'])
            ->setNombre($payload['nombre'] ?? 'Nuevo usuario')
            ->setRoles($payload['roles'] ?? ['ROLE_USER']);

        $usuario->setPassword($this->passwordHasher->hashPassword($usuario, $payload['password']));

        $this->entityManager->persist($usuario);
        $this->entityManager->flush();

        return $this->json([
            'user' => $usuario->getUserIdentifier(),
            'message' => 'Usuario registrado con éxito'
        ], 201);
    }


    #[Route('/api/login_check', name: 'api_auth_login', methods: ['POST'])]
    public function login(): JsonResponse
    {
        return $this->json(['error' => 'Endpoint no disponible'], 500);
    }

    #[Route('/api/me', name: 'api_auth_me', methods: ['GET'])]
    public function me(): JsonResponse
    {
        $usuario = $this->getUser();
        return $this->json([
            'id' => $usuario?->getId(),
            'email' => $usuario?->getUserIdentifier(),
            'roles' => $usuario?->getRoles(),
            'displayName' => $usuario?->getDisplayName(),
            'avatarUrl' => $usuario?->getAvatarUrl(),
            'avatarColor' => $usuario?->getAvatarColor(),
            'highContrast' => $usuario?->isHighContrast(),
        ]);
    }

    #[Route('/api/me/preferences', name: 'api_auth_preferences', methods: ['PATCH'])]
    public function updatePreferences(Request $request): JsonResponse
    {
        $usuario = $this->getUser();
        if (!$usuario instanceof Usuario) {
            return $this->json(['message' => 'No autorizado'], 401);
        }

        $payload = json_decode($request->getContent(), true) ?? [];

        if (array_key_exists('displayName', $payload)) {
            $usuario->setDisplayName($payload['displayName'] ?: null);
        }
        if (array_key_exists('avatarUrl', $payload)) {
            $usuario->setAvatarUrl($payload['avatarUrl'] ?: null);
        }
        if (array_key_exists('avatarColor', $payload)) {
            $usuario->setAvatarColor($payload['avatarColor'] ?: null);
        }
        if (array_key_exists('highContrast', $payload)) {
            $usuario->setHighContrast((bool) $payload['highContrast']);
        }

        $this->entityManager->persist($usuario);
        $this->entityManager->flush();

        return $this->json([
            'displayName' => $usuario->getDisplayName(),
            'avatarUrl' => $usuario->getAvatarUrl(),
            'avatarColor' => $usuario->getAvatarColor(),
            'highContrast' => $usuario->isHighContrast(),
        ]);
    }
}
