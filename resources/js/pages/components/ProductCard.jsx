export default function ProductCard({ game }) {
    return (
        <div id="product" className="">

            <div className="relative overflow-hidden bg-gray-50">
                <img src={`/img/${game.image}`} alt="Modern sofa" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />

                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                   {game.promotion}%
                </span>

            </div>

            <div className="p-4">

                <h3 className=" text-2xl font-semibold text-white">
                    {game.name}
                </h3>

                <div class="mt-2 flex items-center gap-1">
                    <span class="text-sm tracking-wide text-amber-400">★★★★★</span>
                    <span class="text-s text-gray-400">({game.rating})</span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <span class="text-2xl text-white">{game.price} MAD</span>
                </div>
     

                <button className="mt-4 w-full cursor-pointer Name rounded-xl bg-[#3b0a7a] py-3 text-sm font-medium text-white transition hover:bg-gray-700 active:scale-[0.98]">
                    Ajouter au panier
                </button>
            </div>
         
        </div>
    )
}

