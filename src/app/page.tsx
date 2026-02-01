import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background-dark text-white">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-end pt-20 overflow-hidden diagonal-bg">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-transparent z-10"></div>
            <img
              className="w-full h-full object-cover"
              alt="Professional GT racing car speeding on a track during sunset"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZR9K5nCOyHAdt7qcuGTKubsJE4zXTTyEDPjnj2hT1q4enwSw7KLBCkCCBw84wm07S_ieKEIs6XgvgIPaLThss3bMt1Lm02viqr_1yVZjaTSR7-mNoxgdoZVVvPYSnnqVXr4fIa1xxsMZc1jgmLLUrLWTQJ7-43IKh02gJB8qHPPaJIEPhFTMxefJozS_Zc1ucLfDLCHIQc1Y983TiLxFN6zBOYCNFQ4YzQ7lpvoic02Px2Pj1b_jJnSS06FcNT08NurpPTj5BVEk"
            />
          </div>
          <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 pb-32 w-full">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/20 border-l-4 border-primary px-4 py-1">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Sede em Curitiba, PR</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black italic uppercase leading-none tracking-tighter">
                Pole <br />
                <span className="text-primary">Motorsport</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-xl font-light">
                Performance, velocidade e uma gestão de elite. Liderada por Joselmo Barcik ("Polenta"), somos referência em engenharia na Stock Car.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest transition-all flex items-center gap-2">
                  Conheça a Equipe
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-black uppercase tracking-widest transition-all flex items-center gap-2">
                  Calendário
                  <span className="material-symbols-outlined">calendar_month</span>
                </button>
              </div>
            </div>
          </div>
          {/* Speed accent elements */}
          <div className="absolute bottom-40 right-10 hidden lg:block opacity-20">
            <div className="space-y-4">
              <div className="speed-line w-64"></div>
              <div className="speed-line w-48 ml-10"></div>
              <div className="speed-line w-80 -ml-5"></div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative z-30 -mt-16 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-dark/90 backdrop-blur-xl p-8 border border-border-dark flex flex-col gap-2 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm uppercase font-bold tracking-widest">Velocidade Máx.</span>
                <span className="material-symbols-outlined text-accent-yellow">speed</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black italic">320</span>
                <span className="text-primary font-bold">KM/H</span>
              </div>
              <div className="w-full bg-white/5 h-1 mt-4">
                <div className="bg-primary h-full w-[92%]"></div>
              </div>
            </div>
            <div className="bg-surface-dark/90 backdrop-blur-xl p-8 border border-border-dark flex flex-col gap-2 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm uppercase font-bold tracking-widest">Pódios Totais</span>
                <span className="material-symbols-outlined text-accent-yellow">emoji_events</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black italic">42</span>
                <span className="text-primary font-bold">VEZES</span>
              </div>
              <div className="w-full bg-white/5 h-1 mt-4">
                <div className="bg-primary h-full w-[75%]"></div>
              </div>
            </div>
            <div className="bg-surface-dark/90 backdrop-blur-xl p-8 border border-border-dark flex flex-col gap-2 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm uppercase font-bold tracking-widest">Vitórias na Temporada</span>
                <span className="material-symbols-outlined text-accent-yellow">stars</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black italic">15</span>
                <span className="text-primary font-bold">1º LUGAR</span>
              </div>
              <div className="w-full bg-white/5 h-1 mt-4">
                <div className="bg-primary h-full w-[60%]"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Next Race Section */}
        <section className="py-24 bg-background-dark">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-2">Próximo Desafio</h2>
                <h3 className="text-4xl font-black italic uppercase">Calendário de Corridas</h3>
              </div>
              <a className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors cursor-pointer">Ver calendário completo</a>
            </div>
            {/* Race Card */}
            <div className="group relative overflow-hidden bg-surface-dark border border-border-dark rounded-xl transition-all hover:border-primary/50">
              <div className="flex flex-col lg:flex-row items-stretch">
                <div className="flex-[3] p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="bg-accent-yellow text-black text-[10px] font-black px-2 py-1 rounded-sm uppercase flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">sensors</span> LIVE EM 3 DIAS
                      </span>
                      <span className="text-slate-400 text-xs font-bold tracking-widest uppercase">Etapa 12 • Temporada 2024</span>
                    </div>
                    <h4 className="text-5xl font-black italic uppercase mb-2 group-hover:text-primary transition-colors">GP de Interlagos</h4>
                    <div className="flex items-center gap-4 text-slate-400">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">calendar_today</span>
                        <span className="text-sm">15 de Outubro</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span className="text-sm">São Paulo, Brasil</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 flex flex-wrap gap-6 items-center">
                    <button className="bg-primary hover:bg-red-700 text-white px-8 py-3 rounded font-bold uppercase text-sm tracking-widest transition-all">
                      Ver Detalhes
                    </button>
                    <div className="flex -space-x-3">
                      <div className="size-10 rounded-full border-2 border-surface-dark bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCz9g0hBiHfGRFWZLOjNYniSOEdtD51sX4YqO3rYfTMd8W-MfqRshFgHTU3LkkMxFJZnrhd5ITYvK_gACWj6lbNsW8ygSzqQhBx7Yt97FR1_Yqhr1dsfmiER7cRrw8CGBatdkr4cLOkSuuD8Dj_OdpuxeqxxO5Srt-Pzn3bBZvyXKEV-uIBJzC1mworGeQXbVLUlmWr62CLt4a854E0ZHVAGB-dwG1qHCln46Bl7wp54gt3A1OV5DzTC_ICP5S-sB2M92bLVebsY6Q")' }}></div>
                      <div className="size-10 rounded-full border-2 border-surface-dark bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAupPz0VJ1ingTa_C_mFl_vNu6GWnzDHSpetsOfHndH_zforNHF7crWWg6cvdofN_xzfS0yJ52yrfto4yYSFAvCAjv7eylOXVodasK41OEYopZMZAmTRSiVR5IZkiPwIjldLyMNouA7JqD4eBsnppoF0Dt7KESNs_9YXeOFOUhC3bdrhT6kXMgLVCXoUFhl_zXmiOpdu6xMLEOQSIicdpGtvRyIYMu7te0Z4yTRte6rBLjBz0TCVgY6y3cRlo0hJWp2Y7eQHYPiajo")' }}></div>
                      <div className="size-10 rounded-full border-2 border-surface-dark bg-slate-800 flex items-center justify-center text-[10px] font-bold">+5</div>
                    </div>
                    <span className="text-xs text-slate-500 font-bold uppercase">Pilotos Confirmados</span>
                  </div>
                </div>
                <div className="flex-[2] relative min-h-[300px]">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                  <img
                    className="w-full h-full object-cover"
                    alt="Technical map view of Interlagos racing circuit"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5eqc1F6H6ZOZIIfPX17b7jfPwwU9qb9WeacWcNPqvVRPPCYFIQXyNlYspf50QpV03iLcG_6-hnOCCwLXJFdRusWIa9nAMbzZ1648leEvhfcdLEC8oqUBPAXwOGF9tBUyOfL2jM1PfimQw-O0NOriYN4CFGHhePlNqZhsLbREZEV9SQ-kNq23IJmcWk7W99ohgowQsV81AhMQ_eosLELUr1nWFtFUUnNEaNAtSnAcutXila17rMm6MpbQcu5TlefLwbN2hNPxpcss"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Preview Section */}
        <section className="py-24 bg-background-light dark:bg-background-dark diagonal-divider border-t border-border-dark">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -top-10 -left-10 size-40 border-l-2 border-t-2 border-primary/30"></div>
                <div className="aspect-[4/5] overflow-hidden rounded-xl border border-border-dark relative group">
                  <img
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    alt="Racing mechanic team working on a high-performance engine in the pit"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMXILPE4detuy-ZmUGrSGyYC-iu3anANjYZ3GovmjUF-Kuf-AhJD9wX3nZc3KlQLzf5sSQC3PqdmfIkTMzfTKz0vGJP5OruwxAUaLv2aE4ftKnEtHci6dPh6JQ5gdgM86-UbRvQyQmedKHety41oxZBarBNpnWSAx__-FC7ytXfG_32ylq93T7mlSTIdD4LMNx90vz27GFLZ65GhhoOheqhWB9bvLX4DaIVwZCZPP86YrwykWo20jC63imD0CKfzWPEqii-8xRqB8"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent opacity-60"></div>
                  <div className="absolute bottom-8 left-8">
                    <p className="text-primary font-black italic text-4xl uppercase">Bastidores</p>
                    <p className="text-white/80 font-medium">Excelência em cada milissegundo</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-lg text-white max-w-[200px]">
                  <p className="text-2xl font-black italic">99.9%</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-80 leading-tight">Precisão técnica exigida em pista</p>
                </div>
              </div>
              <div className="space-y-8">
                <h3 className="text-5xl font-black italic uppercase">Gestão de <br /> <span className="text-primary">Elite</span></h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Diferenciada pelo profissionalismo, a Pole Motorsport conta com um conselho consultivo estratégico. Sob o comando técnico de "Polenta", levamos décadas de expertise da Stock Car para o topo do pódio.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4 group">
                    <div className="size-8 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center group-hover:bg-primary transition-colors">
                      <span className="material-symbols-outlined text-sm">history</span>
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">Fundada em 2021 em Curitiba</span>
                  </li>
                  <li className="flex items-center gap-4 group">
                    <div className="size-8 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center group-hover:bg-primary transition-colors">
                      <span className="material-symbols-outlined text-sm">shield</span>
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">Patrocínio Shell V-Power</span>
                  </li>
                  <li className="flex items-center gap-4 group">
                    <div className="size-8 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center group-hover:bg-primary transition-colors">
                      <span className="material-symbols-outlined text-sm">rocket_launch</span>
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">Expansão NASCAR Brasil 2026</span>
                  </li>
                </ul>
                <div className="pt-6">
                  <button className="bg-transparent border-2 border-primary text-white hover:bg-primary px-10 py-4 rounded-lg font-black uppercase tracking-widest transition-all">
                    Saiba Mais Sobre a Equipe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
