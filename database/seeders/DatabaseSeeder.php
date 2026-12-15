<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Game;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'name' => 'Oussama',
            'email' => 'oussama@games.com',
            'password' => bcrypt('1234567'),
        ]);

        Category::create([
            'name' => 'Battle Royal',
        ]);
        Category::create([
            'name' => 'Sport',
        ]);

        for ($i = 1; $i <= 8; $i++) {

            Game::create([
                'image' => 'https://picsum.photos/id/'.rand(1, 9).'/200/300',
                'category_id' => rand(1, 2),
                'name' => 'name'. $i,
                'price' => rand(50, 300),
            ]);

        }








    }
}
