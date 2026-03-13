<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260311153000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE usuario ADD display_name VARCHAR(120) DEFAULT NULL');
        $this->addSql('ALTER TABLE usuario ADD avatar_url VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE usuario ADD avatar_color VARCHAR(20) DEFAULT NULL');
        $this->addSql('ALTER TABLE usuario ADD high_contrast BOOLEAN DEFAULT FALSE NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE usuario DROP display_name');
        $this->addSql('ALTER TABLE usuario DROP avatar_url');
        $this->addSql('ALTER TABLE usuario DROP avatar_color');
        $this->addSql('ALTER TABLE usuario DROP high_contrast');
    }
}
