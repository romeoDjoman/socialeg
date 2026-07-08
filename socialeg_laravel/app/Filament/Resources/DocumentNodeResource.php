<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DocumentNodeResource\Pages;
use App\Filament\Resources\DocumentNodeResource\RelationManagers;
use App\Models\DocumentNode;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class DocumentNodeResource extends Resource
{
    protected static ?string $model = DocumentNode::class;
    protected static ?string $navigationGroup = 'Documents Juridiques';

    protected static ?string $navigationIcon = 'heroicon-o-folder';
    
    // On cache cette ressource du menu pour obliger l'utilisateur à passer par le document parent
    protected static bool $shouldRegisterNavigation = false;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('legal_document_id')
                    ->relationship('legalDocument', 'title')
                    ->required()
                    ->disabled(), // C'est défini par le parent, pas besoin d'y toucher ici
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

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('legalDocument.title')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('parent.title')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('level_type')
                    ->searchable(),
                Tables\Columns\TextColumn::make('order_index')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\ArticlesRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDocumentNodes::route('/'),
            'create' => Pages\CreateDocumentNode::route('/create'),
            'edit' => Pages\EditDocumentNode::route('/{record}/edit'),
        ];
    }
}
