// Conteúdo da página inicial. Os fatos sobre a trajetória vêm do currículo do fundador; os
// resultados de empresas anteriores são atribuídos a elas, e não apresentados como clientes.
import {
  Activity,
  Bot,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  ShieldCheck,
  ShoppingCart,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
};

export const SERVICES: Service[] = [
  {
    icon: Layers,
    title: 'Arquitetura e modernização',
    description:
      'Desenho de sistemas novos e evolução de legados sem parar a operação, com cada decisão registrada.',
    items: [
      'Revisão de arquitetura e plano de evolução',
      'Migração de monólitos para serviços',
      'Atualização de Java legado para Java 21 e Quarkus',
      'Migração de telas JSF para React e Next.js',
    ],
  },
  {
    icon: Code2,
    title: 'Desenvolvimento sob medida',
    description: 'Sistemas de gestão, APIs e portais construídos com testes desde o primeiro dia.',
    items: [
      'Back-end em Java, Quarkus, Spring, Clojure e Rust',
      'Front-end em React, Next.js e TypeScript',
      'Integração com SEFAZ, notas fiscais e bancos',
      'Assinatura digital e controle de acesso',
    ],
  },
  {
    icon: Zap,
    title: 'Desempenho e escala',
    description:
      'Diagnóstico de gargalos e otimização dos caminhos críticos, medidos antes e depois.',
    items: [
      'Testes de carga e de estresse',
      'Redução de latência em p99',
      'Mensageria com Kafka, RabbitMQ e MQTT',
      'Cache e modelagem de dados',
    ],
  },
  {
    icon: Activity,
    title: 'Observabilidade e confiabilidade',
    description:
      'Métricas, logs e traces que mostram o que acontece em produção, e alertas que chamam a pessoa certa.',
    items: [
      'OpenTelemetry, Grafana, Datadog e Sentry',
      'Política de alertas e de plantão',
      'Validação automática de monitores no CI',
      'Runbooks de incidente',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Segurança de aplicações',
    description: 'Proteção do que é crítico para o negócio: login, dados pessoais e transações.',
    items: [
      'Revisão de autenticação com Keycloak e OIDC',
      'Prevenção a fraude e fingerprinting',
      'Defesa contra ataques à aplicação web',
      'Adequação à LGPD',
    ],
  },
  {
    icon: Bot,
    title: 'Engenharia acelerada por IA',
    description:
      'Agentes de IA escrevendo código em paralelo, dentro de um processo com testes, portão de qualidade e revisão.',
    items: [
      'Implantação de agentes de código na equipe',
      'Portão de qualidade com SonarQube no CI',
      'Testes automatizados de ponta a ponta',
      'Decisões registradas em ADRs',
    ],
  },
];

export type Result = {
  value: string;
  title: string;
  context: string;
  source: string;
};

export const HIGHLIGHTS: { value: string; label: string }[] = [
  { value: '13+', label: 'anos construindo sistemas em produção' },
  { value: '20x', label: 'de capacidade numa plataforma de pagamentos' },
  { value: '6x', label: 'menos latência na análise de risco' },
  { value: '70+', label: 'times com política de alertas definida' },
];

export const RESULTS: Result[] = [
  {
    value: '3 s → 500 ms',
    title: 'Latência da análise de risco',
    context:
      'Plataforma que processa transações financeiras nos Estados Unidos. No p99, o tempo caiu de 10 s para 1,5 s.',
    source: 'Trustly, fintech de pagamentos',
  },
  {
    value: '20x',
    title: 'Capacidade da plataforma',
    context:
      'Testes de estresse encontraram os gargalos; as correções multiplicaram o volume suportado.',
    source: 'Trustly, fintech de pagamentos',
  },
  {
    value: '3 dias → 30 min',
    title: 'Tempo médio até o merge',
    context: 'Pipeline de release automatizado, com cobertura de testes subindo de 2% para 35%.',
    source: 'Trustly, fintech de pagamentos',
  },
  {
    value: '5 → 50',
    title: 'Times com plantão estruturado',
    context:
      'Política de alertas e de plantão para mais de 70 times, numa plataforma usada por 200 mil profissionais nos EUA.',
    source: 'Housecall Pro, plataforma de serviços',
  },
  {
    value: '60% → 0%',
    title: 'Alertas fora da política',
    context: 'Um linter no CI passou a validar cada monitor novo contra a política de alertas.',
    source: 'Housecall Pro, plataforma de serviços',
  },
  {
    value: '30 s → 5 s',
    title: 'Corte e religação de energia',
    context: 'Sistema que liga medidores inteligentes às plataformas das distribuidoras.',
    source: 'V2COM, setor elétrico',
  },
];

export const CURRENT_PROJECT = {
  title: 'ERP escolar com agentes de IA',
  description:
    'Sistema de gestão escolar (acadêmico, matrículas, financeiro, biblioteca, CRM e RH) migrado de JSF para React e Next.js com agentes de IA trabalhando em paralelo em mais de 35 módulos.',
  facts: [
    '1.700+ testes automatizados, com Cypress de ponta a ponta',
    'Portão de qualidade SonarQube no CI',
    'Exportação do Censo Escolar no layout oficial do Educacenso 2026',
    'Integrações com ClickSign, PJBank, Inventti e ControlID',
  ],
};

export type Sector = { icon: LucideIcon; name: string; detail: string };

export const SECTORS: Sector[] = [
  { icon: Landmark, name: 'Financeiro e pagamentos', detail: 'Pix, análise de risco, transações' },
  { icon: ShieldCheck, name: 'Segurança e fraude', detail: 'Login, fingerprinting, ataques web' },
  { icon: Zap, name: 'Energia e IoT', detail: 'Medição inteligente, MQTT' },
  { icon: GraduationCap, name: 'Educação', detail: 'ERP escolar, Educacenso' },
  { icon: ShoppingCart, name: 'Varejo e compras', detail: 'ERP, SEFAZ, curva ABC' },
  { icon: HeartPulse, name: 'Saúde', detail: 'Imagens médicas DICOM' },
  { icon: Building2, name: 'Serviços', detail: 'Plataformas SaaS de grande escala' },
  { icon: Factory, name: 'Indústria', detail: 'Integração com sistemas legados' },
];

export const METHOD_STEPS: { title: string; description: string }[] = [
  {
    title: 'Diagnóstico',
    description:
      'Entendemos o negócio, o sistema atual e os riscos antes de propor qualquer linha de código.',
  },
  {
    title: 'Arquitetura',
    description:
      'A solução é desenhada com diagramas versionados, e cada decisão vira um registro (ADR) que diz o que foi decidido e por quê.',
  },
  {
    title: 'Entrega em ondas',
    description:
      'Incrementos pequenos, cada um só entregue com o portão de qualidade verde: lint, testes, cobertura e análise estática.',
  },
  {
    title: 'Testes de verdade',
    description:
      'Testes de integração contra banco e serviços reais em containers, e testes de ponta a ponta nos fluxos principais.',
  },
  {
    title: 'Operação observável',
    description:
      'Métricas, logs, traces e alertas desde a primeira versão, com runbooks que qualquer pessoa consegue seguir.',
  },
  {
    title: 'Transferência',
    description:
      'Código, documentação e conhecimento ficam com a sua equipe, prontos para a próxima etapa.',
  },
];

export type TimelineEntry = { period: string; role: string; org: string; summary: string };

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2026 até hoje',
    role: 'Fundador e engenheiro de IA',
    org: 'Aleatório Soluções em TI',
    summary:
      'ERP escolar com agentes de IA, integrações fiscais e bancárias e ferramentas em Rust.',
  },
  {
    period: '2026',
    role: 'Arquiteto de software',
    org: 'Housecall Pro',
    summary: 'Liderança de observabilidade: alertas e plantão para mais de 70 times.',
  },
  {
    period: '2025 a 2026',
    role: 'Lead Software Engineer',
    org: 'Nubank',
    summary: 'Plataforma web e segurança: login, prevenção a fraude, Pix e laboratório de ataques.',
  },
  {
    period: '2021 a 2025',
    role: 'Arquiteto de software',
    org: 'Trustly',
    summary: 'Pagamentos, análise de risco, desempenho e automação de releases.',
  },
  {
    period: '2019 a 2021',
    role: 'Arquiteto de software',
    org: 'V2COM',
    summary: 'Medição inteligente de energia, microsserviços e adoção do Quarkus.',
  },
  {
    period: '2013 a 2018',
    role: 'Arquiteto de software',
    org: 'EDM Softwares',
    summary: 'Substituição de ERP com integração à SEFAZ e sistema de compras.',
  },
  {
    period: '2011 a 2012',
    role: 'Desenvolvedor C++',
    org: 'Laboratório de Telemedicina da UFSC',
    summary: 'Processamento de imagens médicas DICOM.',
  },
];

