import palestraReal from "@/assets/legado-palestra-real.jpg";
import luciaPalco from "@/assets/legado-lucia-palco.jpg";
import doacaoAsan from "@/assets/legado-doacao-asan.jpg";
import doacaoCopame from "@/assets/legado-doacao-copame.jpg";
import anjos from "@/assets/legado-pequenos-anjos.jpg";
import capaSympla from "@/assets/legado-capa-sympla.png";
import capaForms from "@/assets/legado-capa-forms.png";
import story2 from "@/assets/legado-story-2.png";
import story5 from "@/assets/legado-story-5.png";
import rbs1 from "@/assets/legado-rbs-1.jpg";
import rbs2 from "@/assets/legado-rbs-2.jpg";
import gazetaFull from "@/assets/legado-gazeta-do-sul.jpg";
import gazetaColuna from "@/assets/legado-gazeta-coluna.jpg";
import type { VideoSlotData } from "@/components/site/VideoSlot";
import type { PressArticleData } from "@/components/site/PressArticleSpotlight";
import type { ImpactSummaryStat, ImpactTabItem } from "@/components/site/ImpactExplorer";

export type CaseStat = { value: number | null; prefix?: string; suffix?: string; label: string; note?: string };
export type CaseBlock = {
  kicker: string;
  title: string;
  body: string[];
  image?: { src: string; alt: string; aspect?: "4/3" | "square" | "portrait" };
  images?: { src: string; alt: string; caption?: string }[];
  video?: VideoSlotData;
};
export type MediaItem = { src: string; alt: string; caption: string };
export type PressMetricRow = {
  format: string;
  insertions: number;
  outlets: string;
  equivalentValue: string;
};
export type PressMetrics = {
  totalValue: number;
  totalInsertions: number;
  totalOutlets: number;
  editorialNote: string;
  rows: PressMetricRow[];
};
export type PressHighlight = {
  channel: "tv" | "print" | "radio";
  tag: string;
  title: string;
  detail: string;
};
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
  /** 4 executive headline stats displayed above the channel explorer. */
  impactSummary: ImpactSummaryStat[];
  /** Interactive per-channel impact tabs (progressive disclosure, zero overload). */
  impactTabs: ImpactTabItem[];
  press: PressHighlight[];
  chapters: { title: string; body: string[]; video?: VideoSlotData; closing: string };
  /** Campaign pieces: one wide key visual, vertical stories and a wide banner. */
  pieces: { keyVisual: MediaItem; stories: MediaItem[]; banner?: MediaItem };
  pressVideo?: VideoSlotData;
  pressPhotos: MediaItem[];
  pressArticle?: PressArticleData;
  /** YouTube video id; the video section shows only when set. */
  videoId?: string;
  /** YouTube video id played muted and looping behind the opening banner. */
  heroVideoId?: string;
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
    cover: {
      src: palestraReal,
      alt: "Lúcia Helena Galvão no palco do Teatro do Colégio Mauá diante da plateia lotada aplaudindo de pé",
    },
    heroVideoId: "BR8Vedl0Ch4",
    challenge: {
      title: "Deslocar o olhar da ausência para a presença",
      body: [
        "Comunicar em um segmento historicamente associado à perda exige sensibilidade. Nosso desafio era ampliar essa perspectiva, construindo uma narrativa sobre aquilo que cada pessoa transforma enquanto está presente.",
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
        video: {
          title: "Lançamento interno — Endomarketing na CACIS",
          youtubeId: "EvG5rQf_dY8",
          aspect: "portrait",
          caption: "Registro em vídeo do lançamento interno para os colaboradores na CACIS",
        },
      },
      {
        kicker: "Experiência",
        title: "Uma voz capaz de transformar conceito em reflexão",
        body: [
          "Escolhemos Lúcia Helena Galvão, reconhecida nacionalmente por aproximar a filosofia das questões cotidianas, para protagonizar um dos principais momentos da campanha.",
          "No dia 17 de setembro, a palestra “Legado: o que permanece de nós” reuniu 700 pessoas no Teatro do Colégio Mauá, em Santa Cruz do Sul.",
          "Mais do que um evento, o encontro materializou o posicionamento da marca em uma experiência de reflexão e conexão com a comunidade.",
        ],
        image: {
          src: luciaPalco,
          alt: "Lúcia Helena Galvão palestrando no palco do Teatro do Colégio Mauá",
          aspect: "portrait",
        },
      },
      {
        kicker: "Impacto social",
        title: "Pequenos Anjos: quando o conceito se transforma em cuidado",
        body: [
          "O evento também marcou a apresentação oficial do Projeto Pequenos Anjos, inspirado no legado de Liria Thomas Diersmann e Werno Diersmann, fundadores do Grupo.",
          "A iniciativa acolhe pessoas que enfrentam perdas gestacionais, neonatais ou infantis, assumindo integralmente os custos dos serviços funerários contemplados pelo projeto.",
          "Sua apresentação materializou a essência da campanha e mobilizou a comunidade para que essa iniciativa chegasse a quem pudesse necessitar de acolhimento.",
        ],
        image: {
          src: anjos,
          alt: "Identidade visual do Projeto Pequenos Anjos — Um legado de Liria Thomas Diersmann e Werno Diersmann, Grupo Diersmann",
          aspect: "square",
        },
      },
      {
        kicker: "Mobilização",
        title: "Comunicação que mobiliza e gera impacto",
        body: [
          "Por meio do Ingresso Solidário, a participação do público na palestra também se converteu em arrecadação de alimentos destinados às instituições parceiras Asan e Copame.",
          "A estratégia integrou ainda teasers, conteúdos conceituais, vídeos, divulgação do evento, cobertura, relações públicas e comunicação do Projeto Pequenos Anjos.",
          "A relevância da iniciativa conquistou espaço espontâneo em jornais, portais, emissoras de rádio e televisão de Santa Cruz do Sul e dos Vales, ampliando a repercussão para além dos canais próprios da marca.",
        ],
        images: [
          {
            src: doacaoAsan,
            alt: "Equipe do Grupo Diersmann na entrega dos alimentos arrecadados na Asan",
            caption: "Entrega de alimentos · Asan",
          },
          {
            src: doacaoCopame,
            alt: "Equipe do Grupo Diersmann na entrega dos alimentos arrecadados na Copame",
            caption: "Entrega de alimentos · Copame",
          },
        ],
      },
    ],
    impactIntro:
      "A campanha Legado integrou experiência presencial, conteúdo orgânico, mídia paga e imprensa regional. Navegue pelas frentes abaixo para explorar cada resultado.",
    impactSummary: [
      { value: 700, label: "pessoas no Teatro do Colégio Mauá (100% vendidos)" },
      { value: 639737, label: "exibições somando Meta Ads e Google Ads" },
      { value: 301872, label: "visualizações orgânicas no Instagram" },
      { value: 22763, prefix: "R$ ", label: "em mídia espontânea equivalente" },
    ],
    impactTabs: [
      {
        id: "evento",
        label: "Evento & Social",
        eyebrow: "Presença e solidariedade · 17 de setembro",
        heroValue: 700,
        heroUnit: "ingressos esgotados no Teatro do Colégio Mauá",
        story:
          "A palestra de Lúcia Helena Galvão reuniu a comunidade em lotação máxima, marcou o lançamento oficial do Projeto Pequenos Anjos e converteu o Ingresso Solidário em doações reais.",
        metrics: [
          { label: "Taxa de ocupação do teatro", value: "100%", detail: "Todos os ingressos vendidos", barPct: 100 },
          { label: "Alimentos arrecadados", value: "160 kg", detail: "Mobilização via Ingresso Solidário", barPct: 78 },
          { label: "Instituições beneficiadas", value: "2", detail: "Entregues na Asan e na Copame", barPct: 60 },
        ],
      },
      {
        id: "instagram",
        label: "Instagram orgânico",
        eyebrow: "Desempenho no canal próprio",
        heroValue: 301872,
        heroUnit: "visualizações de reels, posts e stories",
        story:
          "Conteúdos conceituais, teasers, bastidores e cobertura da campanha ampliaram a presença orgânica da marca sem depender de mídia paga.",
        metrics: [
          { label: "Pessoas alcançadas", value: "41.497", detail: "Alcance orgânico único no período", barPct: 86 },
          { label: "Visitas ao perfil", value: "9.800", detail: "Interesse direto pela marca e programação", barPct: 48 },
          { label: "Novos seguidores", value: "+843", detail: "Crescimento orgânico durante a campanha", barPct: 28 },
        ],
      },
      {
        id: "meta",
        label: "Meta Ads",
        eyebrow: "Mídia paga · Instagram e Facebook",
        heroValue: 619922,
        heroUnit: "exibições de anúncios na rede Meta",
        story:
          "Campanhas segmentadas no Instagram e Facebook impulsionaram a descoberta da palestra e sustentaram a conversão de ingressos na região dos Vales.",
        metrics: [
          { label: "Pessoas alcançadas", value: "76.170", detail: "Alcance pago na plataforma Meta", barPct: 92 },
          { label: "Engajamentos com anúncios", value: "20.486", detail: "Curtidas, comentários, cliques e compartilhamentos", barPct: 58 },
          { label: "Vendas diretas atribuídas", value: "162", detail: "Conversões diretas somando Meta Ads e Google Ads", barPct: 42 },
        ],
      },
      {
        id: "google",
        label: "Google Ads",
        eyebrow: "Mídia paga · Pesquisa e YouTube",
        heroValue: 19815,
        heroUnit: "exibições de anúncios no Google Ads",
        story:
          "A veiculação em Google Ads e YouTube reforçou a presença em vídeo da campanha e complementou o alcance pago até totalizar 639.737 exibições.",
        metrics: [
          { label: "Visualizações no YouTube", value: "3.922", detail: "Views qualificadas do vídeo da campanha", barPct: 68 },
          { label: "Total consolidado pago", value: "639.737", detail: "Exibições somando Meta Ads + Google Ads", barPct: 100 },
        ],
      },
      {
        id: "imprensa",
        label: "Imprensa",
        eyebrow: "Mídia espontânea · 6 veículos regionais",
        heroValue: 22763,
        heroPrefix: "R$ ",
        heroUnit: "em valor equivalente (não investido)",
        story:
          "A campanha conquistou 6 inserções espontâneas em TV, portais e jornais de Santa Cruz do Sul, Vera Cruz e Novo Hamburgo, além de 45 cm editoriais nos impressos.",
        metrics: [
          { label: "TV · Jornal do Almoço (RBS TV)", value: "R$ 14.088", detail: "1 entrevista ao vivo de 4 minutos (62% do retorno)", barPct: 62 },
          { label: "On-line · 3 inserções", value: "R$ 5.900", detail: "Portal Arauto, Portal Gaz e Revista Expansão (26%)", barPct: 26 },
          { label: "Impresso · 2 inserções (45 cm)", value: "R$ 2.775", detail: "Gazeta do Sul e Riovale Jornal (12%)", barPct: 12 },
        ],
      },
    ],
    press: [
      {
        channel: "tv",
        tag: "TV · Ao vivo",
        title: "Jornal do Almoço — RBS TV",
        detail: "Entrevista ao vivo de 4 minutos com Lúcia Helena Galvão (R$ 14.088 em valor equivalente de mídia).",
      },
      {
        channel: "print",
        tag: "On-line & Impresso",
        title: "Portais e jornais da região dos Vales",
        detail: "Portal Arauto, Portal Gaz, Revista Expansão, Gazeta do Sul e Riovale Jornal (45 cm de espaço editorial).",
      },
      {
        channel: "radio",
        tag: "Rádio",
        title: "Rádio Atlântida FM",
        detail: "Ação promocional com sorteio de ingressos amplificando o alcance da palestra na região.",
      },
    ],
    chapters: {
      title: "Uma campanha construída em capítulos",
      body: [
        "Pensada para atravessar diferentes momentos de 2026, a campanha Legado conectou ações, serviços e iniciativas do Grupo Diersmann a uma mesma reflexão: o que permanece de nós?",
        "A programação de Finados também integrou essa construção, dando continuidade à proposta de transformar a data em um espaço de memória, significado e conexão com a comunidade.",
        "Mais do que uma assinatura institucional, Legado se tornou um conceito capaz de orientar diferentes frentes da comunicação, mantendo coerência, propósito e significado.",
      ],
      video: {
        title: "Registro especial · Programação de Finados",
        youtubeId: "rL_v1Ob6P1k",
        aspect: "video",
        caption: "Registro em vídeo da programação especial de Finados · Grupo Diersmann",
      },
      closing:
        "Porque marcas também constroem legado quando conseguem transformar posicionamento em experiência, experiência em relacionamento e relacionamento em impacto.",
    },
    pieces: {
      keyVisual: {
        src: capaSympla,
        alt: "Peça da palestra com Lúcia Helena Galvão",
        caption: "Key visual da palestra · venda de ingressos",
      },
      stories: [
        { src: story2, alt: "Story anunciando a palestra em Santa Cruz do Sul", caption: "Stories · convite" },
        { src: story5, alt: "Story da campanha Legado", caption: "Stories · mobilização" },
      ],
      banner: {
        src: capaForms,
        alt: "Capa do formulário de inscrição da palestra",
        caption: "Capa do formulário de inscrição",
      },
    },
    pressVideo: {
      youtubeId: "gw1gDkR4768",
      aspect: "portrait",
      title: "Entrevista no Jornal do Almoço — RBS TV",
      caption: "Entrevista no Jornal do Almoço · RBS TV",
    },
    pressPhotos: [
      { src: rbs1, alt: "Equipe no estúdio do Jornal do Almoço", caption: "Equipe no estúdio do Jornal do Almoço" },
      { src: rbs2, alt: "Bastidores com Lúcia Helena Galvão na RBS TV", caption: "Bastidores com Lúcia Helena Galvão" },
    ],
    pressArticle: {
      columnSrc: gazetaColuna,
      fullPageSrc: gazetaFull,
      alt: "Coluna impressa do Grupo Diersmann na Gazeta do Sul — Informe Empresarial",
      outlet: "Gazeta do Sul",
      section: "Informe Empresarial · Pág. 19",
      date: "25 e 26 de julho de 2026",
      title: "Tradição de cuidado e respeito com as pessoas",
      paragraphs: [
        "Há 58 anos, o Grupo Diersmann constrói sua história com base no cuidado, no respeito e na valorização das pessoas. Referência em serviços funerários e assistência familiar, a empresa mantém sua atuação pautada pelo acolhimento humanizado e pela confiança conquistada ao longo de quase seis décadas.",
        "Mais do que prestar serviços e oferecer apoio nos momentos mais delicados, a empresa busca preservar memórias e honrar legados que atravessam gerações. Essa filosofia se reflete na campanha deste ano, “Legado não é o que alguém deixa. É o que esse alguém transforma”, que inclui a palestra Legado: o que permanece de nós, com a filósofa e escritora Lúcia Helena Galvão, no dia 17 de setembro, às 19h30, no Teatro do Colégio Mauá, cujos ingressos estão à venda no Memorial e Crematório Jardim Montanha dos Vales.",
        "Com unidades nos Vales do Rio Pardo e do Taquari, o Grupo Diersmann atua em Santa Cruz do Sul desde 2017. Em 2021, ampliou sua presença com a inauguração do Memorial e Crematório Jardim Montanha dos Vales, no Bairro Santo Antônio, que oferece um espaço planejado para cerimônias, despedidas e homenagens, com estrutura completa para atender as famílias com conforto, respeito e dignidade.",
      ],
    },
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
