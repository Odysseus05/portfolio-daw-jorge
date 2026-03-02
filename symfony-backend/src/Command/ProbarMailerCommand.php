<?php

namespace App\Command;

use App\Entity\Usuario;
use App\Service\NotificacionUsuario;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand(
    name: 'app:probar-mailer',
    description: 'Prueba el envío de correos de bienvenida y reset de password.',
)]
class ProbarMailerCommand extends Command
{
    public function __construct(
        private readonly NotificacionUsuario $notificacionUsuario
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addOption('dry-run', null, InputOption::VALUE_NONE, 'Simula el proceso sin enviar correos reales.');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $dryRun = $input->getOption('dry-run');

        $io->title('Probador de Symfony Mailer');


        $usuario = new Usuario();
        $usuario->setEmail('test@example.com');
        $usuario->setNombre('Usuario de Prueba');

        if ($dryRun) {
            $io->note('Modo [dry-run] activado: No se realizarán envíos reales.');
            $io->success('Simulación completada con éxito.');
            return Command::SUCCESS;
        }


        $io->section('Enviando correo de Bienvenida...');
        if ($this->notificacionUsuario->enviarBienvenida($usuario)) {
            $io->writeln('✅ Correo de bienvenida enviado.');
        } else {
            $io->error(' Falló el envío de bienvenida. Revisa logs.');
        }


        $io->section('Enviando correo de Reset Password...');
        if ($this->notificacionUsuario->enviarResetPassword($usuario, 'PASS-TEMP-1234')) {
            $io->writeln('✅ Correo de reset enviado.');
        } else {
            $io->error('Falló el envío de reset. Revisa logs.');
        }

        $io->newLine();
        $io->success('Pruebas finalizadas. Revisa tu bandeja en Mailtrap: https://mailtrap.io/inboxes');

        return Command::SUCCESS;
    }
}
