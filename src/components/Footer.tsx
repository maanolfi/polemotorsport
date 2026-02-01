import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-background-dark border-t border-border-dark py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="text-primary size-8">
                                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z"></path>
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold tracking-tighter uppercase italic text-white">
                                Pole <span className="text-primary">Motorsport</span>
                            </h1>
                        </div>
                        <p className="text-slate-500 max-w-sm">
                            Sediada em Curitiba (PR) e liderada por Joselmo Barcik, a Pole Motorsport é referência em inovação e performance no automobilismo brasileiro.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="size-10 rounded bg-surface-dark border border-border-dark flex items-center justify-center hover:bg-primary transition-colors text-white">
                                <span className="material-symbols-outlined text-xl">share</span>
                            </a>
                            <a href="#" className="size-10 rounded bg-surface-dark border border-border-dark flex items-center justify-center hover:bg-primary transition-colors text-white">
                                <span className="material-symbols-outlined text-xl">public</span>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h5 className="font-black uppercase tracking-widest text-sm mb-6 text-white">Links Úteis</h5>
                        <ul className="space-y-4 text-slate-500 text-sm font-medium">
                            <li><Link href="#" className="hover:text-primary transition-colors">Temporada 2024</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Galeria de Fotos</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Patrocinadores</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Portal do Fã</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-black uppercase tracking-widest text-sm mb-6 text-white">Newsletter</h5>
                        <p className="text-slate-500 text-sm mb-4">Receba atualizações exclusivas direto dos boxes.</p>
                        <div className="flex flex-col gap-2">
                            <input className="bg-surface-dark border-border-dark rounded p-3 text-sm focus:ring-primary focus:border-primary text-white" placeholder="Seu e-mail" type="email" />
                            <button className="bg-primary text-white py-3 rounded font-black uppercase text-xs tracking-widest">Inscrever</button>
                        </div>
                    </div>
                </div>
                <div className="mt-20 pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] uppercase font-bold tracking-[0.2em]">
                    <p>© 2024 Pole Motorsport. Todos os direitos reservados.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-primary">Privacidade</Link>
                        <Link href="#" className="hover:text-primary">Termos de Uso</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
