import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import imgTurboDocs from '../assets/turbo.png';
import imgFixaBairro from '../assets/fixabairro.png';
import imgFacilita from '../assets/Facilita.png';
import imgTurboChat from '../assets/Captura de ecrã de 2025-03-28 22-36-15.png';
export default function Home() {
  const statDevsRef = useRef(null);
  
  useEffect(() => {
    function animateCounter(element, target, duration) {
      if (!element) return;
      let start = 0;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          element.innerText = target + (element.id === 'stat-hours' ? '+' : '');
          clearInterval(timer);
        } else {
          element.innerText = Math.floor(start);
        }
      }, 16);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(document.getElementById('stat-devs'), 6, 1500);
          animateCounter(document.getElementById('stat-projects'), 12, 1500);
          animateCounter(document.getElementById('stat-tech'), 15, 1500);
          animateCounter(document.getElementById('stat-hours'), 3000, 2000);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    if (statDevsRef.current) {
      observer.observe(statDevsRef.current.parentElement.parentElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative min-h-screen flex items-center pt-20 md:pt-24 hero-pattern overflow-hidden">
        <div className="glow-accent top-[-100px] right-[-100px]"></div>
        <div className="glow-accent bottom-[10%]" style={{background: 'radial-gradient(circle, rgba(138, 43, 226, 0.08) 0%, transparent 70%)'}}></div>
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop grid md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-8">
            <p className="font-label-caps text-label-caps text-electric-violet mb-stack-md uppercase">Future-Proof Engineering</p>
            <h1 className="font-display-xl text-[40px] sm:text-[64px] md:text-display-xl text-on-surface uppercase mb-stack-lg leading-tight">
              Transformamos ideias em <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-primary">soluções digitais</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-stack-lg">
              Construindo o amanhã através de código robusto, design intuitivo e arquitetura de dados escalável. Elevamos a sua presença digital ao próximo nível.
            </p>
            <div className="flex flex-wrap gap-stack-md">
              <Link to="/contact">
                <button className="bg-electric-violet text-white px-10 py-4 font-label-caps text-label-caps uppercase transition-all hover:brightness-110">
                  Inicie seu projeto
                </button>
              </Link>
              <Link to="/portfolio">
                <button className="border border-on-surface text-on-surface px-10 py-4 font-label-caps text-label-caps uppercase transition-all hover:bg-on-surface hover:text-background">
                  Ver Portfolio
                </button>
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 hidden md:block relative">
            <div className="aspect-square glass-card rounded-xl flex items-center justify-center p-12 overflow-hidden">
            </div>
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-lg border border-electric-violet/30 animate-pulse">
              <span className="font-label-caps text-xs text-primary">STATUS: OPERATIONAL</span>
              <div className="flex gap-2 mt-2">
                <div className="h-1 w-8 bg-electric-violet"></div>
                <div className="h-1 w-4 bg-primary"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-dark border-y border-glass-border py-20 relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          <div className="flex flex-col">
            <span ref={statDevsRef} className="font-stat-number text-stat-number text-on-surface" id="stat-devs">0</span>
            <span className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Developers</span>
          </div>
          <div className="flex flex-col">
            <span className="font-stat-number text-stat-number text-on-surface" id="stat-projects">0</span>
            <span className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Projects</span>
          </div>
          <div className="flex flex-col">
            <span className="font-stat-number text-stat-number text-on-surface" id="stat-tech">0</span>
            <span className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Technologies</span>
          </div>
          <div className="flex flex-col">
            <span className="font-stat-number text-stat-number text-on-surface" id="stat-hours">0</span>
            <span className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Hours</span>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-section-gap relative" id="about">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop grid md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-6 relative group">
            <div className="absolute -inset-4 bg-electric-violet/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img className="w-full transition-all duration-700 rounded-lg relative z-10" alt="Team collaborating" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeIASQY8JTkurEWYaE5HUL7L_S_0Ffcc-AGSqWwvt9XZM-2T8rtkWnu15c5Fgo5gBUNmb7B5FaixE0JBvSV2RhPbByBicRDY9pb2nlbD5owodTsboc0iSbT8aMSvIPP1falcjTycl0_u7d1cLVpN8OkgRicSBcg5-xTF5Xhg3eVvPaVBab8pBaN-2qnYh0DRibMohS_jI17bDNWodvm1kSmiIkaYgAE7-xoYfM4qiiwXi0gg1mtH8CDG5l0C0h2OxkOxT9nifl7pq5"/>
          </div>
          <div className="md:col-span-6">
            <span className="font-label-caps text-label-caps text-electric-violet mb-stack-md block">Nossa Identidade</span>
            <h2 className="font-headline-xl text-headline-xl text-on-surface mb-stack-lg uppercase">Quem Somos</h2>
            <div className="space-y-stack-md font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
              <p>A nossa história começou nos corredores da faculdade, onde as nossas ideias se cruzaram e a paixão pela tecnologia nos uniu. O que começou como curiosidade entre colegas rapidamente se transformou em noites a programar e a criar os nossos primeiros projetos.</p>
              <p>Hoje, crescemos para um grupo sólido de desenvolvimento. Operamos com o mesmo espírito colaborativo da faculdade, mas com a maturidade e precisão de quem cria plataformas ágeis, robustas e desenhadas para resolver problemas reais.</p>
            </div>
            <Link to="/team">
              <button className="bg-electric-violet text-white px-8 py-3 mt-4 font-label-caps text-label-caps uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-electric-violet/20">
                Conheça a Nossa Equipa
              </button>
            </Link>
            <div className="mt-stack-lg grid grid-cols-2 gap-stack-md">
              <div className="p-4 border-l-2 border-electric-violet bg-surface-container-low">
                <span className="font-label-caps text-xs text-primary block mb-1 uppercase">Missão</span>
                <p className="text-body-md text-on-surface">Acelerar o progresso através de tecnologia disruptiva.</p>
              </div>
              <div className="p-4 border-l-2 border-primary bg-surface-container-low">
                <span className="font-label-caps text-xs text-primary block mb-1 uppercase">Visão</span>
                <p className="text-body-md text-on-surface">Tornar-se o benchmark global em engenharia digital.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-section-gap bg-surface-container-lowest" id="services">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
          <div className="text-center mb-20">
            <span className="font-label-caps text-label-caps text-electric-violet mb-stack-md block uppercase">Expertise & Domínio</span>
            <h2 className="font-headline-xl text-headline-xl text-on-surface uppercase">O que fazemos</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-gutter">
            <div className="glass-card p-stack-lg flex flex-col items-start h-full">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-stack-lg">
                <span className="material-symbols-outlined text-electric-violet text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>code</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">Desenvolvimento Customizado</h3>
              <p className="font-body-md text-on-surface-variant mb-stack-lg flex-grow">Aplicações web e mobile construídas do zero, focadas em escalabilidade e performance extrema.</p>
              <ul className="space-y-2 font-label-caps text-xs text-on-tertiary-container">
                <li>• NEXT.JS / REACT</li>
                <li>• NODE.JS MICROSERVICES</li>
                <li>• DART / FLUTTER</li>
              </ul>
            </div>
            <div className="glass-card p-stack-lg flex flex-col items-start h-full">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-stack-lg">
                <span className="material-symbols-outlined text-electric-violet text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>layers</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">Arquitetura de Nuvem</h3>
              <p className="font-body-md text-on-surface-variant mb-stack-lg flex-grow">Infraestrutura resiliente utilizando as melhores práticas de DevOps e automação global.</p>
              <ul className="space-y-2 font-label-caps text-xs text-on-tertiary-container">
                <li>• AWS / AZURE DEPLOY</li>
                <li>• KUBERNETES</li>
                <li>• CI/CD PIPELINES</li>
              </ul>
            </div>
            <div className="glass-card p-stack-lg flex flex-col items-start h-full">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-stack-lg">
                <span className="material-symbols-outlined text-electric-violet text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>monitoring</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">Data Science & AI</h3>
              <p className="font-body-md text-on-surface-variant mb-stack-lg flex-grow">Transformamos grandes volumes de dados em insights acionáveis através de inteligência artificial.</p>
              <ul className="space-y-2 font-label-caps text-xs text-on-tertiary-container">
                <li>• PREDICTIVE MODELS</li>
                <li>• COMPUTER VISION</li>
                <li>• DATA LAKES</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-section-gap overflow-hidden" id="portfolio">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div className="mb-stack-md md:mb-0">
              <span className="font-label-caps text-label-caps text-electric-violet mb-stack-md block uppercase">Portfólio de Elite</span>
              <h2 className="font-headline-xl text-headline-xl text-on-surface uppercase">Projetos em Destaque</h2>
            </div>
            <Link className="font-label-caps text-label-caps text-electric-violet border-b border-electric-violet pb-1 hover:text-on-surface transition-colors" to="/portfolio">Ver todos os projetos</Link>
          </div>
          <div className="grid md:grid-cols-12 gap-gutter">
            {/* TurboDocs — Featured (large) */}
            <div className="col-span-12 md:col-span-8 group relative overflow-hidden rounded-xl h-[260px] sm:h-[360px] md:h-[500px] border border-glass-border">
              <img className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105" alt="TurboDocs" src={imgTurboDocs}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
                <span className="font-label-caps text-xs text-electric-violet mb-2 uppercase">Document Automation / SaaS</span>
                <h3 className="font-display-lg text-headline-xl text-white mb-2">TURBODOCS</h3>
                <p className="font-body-md text-white/80 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">Gera mais de 10.000 documentos por sessão — certificados, contratos e declarações — a partir de um único modelo.</p>
              </div>
            </div>
            {/* FixaBairro */}
            <div className="col-span-12 md:col-span-4 group relative overflow-hidden rounded-xl h-[220px] sm:h-[300px] md:h-[500px] border border-glass-border">
              <img className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105" alt="FixaBairro" src={imgFixaBairro}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
                <span className="font-label-caps text-xs text-electric-violet mb-2 uppercase">Civic Tech / Geo-mapping</span>
                <h3 className="font-display-lg text-headline-lg text-white mb-2">FIXABAIRRO</h3>
                <p className="font-body-md text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Mapa interativo de problemas comunitários reportados pelos cidadãos.</p>
              </div>
            </div>
            {/* Facilita */}
            <div className="col-span-12 md:col-span-5 group relative overflow-hidden rounded-xl h-[220px] sm:h-[280px] md:h-[400px] border border-glass-border">
              <img className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105" alt="Facilita" src={imgFacilita}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
                <span className="font-label-caps text-xs text-electric-violet mb-2 uppercase">GovTech / Mobile App</span>
                <h3 className="font-display-lg text-headline-lg text-white mb-2">FACILITA</h3>
                <p className="font-body-md text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Tire a sua senha em instituições públicas pelo telemóvel. Sem filas.</p>
              </div>
            </div>
            {/* TurboChat */}
            <div className="col-span-12 md:col-span-7 group relative overflow-hidden rounded-xl h-[220px] sm:h-[280px] md:h-[400px] border border-glass-border">
              <img className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105" alt="TurboChat" src={imgTurboChat}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
                <span className="font-label-caps text-xs text-electric-violet mb-2 uppercase">AI Agents / Meta API</span>
                <h3 className="font-display-lg text-headline-lg text-white mb-2">TURBOCHAT</h3>
                <p className="font-body-md text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Chatbots e agentes de IA com API do Meta para automatizar vendas no digital.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powered By / Tech Stack */}
      <section className="py-20 bg-surface-container-low border-y border-glass-border">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop">
          <h3 className="font-label-caps text-label-caps text-on-tertiary-container text-center mb-10 uppercase tracking-widest">Powered By Industry Standards</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="font-display-lg text-headline-lg text-on-surface">AWS</span>
            <span className="font-display-lg text-headline-lg text-on-surface">NEXT.JS</span>
            <span className="font-display-lg text-headline-lg text-on-surface">FLUTTER</span>
            <span className="font-display-lg text-headline-lg text-on-surface">DOCKER</span>
            <span className="font-display-lg text-headline-lg text-on-surface">PYTHON</span>
            <span className="font-display-lg text-headline-lg text-on-surface">REDIS</span>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-section-gap relative" id="contact">
        <div className="glow-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop text-center">
          <h2 className="font-display-xl text-[40px] sm:text-[64px] md:text-display-xl text-on-surface uppercase mb-stack-lg">Pronto para<br/>decolar?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-stack-lg">Estamos prontos para converter seus desafios em código de alto desempenho. Vamos discutir o futuro do seu projeto hoje.</p>
          <div className="flex justify-center">
            <Link to="/contact">
              <button className="bg-electric-violet text-white px-12 py-5 font-label-caps text-label-caps uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_50px_rgba(138,43,226,0.3)]">
                Solicitar Orçamento
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
