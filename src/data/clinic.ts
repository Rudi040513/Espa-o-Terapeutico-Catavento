import amilLogo from "@/assets/plans/amil.png";
import danamedLogo from "@/assets/plans/danamed.png";
import gknSaudeLogo from "@/assets/plans/gkn-saude.png";
import onmedLogo from "@/assets/plans/onmed.png";
import verteSaudeLogo from "@/assets/plans/verte-saude.png";

export const WHATS_URL =
  "https://wa.me/5551989551464?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";
export const PHONE_DISPLAY = "(51) 3042-7324";
export const PHONE_HREF = "tel:+555130427324";
export const WHATS_DISPLAY = "(51) 98955-1464";
export const INSTA_URL = "https://www.instagram.com/catavento.esp.terapeutico/";
export const INSTA_HANDLE = "@catavento.esp.terapeutico";
export const ADDRESS = "Av. Dorival Cândido Luz de Oliveira, 211, Sala 302 - Gravataí, RS";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  dotClass: string;
  badgeClass: string;
  borderActiveClass: string;
  summary: string;
  focusLabel: string;
  details: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "fonoaudiologia",
    code: "01",
    name: "Fonoaudiologia",
    dotClass: "bg-primary",
    badgeClass: "bg-primary text-primary-foreground",
    borderActiveClass: "border-primary/60",
    summary:
      "Linguagem, fala, comunicação, alimentação e audição, com estímulo desde os primeiros anos.",
    focusLabel: "Comunicação & Linguagem",
    details: [
      "Desenvolvimento da fala e comunicação alternativa quando necessário",
      "Introdução e seletividade alimentar com respeito sensorial",
      "Acompanhamento de processamento auditivo e linguagem expressiva",
    ],
  },
  {
    id: "terapia-ocupacional",
    code: "02",
    name: "Terapia Ocupacional",
    dotClass: "bg-accent",
    badgeClass: "bg-accent text-accent-foreground",
    borderActiveClass: "border-accent/60",
    summary:
      "Autonomia nas atividades do dia a dia, integração sensorial e coordenação motora fina.",
    focusLabel: "Autonomia & Integração Sensorial",
    details: [
      "Rotinas de autocuidado, vestir, brincar e participação escolar",
      "Regulação sensorial em sala equipada e acolhedora",
      "Coordenação motora fina e planejamento motor no cotidiano",
    ],
  },
  {
    id: "psicologia",
    code: "03",
    name: "Psicologia",
    dotClass: "bg-sun",
    badgeClass: "bg-sun text-ink",
    borderActiveClass: "border-sun/70",
    summary: "Acolhimento emocional e comportamental da criança e orientação para toda a família.",
    focusLabel: "Vínculo & Regulação Emocional",
    details: [
      "Escuta lúdica para habilidades sociais e manejo emocional",
      "Estratégias comportamentais baseadas em evidências",
      "Devolutivas frequentes e suporte próximo para pais e cuidadores",
    ],
  },
  {
    id: "fisioterapia",
    code: "04",
    name: "Fisioterapia",
    dotClass: "bg-sky-300",
    badgeClass: "bg-sky-300 text-ink",
    borderActiveClass: "border-sky-300/70",
    summary: "Desenvolvimento motor, postura, equilíbrio e força com intervenções lúdicas.",
    focusLabel: "Movimento & Postura",
    details: [
      "Marcos motores globais com circuitos lúdicos motivadores",
      "Equilíbrio, tônus muscular, coordenação e marcha",
      "Prevenção e reabilitação motora respeitando o ritmo da criança",
    ],
  },
  {
    id: "psicomotricidade",
    code: "05",
    name: "Psicomotricidade",
    dotClass: "bg-leaf",
    badgeClass: "bg-leaf text-ink",
    borderActiveClass: "border-leaf/70",
    summary: "O corpo em movimento como caminho para aprender, se expressar e se relacionar.",
    focusLabel: "Corpo, Espaço & Expressão",
    details: [
      "Consciência corporal, lateralidade e noção espaço-temporal",
      "Organização do movimento ligada à atenção e aprendizagem",
      "Brincar simbólico e interação em ambiente seguro",
    ],
  },
  {
    id: "psicopedagogia",
    code: "06",
    name: "Psicopedagogia",
    dotClass: "bg-tangerine",
    badgeClass: "bg-tangerine text-ink",
    borderActiveClass: "border-tangerine/70",
    summary:
      "Superação de dificuldades de aprendizagem, fortalecendo o desempenho escolar e a autoestima.",
    focusLabel: "Aprendizagem & Escola",
    details: [
      "Investigação dos processos de leitura, escrita e raciocínio lógico",
      "Adaptação de estratégias de estudo e funções executivas",
      "Alinhamento direto com a escola e a equipe clínica",
    ],
  },
  {
    id: "musicoterapia",
    code: "07",
    name: "Musicoterapia",
    dotClass: "bg-coral",
    badgeClass: "bg-coral text-ink-foreground",
    borderActiveClass: "border-coral/70",
    summary: "A música como ferramenta de comunicação, regulação emocional e interação social.",
    focusLabel: "Ritmo, Vínculo & Expressão",
    details: [
      "Estímulo à comunicação não verbal e verbal por meio de sons",
      "Regulação sensorial e redução de ansiedade através do ritmo",
      "Troca afetiva, atenção compartilhada e prazer no brincar sonoro",
    ],
  },
];

