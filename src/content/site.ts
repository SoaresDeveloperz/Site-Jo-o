// Todo o texto do site fica aqui. Edite este arquivo para trocar
// textos, planos, conquistas e contatos sem mexer nos componentes.

const whatsapp = "5524998456741"; // só números, com DDI e DDD

export function waLink(text?: string) {
  return `https://wa.me/${whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const site = {
  name: "João Gabriel",
  fullName: "João Gabriel de Oliveira",
  role: "Personal Trainer & Coach",
  description:
    "Personal trainer e consultoria online com João Gabriel de Oliveira, em Três Rios (RJ). Treinos individualizados para hipertrofia, emagrecimento, qualidade de vida e preparação para fisiculturismo.",
  whatsapp,
  whatsappDisplay: "(24) 99845-6741",
  instagram: "https://instagram.com/team_joaogabriel.o",
  instagramHandle: "@team_joaogabriel.o",
  city: "Três Rios, RJ",
  hours: "Todos os dias, das 06h às 22h",
  registry: "Registro profissional RJ-072827",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Conquistas", href: "#conquistas" },
    { label: "Sobre", href: "#sobre" },
    { label: "Planos", href: "#planos" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "Atendimento presencial em Três Rios e online para todo o Brasil",
    subtitle:
      "Treinos individualizados de acordo com os seus objetivos e necessidades, com acompanhamento de perto e o mesmo método que uso para levar meus atletas ao pódio.",
    cta: "Quero começar",
    ctaMessage: "Olá, João! Vim pelo site e quero começar minha evolução.",
  },

  stats: [
    { value: "12", label: "colocações no top 5 na temporada 2026" },
    { value: "7", label: "pódios de atleta em 2026 (top 3)" },
    { value: "4,2 mil", label: "seguidores no Instagram" },
    { value: "06h–22h", label: "atendimento todos os dias" },
  ],

  services: [
    {
      icon: "laptop",
      title: "Consultoria Online",
      text: "Treino individualizado, suporte via WhatsApp e feedback semanal, onde quer que você esteja.",
    },
    {
      icon: "dumbbell",
      title: "Personal Trainer",
      text: "Acompanho você presencialmente em Três Rios, corrigindo a execução em cada exercício.",
    },
    {
      icon: "clipboard",
      title: "Avaliação Física",
      text: "Ponto de partida claro para medir sua evolução e ajustar o planejamento.",
    },
    {
      icon: "video",
      title: "Vídeos Explicativos",
      text: "Cada exercício do seu treino com vídeo, para você executar com técnica e segurança.",
    },
    {
      icon: "heart",
      title: "Treinamento Feminino",
      text: "Planejamento pensado para as necessidades e objetivos do público feminino.",
    },
    {
      icon: "trophy",
      title: "Preparação para Fisiculturismo",
      text: "Como coach bodybuilder, cuido da periodização e da preparação do atleta até o dia do campeonato.",
    },
  ],

  goals: [
    { icon: "flame", title: "Emagrecimento" },
    { icon: "dumbbell", title: "Hipertrofia" },
    { icon: "heart", title: "Qualidade de vida" },
  ],

  season: {
    title: "Temporada 2026 do atleta André Reis",
    text: "Com minha preparação, o atleta disputou 3 competições: Mr. Rio (junho), Mr. São Gonçalo (julho) e Mr. Petrópolis (outubro).",
    results: [
      { place: "1º", count: "1x" },
      { place: "2º", count: "3x" },
      { place: "3º", count: "3x" },
      { place: "4º", count: "4x" },
      { place: "5º", count: "1x" },
    ],
  },

  achievements: [
    {
      event: "Mr. Petrópolis 2026",
      result: "5 pódios",
      text: "Com minha preparação, o atleta André Reis alcançou cinco colocações no pódio.",
    },
    {
      event: "Mr. São Gonçalo 2026",
      result: "Campeão",
      text: "Com minha preparação, o atleta André Reis foi campeão e conquistou três pódios.",
    },
    {
      event: "Mr. Rio 2026",
      result: "Pódio",
      text: "Com minha preparação, o atleta alcançou o pódio em um dos maiores campeonatos de fisiculturismo do país.",
    },
    {
      event: "Mr. Campos 2026",
      result: "3 pódios",
      text: "Como atleta, subi ao pódio três vezes em Campos dos Goytacazes.",
    },
  ],

  press: ["Entre-Rios Jornal", "107 Sports", "Reclamações TR", "Centro Sul na Mira"],

  about: {
    paragraphs: [
      "Sou João Gabriel de Oliveira, personal trainer e coach de Três Rios (RJ). Além de treinador, sou atleta de fisiculturismo: sei na prática o que é disciplina, constância e cada detalhe que separa o resultado mediano do resultado de verdade.",
      "Meu trabalho é montar o treino certo para você, seja para emagrecer, ganhar massa, viver com mais saúde ou subir num palco. O resultado depende de você, e eu vou estar do seu lado em cada etapa.",
    ],
    credentials: [
      "Registro profissional RJ-072827",
      "Pós-graduação em Biomecânica e Periodização do Treinamento (em andamento)",
      "Graduação em Nutrição (em andamento)",
      "Curso de Métodos Avançados de Treinamento de Força",
      "Especialização em Treinamento Feminino",
      "Coach de fisiculturismo e atleta competidor",
    ],
  },

  consultoria: {
    headline: "Invista em você",
    text: "Treinos personalizados, acompanhamento profissional e resultados reais, onde você estiver.",
    includes: [
      "Treinos individualizados",
      "Suporte via WhatsApp",
      "Feedback semanal",
      "Dieta personalizada",
      "Vídeos explicativos dos exercícios",
    ],
    plans: [
      {
        name: "Trimestral",
        tagline: "90 dias para iniciar a transformação que você procura.",
        featured: false,
      },
      {
        name: "Semestral",
        tagline: "6 meses de foco para construir resultados duradouros.",
        featured: false,
      },
      {
        name: "Anual",
        tagline: "Seu melhor investimento, com acompanhamento o ano inteiro.",
        featured: true,
      },
    ],
  },

  process: [
    {
      title: "Contato",
      text: "Você me chama no WhatsApp e conta seu objetivo, rotina e histórico.",
    },
    {
      title: "Avaliação",
      text: "Avalio seu ponto de partida para montar um plano realista.",
    },
    {
      title: "Treino sob medida",
      text: "Monto seu treino individualizado, com vídeos explicativos.",
    },
    {
      title: "Acompanhamento",
      text: "Acompanho seu feedback toda semana e ajusto o plano até você chegar no resultado.",
    },
  ],

  testimonial: {
    quote:
      "Eu perdi 2,2 kg em 1 semana. Acho que foi um bom resultado, difícil alguém que não é atleta perder mais que isso.",
    author: "Aluna da consultoria",
  },

  mottos: ["Jamais desista.", "Jamais se renda."],
  slogan: ["Cuide do seu corpo.", "Fortaleça sua mente.", "Supere seus limites."],

  faq: [
    {
      q: "Como funciona a consultoria online?",
      a: "Eu monto seu treino individualizado com vídeos explicativos, te dou suporte pelo WhatsApp e, com o seu feedback semanal, ajusto o planejamento.",
    },
    {
      q: "A consultoria online serve para quem mora fora de Três Rios?",
      a: "Sim. Pela consultoria online eu atendo alunos de qualquer cidade do Brasil.",
    },
    {
      q: "Sou iniciante. Posso começar?",
      a: "Pode e deve. Eu monto o treino de acordo com o seu nível, suas necessidades e sua rotina.",
    },
    {
      q: "Quais os horários de atendimento?",
      a: "Atendo todos os dias, das 06h às 22h. A agenda do presencial costuma lotar, então chame no WhatsApp para garantir seu horário.",
    },
    {
      q: "Quanto custa?",
      a: "Os valores variam conforme o plano e a modalidade. Me chame no WhatsApp que envio as condições atuais.",
    },
  ],
};
