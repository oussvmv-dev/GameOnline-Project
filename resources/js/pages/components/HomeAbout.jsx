import React from 'react'

function HomeAbout() {
  return (
  <section id="about" className="scroll-mt-24 max-w-8xl mx-auto mt-16 px-4 text-white">
            <h4 className="text-4xl text-center font-bold">À propos</h4>

            <div className="mt-7 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5">
                <h5 className="text-xl font-semibold text-amber-400">Votre boutique de jeux numériques de confiance</h5>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Nous sommes une boutique de jeux en ligne créée par des joueurs, pour des joueurs. Notre plateforme vous offre un accès immédiat aux titres les plus en vogue sur PC et consoles, incluant des packs Fortnite, des V-Bucks, des clés de jeu et des éditions numériques, le tout à des prix compétitifs.
                </p>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Chaque produit proposé sur notre boutique est vérifié à 100 % et livré rapidement, vous permettant ainsi de passer immédiatement à l’action, sans attente. Que vous recherchiez les dernières nouveautés, de la monnaie en jeu ou des packs exclusifs, nous rendons vos achats en ligne simples, sûrs et fiables.
                </p>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                    Grâce à un service client réactif et à une communauté de joueurs en pleine expansion, notre mission est de vous offrir, au quotidien, une expérience de jeu numérique d’une fluidité optimale.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-2xl font-bold text-purple-400">Instant</p>
                        <p className="text-xs text-zinc-400 mt-1">Livraison numérique rapide</p>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-2xl font-bold text-purple-400">100%</p>
                        <p className="text-xs text-zinc-400 mt-1">Vérifié et sécurisé</p>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-2xl font-bold text-purple-400">24/7</p>
                        <p className="text-xs text-zinc-400 mt-1">Assistance aux joueurs</p>
                    </div>
                </div>
            </div>
        </section>
    );

}

export default HomeAbout