
import { Link } from '@inertiajs/react'
import PromoMarquee from "../pages/components/PromoMarquee"
import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; //hada chno ????
import ScrollTopButton from '@/pages/components/ScrollTopButton';


export default function ClientLayout({ children }) {

    useEffect(() => {
        AOS.init({
            duration: 2000,
            once: true,
            offset: 80,
        });
    }, []);



    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isBurgerOpen, setIsBurgerOpen] = useState(false);


    return (

        <>
        

            {/* Menu / Drawer Panier */}

            {isCartOpen && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/60">

                    {/* Clique l-bra bach ytsdd */}
                    <div className="flex-1" onClick={() => setIsCartOpen(false)} />


                    {/* side panier*/}
                    <aside className="w-80 max-w-full bg-[#0a0414] text-white p-6 h-full flex flex-col justify-between border-l border-purple-500/30">
                        <div>

                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <h2 className="text-lg font-bold">Mon Panier</h2>
                                <button type="button" onClick={() => setIsCartOpen(false)}
                                    className="text-gray-400 hover:text-white cursor-pointer">
                                    ✕
                                </button>
                            </div>


                            {/* Hna ghan7tto les jeux li tzadou f panier */}
                            <p className="text-sm text-gray-400 mt-6">
                                Le panier est vide pour le moment.
                            </p>

                        </div>

                        <button type="button" onClick={() => setIsCartOpen(false)} className="w-full py-3 rounded-lg bg-[#3b0a7a] hover:bg-purple-700 font-semibold cursor-pointer">
                            Fermer
                        </button>
                    </aside>

                </div>
            )}

            {isBurgerOpen && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/60 lg:hidden">

                    {/* Clique l-bra bach ytsdd */}
                    <div className="flex-1" onClick={() => setIsBurgerOpen(false)} />


                    {/* side panier*/}
                    <aside className="w-80 max-w-full bg-[#0a0414] text-white p-6 h-full flex flex-col justify-between border-l border-purple-500/30 ">
                        <div>

                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <h2 className="text-lg font-bold">Our Links</h2>
                                <button type="button" onClick={() => setIsBurgerOpen(false)}
                                    className="text-gray-400 hover:text-white cursor-pointer">
                                    ✕
                                </button>
                            </div>


                            {/* Hna ghan7tto les jeux li tzadou f panier */}
                            <nav className="flex flex-col justify-center gap-5 pt-20  items-center lg:hidden">
                                <Link preserveState className="hover:text-purple-500 block lg:hidden" href="/">Accueil</Link>
                                <Link preserveState className="hover:text-purple-500 block lg:hidden" href="#product">Produit</Link>
                                <Link preserveState className="hover:text-purple-500 block lg:hidden" href="#contact">Contact</Link>
                                <Link preserveState className="hover:text-purple-500 block lg:hidden" href="#about">À propos</Link>
                            </nav>

                        </div>

                        <button type="button" onClick={() => setIsBurgerOpen(false)} className="w-full py-3 rounded-lg bg-[#3b0a7a] hover:bg-purple-700 font-semibold cursor-pointer">
                            Fermer
                        </button>
                    </aside>

                </div>
            )}



            {/* bar Marquee */}
            <PromoMarquee />
            <main className="w-[89%] m-auto md:w-[75%] m-auto">


                {/* Navbar */}
                <header data-aos="fade-down" className="flex justify-between pt-10 pb-25 text-2xl">
                    <div className='font-extrabold'>
                        <Link href="/">Game<span className="text-purple-500">Online.</span></Link>
                    </div>
                    <nav className="lg:flex gap-10 ">
                        <Link preserveState className="hover:text-purple-500 hidden lg:block" href="/">Accueil</Link>
                        <Link preserveState className="hover:text-purple-500 hidden lg:block" href="#product">Produit</Link>
                        <Link preserveState className="hover:text-purple-500 hidden lg:block" href="#contact">Contact</Link>
                        <Link preserveState className="hover:text-purple-500 hidden lg:block" href="#about">À propos</Link>
                        <div className="flex gap-4">
                            {/* burger menu */}
                            <divv onClick={() => setIsBurgerOpen(true)} className="cursor-pointer text-3xl hover:text-purple-500 lg:hidden">
                                <i class="fa-solid fa-bars"></i>
                            </divv>


                            {/* Bouton Panier */}
                            <div onClick={() => setIsCartOpen(true)} className="cursor-pointer text-3xl hover:text-purple-500">
                                <i className="fa-solid fa-bag-shopping"></i>
                            </div>
                        </div>

                    </nav>

                </header>

                <main>
                    {children}
                </main>

                {/* Footer */}
                <footer className="mt-20 border-t border-zinc-800 bg-zinc-950 text-white">
                    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <a href="#hero" className="text-lg font-bold tracking-wide">
                            Game<span className="text-purple-500">Online.</span>
                        </a>

                        <nav className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
                            <Link preserveState className="hover:text-purple-500" href="/">Accueil</Link>
                            <Link preserveState className="hover:text-purple-500" href="#product">Produit</Link>
                            <Link preserveState className="hover:text-purple-500" href="#contact">Contact</Link>
                            <Link preserveState className="hover:text-purple-500" href="#about">À propos</Link>
                        </nav>

                        <p className="text-xs text-zinc-500">
                            © {new Date().getFullYear()} All rights reserved.
                        </p>
                    </div>
                </footer>
                <ScrollTopButton/>
            </main>

           
        </>
    )
}

