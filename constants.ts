
import type { Category } from './types';

export const SYSTEM_ARCHITECTURE: Category[] = [
  {
    id: 1,
    title: "Infraestrutura de Acesso Anônimo",
    icon: "🌐",
    features: [
      "Rede Tor: Site hospedado como serviço '.onion'",
      "Load Balancers: Distribuição de tráfego entre múltiplos servidores",
      "Servidores Fantasmas: Hospedagem em países com leis flexíveis",
      "Proteção DDoS: Mitigação contra ataques de negação de serviço",
    ],
  },
  {
    id: 2,
    title: "Sistema de Autenticação",
    icon: "🔐",
    features: [
      "Registro com pseudônimos: Sem verificação de identidade real",
      "Autenticação de dois fatores: Opcional para contas",
      "Sessões temporárias: Logout automático por inatividade",
      "Backup codes: Códigos de recuperação para acesso",
    ],
  },
  {
    id: 3,
    title: "Gestão de Criptomoedas",
    icon: "💰",
    features: [
      "Carteira Bitcoin integrada: Geração automática de endereços",
      "Sistema de depósito em garantia (Escrow)",
      "Taxas de transação: Comissão sobre cada venda (2-4%)",
      "Sistema de saques: Para vendedores retirarem fundos",
    ],
  },
  {
    id: 4,
    title: "Proteção Financeira",
    icon: "🏦",
    features: [
      "Mixer de Bitcoin: Ofuscação do rastreamento (em versões posteriores)",
      "Cold storage: Maior parte dos fundos offline",
      "Multi-signature: Algumas transações exigiam múltiplas assinaturas",
    ],
  },
  {
    id: 5,
    title: "Catálogo de Produtos",
    icon: "🛍️",
    features: [
      "Categorização hierárquica: AA → BB → CC → DD",
      "Sistema de busca: Com filtros avançados (preço, localização, avaliação)",
      "Imagens dos produtos: Upload com compressão e metadados removidos",
      "Descrições detalhadas: Especificações, efeitos, dosagem",
    ],
  },
  {
    id: 6,
    title: "Perfis de Vendedor",
    icon: "👨‍💼",
    features: [
      "Estatísticas públicas: Taxa de entrega, tempo de resposta",
      "Histórico de vendas: Número de transações completadas",
      "Badges de verificação: 'Vendedor confiável', 'Entrega rápida'",
      "Políticas de envio: Países atendidos, métodos de disfarce",
    ],
  },
  {
    id: 7,
    title: "Avaliações e Feedback",
    icon: "⭐",
    features: [
      "Rating 1-5 estrelas: Para produto e vendedor separadamente",
      "Comentários detalhados: Qualidade, stealth, velocidade",
      "Sistema de upvote/downvote: Em comentários úteis",
      "Moderação de reviews: Remoção de avaliações falsas",
    ],
  },
  {
    id: 8,
    title: "Métricas de Confiança",
    icon: "📊",
    features: [
      "Tempo no mercado: Desde a data de registro",
      "Volume de transações: Valor total em Bitcoin movimentado",
      "Taxa de disputas: Porcentagem de problemas reportados",
      "Resolução de conflitos: Eficiência em resolver issues",
    ],
  },
  {
    id: 9,
    title: "Mensagens Criptografadas",
    icon: "📨",
    features: [
      "PGP integrado: Geração e gerenciamento de chaves no site",
      "Chat em tempo real: Para negociações rápidas",
      "Sistema de tickets: Para suporte técnico",
      "Notificações: Alertas de novas mensagens",
    ],
  },
  {
    id: 10,
    title: "Proteção de Metadados",
    icon: "🕵️",
    features: [
      "Remoção de EXIF: Das imagens enviadas",
      "Timestamps alterados: Diferença horária aleatória",
      "Logs limitados: Retenção mínima de dados",
    ],
  },
  {
    id: 11,
    title: "Proteção do Usuário",
    icon: "🛡️",
    features: [
      "Autenticação sem JavaScript: Para evitar exploits",
      "Blindagem contra phishing: URLs únicos e verificáveis",
      "Clearnet warnings: Alertas sobre acesso por rede normal",
      "Backup mirrors: URLs alternativas em caso de bloqueio",
    ],
  },
  {
    id: 12,
    title: "Segurança Operacional",
    icon: "⚙️",
    features: [
      "Compartmentalization: Diferentes equipes para diferentes funções",
      "Dead man's switch: Auto-destruição em caso de captura",
      "Message burning: Mensagens auto-destrutivas",
      "Plausible deniability: Negação plausível em todos os níveis",
    ],
  },
  {
    id: 13,
    title: "Resolução de Conflitos",
    icon: "⚖️",
    features: [
      "Sistema de mediação: Administradores como juízes",
      "Provas de envio: Upload de comprovantes (sem dados sensíveis)",
      "Votação comunitária: Em casos complexos",
      "Fundos de garantia: Para compensar perdas legítimas",
    ],
  },
  {
    id: 14,
    title: "Políticas e Regras",
    icon: "📜",
    features: [
      "Código de conduta: Proibição de certos itens (armas, etc.)",
      "Termos de serviço: Regras de uso da plataforma",
      "Processo de banimento: Para usuários mal-intencionados",
      "Appeals process: Recursos contra decisões",
    ],
  },
  {
    id: 15,
    title: "Fórum e Wiki",
    icon: "📚",
    features: [
      "Guias de segurança: Tutorial de PGP, OPSEC",
      "Reviews detalhadas: Análises aprofundadas de produtos",
      "Discussões gerais: Tópicos off-topic",
      "Alertas de segurança: Avisos sobre golpes ou operações policiais",
    ],
  },
  {
    id: 16,
    title: "Ferramentas de Desenvolvimento",
    icon: "🛠️",
    features: [
      "API para vendedores: Automação de listagens",
      "Estatísticas de mercado: Preços médios, tendências",
      "Bot de notificações: Alertas de novos produtos",
      "Ferramentas de análise: Dados agregados anônimos",
    ],
  },
  {
    id: 17,
    title: "Infraestrutura Resiliente",
    icon: "🏗️",
    features: [
      "Backups distribuídos: Em múltiplas jurisdições",
      "Failover automático: Entre diferentes servidores",
      "Updates silenciosos: Sem downtime perceptível",
      "Monitoramento: De saúde da plataforma",
    ],
  },
  {
    id: 18,
    title: "Otimizações de Usabilidade",
    icon: "✨",
    features: [
      "Interface responsiva: Funciona em desktop e mobile",
      "Search optimization: Busca por termos relacionados",
      "Recommendation engine: 'Quem comprou isso também comprou...'",
      "Wish lists: Lista de desejos para usuários",
    ],
  },
];