export const EDUCATION: { title: string; org: string; year: string }[] = [
  { title: 'Mestrado em Ciência da Computação', org: 'UFSC', year: '2023' },
  { title: 'MBA em Cibersegurança Defensiva', org: 'FIAP', year: '2026' },
  { title: 'MBA em Arquitetura de Software', org: 'IGTI', year: '2020' },
  { title: 'Tecnólogo em Análise de Sistemas', org: 'Estácio', year: '2017' },
  { title: 'Oracle Certified Associate, Java SE 8', org: 'Oracle', year: '2016' },
];

export const TECHNOLOGIES: { group: string; items: string[] }[] = [
  {
    group: 'Back-end',
    items: ['Java 21', 'Quarkus', 'Spring Boot', 'Clojure', 'Rust', 'Go', 'C++', 'Python'],
  },
  { group: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'Astro'] },
  {
    group: 'Dados e mensageria',
    items: ['PostgreSQL', 'Redis', 'Kafka', 'RabbitMQ', 'MQTT', 'MongoDB', 'Neo4j', 'Datomic'],
  },
  {
    group: 'Infraestrutura',
    items: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'GitLab CI', 'Keycloak'],
  },
  {
    group: 'Observabilidade e qualidade',
    items: ['OpenTelemetry', 'Grafana', 'Datadog', 'Sentry', 'SonarQube', 'Cypress'],
  },
];
