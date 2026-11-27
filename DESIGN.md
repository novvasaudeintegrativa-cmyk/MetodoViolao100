# Design system — LP Método Violão 100

Dark editorial. Fundo preto, títulos muito pesados, rótulos em mono laranja, cards escuros com chips. Base: Resend, adaptada para a LP.
Tudo abaixo está implementado em `:root` e nas classes de [index.html](index.html). Se mudar um token aqui, mude lá.

## Princípios
- Um único destaque de cor: laranja. Tudo o mais é preto, cinza-zinco e branco.
- Hierarquia pelo peso da fonte (900 nos títulos, 400 no corpo), não por cor.
- Sentence case. Sem emoji. Sem caixa alta, exceto rótulos mono.
- Um CTA primário por tela. O secundário é sempre o contorno (ghost).
- Texto direto e calmo. Sem urgência falsa e sem promessas de resultado que o produtor não faz.

## Cores
| Token | Valor | Uso |
|---|---|---|
| `--primary` / `--accent` / `--ring` | `#ff801f` | CTA, destaques, rótulos, foco |
| `--canvas` | `#000` | fundo da página |
| `--card` | `#18181b` | cards, painéis, FAQ |
| (alt) | `#050505` | faixas alternadas de seção |
| `--fg` | `#fafafa` | texto principal |
| `--muted` | `rgba(250,250,250,.64)` | texto secundário |
| `--border` | `rgba(240,240,240,.12)` | divisórias e contornos |
| `--border-strong` | `rgba(240,240,240,.22)` | contorno de botão ghost, chips |

Texto sobre laranja é sempre preto `#000`.

## Tipografia
| Papel | Fonte | Peso | Notas |
|---|---|---|---|
| Display (h1) | Inter | 900 | `clamp(40px, 7.2vw, 76px)`, tracking `-.045em`, line-height 1.02 |
| Título de seção (h2) | Inter | 900 | `clamp(30px, 5vw, 52px)`, tracking `-.04em`, alinhado à esquerda |
| Título de card (h3) | Inter | 800 | 19–24px, tracking `-.02em` |
| Destaque / citação | Inter | 600 | `clamp(22px, 3vw, 30px)` |
| Corpo | Inter | 400 | 14–17px, line-height 1.6 |
| Rótulo (`.label`, `.eyebrow`, `.tag`, `.card .n`) | JetBrains Mono | 700 | 11px, CAIXA ALTA, tracking `.16em`, laranja |

A referência usa Commit Mono e ABC Favorit. Como não estão no Google Fonts, usamos JetBrains Mono e Inter.

## Arquivos
- [styles.css](styles.css): tokens e componentes, fonte única de verdade.
- [index.html](index.html): a LP.
- [design-system.html](design-system.html): página viva com cores, tipografia, espaçamento e componentes.

## Forma e espaço
- Escala de espaçamento (base 4px): `--s1` 4, `--s2` 8, `--s3` 12, `--s4` 16, `--s5` 24, `--s6` 32, `--s7` 48, `--s8` 64, `--s9` 88.
- Raio: card `8px`, botão `4px`, chip `3px`, pill `9999px` (só avatar).
- Container: 1040px, gutter 20px. Seções: 88px de padding vertical (60px no mobile). Gap de grid: 14px.
- Grids: 4 colunas (cards), 3 colunas (hero cards e depoimentos), colapsam em 2/1 abaixo de 820px e 480px.
- Bordas de 1px em tudo. Sem sombras, exceto o brilho laranja suave da caixa de oferta.

## Componentes
- **Botão primário** `.btn`: fundo laranja, texto preto, peso 600, padding 14×26.
- **Botão ghost** `.btn.ghost`: transparente, contorno `--border-strong`, hover com contorno branco.
- **Botão grande** `.btn.big`: 100% de largura, máx. 400px. Usado nos CTAs de seção.
- **Card** `.card`: fundo `--card`, borda `--border`. Estrutura: rótulo mono, título, texto ou chips.
- **Chip** `.chips span`: 11px, fundo `#0a0a0b`, contorno `--border-strong`.
- **Rótulo** `.label` / `.eyebrow`: mono laranja em caixa alta. Abre cards e o hero.
- **Tag de oferta** `.tag`: mono, fundo laranja, texto preto.
- **FAQ** `details`: card com sinal `+` laranja.
- **Barra fixa** `.sticky`: só no mobile, preço e CTA.

## Padrões de seção
1. Faixa de oferta no topo.
2. Hero: eyebrow, h1, parágrafo, CTA + ghost; à direita, card com foto; abaixo, 3 cards com chips.
3. Seções alternam `canvas` e `.alt`. Cada uma abre com h2 + `.sub` à esquerda.
4. Oferta: caixa única centralizada com borda laranja discreta.
5. Fechamento: CTA centralizado (`.center`).

## Regras de conteúdo
- Preço sempre completo: de R$ 750,00, 12x R$ 29,90, R$ 299,60 à vista.
- Citações de alunos podem ser abreviadas com `[...]`, nunca reescritas.
- Link de afiliado fica só na constante `CHECKOUT_URL`.
- Imagens em `assets/`, nomeadas pela arte (`nivel-XX.png`, `arthur-endo.jpg`).
