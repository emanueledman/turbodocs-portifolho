import { useParams, Link, Navigate } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) return <Navigate to="/portfolio" replace />;

  const otherProjects = projects.filter(p => p.id !== id).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <div className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[40vh] sm:h-[50vh] md:h-[55vh] overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
          <div className="absolute inset-0 flex flex-col justify-end px-5 md:px-margin-desktop pb-12 max-w-container-max mx-auto">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white font-label-caps text-xs uppercase tracking-widest mb-6 transition-colors w-fit"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Voltar ao Portfólio
            </Link>
            <span className="font-label-caps text-[11px] text-electric-violet uppercase mb-2">{project.category}</span>
            <h1 className="font-display-xl text-[48px] sm:text-[64px] md:text-[80px] text-white leading-none mb-3">{project.name}</h1>
            <p className="font-label-caps text-base text-white/80 italic">{project.tagline}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop py-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Description */}
            <section>
              <h2 className="font-headline-lg text-headline-lg text-on-surface uppercase border-b border-glass-border pb-4 mb-6">Sobre o Projeto</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">{project.description}</p>
            </section>

            {/* Tags */}
            <section>
              <h2 className="font-headline-lg text-headline-lg text-on-surface uppercase border-b border-glass-border pb-4 mb-6">Funcionalidades</h2>
              <div className="flex flex-wrap gap-3">
                {project.tags.map(tag => (
                  <div key={tag} className="flex items-center gap-2 bg-electric-violet/10 border border-electric-violet/20 px-4 py-2 rounded-full">
                    <span className="w-2 h-2 bg-electric-violet rounded-full"></span>
                    <span className="font-label-caps text-xs text-electric-violet">{tag}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Stack */}
            <div className="glass-card p-8">
              <h3 className="font-headline-lg text-headline-md text-on-surface uppercase border-b border-glass-border pb-4 mb-6">Stack Tecnológica</h3>
              <div className="space-y-3">
                {project.stack.map(tech => (
                  <div key={tech} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-electric-violet/10 rounded flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-electric-violet text-sm" style={{fontVariationSettings:"'FILL' 1"}}>code</span>
                    </div>
                    <span className="font-label-caps text-sm text-on-surface">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="glass-card p-8 bg-electric-violet/5 border-electric-violet/30">
              <h3 className="font-headline-lg text-headline-md text-on-surface uppercase mb-3">Interessado?</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Fale connosco para saber mais sobre este projeto ou como podemos trabalhar juntos.</p>
              <Link to="/contact">
                <button className="w-full bg-electric-violet text-white py-3 font-label-caps text-label-caps uppercase tracking-widest transition-transform hover:scale-105 active:scale-95">
                  Entrar em Contacto
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <section className="mt-section-gap border-t border-glass-border pt-section-gap">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-label-caps text-label-caps text-electric-violet mb-2 block uppercase">Explorar</span>
                <h2 className="font-headline-xl text-headline-xl text-on-surface uppercase">Outros Projetos</h2>
              </div>
              <Link className="font-label-caps text-label-caps text-electric-violet border-b border-electric-violet pb-1 hover:text-on-surface transition-colors" to="/portfolio">
                Ver todos
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {otherProjects.map(p => (
                <Link key={p.id} to={`/portfolio/${p.id}`} className="group block">
                  <article className="glass-card overflow-hidden h-full flex flex-col">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                        <div className="w-8 h-8 bg-electric-violet flex items-center justify-center rounded">
                          <span className="material-symbols-outlined text-white text-sm" style={{fontVariationSettings:"'FILL' 1"}}>{p.icon}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 flex-grow">
                      <span className="font-label-caps text-[10px] text-electric-violet uppercase">{p.category}</span>
                      <h3 className="font-headline-lg text-headline-md text-on-surface mt-1 group-hover:text-electric-violet transition-colors">{p.name}</h3>
                      <p className="font-body-md text-sm text-on-surface-variant mt-2 italic">{p.tagline}</p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
