import { Link } from 'react-router-dom';
import imgTurboDocs from '../assets/turbo.png';
import imgFixaBairro from '../assets/fixabairro.png';
import imgFacilita from '../assets/Facilita.png';
import imgTurboChat from '../assets/Captura de ecrã de 2025-03-28 22-36-15.png';
import imgUniLuanda from '../assets/Captura de ecrã de 2025-04-17 01-42-00.png';
const projects = [
  {
    id: 'turbodocs-gen',
    name: 'TurboDocs',
    category: 'Document Automation / SaaS',
    tagline: 'Geração em massa de documentos a partir de modelos inteligentes.',
    description: 'Plataforma capaz de gerar mais de 10.000 documentos personalizados por sessão a partir de um único modelo. Certificados, declarações, contratos e muito mais — automatizados com precisão industrial. Elimina erros manuais e reduz horas de trabalho para minutos.',
    tags: ['CERTIFICADOS', 'CONTRATOS', 'DECLARAÇÕES', '+10K DOCS/SESSÃO'],
    stack: ['Node.js', 'PDF Engine', 'Template System', 'Cloud Storage'],
    icon: 'description',
    image: imgTurboDocs,
    featured: true,
  },
  {
    id: 'fixabairro',
    name: 'FixaBairro',
    category: 'Civic Tech / Geo-mapping',
    tagline: 'Comunidades que reportam. Cidades que respondem.',
    description: 'Plataforma cívica onde os cidadãos reportam problemas da comunidade — lixo acumulado, falhas de energia, ravinas, buracos — e tudo aparece num mapa interativo em tempo real. Conecta a população às autoridades para uma gestão urbana mais eficiente e transparente.',
    tags: ['MAPA INTERATIVO', 'REPORTS EM TEMPO REAL', 'GESTÃO URBANA', 'MOBILE-FIRST'],
    stack: ['React', 'Mapbox/Leaflet', 'Node.js', 'PostgreSQL + PostGIS'],
    icon: 'location_on',
    image: imgFixaBairro,
    featured: false,
  },
  {
    id: 'facilita',
    name: 'Facilita',
    category: 'GovTech / Mobile App',
    tagline: 'Chega de filas. A tua senha, no teu bolso.',
    description: 'Aplicação mobile que permite aos cidadãos tirar senha em instituições públicas remotamente — hospitais, cartórios, repartições fiscais. Reduz drasticamente as filas físicas, exibe o tempo de espera em tempo real e envia notificações quando a vez se aproxima.',
    tags: ['SENHAS DIGITAIS', 'TEMPO REAL', 'NOTIFICAÇÕES PUSH', 'MULTI-INSTITUIÇÃO'],
    stack: ['Flutter', 'Firebase', 'REST API', 'Push Notifications'],
    icon: 'confirmation_number',
    image: imgFacilita,
    featured: false,
  },
  {
    id: 'turbochat',
    name: 'TurboChat',
    category: 'AI / Meta API / E-commerce',
    tagline: 'O seu assistente de IA para vender mais no digital.',
    description: 'Plataforma de criação de agentes de IA e chatbots para negócios que vendem online. Integração nativa com a API do Meta para automação de comentários, respostas automáticas no Messenger e Instagram, gestão de leads e análise de conversações. Aumenta vendas sem aumentar a equipa.',
    tags: ['AGENTES DE IA', 'META API', 'AUTOMAÇÃO', 'INSTAGRAM & WHATSAPP'],
    stack: ['Python / LLM', 'Meta Graph API', 'Webhooks', 'React Dashboard'],
    icon: 'smart_toy',
    image: imgTurboChat,
    featured: false,
  },
  {
    id: 'uniluanda',
    name: 'Portal UniLuanda',
    category: 'EdTech / Portal Académico',
    tagline: 'Candidaturas simplificadas para a Universidade de Luanda.',
    description: 'Portal oficial de candidaturas e gestão de admissões da Universidade de Luanda. O sistema permite aos candidatos submeterem as suas inscrições online, acompanharem o estado do processo e serem notificados dos resultados, tudo numa interface intuitiva e segura.',
    tags: ['CANDIDATURAS ONLINE', 'ADMISSÕES', 'GESTÃO ACADÉMICA', 'PORTAL INSTITUCIONAL'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Segurança'],
    icon: 'school',
    image: imgUniLuanda,
    featured: false,
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Hero Section */}
      <section className="px-5 md:px-margin-desktop max-w-container-max mx-auto py-stack-lg relative overflow-hidden pt-32">
        <div className="absolute -top-40 -right-40 w-96 h-96 glow-accent pointer-events-none"></div>
        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-8">
            <span className="font-label-caps text-label-caps text-electric-violet tracking-widest block mb-stack-md uppercase">Nossos Produtos</span>
            <h1 className="font-display-xl text-[40px] sm:text-[60px] md:text-display-xl text-on-surface mb-stack-lg leading-tight">SOLUÇÕES QUE<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-primary">TRANSFORMAM.</span></h1>
          </div>
          <div className="col-span-12 md:col-span-4 flex items-end pb-stack-lg">
            <p className="font-body-lg text-body-lg text-on-surface-variant border-l-2 border-electric-violet pl-stack-md">
              Produtos digitais construídos para resolver problemas reais em Angola e além — com tecnologia de ponta e impacto mensurável.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Break */}
      <section className="bg-surface-container/50 py-stack-lg border-y border-glass-border">
        <div className="px-5 md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          <div>
            <div className="font-stat-number text-stat-number text-on-surface">5</div>
            <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Produtos</div>
          </div>
          <div>
            <div className="font-stat-number text-stat-number text-electric-violet">10K+</div>
            <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Docs/Sessão</div>
          </div>
          <div>
            <div className="font-stat-number text-stat-number text-on-surface">Meta</div>
            <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase">API Integration</div>
          </div>
          <div>
            <div className="font-stat-number text-stat-number text-primary">0</div>
            <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase">Filas (Facilita)</div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-5 md:px-margin-desktop max-w-container-max mx-auto py-section-gap space-y-gutter">
        
        {/* Featured Project — TurboDocs */}
        <article className="glass-card overflow-hidden group">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-56 md:h-full md:min-h-[400px] overflow-hidden">
              <img
                alt="TurboDocs Document Generation"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                src={projects[0].image}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/30 md:from-transparent to-transparent"></div>
              <div className="absolute top-4 left-4 bg-electric-violet text-white font-label-caps text-[10px] px-3 py-1 uppercase">
                Produto Principal
              </div>
            </div>
            <div className="p-stack-lg md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-stack-md">
                <div className="w-10 h-10 bg-electric-violet/10 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined text-electric-violet" style={{fontVariationSettings:"'FILL' 1"}}>description</span>
                </div>
                <span className="font-label-caps text-[11px] text-on-tertiary-container uppercase">{projects[0].category}</span>
              </div>
              <h2 className="font-display-lg text-headline-xl text-on-surface mb-2">{projects[0].name}</h2>
              <p className="font-label-caps text-electric-violet mb-stack-md">{projects[0].tagline}</p>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">{projects[0].description}</p>
              <div className="flex flex-wrap gap-2 mb-stack-lg">
                {projects[0].tags.map(tag => (
                  <span key={tag} className="bg-electric-violet/10 text-electric-violet border border-electric-violet/20 px-3 py-1 font-label-caps text-[10px] rounded-full">{tag}</span>
                ))}
              </div>
              <div className="border-t border-glass-border pt-stack-md">
                <p className="font-label-caps text-[11px] text-on-tertiary-container uppercase mb-2">Stack Tecnológica</p>
                <div className="flex flex-wrap gap-3">
                  {projects[0].stack.map(tech => (
                    <span key={tech} className="font-label-caps text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-electric-violet rounded-full inline-block"></span> {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Remaining projects in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {projects.slice(1).map((project) => (
            <article key={project.id} className="glass-card flex flex-col overflow-hidden group">
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <img
                  alt={project.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  src={project.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-background to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <div className="w-9 h-9 bg-electric-violet flex items-center justify-center rounded">
                    <span className="material-symbols-outlined text-white text-xl" style={{fontVariationSettings:"'FILL' 1"}}>{project.icon}</span>
                  </div>
                </div>
              </div>
              <div className="p-stack-lg flex flex-col flex-grow">
                <span className="font-label-caps text-[10px] text-electric-violet uppercase mb-1">{project.category}</span>
                <h3 className="font-headline-lg text-headline-lg text-on-surface mb-1">{project.name}</h3>
                <p className="font-label-caps text-xs text-on-surface-variant mb-stack-md italic">{project.tagline}</p>
                <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-stack-md">
                  {project.tags.map(tag => (
                    <span key={tag} className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 font-label-caps text-[9px] rounded">{tag}</span>
                  ))}
                </div>
                <div className="border-t border-glass-border pt-stack-md">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="font-label-caps text-[10px] text-on-tertiary-container flex items-center gap-1">
                        <span className="w-1 h-1 bg-primary rounded-full inline-block"></span> {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-5 md:px-margin-desktop max-w-container-max mx-auto py-section-gap overflow-hidden">
        <div className="glass-card p-stack-lg md:p-20 text-center relative z-10 border border-electric-violet/20">
          <div className="absolute inset-0 glow-accent opacity-20 pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}></div>
          <div className="max-w-3xl mx-auto relative z-10">
            <span className="font-label-caps text-label-caps text-electric-violet mb-4 block uppercase">Tem uma ideia?</span>
            <h2 className="font-display-lg text-display-lg text-on-surface mb-stack-lg">VAMOS CONSTRUIR<br/>JUNTOS.</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
              Seja um produto de documentação, uma plataforma cívica, uma app mobile ou um agente de IA — a TurboDocs transforma ideias em produtos reais.
            </p>
            <Link to="/contact">
              <button className="bg-electric-violet text-white px-12 py-5 font-label-caps text-label-caps tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg shadow-electric-violet/20">
                FALAR COM A EQUIPA
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
