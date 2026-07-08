<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MagazineResource\Pages;
use App\Filament\Resources\MagazineResource\RelationManagers;
use App\Models\Magazine;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class MagazineResource extends Resource
{
    protected static ?string $model = Magazine::class;
    protected static ?string $navigationGroup = 'Contenu Editorial';

    protected static ?string $navigationIcon = 'heroicon-o-book-open';
    protected static ?string $navigationLabel = 'Revues / Magazines';
    protected static ?string $modelLabel = 'Revue';
    protected static ?string $pluralModelLabel = 'Revues';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('title')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('issue_number')
                    ->maxLength(255),
                Forms\Components\Textarea::make('description')
                    ->columnSpanFull(),
                Forms\Components\DatePicker::make('published_date'),
                Forms\Components\FileUpload::make('cover_image_path')
                    ->image()
                    ->directory('magazines/covers'),
                Forms\Components\FileUpload::make('pdf_file_path')
                    ->directory('magazines/pdfs')
                    ->acceptedFileTypes(['application/pdf']),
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
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('cover_image_path')
                    ->label('Couverture'),
                Tables\Columns\TextColumn::make('title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'DRAFT' => 'gray',
                        'PENDING_REVIEW' => 'warning',
                        'PUBLISHED' => 'success',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'DRAFT' => 'Brouillon',
                        'PENDING_REVIEW' => 'En attente de lecture',
                        'PUBLISHED' => 'Publié',
                        default => $state,
                    })
                    ->searchable()
                    ->label('Statut'),
                Tables\Columns\TextColumn::make('issue_number')
                    ->searchable(),
                Tables\Columns\TextColumn::make('published_date')
                    ->date()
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
            'index' => Pages\ListMagazines::route('/'),
            'create' => Pages\CreateMagazine::route('/create'),
            'edit' => Pages\EditMagazine::route('/{record}/edit'),
        ];
    }
}
