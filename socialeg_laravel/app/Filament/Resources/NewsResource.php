<?php

namespace App\Filament\Resources;

use App\Filament\Resources\NewsResource\Pages;
use App\Filament\Resources\NewsResource\RelationManagers;
use App\Models\News;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class NewsResource extends Resource
{
    protected static ?string $model = News::class;

    protected static ?string $navigationIcon = 'heroicon-o-newspaper';
    protected static ?string $navigationLabel = 'Actualités';
    protected static ?string $modelLabel = 'Actualité';
    protected static ?string $pluralModelLabel = 'Actualités';
    protected static ?string $navigationGroup = 'Contenu Editorial';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('title')
                    ->required()
                    ->maxLength(255)
                    ->columnSpanFull(),
                Forms\Components\Select::make('category')
                    ->options([
                        'LÉGISLATION' => 'Législation',
                        'ÉCONOMIE & SOCIAL' => 'Économie & Social',
                        'ADMINISTRATION' => 'Administration',
                        'FLASH INFO' => 'Flash Info',
                    ])
                    ->required(),
                Forms\Components\ColorPicker::make('color_hex')
                    ->label('Couleur (Hex)'),
                Forms\Components\DateTimePicker::make('publish_date')
                    ->required(),
                Forms\Components\FileUpload::make('image_path')
                    ->image()
                    ->directory('news')
                    ->columnSpanFull(),
                Forms\Components\Textarea::make('excerpt')
                    ->maxLength(65535)
                    ->columnSpanFull(),
                Forms\Components\RichEditor::make('content')
                    ->required()
                    ->columnSpanFull(),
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
                Tables\Columns\ImageColumn::make('image_path')
                    ->label('Image'),
                Tables\Columns\TextColumn::make('title')
                    ->searchable()
                    ->limit(50),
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
                Tables\Columns\TextColumn::make('category')
                    ->searchable(),
                Tables\Columns\ColorColumn::make('color_hex')
                    ->label('Couleur'),
                Tables\Columns\TextColumn::make('publish_date')
                    ->dateTime()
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
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListNews::route('/'),
            'create' => Pages\CreateNews::route('/create'),
            'edit' => Pages\EditNews::route('/{record}/edit'),
        ];
    }
}
