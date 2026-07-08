<?php

namespace App\Filament\Resources\DocumentNodeResource\Pages;

use App\Filament\Resources\DocumentNodeResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListDocumentNodes extends ListRecords
{
    protected static string $resource = DocumentNodeResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
