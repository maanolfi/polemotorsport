import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Equipe() {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-dark text-white font-display">
            <Header />

            <main className="flex-1 pt-24 pb-20">
                <div className="max-w-[1200px] mx-auto px-4 md:px-8">
                    {/* Hero Section Header */}
                    <div className="relative mb-12">
                        <div className="absolute -left-10 top-0 w-2 h-full bg-primary skew-container"></div>
                        <div className="py-10">
                            <h2 className="text-5xl md:text-7xl font-bold italic uppercase tracking-tighter leading-none mb-2">
                                Nossa <span className="text-primary">Equipe</span>
                            </h2>
                            <p className="text-zinc-400 max-w-2xl text-lg">Liderada por Joselmo Barcik ("Polenta"), a Pole Motorsport une a expertise curitibana com o talento dos maiores nomes da Stock Car Pro Series.</p>
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className="flex gap-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
                        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary px-6 text-sm font-bold uppercase tracking-widest transition-all">
                            Todos
                        </button>
                        <FilterButton label="Stock Car" />
                        <FilterButton label="GT3 Endurance" />
                        <FilterButton label="Fórmula 4" />
                    </div>

                    {/* Grid Section Header */}
                    <div className="flex items-end justify-between mb-8 border-l-4 border-accent-yellow pl-4">
                        <div>
                            <span className="text-accent-yellow text-xs font-black uppercase tracking-[0.3em]">Temporada 2024</span>
                            <h3 className="text-2xl font-bold uppercase">Grid Principal</h3>
                        </div>
                        <div className="text-zinc-500 text-sm font-medium uppercase tracking-widest">
                            8 Pilotos Ativos
                        </div>
                    </div>

                    {/* Driver Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <DriverCard
                            name="Júlio Campos"
                            number="#04"
                            category="Stock Car"
                            grade="Championship Leader"
                            wins="-"
                            podiums="-"
                            description="Destaque de 2024, conquistou a primeira pole position da história da equipe em Interlagos."
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDLG1846gyWxQYxUsT7IXrPVxCPZAp-uZxf_y0qoyQFFcY5BuuuyFzd_CpRM273sduS2hL3okQ0QHNEP0mYI-JHVXcqcuJgPIhgUDlyA196bZPeCLCdg2vwOPNn10KrpybQiaew7nN33GtuCP2GRvuhDS6O55ej2UPWPvYTpkoZIzk5txdKlyhREVLJdECG0Fro0G4HdT_7SNq-xhuX2y4_yIhPXMXnGKc3S5uvUXD4dEYfJTOVAtMneiDPRu0LxQg0kn3SwnUT4"
                        />
                        <DriverCard
                            name="Átila Abreu"
                            number="#51"
                            category="Stock Car Pro Series"
                            grade="Shell V-Power"
                            wins="5+"
                            podiums="-"
                            description="Piloto veterano e pilar da equipe desde a fundação, com sucessivas renovações de sucesso."
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAJUcJqtLFDUcg9EB6Jy_1fEI4HQulHBaC1NtKG14k0PEEXnPW0TQeGYDRAyTgLB7RLNk1KNIZTkzxTz52yPHb4qwTZLjF-FgJUqcAat2Toql69mkI876r3pJYHh4uL8XKAHazPi8pzx1vZrSxsOE9RRGIs41LEXg0354yviVponswlZMBUGp6iU0AJ7UOU7SAsSiIZuq8AcaAdXeexvM3GVjIErUDpGQ4dQd7IUZYPfXLRf647sEl18oUfZYdHfel0Wa1HPcNaymU"
                        />
                        <DriverCard
                            name="Rafael Suzuki"
                            number="#08"
                            category="Stock Car"
                            grade="Top Performer"
                            wins="-"
                            podiums="-"
                            description="Contribuiu com pódios importantes na temporada 2023 consolidando o time no grid."
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCP5M0pWl8fx7fXNLchTzWkpMc_c8BVMWLK2ReVEGbCqFt-OVWCY4gx3mY6fq-FWrfcSLV7AnyvqRoz2biumu8W9R99Pye3Qu46uCaNsZtMNjc7tU6Npj6FkbRMnLYlwVspfIIcR_T3TYeNttVXISe3nG-XapjchQ9mJdd2d-mIi0dxDdiVGxmjMJcG7l4-cvPWon1agqWaoXuzKm7KIY6QwfG9GNIY7HwmjX595e8dZ0vdMMWQ4wAo2emRaZfjrCKiRK8jXP3GriM"
                        />
                        <DriverCard
                            name="NASCAR 2026"
                            number="#26"
                            category="Future Series"
                            grade="Explanding"
                            wins="-"
                            podiums="-"
                            description="Confirmada para a NASCAR Brasil 2026 com o novo chassi RiSE26."
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuB_1dKFY_i0cG5Knli4FzLnAOabnfnOp0WwNKTOMJzxW2eNu7h0CgRaYLYh6zqlRlK7U5NUiLUGtbVqqf2hG1hp19Wr8xGAqbOkOY5PTweJ7iDDPHJABPJ5_z9RdIgBkBTHxlZjCl77cTTTXHdGUbIxuneIoutghq5gFomnU_KZsA3uxPjprCbFUt71cDH2zacTXznZTTzk7A7u3Onlg54KqVPemLwKqZPzx9B-68SBT5XTDLJfJvZ1hzJs_wXw9lMAQvCFGcNGPB8"
                        />
                    </div>

                    {/* Stats HUD Section */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 p-10 bg-card-dark rounded-xl border border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <span className="material-symbols-outlined text-9xl">speed</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h5 className="text-primary text-sm font-bold uppercase tracking-widest">Chefe de Equipe</h5>
                            <p className="text-4xl font-black uppercase italic">"Polenta"</p>
                            <p className="text-zinc-400 text-sm">Joselmo Barcik lidera o time com expertise técnica e visão estratégica.</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h5 className="text-primary text-sm font-bold uppercase tracking-widest">Sede Curitibana</h5>
                            <p className="text-4xl font-black uppercase italic">Paraná</p>
                            <p className="text-zinc-400 text-sm">Base estratégica sediada em Curitiba, coração do automobilismo no Sul.</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h5 className="text-primary text-sm font-bold uppercase tracking-widest">Títulos Totais</h5>
                            <p className="text-4xl font-black uppercase italic">08 Cups</p>
                            <p className="text-zinc-400 text-sm">Uma história construída com suor, gasolina e glória nas pistas.</p>
                        </div>
                    </div>

                    {/* Technical Partners */}
                    <div className="mt-24 border-t border-white/10 pt-10">
                        <p className="text-center text-zinc-500 text-xs font-bold uppercase tracking-[0.4em] mb-10">Nossos Parceiros Técnicos</p>
                        <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-50 hover:grayscale-0 transition-all duration-500">
                            <PartnerLogo label="SPONSOR A" />
                            <PartnerLogo label="SPONSOR B" />
                            <PartnerLogo label="SPONSOR C" />
                            <PartnerLogo label="SPONSOR D" />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function FilterButton({ label }: { label: string }) {
    return (
        <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-card-dark border border-white/5 px-6 text-sm font-medium uppercase tracking-widest hover:bg-white/10 transition-colors">
            {label}
        </button>
    );
}

function DriverCard({ name, number, category, grade, wins, podiums, description, image }: { name: string, number: string, category: string, grade: string, wins: string, podiums: string, description: string, image: string }) {
    return (
        <div className="group relative aspect-[3/4.5] overflow-hidden rounded-xl border border-white/10 bg-card-dark card-hover-effect transition-all duration-500 hover:scale-[1.02]">
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${image}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

            {/* HUD Labels */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-primary text-[10px] font-black uppercase px-2 py-1 rounded-sm skew-container w-fit text-white">
                    <span className="unskew-content block">{grade}</span>
                </span>
                <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase px-2 py-1 rounded-sm border border-white/10 w-fit text-white">
                    {category}
                </span>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-accent-yellow font-black text-2xl italic">{number}</span>
                    <div className="h-px flex-1 bg-white/20"></div>
                </div>
                <h4 className="text-2xl font-black uppercase italic leading-none mb-1 text-white">{name}</h4>
                <p className="text-zinc-400 text-xs font-medium mb-4 opacity-0 group-hover:opacity-100 transition-opacity">{description}</p>
                <div className="flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-primary text-[10px] font-bold uppercase">Vitórias</span>
                        <span className="text-lg font-bold text-white">{wins}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary text-[10px] font-bold uppercase">Podiums</span>
                        <span className="text-lg font-bold text-white">{podiums}</span>
                    </div>
                </div>
            </div>

            {/* Hover Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity bg-[linear-gradient(rgba(236,19,19,0.1)_50%,transparent_50%)] bg-[length:100%_4px]"></div>
        </div>
    );
}

function PartnerLogo({ label }: { label: string }) {
    return (
        <div className="h-8 w-32 bg-white/10 rounded flex items-center justify-center font-bold italic tracking-tighter text-white">
            {label}
        </div>
    );
}
