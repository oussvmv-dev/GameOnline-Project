import ProductCard from './ProductCard'

export default function HomeProduct({ games }) {
    return (
        <section className='wrapper'>



            {games.length !== 0 ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {
                        games.map((game) => (
                            <ProductCard game={game} key={game.id} />
                        ))
                    }
                </div>
            ) : (
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                        Aucun jeu trouvé pour le moment
                    </h3>
                )}



        </section>
    )
}
