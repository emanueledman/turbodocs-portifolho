import imgTurboDocs from '../assets/turbo.png';
import imgFixaBairro from '../assets/fixabairro.png';
import imgFacilita from '../assets/Facilita.png';
import imgTurboChat from '../assets/Captura de ecrã de 2025-03-28 22-36-15.png';
import imgUniLuanda from '../assets/Captura de ecrã de 2025-04-17 01-42-00.png';

export const projects = [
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
    image: 'https://img.magnific.com/vector-gratis/gente-hace-cola-detras-personajes-parados-fila_107791-14992.jpg?semt=ais_hybrid&w=740&q=80',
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
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB00p3OEqUJ3W6337QYmgRmqRR0wtNgrkbtw&s',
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
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx-rxbnqqAYKVjkW-rDUyyG0sXpC8Z_3683w&s',
    featured: false,
  },
];
