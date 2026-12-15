import { useState, useEffect } from 'react';

export default function ScrollTopButton() {
    //State dyal l-bouton, F l-bdya katkon false (m-khbbia) 7it l-utilisateur mazal ma hbet l-ta7t
    const [isVisible, setIsVisible] = useState(false);

        // useEffect kay-t-exécuta mlli composant y-t-chargé l-mra l-lowla (b سبب [] f l-lkher)
        useEffect(() => {
            // Fonction kat-chof ch7al hbetti f l-page b l-pixels
            const toggleVisibility = () => {
                setIsVisible(window.scrollY > 300);
            };
        // Kan-zid écouteur 3la l-scroll dyal l-fenêtre
        // { passive: true } kat-7ssen l-performance dyal scroll f l-navigateur (surtout f téléphone)
        window.addEventListener('scroll', toggleVisibility, { passive: true });

        // Kan-3eyto liha mra l-lowla bach ila l-page déja m-scrolléya mlli t-chargat, t-règli l-7ala nichan
        toggleVisibility();

            // Kat-7eyyed l-event listener bach ma ybqaach m-3llaq f l-mémoire
            return () => {
                window.removeEventListener('scroll', toggleVisibility);
            };
  }, []); // [] = khdem ghir mra wa7da mlli composant y-t-monta
  
    // Fonction kat-t-exécuta mlli l-utilisateur y-cliqui 3la l-bouton
    const handleScrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
  };
  return (
    <button type="button" onClick={handleScrollTop} title="Retour en haut"
      className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-purple-400/30 bg-purple-600 text-white shadow-lg shadow-purple-950/50 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:bg-purple-500 active:scale-95 ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}>
        <i class="fa-solid fa-arrow-up"></i>
    </button>
  )
}