export const NAV_LINKS = [
  { href: "#especialidades", label: "Especialidades" },
  { href: "#sobre", label: "Sobre" },
  { href: "#planos", label: "Planos" },
  { href: "#contato", label: "Contato" },
] as const;

export const HERO_STATS = [
  { value: "7", label: "especialidades", toneClass: "text-ink" },
  { value: "5", label: "planos aceitos", toneClass: "text-ink" },
  { value: "08–19h", label: "seg. a sex.", toneClass: "text-ink" },
] as const;

export const PILLARS = [
  { title: "Equipe multidisciplinar", dotClass: "bg-primary" },
  { title: "Ambiente lúdico e acolhedor", dotClass: "bg-leaf" },
  { title: "Plano individualizado", dotClass: "bg-tangerine" },
  { title: "Orientação às famílias", dotClass: "bg-coral" },
] as const;

export const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Contato",
    description: "Fale com a gente pelo WhatsApp ou telefone e conte sobre a criança.",
    toneClass: "bg-primary text-primary-foreground",
  },
  {
    step: "02",
    title: "Avaliação",
    description: "Uma equipe especializada entende as necessidades e potencialidades.",
    toneClass: "bg-accent text-accent-foreground",
  },
  {
    step: "03",
    title: "Plano terapêutico",
    description: "Definimos juntos as terapias e objetivos, de forma integrada.",
    toneClass: "bg-leaf text-ink",
  },
  {
    step: "04",
    title: "Acompanhamento",
    description: "Evolução contínua com devolutivas e orientação à família.",
    toneClass: "bg-tangerine text-ink",
  },
] as const;

export interface HealthPlanItem {
  id: string;
  name: string;
  logo: string;
  logoClass: string;
}

export const HEALTH_PLANS: HealthPlanItem[] = [
  {
    id: "onmed",
    name: "Onmed",
    logo: onmedLogo,
    logoClass: "max-h-9 max-w-[85%]",
  },
  {
    id: "danamed",
    name: "Danamed",
    logo: danamedLogo,
    logoClass: "max-h-10 max-w-[85%]",
  },
  {
    id: "verte-saude",
    name: "Verte Saúde",
    logo: verteSaudeLogo,
    logoClass: "max-h-16 max-w-[76%]",
  },
  {
    id: "gkn-saude",
    name: "GKN Saúde",
    logo: gknSaudeLogo,
    logoClass: "max-h-7 max-w-[92%]",
  },
  {
    id: "amil",
    name: "Amil",
    logo: amilLogo,
    logoClass: "max-h-9 max-w-[78%]",
  },
];

export const FAQS = [
  {
    question: "Vocês atendem crianças com TEA?",
    answer:
      "Sim. Nossa equipe multidisciplinar atua de forma integrada no desenvolvimento de crianças com TEA e outras condições.",
    accentClass: "text-leaf",
  },
  {
    question: "Quais planos de saúde são aceitos?",
    answer:
      "Atendemos Onmed, Danamed, Verte Saúde, GKN Saúde e Amil, além de atendimento particular.",
    accentClass: "text-tangerine",
  },
  {
    question: "Qual o horário de atendimento?",
    answer: "De segunda a sexta-feira, das 08h às 19h.",
    accentClass: "text-primary",
  },
  {
    question: "Como agendo uma avaliação?",
    answer: "Basta chamar no WhatsApp (51) 98955-1464 ou ligar para (51) 3042-7324.",
    accentClass: "text-coral",
  },
] as const;
