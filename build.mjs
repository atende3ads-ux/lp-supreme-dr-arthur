// Gera a LP do Dr. Arthur (Clínica Supreme) a partir da copy aprovada (copy/dr-arthur.txt).
// Uso: node build.mjs   →   dr-arthur/index.html e index.html
// A copy é intocável: os textos abaixo são transcrição literal do documento.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pageV2 } from "./layout-v2.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONTS = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500&family=Poppins:wght@400;500;600&display=swap";
// WhatsApp: a copy trazia +55 62 9132-7640; o nono dígito foi acrescentado a pedido da 3ADS.
const WA_NUMBER = "5562991327640";
const WA_TEXT = "Olá! Quero agendar uma consulta com o Dr. Arthur.";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;

const PAGES = [
  {
    slug: "dr-arthur",
    brand: "Dr. Arthur | Clínica Supreme",
    title: "Dr. Arthur | Nutrologia em Goiânia",
    desc: "O Dr. Arthur acompanha homens e mulheres que buscam emagrecimento, tratamento para a menopausa, melhora da libido e mais disposição, com protocolos definidos de acordo com cada caso.",
    favicon: "favicon.png",
    fonts: FONTS,
    cssVersion: 4,
    waves: true,
    // A copy só prevê formulário no bloco final; o topo fica com texto, botão e foto.
    heroForm: false,
    logo: { src: "logo-branca.png", w: 640, h: 314 },
    waNumber: WA_NUMBER,
    contact: { label: "+55 62 99132-7640", href: WA_LINK },
    nav: [
      ["#motivos", "O que mais leva pacientes à consulta"],
      ["#dr-arthur", "Dr. Arthur"],
      ["#experiencias", "Experiências de pacientes"],
    ],
    hero: {
      label: "Nutrologia em Goiânia",
      icon: "leaf",
      // Linha "EMAGRECIMENTO • MENOPAUSA • LIBIDO • DISPOSIÇÃO" da copy: vira a faixa de bullets com ícone (layout do Figma).
      bullets: [["scale", "EMAGRECIMENTO"], ["leaf", "MENOPAUSA"], ["heart", "LIBIDO"], ["bolt", "DISPOSIÇÃO"]],
      h1: "Quando seu corpo começa a responder diferente, vale investigar o que mudou",
      sub: "O Dr. Arthur acompanha homens e mulheres que buscam emagrecimento, tratamento para a menopausa, melhora da libido e mais disposição, com protocolos definidos de acordo com cada caso.",
      // O botão do hero fala em WhatsApp: abre a conversa com a mensagem da copy.
      cta: { label: "Agendar consulta pelo WhatsApp", href: WA_LINK, external: true },
      // Fundo da primeira dobra exportado do Figma (foto do Dr. Arthur já composta).
      bg: { alt: "Dr. Arthur de braços cruzados, com a clínica ao fundo" },
    },
    form: {
      title: "Agende sua consulta",
      aria: "Agende sua consulta",
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
      ],
      group: ["O que você quer avaliar?", ["Emagrecimento", "Menopausa", "Libido", "Disposição", "Outro"]],
      submit: "Quero agendar minha consulta",
      wa: WA_TEXT,
    },
    sections: [
      {
        type: "cards",
        id: "motivos",
        cols: 2,
        label: "O que mais leva pacientes à consulta",
        h2: "Peso, hormônios, libido e disposição podem pedir uma avaliação mais individual",
        text: "A consulta parte do que você está sentindo hoje e do que deseja tratar. A partir dessa avaliação, o Dr. Arthur define o protocolo e o acompanhamento mais adequados ao caso.",
        items: [
          { icon: "scale", t: "Emagrecimento", d: "Para quem quer perder peso com acompanhamento médico e uma estratégia construída de acordo com sua realidade.", cta: "Quero falar sobre emagrecimento", pick: "Emagrecimento" },
          { icon: "leaf", t: "Menopausa", d: "Acompanhamento para mulheres que querem tratar as mudanças dessa fase com avaliação médica e uma conduta definida para o próprio caso.", cta: "Quero falar sobre menopausa", pick: "Menopausa" },
          { icon: "heart", t: "Libido", d: "Avaliação para quem percebeu queda da libido e quer investigar o que pode estar envolvido antes de iniciar qualquer tratamento.", cta: "Quero avaliar minha libido", pick: "Libido" },
          { icon: "bolt", t: "Disposição masculina", d: "Acompanhamento voltado a homens que perceberam queda de energia e disposição e querem entender o que pode estar por trás dessa mudança.", cta: "Quero falar com o Dr. Arthur", pick: "Disposição" },
        ],
      },
      {
        type: "about",
        id: "dr-arthur",
        label: "Dr. Arthur",
        h2: "O protocolo começa pela avaliação de quem está na consulta",
        text: "O Dr. Arthur desenvolve protocolos voltados ao equilíbrio do corpo, mente e estética, considerando o objetivo principal de cada paciente antes de definir a condução do tratamento. O acompanhamento é individualizado e pode ser ajustado conforme a evolução observada ao longo das consultas.",
        photo: { src: "arthur-rocha.webp", alt: "Dr. Arthur sentado na bancada do consultório, de braços cruzados e sorrindo", w: 760, h: 995 },
        items: [
          { icon: "clipboard", t: "Um plano definido para cada caso", d: "A conduta parte da avaliação individual e do objetivo que levou o paciente ao consultório." },
          { icon: "refresh", t: "Acompanhamento ao longo do tratamento", d: "O protocolo pode ser revisto conforme a resposta do paciente e as necessidades identificadas durante o acompanhamento." },
          { icon: "shield", t: "Saúde e estética dentro da mesma avaliação", d: "O atendimento considera objetivos ligados ao peso, hormônios, disposição, libido e estética quando fizerem parte da necessidade do paciente." },
        ],
        cta: "Agendar consulta com o Dr. Arthur",
      },
      {
        type: "quotes",
        id: "experiencias",
        label: "Experiências de pacientes",
        h2: "O que pacientes contam depois de passar pelo acompanhamento",
        text: "Relatos sobre a consulta, o atendimento e a experiência durante o tratamento com o Dr. Arthur.",
        items: ["01", "02", "03"].map((n) => ({
          quote: `[INSERIR DEPOIMENTO AUTORIZADO ${n}]`,
          name: "[Nome ou iniciais]",
          todo: "depoimento autorizado pelo paciente",
        })),
      },
      {
        type: "formsec",
        id: "agendar",
        dark: true,
        label: "Agende sua consulta",
        h2: "Qual dessas questões trouxe você até aqui?",
        text: "Preencha seus dados para solicitar um horário com o Dr. Arthur.",
        alt: { label: "Ou fale diretamente pelo WhatsApp", number: "+55 62 99132-7640", href: WA_LINK },
      },
    ],
    footer: {
      brand: ["Dr. Arthur", "CNPJ 29.196.604/0001-37", "marketing@supremeclinica.com.br"],
      cols: [[{ title: "WhatsApp", lines: [["+55 62 99132-7640", WA_LINK]] }]],
      notice: ["Informação importante", "A indicação de tratamentos depende de consulta e avaliação individual. Resultados e condutas podem variar de acordo com cada paciente."],
      credit: "Protótipo para aprovação. Fotografias da Clínica Supreme.",
    },
  },
];

for (const p of PAGES) {
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  writeFileSync(join(ROOT, p.slug, "index.html"), pageV2(p, { esc }));
  console.log("ok", p.slug);
}

// Página-índice com o link do protótipo.
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipo de LP | Dr. Arthur</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="assets/v2.css?v=4">
<style>
.hub{min-height:100svh;display:flex;flex-direction:column;justify-content:center;background:var(--deep);color:#fff}
.hub img{height:64px;width:auto}
.hub h1{color:#fff;max-width:18em}
.hub .card{display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:560px;color:var(--ink)}
</style>
</head>
<body>
<main class="hub">
  <div class="wrap" style="display:grid;gap:32px">
    <img src="assets/img/logo-branca.png" alt="Clínica Supreme" width="640" height="314">
    <h1>Protótipo da landing page do Dr. Arthur</h1>
    <div class="card tab">
      <h3>Dr. Arthur | Nutrologia em Goiânia</h3>
      <p class="lede">Quando seu corpo começa a responder diferente, vale investigar o que mudou</p>
      <a class="btn" href="dr-arthur/"><span>Abrir o protótipo</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>
    </div>
  </div>
</main>
</body>
</html>
`
);
console.log("ok index");
