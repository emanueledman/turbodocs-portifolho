import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: "Emanuel Joao",
    role: "CEO e Desenvolvedor",
    description: "Visionário por trás da TurboDocs, programando ativamente e conduzindo a estratégia global do nosso grupo.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ00WI1lJyaPygBUl18rP1eKY46a1JMVo9gLjXkaHnsL062Fo3kh3YSIuQC7hG9pKcfU8A0CI1swGuR-VHPD5FrAXNIAVs0RLy6k2fe_raJg_BTlYhqtZq4xI3fNVX9N5dlGeDliqus3nHZVzGYankivTulK6_mGWc8v7T6sw6IuDuGkMcXlHWjA8n3XmxxsoIo5zvru7ieEKxySCmXuw_KTsvKa2vWWzFTXohPMiqIg8Km1vRmcZfSSnwvVOfXEVRLaySTpRCFN0U",
    icons: ["military_tech", "language"]
  },
  {
    name: "Fatima Joao",
    role: "Secretária e Analista de Sistemas",
    description: "O coração do grupo, mantendo tudo organizado enquanto analisa e otimiza os nossos sistemas diários.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHTIWxPIF1f0yTq4NNIdyxFWU_2-_pBYZ7ZjA6rZIkVzLOb04uiODX4LS--XbXNsA4SSYb9n1GegNSBgYpIEEoDMfl1KgMFGOXEil2x9iCF2a2l1FA6JSbDTNnG2M4Z0Rt2_7YtUa9ZIP1SjhWhGdUYh9_TvXW0lCw8j2rUR-2IR8NLTSvfTUsZ7G50zvsNeJpel9xu8zWysKuL54f9uk0SAolCWWgwKP7UOHV6cLM2lhJuUA-bo0gkEzCl4T3C1SPVi8AShm6QMNc",
    icons: ["manage_accounts", "calendar_month"]
  },
  {
    name: "Vitor Antonio",
    role: "Apresentador de Projetos",
    description: "O rosto do grupo. Vitor é responsável por apresentar as nossas soluções tecnológicas ao público e parceiros de forma clara e cativante.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjUuYa54UIRT9a6_Ys-PFKg7Z0ouH1cCNkN_9odzYtMnysYfceqs09LbYqXgBy-cu7ygKwvBsbjOCauNO-K5IF1-IZhC9tBelaem4iwxJrHF523iqS60Aao9fk1h4W08b3Jdl9Gjp88r3Nd8fL7f2z24PqV6b-jgHv22tcsSddRoiFkWHHt8cnz4xHykq20HfYhHOOei1tRrNr-oTQHfO1KCwfsfvtw9jskMoe7N8XqrfMqDaQOdOHznmCnSup3wVOlfHZlcoAaBhX",
    icons: ["terminal", "cloud"]
  },
  {
    name: "Domingas Gouveia",
    role: "Administradora de Redes",
    description: "Garante que toda a infraestrutura e conectividade do nosso grupo funcionem de forma rápida, segura e sem interrupções.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjYg8sVDRykIsdgg1GJTvH3sG-Zd-cPcWTA7zcKin426QtxK0OB-KEE1w3PuZTcVA1cTQWcs9icA9o0YaM7XVLZBT0t_OdIYJCQNC94Y51YVMaxQ-qx1YZpDzX96qMuz5IznaxxCrsyJ95DsL5HUU3q0suCy24k-cYry6lSg8Yr7I7w-gTZtJ3a7FMoc_YbJ1AthFSelvHQ9TVeO3F7239sDvZE5Ch1vHxN4ZG4rAww9G8p7BMwqog5L2zvWLja234KyLMEf5t-tbn",
    icons: ["query_stats", "groups"]
  },
  {
    name: "Tadeu da Silva",
    role: "Analista de Dados e Desenvolvedor",
    description: "Transforma números em estratégias. Tadeu desenvolve código robusto e extrai insights valiosos a partir de dados complexos.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ00WI1lJyaPygBUl18rP1eKY46a1JMVo9gLjXkaHnsL062Fo3kh3YSIuQC7hG9pKcfU8A0CI1swGuR-VHPD5FrAXNIAVs0RLy6k2fe_raJg_BTlYhqtZq4xI3fNVX9N5dlGeDliqus3nHZVzGYankivTulK6_mGWc8v7T6sw6IuDuGkMcXlHWjA8n3XmxxsoIo5zvru7ieEKxySCmXuw_KTsvKa2vWWzFTXohPMiqIg8Km1vRmcZfSSnwvVOfXEVRLaySTpRCFN0U",
    icons: ["database", "lan"]
  },
  {
    name: "Joana Cahanda",
    role: "Marketing",
    description: "A voz do nosso grupo para o mundo. Joana cria estratégias de comunicação e ajuda as nossas ideias a chegarem mais longe.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHTIWxPIF1f0yTq4NNIdyxFWU_2-_pBYZ7ZjA6rZIkVzLOb04uiODX4LS--XbXNsA4SSYb9n1GegNSBgYpIEEoDMfl1KgMFGOXEil2x9iCF2a2l1FA6JSbDTNnG2M4Z0Rt2_7YtUa9ZIP1SjhWhGdUYh9_TvXW0lCw8j2rUR-2IR8NLTSvfTUsZ7G50zvsNeJpel9xu8zWysKuL54f9uk0SAolCWWgwKP7UOHV6cLM2lhJuUA-bo0gkEzCl4T3C1SPVi8AShm6QMNc",
    icons: ["palette", "token"]
  }
];

