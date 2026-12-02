# 🎭 Arraial do Pavulagem

Site institucional e de apresentação do **Arraial do Pavulagem**, manifestação cultural de Belém do Pará criada em 1987 por Ronaldo Silva e Júnior Soares, reconhecida como Patrimônio Cultural Imaterial. É uma página única, estática, acessível e responsiva que reúne história, memória, interatividade e mídia do grupo.

## 🎯 Intuito do Projeto

- Preservar e divulgar a história e a cultura popular amazônica (carimbó, retumbão, toada de boi, marujada).
- Apresentar o cortejo e o seu percurso (**Praça da República → Praça Waldemar Henrique**) de forma visual e interativa.
- Servir de vitrine oficial: agenda, álbum **Batalhão da Estrela**, galeria de registros, vídeo do percurso e redes sociais.
- Funcionar como material de consulta para público, turistas, pesquisadores e comunidade, com foco em acessibilidade.

## 🧭 Seções da Página

Início / banner → História + *Percurso das Décadas* → Registro (galeria com filtros e modal) → Agenda (programação + mapa do cortejo) → Álbum (**Batalhão da Estrela**) → Vídeo do percurso → Rodapé com redes sociais.

## ✨ Interatividade e Funcionalidades

- **Navegação:** Menu hambúrguer responsivo, botão voltar ao topo e *scroll spy* (destaca a secção ativa).
- **Animações no Scroll:** Revelação progressiva das secções via `IntersectionObserver`, respeitando `prefers-reduced-motion`.
- **Galeria Registro:** Filtros (*Todos*, *Essenciais*, *Ritmos*, *Gestos*), contador de itens e modal com navegação anterior / próximo.
- **Percurso das Décadas:** Trilha horizontal com *scroll snap*, setas, arraste, navegação por teclado e chapéu animado sincronizado.
- **Agenda e Mapa Interativo:** Acordeão de etapas + mapa SVG interativo (pontos clicáveis / teclado) e alternância para visualização esquemática.
- **Player de Vídeo Local:** Reprodução direta do vídeo do percurso (`assets/video/percurso.mp4`) com pôster extraído do próprio vídeo.

## 🛠️ Tecnologias e Design

- **HTML5 Semântico:** `header`, `nav`, `main`, `section`, `article`, `figure`, `dialog`, `footer`, SVG *inline*, atributos ARIA, *skip link*, `aria-live` e foco visível.
- **CSS3 Puro:** Variáveis (`:root`), Flexbox, CSS Grid, *media queries*, transições/animações e `prefers-reduced-motion`. Paleta em azul (`#0017e2`), amarelo (`#fcec05`) e branco.
- **JavaScript Vanilla (ES6+):** ~704 linhas sem dependências externas ou *build*.
- **Tipografia:** Google Fonts (**Shrikhand** para títulos e **Plus Jakarta Sans** para leitura).
- **Mídia e Ferramentas:** HTML5 Video local (`MP4`), Git/GitHub, VS Code + Live Server (porta `5502`) e `ffmpeg` (extração da capa do vídeo).

## 📁 Estrutura

```text
O-projeto-Arraial-do-Pavulagem/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── img/                  # Fotos, logo e capas (incluindo Batalhão da Estrela e percurso)
│   └── video/
│       └── percurso.mp4      # Vídeo local do percurso
├── .vscode/
│   └── settings.json
├── .gitignore
└── README.md