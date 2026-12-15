import { Link } from '@inertiajs/react'
export default function HomeCategory({ categories, activeId }) {
    return (
        <>
            {/* Category */}
            <div className="flex flex-wrap gap-3 pb-10" >
                <Link href="/" preserveScroll preserveState only={['games', 'id']} className={`focus-ring rounded-full border px-4 py-2 text-2xl font-semibold transition border-accent 

                {/* Bouton All: active ila kan activeId === null */}
                ${
                    activeId === null ? 'bg-[#3b0a7a]' : ''
                }
                `} >All</Link>

                {categories.map((category) => (
                    <Link preserveScroll preserveState only={['games', 'id']} href={`/games/${category.id}`} key={category.id} className={`focus-ring rounded-full border px-4 py-2 text-2xl font-semibold transition border-accent 
                    {/* Boutons dyal les catégories: active ila kan Number(activeId) === category.id */}
                    ${
                        Number(activeId) === category.id ? 'bg-[#3b0a7a]' : ''
                    }
                    
                    `}>{category.name}</Link>
                ))}
            </div>

        </>
    )
}

