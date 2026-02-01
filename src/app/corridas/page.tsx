import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Corridas() {
    return (
        <div className="min-h-screen bg-background-dark text-white font-display selection:bg-primary selection:text-white">
            <Header />

            <main className="max-w-[1200px] mx-auto px-6 py-24 carbon-pattern">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm font-medium mb-8">
                    <a className="text-zinc-500 hover:text-primary transition-colors cursor-pointer">Home</a>
                    <span className="material-symbols-outlined text-xs text-zinc-500">chevron_right</span>
                    <span className="text-primary uppercase tracking-wider">Corridas & Resultados</span>
                </div>

                {/* Hero Section: Next Race */}
                <section className="relative overflow-hidden rounded-xl bg-card-dark border border-border-dark mb-12 group">
                    <div className="absolute inset-0 speed-lines opacity-20"></div>
                    <div className="flex flex-col lg:flex-row items-center">
                        <div className="w-full lg:w-1/2 p-8 lg:p-12 relative z-10">
                            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Próxima Etapa
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black uppercase leading-tight mb-4">GP de <br /><span className="text-primary italic">Interlagos</span></h2>
                            <p className="text-zinc-400 text-lg mb-8 max-w-md">Onde Júlio Campos conquistou a histórica 1ª Pole Position da equipe em 2024. Sinta a adrenalina do S do Senna.</p>

                            {/* Timer Component */}
                            <div className="flex gap-4 mb-10">
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center rounded-xl text-2xl font-black mb-2">03</div>
                                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Dias</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center rounded-xl text-2xl font-black mb-2">14</div>
                                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Horas</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center rounded-xl text-2xl font-black mb-2">22</div>
                                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Minutos</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center rounded-xl text-2xl font-black mb-2">45</div>
                                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Segundos</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <button className="bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold uppercase flex items-center gap-2 group transition-all">
                                    Comprar Ingressos
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">confirmation_number</span>
                                </button>
                                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold uppercase transition-all">Ver Detalhes</button>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 h-[400px] lg:h-full relative overflow-hidden">
                            <img
                                alt="Racing car at Interlagos track"
                                className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:scale-105 transition-transform duration-700"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdTC9vC1mkk_BJR9Diri4xbcG88baQ9ZbTlO048zmFlVTE4hMvRJOXQc2rnCkFFKuui3AA1nulS-z3sN0A1iyqyWjgzvYVAH-NGUC4hcetPFJiTIrhV1uNLs854rQ4njcF6ZviMTEaBpKNUiTDYGSnoCXbkMM4qVfnQV5h1LI01eJw64-txZtV3f_L2E"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-card-dark via-card-dark/20 to-transparent"></div>
                            <div className="absolute bottom-8 right-8 bg-black/60 backdrop-blur-md p-4 rounded-lg border border-white/10">
                                <img
                                    alt="Track map"
                                    className="w-32 opacity-80"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwnvh-aQpH5D0w31TRqeeW43WcqK-7hsm0kxEGjlVUHUMQ9gZEX_ugg6r40L7Y86Jw5E3kjgCSqiCWC9V1smWXRabaexoic1dmwQuO5E7gkiTDG6l1A3Tkjv-8_zVqKKovrFDLRtxtXnXvt6UosZSskf4_86m2C3gudZnntxqbKGfsR1L7sHzy-4FAjqIEvN2xsPZS0DjqaOl_89mkZp7IiKGNC0LhyUiTDYGSnoCXbkMM4qVfnQV5h1LI01eJw64-txZtV3f_L2E"
                                />
                                <p className="text-[10px] text-center mt-2 text-zinc-400 uppercase tracking-widest font-bold">Autódromo de Interlagos</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Calendar Section */}
                <section className="mb-16">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
                            <span className="w-8 h-1 bg-primary rounded-full"></span>
                            Calendário 2024
                        </h3>
                        <div className="flex gap-2">
                            <button className="p-2 border border-border-dark rounded-lg hover:bg-primary transition-colors">
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <button className="p-2 border border-border-dark rounded-lg hover:bg-primary transition-colors">
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <RaceCard round="05" track="Monza" country="Itália" day="12" month="AGO" image="https://lh3.googleusercontent.com/aida-public/AB6AXuB2IiUao_vUArVw04e9soaUqxZUhTs5C7yJMfxksZibhDT7XUnh76N2HRi7cJotZdQBrC5y4pxYeAC-AWw43FsJjAM0Ejpd_uyuBz2OooPDXpfR_MkHD7Z3SPWwSeBui3Vx5JjqVV0X3wCN7GMcDfZk6yt5teV8Ctz8TOgb691hNtKkakbPyRzq-GHxM_nrHykR09gjNb0jksM6oKwTxtuzTkrLD3PsZGkowd93G5tvVGIt95XLJNrONCJZbsHxCzgp45TIHZckD44" />
                        <RaceCard round="06" track="Spa-Francorchamps" country="Bélgica" day="28" month="AGO" image="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ7Gz_CyLGkHZgsMZzVAUOkSyx4oeiCkQ6s4MqJPLqu3g3_Tw9-N2DfElnkQAItqD1Verd_KEjRvqYOunfH73AXq9tZKQsqwtb7agh4X2Cvw9ZFG4DL6GYzASuqxCDcWHuhSDyuipBglbz-RfDuFo3Ew-wCSVe8VDC423gqKt5sPxPRQXIR3eBBKp8FTw5il2KbV2pr9bB4VgrqhpWsvcAeUnQydko_oFHtX2M7ZXKco1qMdDwGin6JsliWwZshI_BNeoPPHjc6o8" />
                        <RaceCard round="07" track="Suzuka" country="Japão" day="15" month="SET" image="https://lh3.googleusercontent.com/aida-public/AB6AXuA-QY0fkUnzKDj19GjE7XoAGhgddwu-xy5l93y8Zx7YmcFO29R_PPYSmDb96oEAifskT702aIlLWTRFpSEuSMwJyqFc3dFr2IRwAIegFT0BvitiOJcXola80QRSG5jbJfwIZZI_nB1nsXJ3_0YbEpwaC-qEMxecfFyS2bkI1O_BMJax1O48otuRNJflhg4sQ6ZMenleleDMb11efEzboYCdMNYBFLx8oyLWeetIdXtuUcGvmI7aC8ShHhBFsJ55vf29j09b2EXC1kg" />
                        <RaceCard round="08" track="Silverstone" country="Reino Unido" day="02" month="OUT" image="https://lh3.googleusercontent.com/aida-public/AB6AXuD1mKi7-TAgZzadKzMwVpswe49e0x4VFq728KOQ0P9HQ9I6SNFRqQjgZfXEk8WBLEZLVhDEejaOKOJPhRorzNIssaJ4rtCWfusaM_-peBbgkiSMTGZ6QLWgy3I31QaxECtj-I9lftXpbkLHdnMvroFgNtP-NPiTvzxLI2lQV6yA0C8XJCnYLV6OeuOngwMrtT8w-g3Pz_v-y1qirNxjAPRIbVaPoDYnCnPlNdTkY9_RX2GKRk9W2NbNSC3OcY0DAzNCFt3AX-ui-wo" />
                    </div>
                </section>

                {/* Results Table Section */}
                <section className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                        <h3 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
                            <span className="w-8 h-1 bg-primary rounded-full"></span>
                            Últimos Resultados: GP de Portugal
                        </h3>
                        <div className="flex items-center gap-3">
                            <select className="bg-card-dark border-border-dark rounded-lg text-xs font-bold uppercase tracking-widest px-4 py-2 focus:ring-primary text-white">
                                <option>GT3 Pro Series</option>
                                <option>Endurance Cup</option>
                            </select>
                            <button className="flex items-center gap-2 text-xs font-bold uppercase bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg transition-all text-white">
                                <span className="material-symbols-outlined text-sm">download</span> Exportar
                            </button>
                        </div>
                    </div>
                    <div className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-2xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-black/40 border-b border-border-dark">
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black">POS</th>
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black">PILOTO</th>
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black">VEÍCULO</th>
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black">TEMPO/GAP</th>
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black text-center">STATUS</th>
                                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-zinc-500 font-black text-right">PONTOS</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border-dark">
                                    <ResultRow pos="01" name="Felipe Massa Jr." car="Porsche 911 GT3 R" time="1:42:05.112" points="25" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDLG1846gyWxQYxUs7IXrPVxCPZApI-uZxf_y0qoyQFFcY5BuuuyFzd_CpRM273sduS2hL3okQ0QHNEP0mYI-JHVXcqcuJgPIhgUDlyA196bZPeCLCdg2vwOPNn10KrpybQiaew7nN33GtuCP2GRvuhDS6O55ej2UPWPvYTpkoZIzk5txdKlyhREVLJdECmG0Fro0G4HdT_7SNq-xhuX2y4_yIhPXMXnGKc3S5uvUXD4dEYfJTOVAtMneiDPRu0LxQg0kn3SwnUT4" fastestLap />
                                    <ResultRow pos="02" name="L. Hamilton" car="Mercedes-AMG GT3" time="+1.442" points="18" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDK0AyAQmc-8pkADrkE_I2Mcna_H44s4FJ_3OIIZ39rrEgFDPnKHTzMFQ6vSIIAeoU7dkI4aZ0qzIJY9Ds05ErbixMererGPAf7glp8TxUa06eiEaZGjskUy788Dvo7SvYPG30LZUXRPY5eGnxAhXY717AJxRCQW4Hz4IcEET8WfALmxCheYrdLdta40nwLM7Bb9rh9MttyiV3ZJiYtD8aOgd8k4fptA0hAoXITj_b7kHZhbWXwxnWwNQ0edEZ0n13m77KuzERvnn8" />
                                    <ResultRow pos="03" name="Max Verstap." car="BMW M4 GT3" time="+5.890" points="15" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBWM9tqz2n7AFUAN2YG_zJaWpFl8tkbxL1_OAMAYAc0AIgUIkGZjd5Rd7FIZMPtpmHnOAtOEBZXVK-9CK_Qti-q_pBlx5Je88v5oOjc3Ag3k-1vzEXGsSRwfChYcnntMKLUKH91JnWmWYDlnG2eCIMn-QEfT4ZmUEuO__A5tmuUDJ0SnTsgar4owIYAdBnr1IlnN2xsPZS0DjqaOl_89mkZp7IiKGNC0LhyUiTDYGSnoCXbkMM4qVfnQV5h1LI01eJw64-txZtV3f_L2E" />
                                    <ResultRow pos="04" name="Carlos Sainz" car="Ferrari 296 GT3" time="+8.112" points="12" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBrjMatU0cHsDRTjLyn_ufGi4A_wKABE1_UfEJETdgbNymuvCzl6fps-MasqbZjhXpXcVBXBjHuwDXReVB3SFfXoCltjy5ccUXbSjP6YDtgaUoAN5RrMtLtbsGLktnHAHmTyXaMYMKEAZgyE_-YYpdZpIJkIxhq2fmelSMlxy7QCpUfSHc5-Ld82En_vf4QEyekAU965WNLdD4gCd3Ce3AG-C90MYsnktbG6Ll7T3jorBM7FYsgBgy86UrTCs2gHG28z0XzQeku5k" />
                                </tbody>
                            </table>
                        </div>
                        <div className="bg-black/40 p-4 border-t border-border-dark flex justify-center">
                            <button className="text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors flex items-center gap-2">
                                Ver Classificação Completa <span className="material-symbols-outlined">expand_more</span>
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

function RaceCard({ round, track, country, day, month, image }: { round: string, track: string, country: string, day: string, month: string, image: string }) {
    return (
        <div className="bg-card-dark border border-border-dark p-6 rounded-xl hover:border-primary/50 transition-all group relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">Rodada {round}</p>
                    <h4 className="text-xl font-bold leading-none uppercase">{track}</h4>
                    <p className="text-zinc-500 text-sm mt-1">{country}</p>
                </div>
                <div className="text-right">
                    <span className="block text-2xl font-black">{day}</span>
                    <span className="block text-[10px] uppercase text-zinc-500 font-bold">{month}</span>
                </div>
            </div>
            <div className="h-32 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 bg-primary/5 rounded-lg"></div>
                <img alt="Track map" className="relative z-10 opacity-30 group-hover:opacity-60 transition-opacity" src={image} />
            </div>
            <button className="w-full py-2 border border-white/10 rounded-lg text-xs font-bold uppercase hover:bg-white hover:text-black transition-all">Lembre-me</button>
        </div>
    );
}

function ResultRow({ pos, name, car, time, points, image, fastestLap }: { pos: string, name: string, car: string, time: string, points: string, image: string, fastestLap?: boolean }) {
    return (
        <tr className="hover:bg-white/5 transition-colors group">
            <td className="px-6 py-5">
                <div className="flex items-center gap-2">
                    <span className={`text-xl font-black italic ${pos === '01' ? 'text-primary' : pos === '02' ? 'text-zinc-300' : pos === '03' ? 'text-orange-600' : 'text-zinc-600'}`}>{pos}</span>
                    <span className="material-symbols-outlined text-yellow-500 scale-75">workspace_premium</span>
                </div>
            </td>
            <td className="px-6 py-5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden">
                        <img alt="Driver" className="w-full h-full object-cover" src={image} />
                    </div>
                    <div>
                        <p className="font-bold text-sm uppercase">Júlio Campos</p>
                        <p className="text-[10px] text-zinc-500 flex items-center gap-1">
                            <span className="material-symbols-outlined text-[12px] text-primary">workspace_premium</span> Pole Position Interlagos
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-5 text-sm font-medium uppercase text-zinc-400">{car}</td>
            <td className="px-6 py-5 font-mono text-sm tracking-tighter text-zinc-500">{time}</td>
            <td className="px-6 py-5">
                <div className="flex justify-center">
                    {fastestLap ? (
                        <span className="material-symbols-outlined text-primary" title="Fastest Lap">timer</span>
                    ) : (
                        <span className="text-[10px] font-bold bg-zinc-800 px-2 py-1 rounded">PRO</span>
                    )}
                </div>
            </td>
            <td className="px-6 py-5 text-right font-black text-lg">{points}</td>
        </tr>
    );
}
