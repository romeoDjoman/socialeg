<?php

namespace App\Filament\Resources\DocumentNodeResource\Pages;

use App\Filament\Resources\DocumentNodeResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditDocumentNode extends EditRecord
{
    protected static string $resource = DocumentNodeResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
