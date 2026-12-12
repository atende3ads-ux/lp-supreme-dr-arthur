# LP Dr. Arthur (Clínica Supreme)

Protótipo para aprovação da landing page do Dr. Arthur, para as campanhas de Google, feito a partir da copy aprovada e da identidade visual da Clínica Supreme.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lp-supreme-dr-arthur/
- LP: https://aprovacoes.3ads.com.br/lp-supreme-dr-arthur/dr-arthur/

A página tem `noindex, nofollow` e não aparece em buscadores.

## Estrutura

- `build.mjs`: conteúdo da página e geração do HTML. Para mudar texto, edite nele e rode `node build.mjs`.
- `layout-v2.mjs`: modelos das seções (mesmo padrão das LPs da Elementar).
- `assets/v2.css`: layout e cores da marca (dourado do logo `#a77f1f`, preto quente `#15120f`, fundos `#f8f5f0` e `#f1ece3`; fontes Playfair Display e Poppins, as mesmas da LP geral da clínica). Ao alterar, aumente o número em `v2.css?v=N` (`cssVersion` no `build.mjs`).
- `assets/main.js`: animação de entrada, máscara de telefone e envio do formulário.
- `assets/img/`: logo e fotos do Dr. Arthur, vindas do material institucional da clínica.
- `copy/`: copy original (fora do repositório).

## Pendências antes de ir ao ar

- Três depoimentos autorizados de pacientes, com nome ou iniciais (marcados em amarelo).
- Confirmar o número de WhatsApp: na copy está +55 62 9132-7640, sem o nono dígito.
- Confirmar a foto do Dr. Arthur para o topo (a copy pede "foto do Dr. Arthur"; usamos as do material da clínica) e a autorização de uso.
- CRM e RQE do médico e demais informações legais, se a clínica quiser exibir (não vieram na copy).
- Ligar o formulário a um destino real; hoje ele só abre o WhatsApp.
