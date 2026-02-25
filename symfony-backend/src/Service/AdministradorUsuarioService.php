<?php

namespace App\Service;

use App\Entity\Usuario;
use App\Repository\UsuarioRepository;
use Doctrine\ORM\EntityManagerInterface;

class AdministradorUsuarioService
{
    private $entityManager;
    private $usuarioRepository;

    public function __construct(EntityManagerInterface $entityManager, UsuarioRepository $usuarioRepository)
    {
        $this->entityManager = $entityManager;
        $this->usuarioRepository = $usuarioRepository;
    }

    public function crearUsuario(string $email, string $password, ?string $nombre): Usuario
    {
        $usuario = new Usuario();
        $usuario->setEmail($email);
        $usuario->setPassword($password); // En un caso real, aquí cifraríamos la clave
        $usuario->setNombre($nombre);

        $this->entityManager->persist($usuario);
        $this->entityManager->flush();

        return $usuario;
    }

    public function obtenerTodos(string $filtro = ''): array
    {
        if ($filtro) {
            return $this->usuarioRepository->findBy(['email' => $filtro]);
        }
        return $this->usuarioRepository->findAll();
    }
}
