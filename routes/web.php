<?php

use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'welcome'])->name('home');//



Route::get('/games/{id?}', [SiteController::class, 'sectionGame'])->name('getGames');


// Had l-route kat-sta9bl les données (POST) melli l-utilisateur y-sift l-formulaire l `/contact`, w kat-3ti-ha smiya 'contactStore' باش n-3ytou 3liha b-souhoula
Route::post('/store-contact', [SiteController::class, 'store'])->name('contactStore');











Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';











// 'verified'