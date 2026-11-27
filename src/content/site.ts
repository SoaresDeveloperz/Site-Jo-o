// Todo o texto do site fica aqui. Edite este arquivo para trocar
// nome, serviços, preços, contatos etc. sem mexer nos componentes.

export const site = {
  name: "João Tech",
  tagline: "Tecnologia sob medida para o seu negócio",
  description:
    "Desenvolvimento de sites, sistemas e automações para pequenas e médias empresas.",
  whatsapp: "5500000000000", // só números, com DDI e DDD
  email: "contato@exemplo.com.br",
  city: "Sua cidade, BR",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Planos", href: "#planos" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "Atendendo empresas em todo o Brasil",
    title: "Transformamos ideias em",
    highlight: "soluções digitais",
    subtitle:
      "Sites rápidos, sistemas sob medida e automações que economizam o tempo da sua equipe. Do primeiro rascunho até o ar — e depois dele.",
    primaryCta: "Pedir orçamento",
    secondaryCta: "Ver serviços",
  },

  stats: [
    { value: "+50", label: "projetos entregues" },
    { value: "98%", label: "clientes satisfeitos" },
    { value: "24h", label: "tempo de resposta" },
    { value: "5 anos", label: "de experiência" },
  ],

  services: [
    {
      icon: "globe",
      title: "Sites e Landing Pages",
      text: "Sites modernos, responsivos e otimizados para o Google, feitos para converter visitantes em clientes.",
    },
    {
      icon: "code",
      title: "Sistemas Web",
      text: "Painéis, agendamentos, controle de estoque e o que o seu negócio precisar, sob medida.",
    },
    {
      icon: "bolt",
      title: "Automações",
      text: "Integre planilhas, WhatsApp, e-mail e ERPs para eliminar tarefas repetitivas.",
    },
    {
      icon: "cart",
      title: "Lojas Virtuais",
      text: "E-commerce completo com pagamentos, frete e gestão de pedidos.",
    },
    {
      icon: "shield",
      title: "Suporte e Manutenção",
      text: "Hospedagem, backups, segurança e atualizações para o seu site nunca sair do ar.",
    },
    {
      icon: "chart",
      title: "Consultoria Digital",
      text: "Diagnóstico da sua presença online e um plano claro de próximos passos.",
    },
  ],

  process: [
    {
      title: "Conversa",
      text: "Entendemos seu negócio, seus objetivos e o que precisa ser resolvido.",
    },
    {
      title: "Proposta",
      text: "Você recebe escopo, prazo e valor fechados — sem surpresas.",
    },
    {
      title: "Desenvolvimento",
      text: "Entregas semanais para você acompanhar e opinar em cada etapa.",
    },
    {
      title: "Lançamento",
      text: "Colocamos no ar, treinamos sua equipe e seguimos dando suporte.",
    },
  ],

  plans: [
    {
      name: "Essencial",
      price: "R$ 1.490",
      note: "pagamento único",
      features: [
        "Landing page de 1 página",
        "Design responsivo",
        "Botão de WhatsApp",
        "SEO básico",
        "Entrega em até 7 dias",
      ],
      featured: false,
    },
    {
      name: "Profissional",
      price: "R$ 3.490",
      note: "pagamento único",
      features: [
        "Site com até 6 páginas",
        "Blog ou portfólio",
        "Formulário de contato",
        "Google Analytics",
        "30 dias de suporte",
      ],
      featured: true,
    },
    {
      name: "Sob medida",
      price: "Sob consulta",
      note: "projeto personalizado",
      features: [
        "Sistemas e integrações",
        "Lojas virtuais",
        "Automações",
        "Painel administrativo",
        "Suporte contínuo",
      ],
      featured: false,
    },
  ],

  testimonials: [
    {
      quote:
        "O site novo dobrou os pedidos de orçamento em dois meses. Atendimento rápido e muito atencioso.",
      name: "Mariana S.",
      role: "Clínica de estética",
    },
    {
      quote:
        "A automação das planilhas economiza umas 10 horas por semana da minha equipe. Valeu cada centavo.",
      name: "Ricardo A.",
      role: "Distribuidora",
    },
    {
      quote:
        "Entenderam exatamente o que eu precisava e entregaram antes do prazo.",
      name: "Fernanda L.",
      role: "Escritório de advocacia",
    },
  ],

  faq: [
    {
      q: "Quanto tempo leva para ficar pronto?",
      a: "Landing pages ficam prontas em cerca de 7 dias. Sites completos levam de 2 a 4 semanas, e sistemas dependem do escopo.",
    },
    {
      q: "Preciso pagar hospedagem e domínio?",
      a: "Sim, mas ajudamos a escolher e configurar tudo. Em muitos casos a hospedagem pode ser gratuita.",
    },
    {
      q: "Consigo editar o site depois?",
      a: "Sim. Podemos entregar um painel para você editar textos e imagens, ou cuidar das alterações para você.",
    },
    {
      q: "Quais as formas de pagamento?",
      a: "Pix, boleto ou cartão em até 12x. Projetos maiores podem ser divididos por etapas.",
    },
  ],
};

export type Site = typeof site;