export default function Team() {
  useEffect(() => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-[30px]');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Ambient Glow Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] glow-accent pointer-events-none"></div>
      
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-5 md:px-margin-desktop py-section-gap grid grid-cols-12 gap-gutter items-end pt-32">
        <div className="col-span-12 md:col-span-8 reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out">
          <span className="font-label-caps text-electric-violet mb-stack-md block">O NOSSO GRUPO</span>
          <h1 className="font-display-xl text-[40px] sm:text-[64px] md:text-display-xl uppercase leading-[0.9]">Conheça a nossa<br/><span className="text-primary">Equipa</span></h1>
        </div>
        <div className="col-span-12 md:col-span-4 reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: '200ms'}}>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg">
            Somos um grupo unido de mentes criativas e técnicas apaixonadas por construir soluções reais para a comunidade.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-container-max mx-auto px-5 md:px-margin-desktop py-stack-lg border-y border-glass-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          <div className="reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: '100ms'}}>
            <div className="font-stat-number text-stat-number text-primary">12+</div>
            <div className="font-label-caps text-on-tertiary-container uppercase">Years Experience</div>
          </div>
          <div className="reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: '200ms'}}>
            <div className="font-stat-number text-stat-number text-primary">150+</div>
            <div className="font-label-caps text-on-tertiary-container uppercase">Projects Delivered</div>
          </div>
          <div className="reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: '300ms'}}>
            <div className="font-stat-number text-stat-number text-primary">42</div>
            <div className="font-label-caps text-on-tertiary-container uppercase">Tech Summits</div>
          </div>
          <div className="reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: '400ms'}}>
            <div className="font-stat-number text-stat-number text-primary">24/7</div>
            <div className="font-label-caps text-on-tertiary-container uppercase">Global Support</div>
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="max-w-container-max mx-auto px-5 md:px-margin-desktop py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {teamMembers.map((member, idx) => (
            <article key={idx} className="glass-card flex flex-col h-full reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out" style={{transitionDelay: `${(idx % 3 + 1) * 100}ms`}}>
              <div className="aspect-[4/5] overflow-hidden transition-all duration-700">
                <img alt={`${member.name} Profile`} className="w-full h-full object-cover object-top" src={member.image}/>
              </div>
              <div className="p-stack-lg flex-grow flex flex-col">
                <div className="mb-stack-md">
                  <h3 className="font-headline-lg text-headline-lg uppercase text-on-surface">{member.name}</h3>
                  <span className="font-label-caps text-electric-violet">{member.role}</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg flex-grow">
                  {member.description}
                </p>
                <div className="flex gap-stack-md border-t border-glass-border pt-stack-md">
                  {member.icons.map((icon, i) => (
                    <a key={i} className="text-on-surface hover:text-electric-violet transition-colors" href="#">
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>{icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recruitment CTA */}
      <section className="max-w-container-max mx-auto px-5 md:px-margin-desktop py-section-gap">
        <div className="glass-card p-stack-lg md:p-section-gap relative overflow-hidden text-center reveal-up opacity-0 translate-y-[30px] transition-all duration-800 ease-out">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-electric-violet/10 blur-[100px] -z-10"></div>
          <h2 className="font-display-lg text-headline-xl uppercase mb-stack-md">Quer fazer parte do <span className="text-electric-violet">Grupo</span>?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-stack-lg">
            Estamos sempre abertos a conhecer pessoas incríveis que queiram aprender e crescer connosco. Se gostas do que fazemos, fala connosco!
          </p>
          <Link to="/contact">
            <button className="border-2 border-electric-violet text-electric-violet px-10 py-4 font-label-caps uppercase hover:bg-electric-violet hover:text-white transition-all duration-300">
              Junte-se a nós
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}
