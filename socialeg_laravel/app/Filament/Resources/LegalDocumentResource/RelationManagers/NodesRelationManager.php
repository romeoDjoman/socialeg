<?php

namespace App\Filament\Resources\LegalDocumentResource\RelationManagers;

use App\Filament\Resources\DocumentNodeResource;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class NodesRelationManager extends RelationManager
{
    protected static string $relationship = 'nodes';
    protected static ?string $title = 'Chapitres / Titres';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('parent_id')
                    ->relationship('parent', 'title')
                    ->label('Noeud parent')
                    ->nullable(),
                Forms\Components\TextInput::make('title')
                    ->required()
                    ->maxLength(255)
                    ->columnSpanFull(),
                Forms\Components\Select::make('level_type')
                    ->options([
                        'Livre' => 'Livre',
                        'Titre' => 'Titre',
                        'Chapitre' => 'Chapitre',
                        'Section' => 'Section',
                        'Paragraphe' => 'Paragraphe',
                    ])
                    ->required(),
                Forms\Components\TextInput::make('order_index')
                    ->required()
                    ->numeric()
                    ->default(0),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('title')
            ->columns([
                Tables\Columns\TextColumn::make('title')->searchable(),
                Tables\Columns\TextColumn::make('level_type')->sortable(),
                Tables\Columns\TextColumn::make('order_index')->sortable(),
            ])
            ->filters([
                //
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                // L'édition redirige vers la page complète du Noeud pour pouvoir y gérer les Articles
                Tables\Actions\Action::make('edit_page')
                    ->label('Modifier et Gérer Articles')
                    ->icon('heroicon-m-pencil-square')
                    ->url(fn (\Illuminate\Database\Eloquent\Model $record): string => DocumentNodeResource::getUrl('edit', ['record' => $record])),
                Tables\Actions\EditAction::make()->label('Renommer (Modale)'),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }
}
