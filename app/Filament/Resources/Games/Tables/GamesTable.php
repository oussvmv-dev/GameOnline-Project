<?php

namespace App\Filament\Resources\Games\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class GamesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([

                TextColumn::make("id")
                    ->label("#")
                    ->sortable()
                    ->searchable(),
                ImageColumn::make("image")
                
                    ->disk("public")
                    ->sortable()
                    ->searchable(),

                TextColumn::make("category.name")
                    ->sortable()
                    ->searchable(),

                TextColumn::make("name")
                    ->sortable()
                    ->searchable(),

                TextColumn::make("rating")
                    ->sortable()
                    ->searchable(),

                TextColumn::make("promotion")
                    ->sortable()
                    ->searchable(),

                TextColumn::make("price")
                    ->sortable()
                    ->searchable(),

                    
            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
