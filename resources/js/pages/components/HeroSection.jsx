import React from 'react'
import TechText from '@/components/TechText'

export default function HeroSection() {
    return (

        <section className="flex justify-center text-center font-bold pt-20 pb-18 mt-10">
            <div className="flex flex-col max-w-7xl w-full items-center">

                {/* Tech Texts */}
                <div data-aos="fade-right" className="w-full flex flex-col items-center">
                    <h1 className='text-5xl text-balance sm:text-7xl'>Les meilleurs jeux,livrés en quelques minutes.</h1>
                </div>

                <p data-aos="fade-left" className="text-sm pt-2 font-light text-gray-400 pb-4 max-w-xl md:text-xl">Fortnite, Minecraft, FC 26 et plus encore. Codes, cartes cadeaux et comptes pour PC, PlayStation, Xbox et Switch. Paiement à la livraison possible.</p>
                <a href='#product'  className="text-xl bg-[#3b0a7a] rounded-full py-5 px-8 cursor-pointer">Voir les jeux</a>
            </div>
        </section>
    )
}



