<?php

namespace App\Http\Controllers;
use App\Models\Contact;
use Inertia\Inertia;
use App\Models\Category;
use App\Models\Game;
use Illuminate\Http\Request;

class SiteController extends Controller
{
    public function welcome()
    {
        $games = Game::all();
        $categories = Category::all();
        return Inertia::render('welcome', [
            'categories' => $categories,
            'games' => $games,
            'id' => null,
        ]);
    }

    public function sectionGame($id = null)
    {
        $categories = Category::all();
        if ($id) {
            $games = Game::with('category')->where('category_id', $id)->get();
        } else {
            $games = Game::all();
        }
        return Inertia::render('welcome', compact('categories', 'games', 'id'));
    }

    // Hadi hiya l-fonction li kat-chdd dakchi li sift l-utilisateur f l-formulaire ($request)
    public function store(Request $request)
    {
        // Hna kat-t-akked mn les données wach s7a7 9bl ma t-sjlhom
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string',
        ]);

        // Hna kat-sjl l-message f la base de données (table contacts) b les données li t-validaw
        Contact::create($validated);

        // Mor ma t-sjl, kat-rjje3 l-utilisateur l nafs l-page بلا ما t-bddl lih l-blassa
        return redirect()->back();
    }




}












