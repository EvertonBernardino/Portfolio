# Portfólio profissional – Everton Bernardino

Site estático em HTML5, CSS3 e JavaScript (ES modules), sem framework, sem etapa de build e sem dependências de instalação. Única dependência externa: a fonte Poppins/Great Vibes (Google Fonts), carregada por `<link>` no `index.html`.

## Estrutura

```text
portfolio/
├── index.html
├── README.md
├── assets/
│   ├── curriculo.pdf          # botão "Baixar currículo"
│   ├── icons/                 # ícones, decorações e logos (SVG)
│   ├── images/
│   │   ├── profile/           # fotos pessoais
│   │   ├── projects/          # fotos, artes, capas de vídeos e de repositórios (WebP)
│   │   └── backgrounds/       # fundos de seção
│   ├── videos/                # vídeos da guia "Vídeos" (MP4)
│   └── fonts/
├── css/
│   ├── style.css              # variáveis, base e componentes globais
│   ├── responsive.css         # media queries
│   └── components/            # um arquivo por seção
└── js/
    ├── main.js                # ponto de entrada (importa os módulos)
    ├── navigation.js          # menu, rolagem e link ativo
    ├── animations.js          # barras de nível de conhecimento
    ├── services.js            # carrossel de habilidades
    ├── parallax.js            # parallax do fundo de "Meus trabalhos"
    ├── portfolio.js           # filtros, mosaico, "Mostrar mais" e capas do YouTube
    └── lightbox.js            # visualização ampliada (imagem, vídeo e YouTube)
```

Todos os caminhos são **relativos** (sem `/` no começo), por isso o site funciona na raiz de um domínio (Vercel) e em subpasta (`usuario.github.io/repositorio/`).

## Executar localmente

Os módulos JavaScript (`type="module"`) e o player do YouTube **não funcionam abrindo o `index.html` com duplo clique** (`file://`). Use um servidor local, dentro da pasta do projeto:

```bash
# opção 1: Python 3 (já vem instalado na maioria dos sistemas)
python3 -m http.server 8000

# opção 2: Node.js
npx serve .
```

Depois abra http://localhost:8000. Também serve a extensão Live Server do VS Code.

## Publicar na Vercel

O projeto é 100% estático: não precisa de build nem de `vercel.json`.

**Pelo painel (recomendado)**
1. Envie o projeto para um repositório no GitHub (a pasta `portfolio/` é a raiz do repositório, com o `index.html` na raiz).
2. Em https://vercel.com/new, escolha **Import Git Repository** e selecione o repositório.
3. Configure:
   - **Framework Preset:** `Other`
   - **Build Command:** deixe vazio
   - **Output Directory:** deixe vazio (a raiz do projeto é publicada)
   - **Install Command:** deixe vazio
4. Clique em **Deploy**. A cada `git push` na branch principal a Vercel publica de novo.

**Pela linha de comando**
```bash
npm i -g vercel   # uma vez
vercel            # publica uma prévia
vercel --prod     # publica em produção
```
Se o `index.html` estiver dentro de uma subpasta do repositório, defina essa pasta em **Root Directory** nas configurações do projeto.

## Publicar no GitHub Pages

1. Envie os arquivos para um repositório (o `index.html` na raiz).
2. Em **Settings → Pages**, em *Build and deployment*, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Vídeos do YouTube

Os vídeos usam o código de incorporação do YouTube (iframe `youtube.com/embed`) e tocam dentro do portfólio. O player e as capas precisam de internet e de um endereço `http(s)`; abrindo o arquivo direto do disco (`file://`), o YouTube mostra "Erro 153".

Para adicionar um vídeo, copie um item de vídeo do YouTube em `index.html` e troque o código em `data-youtube` e o endereço da capa (`i.ytimg.com/vi/CÓDIGO/hqdefault.jpg`).

## Contador de acessos (GoatCounter)

As visitas são registradas pelo GoatCounter (conta `ceverton`, sem cookies), com o script no fim do `index.html`. O número aparece no rodapé (`js/counter.js`) e só é exibido se o contador público estiver ativado: em goatcounter.com, **Settings → Allow adding visitor counts on your website**. Sem isso, ou com bloqueador de anúncios, o contador fica oculto e o resto do site funciona normalmente. O painel de estatísticas fica em https://ceverton.goatcounter.com.

## Personalizar

- **Textos e seções:** `index.html`.
- **Cores, fontes e espaçamentos:** variáveis em `css/style.css`.
- **Fotos e artes:** `assets/images/`. Cada item da galeria tem `data-category` (`fotografia`, `arte`, `video`, `programacao` ou `catalogo`) que casa com o `data-filter` dos botões de filtro.
- **Vídeos:** `assets/videos/` (MP4/H.264). Cada vídeo precisa de uma capa em `assets/images/projects/`.
- **Catálogo:** guia "Catálogo" (páginas em `assets/images/catalogo/`, uma por item, e o PDF completo em `assets/catalogo-2024.pdf`). Para trocar, substitua os arquivos mantendo os nomes (`pagina-01.webp` a `pagina-14.webp`).
- **Currículo:** substitua `assets/curriculo.pdf` mantendo o nome do arquivo.

## Checklist antes de publicar

- [ ] `assets/curriculo.pdf` é o currículo atualizado.
- [ ] Os nomes dos arquivos têm a mesma capitalização usada no código (a Vercel e o GitHub Pages diferenciam maiúsculas de minúsculas).
- [ ] Nenhum caminho começa com `/` ou aponta para o seu computador.
- [ ] O site foi aberto por `http://localhost` e os vídeos, o YouTube, os filtros e a ampliação funcionam.
- [ ] Os vídeos continuam leves: o repositório tem cerca de 48 MB; o GitHub aceita arquivos de até 100 MB.
