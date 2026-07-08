<?php

namespace App\Filament\Resources;

use App\Filament\Resources\LegalArticleResource\Pages;
use App\Filament\Resources\LegalArticleResource\RelationManagers;
use App\Models\LegalArticle;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class LegalArticleResource extends Resource
{
    protected static ?string $model = LegalArticle::class;
    protected static ?string $navigationGroup = 'Documents Juridiques';

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    // On cache aussi les articles pour qu'ils soient gérés depuis leur chapitre
    protected static bool $shouldRegisterNavigation = false;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('document_node_id')
                    ->relationship('documentNode', 'title')
                    ->required()
                    ->disabled(),
                Forms\Components\TextInput::make('number')
                    ->required()
                    ->maxLength(255),

                Forms\Components\Toggle::make('is_premium')
                    ->required(),
                Forms\Components\Select::make('status')
                    ->options(function () {
                        $options = [
                            'DRAFT' => 'Brouillon',
                            'PENDING_REVIEW' => 'En attente de lecture',
                        ];
                        if (auth()->user()->hasRole(['super_admin', 'gestionnaire'])) {
                            $options['PUBLISHED'] = 'Publié';
                        }
                        return $options;
                    })
                    ->required()
                    ->default('DRAFT')
                    ->label('Statut'),
                Forms\Components\DateTimePicker::make('effective_date')
                    ->label('Date d\'effet'),
                Forms\Components\Textarea::make('excerpt')
                    ->label('Extrait')
                    ->columnSpanFull(),
                Forms\Components\RichEditor::make('content')
                    ->required()
                    ->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('documentNode.title')
                    ->numeric()
                    ->sortable(),
                Tables\Columns\TextColumn::make('number')
                    ->searchable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'DRAFT' => 'gray',
                        'PENDING_REVIEW' => 'warning',
                        'PUBLISHED' => 'success',
                        'ARCHIVED' => 'danger',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'DRAFT' => 'Brouillon',
                        'PENDING_REVIEW' => 'En attente de lecture',
                        'PUBLISHED' => 'Publié',
                        'ARCHIVED' => 'Archivé',
                        default => $state,
                    })
                    ->searchable(),
                Tables\Columns\TextColumn::make('effective_date')
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_premium')
                    ->boolean(),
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
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListLegalArticles::route('/'),
            'create' => Pages\CreateLegalArticle::route('/create'),
            'edit' => Pages\EditLegalArticle::route('/{record}/edit'),
        ];
    }
}
