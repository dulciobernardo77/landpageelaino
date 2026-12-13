# ELAINO — Landing Page

Landing page dos produtos da ELAINO:

- Fregona Giratória
- Máquina de Algodão Doce

Cada produto tem uma página de detalhes (`/produto/:slug`) com fotografias, descrição, características, benefícios, preço (quando definido) e seletor de quantidade. A encomenda é sempre feita pelo WhatsApp, com a mensagem já preenchida — **sem carrinho, checkout, pagamentos online ou área de cliente**.

## Stack

- Angular 20 (standalone components, signals, `OnPush`)
- TypeScript 5.9
- CSS puro com design tokens (`src/styles.css`)
- Sem backend: os produtos são servidos localmente por um service tipado

## Como executar

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de produção em dist/elaino
```

## Estrutura

```
src/app/
├── app.routes.ts                      # rotas: / (home) e /produto/:slug (lazy)
├── core/
│   ├── quantity-discount.ts           # escalões de desconto por quantidade
│   ├── scroll.service.ts              # scroll suave + navegação para secções de qualquer rota
│   └── festive.service.ts             # tema de Natal (ativo em dezembro, com override por URL)
├── shared/
│   ├── components/
│   │   ├── announcement-bar/          # barra infinita (marquee CSS)
│   │   ├── festive-sparkles/          # brilhos sazonais (só na época natalícia)
│   │   ├── header/                    # barra de topo (rola com a página): logótipo + botão WhatsApp
│   │   ├── footer/
│   │   ├── icon/                      # ícones SVG inline
│   │   └── logo/                      # logótipo oficial (WebP claro/escuro, input width + tone)
│   └── directives/
│       └── reveal.directive.ts        # fade-in ao entrar no viewport
├── features/
│   ├── home/
│   │   ├── home.component.ts          # composição da landing page
│   │   └── components/
│   │       ├── hero/
│   │       ├── product-section/
│   │       ├── product-card/          # cartão compacto: foto, nome, 2 linhas de descrição, preço e “Fazer encomenda”
│   │       ├── benefits/
│   │       ├── about/
│   │       └── contact/
│   └── products/
│       └── pages/
│           └── product-details/       # página /produto/:slug (quantidade + WhatsApp)
├── models/                            # Product, IconName, NavLink, ...
└── services/
    ├── products.service.ts            # catálogo local (fonte única dos produtos)
    ├── whatsapp.service.ts            # mensagem e link wa.me da encomenda
    └── site.service.ts                # contactos, redes, número de WhatsApp
```

## Onde alterar o conteúdo

| O quê | Onde |
| --- | --- |
| Produtos (nome, descrição, características, benefícios, preço) | `src/app/services/products.service.ts` |
| Descontos por quantidade | `src/app/core/quantity-discount.ts` |
| Fluxo de encomenda e mensagem enviada ao WhatsApp | `src/app/services/whatsapp.service.ts` |
| Telefone, email, localização, redes sociais e número de WhatsApp | `src/app/services/site.service.ts` |
| Dados estruturais da página (`<title>`, meta tags, Open Graph) | `src/index.html` |
| Cores, tipografia, espaçamentos | `src/styles.css` (`:root`) |
| Fotografias | `public/images/*.webp` |
| Logótipo (versões clara e escura) | `public/images/logo-elaino.webp` e `logo-elaino-light.webp` |

Os preços atuais estão no catálogo (Fregona Giratória 18.000 Kz, Máquina de Algodão Doce 24.000 Kz). Cada produto usa dois campos, que devem ser preenchidos em conjunto:

```ts
price: '18.000 Kz',   // texto apresentado nos cards e na página de detalhes
priceAmount: 18000,   // número usado no cálculo (Preço unitário × Quantidade)
```

Se `price` for `null`, a interface mostra **“Sob consulta”** e o total da encomenda deixa de aparecer, tal como a linha de preço na mensagem do WhatsApp.

## Encomendas pelo WhatsApp

Fluxo: **Landing Page → cartão do produto → “Fazer encomenda” → `/produto/:slug` → escolher quantidade → “Confirmar encomenda pelo WhatsApp”**.

- Os cartões são compactos (foto, nome, frase de destaque, duas linhas de descrição e preço): características e benefícios completos ficam na página de detalhes.
- Os cartões não permitem encomendar: apenas abrem a página de detalhes.
- Quantidade validada entre **1 e 99**; o botão `−` fica desativado no mínimo.
- O total é calculado com `priceAmount` e só é mostrado/exibido na mensagem quando o preço existe.
- **Descontos por quantidade** (iguais para todos os produtos, definidos em `src/app/core/quantity-discount.ts`): **2+ unidades → 20%**. A página mostra o subtotal, o valor descontado e o total; a mensagem do WhatsApp inclui as mesmas linhas (`Subtotal`, `Desconto (20%)`, `Total`).
- O botão gera `https://wa.me/<numero>?text=<mensagem codificada>` com `encodeURIComponent()` e abre num novo separador. **A mensagem não é enviada automaticamente** — o cliente revê e carrega em enviar.
- O número usado é `whatsappNumber` em `site.service.ts` (atualmente `244952326824`).

## Notas

- **Logótipo:** usa o ficheiro oficial da marca, tratado em duas versões WebP com fundo transparente — `logo-elaino.webp` (marca verde + traço preto, para fundos claros) e `logo-elaino-light.webp` (traço branco, para o rodapé e o painel “Sobre nós”). O original está guardado em `design/logotipo-original.png`. O componente `shared/components/logo` recebe `width` e `tone` (`dark` | `light`).
- **Favicon:** `public/favicon.png` (128×128) gerado a partir do “E” do logótipo.
- **Contactos:** telefone (+244 952 326 824) e email (elainocomercial@gmail.com) são reais; a localização aparece apenas como “Kilamba” e o mapa abre a pesquisa “Kilamba, Luanda”. Instagram, Facebook e WhatsApp estão configurados em `site.service.ts`.
- **Tema de Natal:** em dezembro a página ativa automaticamente um modo sazonal — barra de anúncios em tons de vermelho/verde, mensagem “Boas festas da ELAINO”, fita de luzes no header, brilhos a cair e etiqueta “Época de Natal” no hero. O interruptor está em `core/festive.service.ts`.
  - Pré-visualizar/forçar: `http://localhost:4200/?tema=natal`
  - Desligar: `http://localhost:4200/?tema=normal`
  - O rodapé e os restantes conteúdos mantêm-se iguais; tudo respeita `prefers-reduced-motion`.
- **Rotas:** `/` (landing page) e `/produto/:slug` (página de detalhes, carregada em modo lazy). O link “Voltar aos produtos” e a navegação do rodapé regressam à landing page e fazem scroll até à secção certa, mesmo estando numa página de produto.
- **Animações:** respeitam `prefers-reduced-motion`.
- **Imagens:** WebP otimizado (27–35 kB cada) com `width`/`height` para evitar layout shift.
