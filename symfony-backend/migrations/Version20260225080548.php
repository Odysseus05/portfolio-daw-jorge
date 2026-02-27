<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20260225080548 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE tarea DROP CONSTRAINT fk_3ca05366db38439e');
        $this->addSql('DROP INDEX idx_3ca05366db38439e');
        $this->addSql('ALTER TABLE tarea ADD titulo VARCHAR(255) NOT NULL');
        $this->addSql('ALTER TABLE tarea DROP usuario_id');
        $this->addSql('ALTER TABLE tarea DROP name');
        $this->addSql('ALTER TABLE tarea DROP fecha_creacion');
        $this->addSql('ALTER TABLE tarea DROP fecha_limite');
        $this->addSql('ALTER TABLE tarea ALTER estado TYPE VARCHAR(50)');
        $this->addSql('ALTER TABLE usuario DROP roles');
        $this->addSql('ALTER TABLE usuario DROP nombre');
        $this->addSql('ALTER TABLE usuario DROP fecha_registro');
        $this->addSql('ALTER INDEX uniq_identifier_email RENAME TO UNIQ_2265B05DE7927C74');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA public');
        $this->addSql('ALTER TABLE tarea ADD usuario_id INT NOT NULL');
        $this->addSql('ALTER TABLE tarea ADD name VARCHAR(180) NOT NULL');
        $this->addSql('ALTER TABLE tarea ADD fecha_creacion TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL');
        $this->addSql('ALTER TABLE tarea ADD fecha_limite TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL');
        $this->addSql('ALTER TABLE tarea DROP titulo');
        $this->addSql('ALTER TABLE tarea ALTER estado TYPE VARCHAR(20)');
        $this->addSql('COMMENT ON COLUMN tarea.fecha_creacion IS \'(DC2Type:datetime_immutable)\'');
        $this->addSql('ALTER TABLE tarea ADD CONSTRAINT fk_3ca05366db38439e FOREIGN KEY (usuario_id) REFERENCES usuario (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('CREATE INDEX idx_3ca05366db38439e ON tarea (usuario_id)');
        $this->addSql('ALTER TABLE usuario ADD roles JSON NOT NULL');
        $this->addSql('ALTER TABLE usuario ADD nombre VARCHAR(120) NOT NULL');
        $this->addSql('ALTER TABLE usuario ADD fecha_registro TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL');
        $this->addSql('COMMENT ON COLUMN usuario.fecha_registro IS \'(DC2Type:datetime_immutable)\'');
        $this->addSql('ALTER INDEX uniq_2265b05de7927c74 RENAME TO uniq_identifier_email');
    }
}
