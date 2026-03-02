<?php

namespace App\Command;

use App\Entity\Usuario;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

#[AsCommand(
    name: 'app:create-admin',
    description: 'Crea un usuario administrador con opciones personalizables'
)]
class CreateAdminCommand extends Command
{
    private string $defaultEmail = 'admin@example.com';
    private string $defaultPassword = 'password123';

    public function __construct(
        private EntityManagerInterface $entityManager,
        private UserPasswordHasherInterface $passwordHasher
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this
            ->addOption('email', null, InputOption::VALUE_OPTIONAL, 'Email del admin', $this->defaultEmail)
            ->addOption('password', null, InputOption::VALUE_OPTIONAL, 'Contraseña temporal', $this->defaultPassword)
            ->addOption('roles', null, InputOption::VALUE_OPTIONAL, 'Roles separados por coma', 'ROLE_ADMIN');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $email = (string) $input->getOption('email');
        $password = (string) $input->getOption('password');
        $rolesStr = (string) $input->getOption('roles');
        $roles = array_map('trim', explode(',', $rolesStr));

        $repo = $this->entityManager->getRepository(Usuario::class);
        $admin = $repo->findOneBy(['email' => $email]);

        if ($admin) {
            $output->writeln(sprintf('<info>El administrador %s ya existe.</info>', $email));
            return Command::SUCCESS;
        }

        $usuario = new Usuario();
        $usuario->setEmail($email);
        $usuario->setRoles($roles);
        $usuario->setNombre('Administrador');
        $usuario->setPassword(
            $this->passwordHasher->hashPassword($usuario, $password)
        );

        $this->entityManager->persist($usuario);
        $this->entityManager->flush();

        $output->writeln(sprintf('<info>Administrador %s creado correctamente.</info>', $email));

        return Command::SUCCESS;
    }
}