<?php

namespace App\Entity;

use App\Repository\TareaRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: TareaRepository::class)]
class Tarea
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    private ?string $titulo = null;

    #[ORM\Column(type: "text", nullable: true)]
    private ?string $descripcion = null;

    #[ORM\Column(length: 50)]
    private ?string $estado = 'pendiente';

    #[ORM\Column(type: "datetime", nullable: true)]
    private ?\DateTimeInterface $fechaLimite = null;

    #[ORM\ManyToOne(targetEntity: Usuario::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?Usuario $usuario = null;

    public function getId(): ?int { return $this->id; }
    public function getTitulo(): ?string { return $this->titulo; }
    public function setTitulo(string $titulo): self { $this->titulo = $titulo; return $this; }
    public function getDescripcion(): ?string { return $this->descripcion; }
    public function setDescripcion(?string $descripcion): self { $this->descripcion = $descripcion; return $this; }
    public function getEstado(): ?string { return $this->estado; }
    public function setEstado(string $estado): self { $this->estado = $estado; return $this; }
    public function getFechaLimite(): ?\DateTimeInterface { return $this->fechaLimite; }
    public function setFechaLimite(?\DateTimeInterface $fechaLimite): self { $this->fechaLimite = $fechaLimite; return $this; }
    
    // Este es el método que te faltaba y causaba el error 500
    public function getUsuario(): ?Usuario { return $this->usuario; }
    public function setUsuario(?Usuario $usuario): self { $this->usuario = $usuario; return $this; }
}
