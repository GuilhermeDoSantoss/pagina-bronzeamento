<div align="center">

<img src="favicon-512x512.png" width="88" alt="Símbolo do Studio Encanto da Sereia: cauda de sereia dourada" />

# Studio Encanto da Sereia

**Bronzeamento profissional em Campo Grande, Rio de Janeiro**

Site institucional e de agendamento de um estúdio de bronzeamento feminino, com identidade visual própria,
uma sereia animada por código e agendamento direto pelo WhatsApp.

[![Produção](https://img.shields.io/badge/produção-encantodasereia.vercel.app-cf3d74?style=flat-square)](https://encantodasereia.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-semântico-a82a5a?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-animações-a82a5a?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-9a7230?style=flat-square&logo=javascript&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-sereia_procedural-9a7230?style=flat-square&logo=svg&logoColor=white)
![Vercel](https://img.shields.io/badge/deploy-Vercel-6a2a37?style=flat-square&logo=vercel&logoColor=white)
![Playwright](https://img.shields.io/badge/testes-Playwright-6a2a37?style=flat-square&logo=playwright&logoColor=white)

<img src="docs/assets/carregamento-desktop.gif" width="760" alt="Tela de carregamento: a sereia nada sob a luz dourada, a marca é revelada e a água desce em onda revelando a página principal" />

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Evidências visuais](#evidências-visuais)
- [Stack tecnológica](#stack-tecnológica)
- [Arquitetura e organização](#arquitetura-e-organização)
- [Design system e branding](#design-system-e-branding)
- [Histórico de melhorias](#histórico-de-melhorias)
- [Execução e deploy](#execução-e-deploy)
- [Qualidade, testes e acessibilidade](#qualidade-testes-e-acessibilidade)
- [Créditos](#créditos)

---

## Sobre o projeto

**Studio Encanto da Sereia** é um estúdio de bronzeamento feminino em Campo Grande (RJ). O site apresenta o
negócio, os serviços com preços, avaliações de clientes, dúvidas frequentes e localização, e conduz
a visitante até o agendamento, que é enviado já formatado para o WhatsApp do estúdio.

| | |
|---|---|
| **Objetivo** | Converter visitantes em agendamentos, com o mínimo de atrito entre "gostei" e "agendei". |
| **Proposta de valor** | Bronze natural e uniforme, produtos premium, materiais descartáveis, ambiente climatizado, atendimento humanizado e inclusivo (LGBTQIAPN+). |
| **Experiência** | Uma marca feminina e sofisticada em rosa e dourado: tela de carregamento imersiva, uma sereia que nada pela página e microinterações discretas que guiam até o agendamento. |
| **Público** | Mulheres da Zona Oeste do Rio que buscam bronzeamento profissional, com uso predominante no celular. |
| **Produção** | [encantodasereia.vercel.app](https://encantodasereia.vercel.app/) |

---

## Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Tela de carregamento "Sob a luz dourada"** | Oceano rosa visto de dentro d'água, raios de sol dourados e a sereia nadando. Revela a marca (STUDIO · ENCANTO da · Sereia), acompanha o carregamento real e sai com uma onda que desce e revela a página. |
| **Sereia animada** | Personagem desenhada em SVG e animada por código: cauda com 14 vértebras, nadadeiras, cabelo, braços articulados, respiração, piscadas e olhar que segue o cursor. Nada pelo hero e pelo loading. |
| **Identidade da marca** | Nome oficial **Studio Encanto da Sereia** em título, metadados (SEO e Open Graph), manifest, loading, navegação, hero (`<h1>`), rodapé e mensagem do WhatsApp. |
| **Navegação** | Links para as seções, com indicador da seção ativa. No celular, menu em tela cheia ("cortina de água"). |
| **Serviços e preços** | Dez serviços e pacotes de bronzeamento com valor e duração. Tocar em um card abre o agendamento com o serviço já marcado. |
| **Benefícios e diferenciais** | Destaques do atendimento (bronze natural, produtos premium, higiene, técnica, inclusão). |
| **Avaliações** | Depoimentos de clientes com estrelas e selo de verificação. |
| **Dúvidas frequentes** | FAQ em acordeão, acessível por teclado. |
| **Localização e horários** | Bairro, horário de funcionamento, contato e atalho para o Google Maps. |
| **Agendamento** | Formulário com nome, WhatsApp (com máscara), serviços (múltipla escolha), data (a partir de hoje), horário e observações. A validação é nativa e mostra retorno visual nos campos. |
| **Integração com WhatsApp** | O agendamento abre o WhatsApp do estúdio com a mensagem pronta. Também há o botão flutuante e os CTAs "Falar no WhatsApp". |
| **Animações e microinterações** | Revelações ao rolar, cards com profundidade e brilho, botões com reflexo dourado, onda na base do hero, barra de progresso de leitura. |
| **Favicon e ícones** | Símbolo próprio (cauda de sereia dourada) em SVG, ICO e PNG (16 a 512 px), `apple-touch-icon` e Web App Manifest. |
| **Responsividade** | Do celular de 360 px ao monitor Full HD, inclusive celular deitado. |
| **Resiliência** | Funciona sem JavaScript, com fontes bloqueadas e mesmo se o script principal falhar. |

---

## Evidências visuais

Capturas reais da implementação atual (Chromium, Playwright). Os arquivos ficam em [`docs/assets/`](docs/assets/).

### Tela de carregamento

<table>
  <tr>
    <td width="72%"><img src="docs/assets/preloader-desktop.jpg" alt="Preloader no desktop: sereia nadando sob os raios de sol e a marca Studio Encanto da Sereia" /></td>
    <td><img src="docs/assets/preloader-mobile.jpg" alt="Preloader no celular" /></td>
  </tr>
  <tr>
    <td><img src="docs/assets/transicao-desktop.jpg" alt="Transição: a água desce em onda com crista dourada revelando o hero" /></td>
    <td><img src="docs/assets/transicao-mobile.jpg" alt="Transição no celular" /></td>
  </tr>
</table>

<div align="center"><img src="docs/assets/carregamento-mobile.gif" width="260" alt="Carregamento completo no celular" /></div>

### Página principal

<table>
  <tr>
    <td width="72%"><img src="docs/assets/hero-desktop.jpg" alt="Hero no desktop com menu, marca Studio Encanto da Sereia animada, sereia e botões de agendamento" /></td>
    <td><img src="docs/assets/hero-mobile.jpg" alt="Hero no celular" /></td>
  </tr>
  <tr>
    <td><img src="docs/assets/servicos-desktop.jpg" alt="Serviços com preços; card em destaque com borda dourada e dica de agendamento" /></td>
    <td><img src="docs/assets/menu-mobile.jpg" alt="Menu mobile aberto" /></td>
  </tr>
  <tr>
    <td><img src="docs/assets/avaliacoes-desktop.jpg" alt="Avaliações de clientes com estrelas e aspas douradas" /></td>
    <td><img src="docs/assets/servicos-mobile.jpg" alt="Serviços no celular" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/assets/agendamento-desktop.jpg" alt="Formulário de agendamento aberto pelo card Combo Neon, com dois serviços selecionados" /></td>
  </tr>
</table>

### Antes e depois da tela de carregamento

| Antes | Depois |
|---|---|
| <img src="docs/assets/antes-preloader-desktop.jpg" alt="Tela de carregamento anterior, creme e dourada" /> | <img src="docs/assets/preloader-desktop.jpg" alt="Nova tela de carregamento rosa e dourada" /> |
| <img src="docs/assets/antes-hero-desktop.jpg" alt="Hero anterior, sem menu de navegação" /> | <img src="docs/assets/hero-desktop.jpg" alt="Hero atual, com menu e onda na base" /> |

---

## Stack tecnológica

O site é **estático e sem dependências de runtime**: um único `index.html` com HTML, CSS e JavaScript.
Não há framework, bundler nem etapa de build.

| Camada | Tecnologia | Uso |
|---|---|---|
| Estrutura | HTML5 | Seções semânticas, formulário nativo, atributos ARIA |
| Estilo | CSS3 | Variáveis, Grid/Flexbox, `clamp()`, `@keyframes`, `mask`, `clip-path`, `prefers-reduced-motion` |
| Comportamento | JavaScript (ES2015+, vanilla) | Módulos em IIFE, `requestAnimationFrame`, `IntersectionObserver`, Web Animations API (leitura), `sessionStorage` |
| Gráficos | SVG + Canvas 2D | Sereia procedural (SVG) e partículas do loading (Canvas) |
| Tipografia | Google Fonts | Cormorant Garamond e DM Sans |
| Integrações | WhatsApp (`wa.me`), Google Maps, Instagram | Links e mensagem pré-formatada |
| Hospedagem | Vercel | Site estático |
| Qualidade (desenvolvimento) | Playwright + Chromium | Suíte `tests/quality-gate.cjs`; não faz parte do site publicado |

---

## Arquitetura e organização

### Estrutura de diretórios

```text
pagina-bronzeamento/
├── index.html               # página completa: HTML + CSS (<style>) + JavaScript (<script>)
├── favicon.svg              # ícone vetorial (versão otimizada para abas)
├── favicon.ico              # 16, 32 e 48 px
├── favicon-16x16.png        # abas
├── favicon-32x32.png        # abas (telas de alta densidade)
├── favicon-192x192.png      # Android / manifest
├── favicon-512x512.png      # Android / manifest
├── apple-touch-icon.png     # iOS (180 × 180, sem transparência)
├── site.webmanifest         # Web App Manifest
├── img/                     # logotipo original da marca (referência de identidade; não usado na página)
├── docs/assets/             # capturas e GIFs da documentação
├── tests/quality-gate.cjs   # testes reais no navegador (Playwright)
└── .vercelignore            # mantém docs/ e tests/ fora do site publicado
```

### Organização do `index.html`

| Bloco | Conteúdo |
|---|---|
| `<head>` | SEO e Open Graph, favicon e manifest, fontes sem bloquear a pintura, script inline de inicialização (classes `js`, `is-loading` e `lite` e failsafe) |
| `<style>` | Variáveis da marca → reset → preloader → nav → hero → seções → modal → camadas de animação (Motion, Hero encantado, Elegância, Viva, Rosa vivo e Premium) |
| `<body>` | Preloader · nav + menu mobile · hero · sobre · benefícios · serviços · avaliações · diferenciais · FAQ · localização · CTA final · rodapé · WhatsApp flutuante · modal de agendamento |
| `<script>` | Módulos independentes (tabela abaixo) |

### Módulos JavaScript

| Módulo | Responsabilidade |
|---|---|
| `Mermaid` | Constrói e anima a sereia (esqueleto, cinemática, ondas de cauda e cabelo, piscadas). Um único `requestAnimationFrame` serve a todas as instâncias. Expõe `build`, `add`, `swim`, `look` e `onFrame` (vários assinantes, com cancelamento). |
| `Preloader` | Marcos reais de carregamento, trajetória da sereia, partículas em canvas, revelação da marca e saída em onda. |
| `MotionLayer` | Parallax do hero (cursor e rolagem), olhar da sereia seguindo o cursor e inclinação 3D dos cards. |
| `Elegance` | Entradas em cascata, barra de progresso de leitura e ondulação no clique dos botões. |
| `Swim` | Nado lateral da sereia no hero (percurso, inclinação, profundidade e impulso de cada batida). |
| `Viva` | Brilhos e bokeh do hero, luz ambiente por seção e botões magnéticos. |
| `Premium` | Menu mobile e seção ativa, card de serviço → agendamento, estrelas, contador e validação do formulário, FAQ acessível e pausa de animações fora da tela. |
| Funções de base | Modal (abrir, fechar, Esc, foco), máscara de telefone, data mínima, envio para o WhatsApp, acordeão, revelação ao rolar e rolagem suave. |

### Estratégia de animação

- **Somente `transform` e `opacity`** em tudo que se move continuamente (compositor da GPU).
- **CSS** para entradas, estados e loops simples. **JavaScript + rAF** só onde há física ou cinemática (sereia, trajetória, partículas).
- **Um único loop rAF** compartilhado (`Mermaid.onFrame`). Ele para quando a aba está oculta ou quando nenhuma sereia está visível.
- **`IntersectionObserver`** para revelações, seção ativa, pausa do hero fora da tela e pausa das animações contínuas da localização e do CTA final.
- **Partículas em canvas** com sprites pré-renderizados (nada de gradiente por partícula a cada quadro).
- **Modo lite automático** (até 4 núcleos, até 4 GB de memória ou economia de dados): metade das partículas decorativas e sem `drop-shadow` recalculado a cada quadro.
- **`prefers-reduced-motion`**: sem nado, partículas ou loops; transições por esmaecimento.

### Funcionamento do preloader

```mermaid
flowchart LR
  A["head: classes js + is-loading<br/>failsafe de 9 s"] --> B["Cena estática pinta<br/>(fontes não bloqueiam)"]
  B --> C["Sereia nadando + partículas<br/>(1 rAF)"]
  B --> D{"Marcos reais"}
  D -->|DOM · fontes da marca · load · 1º quadro| E["Progresso real"]
  D -->|fonte pronta| F["Marca revelada<br/>(1,55 s)"]
  E & F --> G["Saída: sereia dispara,<br/>luz se apaga"]
  G --> H["Água desce em onda<br/>hero acorda"]
  H --> I["Limpeza: rAF, canvas,<br/>listeners e DOM removidos"]
```

- **Sem atraso artificial.** O único tempo mínimo é o da leitura da marca (1,55 s depois que a fonte fica pronta; 0,25 s em visitas repetidas na mesma sessão), que evita uma tela que "pisca".
- **Teto de 8 s.** Uma rede ruim não prende a visitante.
- **Fallbacks:**

  | Situação | O que acontece |
  |---|---|
  | Sem JavaScript | A cortina não existe e todo o conteúdo fica visível |
  | Erro no script principal | Failsafe do `<head>` libera a página em menos de 1 s |
  | Último recurso | Failsafe em CSS aos 12 s |
  | Fontes bloqueadas | A marca aparece com a fonte de sistema após 3 s |

### Implementação da sereia

- Desenho em SVG (`viewBox` 320 × 560) montado por código uma única vez e clonado para o loading.
- **Esqueleto hierárquico:**
  - quadril → tronco → cabeça;
  - braços com ombro, cotovelo e punho;
  - cauda com 14 vértebras;
  - duas nadadeiras e barbatanas laterais;
  - 6 mechas de cabelo atrás e 2 à frente.
- **Movimento:**
  - uma onda nasce no quadril e cresce até a ponta da cauda, e as nadadeiras seguem com atraso;
  - o cabelo fica "para trás" quando o corpo se desloca;
  - a cadência e a amplitude variam devagar, então nenhuma batida se repete igual.
- **Nado sincronizado:** `swim(v, power, spin)` alonga a cauda, intensifica as batidas e inclina o corpo. Cada batida devolve impulso para a trajetória.
- **Luz:**
  - sombreamento cilíndrico por vértebra;
  - textura de escamas;
  - um reflexo animado que percorre a cauda do quadril à nadadeira.

### Integrações

| Integração | Como |
|---|---|
| WhatsApp | `https://wa.me/<número>?text=<mensagem>` com nome, telefone, serviços, data por extenso, horário e observações |
| Google Maps | Busca por "Campo Grande, Rio de Janeiro" |
| Instagram | Link no rodapé |
| Google Fonts | Folha carregada com `preload` e troca de `media` (com `<noscript>` de reserva) |

---

## Design system e branding

### Paleta

| Token | Hex | Uso |
|---|---|---|
| `--rose-deep` | `#cf3d74` | Rosa forte: CTAs, protagonista do loading |
| `--rose-accent` | `#a82a5a` | Rosa intenso: hover, fundo do título no loading |
| Vinho | `#6a2a37` | Profundidade, cabelo da sereia |
| `--gold-light` | `#edd9a3` | Dourado claro: textos sobre rosa, brilhos |
| `--gold` | `#c9a050` | Dourado principal: detalhes, estrelas |
| `--gold-deep` | `#9a7230` | Dourado escuro: sombras e gradientes |
| `--rose` / `--rose-soft` / `--rose-pale` | `#ee8fb0` / `#fbd3e0` / `#fff0f5` | Rosas de apoio e fundos |
| `--cream` / `--blush` | `#fdfaf8` / `#fff5f8` | Fundos de respiro |
| `--text` / `--muted` | `#2e1f23` / `#8a6672` | Texto |

O contraste foi calculado antes de posicionar textos sobre rosa:

| Combinação | Contraste | Decisão |
|---|---|---|
| Dourado claro `#edd9a3` sobre `#cf3d74` | 3,3:1 | O título não fica sobre o rosa forte |
| Dourado claro `#edd9a3` sobre `#a82a5a` | 4,8:1 | Faixa do título no loading |
| Dourado claro `#edd9a3` sobre vinho | 7,5:1 | Faixa do título no loading |
| Dourado principal `#c9a050` sobre `#cf3d74` | 1,9:1 | Não usado em texto |

### Tipografia

- **Cormorant Garamond:** títulos, a marca e números. O itálico 600 é usado em "Sereia".
- **DM Sans:** textos, rótulos, botões, mensagens e a palavra "STUDIO".

### Nome oficial e hierarquia da marca

O nome oficial é **Studio Encanto da Sereia**. Todas as representações seguem a mesma hierarquia:

| Nível | Elemento | Tratamento |
|---|---|---|
| 1 | **Sereia** | Elemento principal: Cormorant Garamond itálico 600, gradiente e brilho dourados |
| 2 | **ENCANTO da** | Cormorant em caixa alta espaçada, com o "da" em itálico menor |
| 3 | **STUDIO** | DM Sans 500, pequena, caixa alta e espaçamento largo, entre linhas douradas |

| Onde | Composição |
|---|---|
| Loading | `— STUDIO —` sobre ENCANTO / *da* / **Sereia**. A palavra entra "apertando" o espaçamento, junto com o desenho do símbolo, dentro dos 1,55 s da coreografia. |
| Hero | STUDIO no ornamento superior, com letras em cascata, sobre o título. Visualmente é o mesmo lockup, mas o título é o `<h1>` da página, com o nome completo para leitores de tela e buscadores. |
| Navegação e rodapé | STUDIO pequeno sobre o restante do nome, em Cormorant. Na navegação, ajustes de 320 a 400 px mantêm marca, botão e menu na mesma linha. |

O "STUDIO" usa dourado escuro `#7d5a22` sobre fundos claros (5,1:1) e dourado claro `#f6e6b4` no loading (5,4:1), garantindo legibilidade em tamanho pequeno.

### Conceito visual

Feminilidade, sol e mar: **rosa como água, dourado como luz**. O loading mostra o mundo submerso ("sob a luz dourada"). O hero é a superfície ensolarada. A transição faz a câmera "emergir".

### Elementos gráficos

- Sereia procedural.
- Cauda dourada (símbolo).
- Ondas com crista dourada (loading, hero e menu).
- Raios de sol.
- Bolhas e brilhos.
- Ornamentos ✦ e losangos.
- Linhas de luz entre seções.

### Identidade da sereia

Personagem humanizada:

- pele bronzeada, cabelo longo vinho, top de conchas e colar de pérolas;
- cauda em gradiente dourado→rosa com escamas;
- presente no hero, no loading e, em forma de símbolo, no favicon.

### Favicon

Uma cauda de sereia dourada em curva S, com a nadadeira inspirada no logotipo, emerge de uma onda sobre um tile vinho-rosado.

- **Versões:** uma simplificada para abas (16 e 32 px) e uma detalhada para telas iniciais (escamas, raios, bolhas).
- **iOS:** o `apple-touch-icon` é quadrado e opaco, porque o iOS aplica a própria máscara.
- **Manifest:** `site.webmanifest` usa `display: browser`, sem alterar o comportamento do site salvo na tela inicial.

### Responsividade

- **Abordagem fluida:** `clamp()`, Grid `auto-fit` e unidades `svh`.
- **Breakpoints:**
  - 600 px: celular;
  - 900 px: colunas empilhadas;
  - 960 px: menu mobile;
  - 1100 px: percurso da sereia;
  - altura ≤ 520 px: celular deitado.
- **Loading:** sereia, trajetória e marca se adaptam à viewport.

### Decisões de design

- O rosa forte domina a metade superior do loading, e o título fica onde o dourado é legível.
- **Conversão:** os botões do hero aparecem em 1,55 s (antes 2,8 s), e o card de serviço leva direto ao agendamento.
- Efeitos contínuos pausam fora da tela. Nenhum efeito pisca.

---

## Histórico de melhorias

| Período | Evolução |
|---|---|
| **jun/2025** | Criação da página: informações, tipos de serviço, catálogo de bronzes, cabeçalho e README inicial. |
| **nov/2025** | Atualização de valores. |
| **abr/2026** | Atualização do site e da paleta de cores. |
| **ago/2026** | Nova tela principal. |
| **nov/2026** | Sereia na tela de carregamento, ajustes de valores, horários e da cor da sereia, primeiras animações do site. |
| **dez/2026** | Ajustes de valores, novo depoimento de cliente e revisão das cores. |
| **dez/2026** | **Favicon próprio** (`04c90d5`): três conceitos avaliados; cauda dourada em SVG, ICO, PNG e manifest. |
| **dez/2026** | **Motor da sereia** (`c791fc5`): vários assinantes no mesmo rAF e reflexo de luz percorrendo a cauda. |
| **dez/2026** | **Novo preloader** (`2115101`): cena "Sob a luz dourada", nado em laço com profundidade, partículas adaptativas, marca animada, progresso real, saída em onda, fallbacks e fontes sem bloquear a pintura. |
| **dez/2026** | **UI premium** (`453c691`): menu e menu mobile, seção ativa, onda no hero, card → agendamento, estrelas, formulário com retorno visual e acessibilidade do modal e do FAQ. |
| **dez/2026** | **Performance** (`bee2501`): modo lite automático para aparelhos modestos. |
| **dez/2026** | **Correção de acessibilidade** (`cb480ee`): foco movido para o diálogo de agendamento. |
| **dez/2026** | **Quality gate** (`72a694b`): suíte Playwright com testes de carregamento, UX, resiliência e regressão. |
| **dez/2026** | **Nome oficial** (`387e11d`): marca atualizada para **Studio Encanto da Sereia** em todo o site, metadados, manifest e mensagens; título do hero passa a ser o `<h1>`. |

A sereia evoluiu, ao longo desse período:

- de uma figura estática para um esqueleto articulado;
- depois ganhou humanização (rosto, piscadas, respiração, olhar);
- em seguida, propulsão da cauda com ondas que se propagam e batidas variáveis;
- e, por fim, sincronização entre corpo, braços, cabelo e trajetória.

---

## Execução e deploy

### Pré-requisitos

- Um navegador moderno.
- Para servir localmente: **Python 3** ou **Node.js** (qualquer servidor estático).
- Para os testes: **Node.js 18+** e o pacote **Playwright** com Chromium.

### Clonar

```bash
git clone https://github.com/GuilhermeDoSantoss/pagina-bronzeamento.git
```

```bash
cd pagina-bronzeamento
```

### Executar localmente

Sirva a pasta por HTTP: o manifest e alguns recursos não funcionam via `file://`.

```bash
python3 -m http.server 8080
```

Depois, abra `http://localhost:8080`.

### Testar

```bash
npm install --no-save playwright
```

```bash
npx playwright install chromium
```

```bash
node tests/quality-gate.cjs
```

O script sobe o próprio servidor estático, executa as verificações e sai com código `0` quando tudo passa. Use `--json` para obter o relatório em JSON.

**Nenhuma mensagem é enviada:** o `window.open` é interceptado e o domínio `wa.me` é bloqueado durante os testes.

### Deploy (Vercel)

O site é estático, então a Vercel serve o `index.html` e os arquivos da raiz sem etapa de build.

1. Importe o repositório na Vercel. O preset é "Other", sem comando de build e com o diretório de saída na raiz.
2. Cada push na branch de produção gera um novo deploy. As demais branches geram pré-visualizações.
3. O `.vercelignore` impede que `docs/` e `tests/` sejam publicados.

### Manutenção

| Para alterar | Onde |
|---|---|
| Preços e serviços | Cards em `<section id="servicos">` e as opções correspondentes no formulário (`name="service[]"`), que devem ficar iguais. Se o nome de um serviço mudar, atualize também o mapa `SVC` no módulo `Premium`, que liga card e opção. |
| Número do WhatsApp | Constante `WA_NUMBER` e os links `wa.me` (CTA do hero, CTA final e botão flutuante) |
| Horários | Card "Horário de Funcionamento", opções do campo "Horário preferido" e resposta do FAQ |
| Textos do loading | Bloco `<!-- PRELOADER -->` (mensagem em `.pl-msg`) |
| Validação | `node tests/quality-gate.cjs`. A verificação "dados comerciais inalterados" compara com o commit `04c90d5` e acusará diferença de propósito quando preços ou horários forem alterados intencionalmente. |

---

## Qualidade, testes e acessibilidade

### Estratégia de validação

- **Testes reais no navegador** (Chromium via Playwright), não simulações de DOM.
- **Comparação antes/depois** com o mesmo medidor e os mesmos perfis.
- **Inspeção visual** de quadros do loading, da transição e das seções, em desktop e celular.
- **Checagem automática** de que preços, serviços, contatos e horários não mudaram.

### Testes executados (`tests/quality-gate.cjs`)

| Grupo | O que é verificado |
|---|---|
| Preloader | A sereia nada, o canvas desenha partículas, a marca aparece após a fonte e o progresso é atualizado |
| Transição | Sem flash branco (máx. de pixels brancos puros por quadro), preloader removido, rolagem liberada e CTA clicável |
| Sereia | Corpo, cauda e percurso em movimento; reflexo animado na cauda |
| Console e rede | Nenhum erro de JavaScript ou console e nenhuma resposta 4xx/5xx |
| Performance | CLS < 0,1 |
| Favicon | Todos os ícones e o manifest respondem 200 com o tipo correto |
| Responsivo | 360×740, iPhone 13, 768×1024, 1024×768, 1440×900, 1920×1080 e 844×390: marca cabe na tela, saída correta, sem rolagem horizontal |
| Navegação | Links levam às seções e marcam a ativa; menu mobile abre, prende o foco, fecha com Esc e ao navegar |
| Agendamento | Abertura pelo CTA e pelo card (serviço marcado), bloqueio de envio vazio, máscara, data mínima, mensagem do WhatsApp montada, limpeza após envio |
| Resiliência | Conexão lenta + CPU 4×, Google Fonts bloqueado ou sem resposta, erro no script principal, JavaScript desativado |
| Movimento reduzido | Sem nado nem loops, preloader sai normalmente |
| Marca e SEO | STUDIO visível no loading e no hero, nome oficial na navegação, rodapé, `<title>`, description, Open Graph, manifest, favicon e WhatsApp; exatamente um `<h1>`; nenhuma menção ao nome sem "Studio"; navegação em uma linha a 320, 360 e 390 px |
| Regressão | Dados comerciais idênticos ao commit de referência |
| README | Arquivos e âncoras referenciados existem |

Resultado da última execução: **todas as verificações aprovadas** (a lista detalhada é impressa no terminal).

### Performance (antes × depois)

Medida no Chromium headless, com mediana de 3 execuções. O mobile é um Pixel 7 emulado com CPU 4× mais lenta e rede de ~1,6 Mbps / 150 ms. "Hero" é o regime estável, de 5 s a 8 s após o loading.

| Métrica | Antes (`04c90d5`) | Depois |
|---|---|---|
| CTA do hero clicável, desktop | 6,7 s | **3,2 s** |
| CTA do hero clicável, mobile lento | 8,2 s | **4,8 s** |
| First Contentful Paint, desktop | 472 ms | **296 ms** |
| FPS durante o carregamento, desktop | 13,6 (93% quadros lentos) | **30,5 (17%)** |
| FPS durante o carregamento, mobile lento | 24,5 | **29,6** |
| Hero, mobile lento, aparelho de 4 núcleos (modo lite) | 24,6 fps, 50,7% lentos* | **35,7 fps, 7,5% lentos** |
| HTML (gzip) | 41,0 KB | 53,5 KB |

\* Mesma página sem o modo lite, para comparação.

> Os números de FPS vêm de renderização por software (contêiner sem GPU) e servem para comparar versões. Em aparelhos com GPU os valores absolutos são maiores.

### Compatibilidade com navegadores

| Navegador | Situação |
|---|---|
| Chromium / Chrome / Edge (desktop e Android emulado) | **Testado** automaticamente |
| Firefox | Não testado automaticamente (motor indisponível no ambiente de testes). O código usa apenas recursos suportados pelo Firefox atual. |
| Safari / iOS | Não testado automaticamente (WebKit indisponível no ambiente de testes). `apple-touch-icon`, `svh` e `mask` têm suporte no Safari atual. |

### Acessibilidade

- Funciona sem JavaScript e respeita `prefers-reduced-motion`.
- A marca do hero é o `<h1>` da página, com o nome oficial completo para leitores de tela.
- O loading é uma região `role="status"` com texto para leitores de tela. As camadas decorativas usam `aria-hidden`.
- **Modal de agendamento:**
  - `role="dialog"` e `aria-modal`;
  - foco movido ao abrir e devolvido ao fechar;
  - Esc fecha;
  - Tab circula dentro do diálogo.
- **Menu mobile:** `aria-expanded` e `aria-controls`, foco preso, Esc e `inert` quando fechado.
- **FAQ e cards de serviço:** operáveis por teclado (Enter e Espaço), com `aria-expanded` no FAQ.
- **Leitores de tela:**
  - estrelas anunciadas como "5 de 5 estrelas";
  - contador de serviços em `aria-live`.
- **Foco e contraste:** indicadores de foco visíveis em dourado; contraste do texto do loading calculado (≥ 4,8:1 no título).

### Limitações conhecidas

- **Galeria:** não há galeria de fotos; o projeto não possui fotografias do estúdio. Os arquivos em `img/` são o logotipo original e não são usados na página.
- **Fontes:** dependem do Google Fonts. Se o serviço falhar, o site usa fontes de sistema.
- **Agendamento:**
  - não é armazenado: a confirmação acontece no WhatsApp;
  - as mensagens de validação seguem o idioma do navegador.
- **Testes e medições:** os testes automatizados cobrem apenas o Chromium, e as medições de FPS foram feitas sem GPU.

### Decisões técnicas

- **Arquivo único** mantido: o projeto é pequeno, sem build, e o deploy é instantâneo.
- **Nenhuma biblioteca de animação:** o motor da sereia e as partículas somam poucos KB e evitam dependências.
- **Canvas** para partículas (dezenas de elementos por quadro) e **SVG** para a sereia (vetorial e articulável).
- **Fontes fora do caminho crítico:** o loading pinta na hora e só revela a marca com a fonte certa, sem troca visível de fonte.

---

## Créditos

Desenvolvido por **Guilherme dos Santos** · Software Engineer.
Identidade visual baseada no logotipo original da marca (`img/`).
