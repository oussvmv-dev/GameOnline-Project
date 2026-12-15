const ITEMS = [
    "Livraison instantanée des codes & comptes",

    "Packs jeux à prix réduits — jusqu'à -40%",

    "Support rapide 7j / 7 sur WhatsApp",

    "Paiement sécurisé & fiable au Maroc",

    "Nouveautés FC, GTA, Fortnite & Minecraft disponibles",
];

function MarqueeGroup({ hidden = false }) {
    return (
        <div
            aria-hidden={hidden || undefined}
            className="flex shrink-0 items-center"
        >
            {ITEMS.map((text, i) => (
                <span key={i} className="flex items-center whitespace-nowrap">
                    <span className="px-4 sm:px-6">{text}</span>
                    <span className="text-[#facc15]" aria-hidden="true">
                        ✦
                    </span>
                </span>
            ))}
        </div>
    );
}

export default function TopPromoMarquee() {
    return (
        <div
            role="note"
            aria-label={ITEMS.join(", ")}
            className="w-full bg-[#190836] border-b border-purple-500/20 text-purple-50 overflow-hidden py-2 text-[11px] sm:text-xs md:text-[13px] tracking-wide select-none"
        >
            <div className="marquee flex w-max">
                {/* Bloc 1 */}
                <MarqueeGroup />
                <MarqueeGroup hidden />
                {/* Bloc 2 (bach y3mmer chachat kbar w maybanch khawi) */}
                <MarqueeGroup hidden />
                <MarqueeGroup hidden />
            </div>
        </div>
    );
}