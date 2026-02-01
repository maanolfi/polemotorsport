import Link from 'next/link';

export default function Header() {
    return (
        <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-background-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="text-primary size-8">
                        <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z"></path>
                        </svg>
                    </div>
                    <h1 className="text-xl font-bold tracking-tighter uppercase italic text-white">
                        Pole <span className="text-primary">Motorsport</span>
                    </h1>
                </Link>
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Home</Link>
                    <Link href="/sobre" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Sobre</Link>
                    <Link href="/equipe" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Equipe</Link>
                    <Link href="/corridas" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Corridas</Link>
                    <Link href="/galeria" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Galeria</Link>
                    <Link href="/contato" className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors text-white">Contato</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <button className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded font-bold uppercase text-xs tracking-widest transition-all">
                        Entrar
                    </button>
                    <div className="size-10 rounded-full border border-border-dark bg-cover bg-center hidden sm:block" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDp0JLAeMMccAiKiDkF7VENplf55EJZ33rcnfyKvA3uwtzdgwpI0wbw6LjVaBq9aRG4RvgkdfUJyC6-MwqbA13MEZYkXA91xFr8gfUQ1RVne7LKldwomuCC-Fd3yVZ8ThfJ3ZjI81V2IxpWS9kbXYIeRdsMnmLs4RrJ-rEvD5y1S4nWrpLJVRhkImC51e985bS0bp5lF0npoM3ZwztCWoPPbbIHwWpGZd_cg7cb73wlEO1AbQbCSNK7dNKYGga8WO8NXxR9CVaottk")' }}></div>
                </div>
            </div>
        </header>
    );
}
