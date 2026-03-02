<?php

namespace App\Service;

use App\Service\NotificacionUsuario;
use App\Entity\Usuario;
use App\Repository\UsuarioRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Psr\Log\LoggerInterface;

class AdministradorUsuarioService
{
    public function __construct(
        private readonly UsuarioRepository $usuarioRepository,
        private readonly UserPasswordHasherInterface $passwordHasher,
        private readonly EntityManagerInterface $entityManager,
        private readonly NotificacionUsuario $notificacionUsuario,
        private readonly LoggerInterface $logger
    ) {}


    /**
     * Devuelve usuarios filtrando por nombre o email si se indica.
     */
    public function listar(?string $busqueda = null): array
    {
        return $this->usuarioRepository->buscarPorEmailONombre($busqueda);
    }

    /**
     * Crea un usuario con los datos proporcionados y devuelve la entidad resultante.
     */
    public function crear(array $payload): Usuario
    {
        $email = $payload['email'] ?? null;
        $password = $payload['password'] ?? null;

        if (!$email || !$password) {
            throw new BadRequestHttpException('Email y password son obligatorios.');
        }

        $usuario = (new Usuario())
            ->setEmail($email)
            ->setNombre($payload['nombre'] ?? 'Usuario sin nombre')
            ->setRoles($payload['roles'] ?? ['ROLE_USER']); // garantiza al menos ROLE_USER


        $usuario->setPassword($this->passwordHasher->hashPassword($usuario, $password));

        $this->entityManager->persist($usuario);
        $this->entityManager->flush();

        $this->logger->info('Usuario creado por admin.', ['email' => $email]);

        if (!$this->notificacionUsuario->enviarBienvenida($usuario)) {
            $this->logger->warning('No se pudo enviar la bienvenida al usuario creado.', [
                'usuarioId' => $usuario->getId(),
                'email' => $usuario->getEmail(),
            ]);
        }

        $this->logger->info('Usuario creado por admin.', ['email' => $email]); // auditoría

        return $usuario;
    }

    /**
     * Genera una contraseña temporal, la guarda y devuelve la versión en texto claro.
     */
    public function resetearPassword(Usuario $usuario): string
    {
        $passwordTemporal = bin2hex(random_bytes(4)); // 8 caracteres hexadecimales

        $usuario->setPassword($this->passwordHasher->hashPassword($usuario, $passwordTemporal));
        $this->entityManager->flush();

        $this->logger->info('Password reseteada por admin.', ['usuarioId' => $usuario->getId()]);

        return $passwordTemporal;

        $this->logger->info('Password reseteada por admin.', ['usuarioId' => $usuario->getId()]);

        if (!$this->notificacionUsuario->enviarResetPassword($usuario, $passwordTemporal)) {
            $this->logger->warning('No se pudo enviar el correo de reset al usuario.', [
                'usuarioId' => $usuario->getId(),
                'email' => $usuario->getEmail(),
            ]);
        }
        return $passwordTemporal;

    }

}

