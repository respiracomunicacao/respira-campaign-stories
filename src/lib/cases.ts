import palestra from "@/assets/legado-palestra.jpg";
import lancamento from "@/assets/legado-lancamento.jpg";
import alimentos from "@/assets/legado-alimentos.jpg";
import anjos from "@/assets/legado-pequenos-anjos.jpg";

export type CaseStat = { value: number | null; prefix?: string; suffix?: string; label: string; note?: string };
export type CaseBlock = { kicker: string; title: string; body: string[]; image?: { src: string; alt: string } };
export type CaseStudy = {
  slug: string;
  client: string;
  campaign: string;
  year: string;
  title: string;
  summary: string;
  quote: string;
  intro: string[];
  tags: string[];
  cover: { src: string; alt: string };
  challenge: { title: string; body: string[]; highlight: string };
  strategy: CaseBlock[];
  impactIntro: string;
  impact: { group: string; stats: CaseStat[] }[];
  press: string[];
  chapters: { title: string; body: string[]; closing: string };
  gallery: { src: string; alt: string; caption: string }[];
  /** YouTube video id; the video section shows only when set. */
  videoId?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "legado-grupo-diersmann",
    client: "Grupo Diersmann",
    campaign: "Legado 2026",
    year: "2026",
    title: "Legado: do conceito à experiência de marca e ao impacto social",
    summary:
      "Campanha institucional que deslocou o olhar da ausência para a presença, conectando posicionamento, experiências, responsabilidade social e comunidade.",
    quote: "Legado não é o que alguém deixa. É o que esse alguém transforma.",
    intro: [
      "Foi a partir dessa ideia que a Respira desenvolveu a campanha institucional de 2026 do Grupo Diersmann, ampliando a forma como a marca se relaciona com um tema historicamente associado à sua atuação: a despedida.",
      "O conceito ganhou diferentes pontos de contato ao longo do ano, conectando posicionamento, experiências, responsabilidade social e relacionamento com a comunidade.",
    ],
    tags: ["Branding", "Endomarketing", "Evento", "Relações públicas", "Responsabilidade social", "Digital"],
    cover: { src: palestra, alt: "Palestra lotada em teatro com palestrante no palco" },
    challenge: {
      title: "Deslocar o olhar da ausência para a presença",
      body: [
        "Comunicar, em um segmento historicamente associado à perda, exige sensibilidade. Nosso desafio era ampliar essa perspectiva, construindo uma narrativa sobre aquilo que cada pessoa transforma enquanto está presente.",
        "A despedida continuava fazendo parte do universo da marca, mas deixava de ser o centro da comunicação. O Grupo Diersmann passava a falar também sobre vida, vínculos, escolhas, ensinamentos e gestos de cuidado.",
        "Mais do que criar uma mensagem emocional, precisávamos estabelecer um conceito capaz de conectar os serviços, planos, multibenefícios e iniciativas sociais da organização.",
      ],
      highlight: "O cuidado precisava ir além do discurso.",
    },
    strategy: [
      {
        kicker: "Endomarketing",
        title: "Uma campanha que começou de dentro para fora",
        body: [
          "Antes de chegar à comunidade, o conceito foi apresentado aos colaboradores do Grupo Diersmann, em um lançamento interno realizado na CACIS.",
          "O endomarketing foi fundamental para aproximar a equipe do significado da campanha, fortalecendo a coerência entre cultura, posicionamento e experiência de marca.",
        ],
        image: { src: lancamento, alt: "Colaboradores assistindo ao lançamento interno da campanha" },
      },
      {
        kicker: "Experiência",
        title: "Uma voz capaz de transformar conceito em reflexão",
        body: [
          "Escolhemos Lúcia Helena Galvão, reconhecida nacionalmente por aproximar a filosofia das questões cotidianas, para protagonizar um dos principais momentos da campanha.",
          "No dia 17 de setembro, a palestra “Legado: o que permanece de nós” reuniu centenas de pessoas no Teatro do Colégio Mauá, em Santa Cruz do Sul.",
          "Mais do que um evento, o encontro materializou o posicionamento da marca em uma experiência de reflexão e conexão com a comunidade.",
        ],
        image: { src: palestra, alt: "Palestra no teatro com plateia lotada" },
      },
      {
        kicker: "Impacto social",
        title: "Pequenos Anjos: quando o conceito se transforma em cuidado",
        body: [
          "O evento também marcou a apresentação oficial do Projeto Pequenos Anjos, inspirado no legado de Liria Thomas Diersmann e Werno Diersmann, fundadores do Grupo.",
          "A iniciativa acolhe pessoas que enfrentam perdas gestacionais, neonatais ou de crianças até 7 anos, assumindo integralmente os custos dos serviços funerários contemplados pelo projeto.",
          "Sua apresentação materializou a essência da campanha e mobilizou a comunidade para que essa iniciativa chegasse a quem pudesse necessitar de acolhimento.",
        ],
        image: { src: anjos, alt: "Asas de anjo de papel ao lado de uma vela acesa" },
      },
      {
        kicker: "Mobilização",
        title: "Comunicação que mobiliza e gera impacto",
        body: [
          "Por meio do Ingresso Solidário, a participação do público na palestra também se converteu em arrecadação de alimentos destinados às instituições parceiras.",
          "A relevância da iniciativa conquistou espaço espontâneo em jornais, portais, emissoras de rádio e televisão de Santa Cruz do Sul e dos Vales, ampliando a repercussão para além dos canais próprios da marca.",
        ],
        image: { src: alimentos, alt: "Voluntários organizando alimentos arrecadados" },
      },
    ],
    impactIntro:
      "A campanha Legado integrou construção de marca, comunicação digital, experiência presencial, relações públicas e responsabilidade social, gerando resultados em diferentes frentes.",
    impact: [
      {
        group: "Mobilização e impacto social",
        stats: [
          { value: 100, suffix: "%", label: "dos ingressos vendidos" },
          { value: 160, suffix: " kg", label: "de alimentos arrecadados com os ingressos solidários" },
          { value: 2, label: "instituições beneficiadas com os alimentos" },
        ],
      },
      {
        group: "Alcance e engajamento digital",
        stats: [
          { value: null, label: "visualizações", note: "Em apuração" },
          { value: null, label: "interações", note: "Em apuração" },
          { value: null, label: "novos seguidores", note: "Em apuração" },
        ],
      },
    ],
    press: [
      "Entrevista ao vivo no Jornal do Almoço — RBS TV",
      "Mídia espontânea nos principais jornais da região dos Vales",
      "Sorteio de ingressos na Rádio Atlântida FM",
    ],
    chapters: {
      title: "Uma campanha construída em capítulos",
      body: [
        "Pensada para atravessar diferentes momentos de 2026, a campanha Legado conectou ações, serviços e iniciativas do Grupo Diersmann a uma mesma reflexão: o que permanece de nós?",
        "A programação de Finados também integrou essa construção, dando continuidade à proposta de transformar a data em um espaço de memória, significado e conexão com a comunidade.",
        "Mais do que uma assinatura institucional, Legado se tornou um conceito capaz de orientar diferentes frentes da comunicação, mantendo coerência, propósito e significado.",
      ],
      closing:
        "Porque marcas também constroem legado quando conseguem transformar posicionamento em experiência, experiência em relacionamento e relacionamento em impacto.",
    },
    gallery: [
      { src: palestra, alt: "Palestra no teatro", caption: "Palestra “Legado: o que permanece de nós”" },
      { src: lancamento, alt: "Lançamento interno", caption: "Lançamento interno na CACIS" },
      { src: anjos, alt: "Projeto Pequenos Anjos", caption: "Projeto Pequenos Anjos" },
      { src: alimentos, alt: "Alimentos arrecadados", caption: "Ingresso Solidário" },
    ],
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
