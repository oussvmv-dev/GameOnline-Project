<?php

namespace App\Filament\Resources\Games\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class GameForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                FileUpload::make('image')
                    ->required()
                    ->image()
                    ->directory("gamePicture")
                    ->disk("public"),

                Select::make('category_id')
                    ->relationship("category", "name")
                    ->required(),

                TextInput::make('name')
                    ->required(),

                TextInput::make('rating')
                    ->required()
                    ->numeric(),

                TextInput::make('promotion')
                    ->required()
                    ->numeric(),

                TextInput::make('price')
                    ->required()
                    ->numeric(),
            ]);
    }
}
