# 🎭 Arraial do Pavulagem

Site institucional e de apresentação do **Arraial do Pavulagem**, manifestação cultural de Belém do Pará, criada em 1987 por Ronaldo Silva e Júnior Soares e reconhecida como Patrimônio Cultural Imaterial.

O projeto consiste em uma página única, estática, acessível e responsiva, que reúne história, memória, interatividade e registros audiovisuais do grupo.

## 🎯 Objetivos do Projeto

- Preservar e divulgar a história e a cultura popular amazônica, incluindo carimbó, retumbão, toada de boi e marujada.
- Apresentar o cortejo e seu percurso, da Praça da República à Praça Waldemar Henrique, de forma visual e interativa.
- Reunir informações sobre a programação, o álbum Batalhão da Estrela, galerias de registros, vídeos e redes sociais.
- Oferecer um material de consulta para o público, turistas, pesquisadores e comunidade.
- Promover uma experiência digital acessível e responsiva.

## 🧭 Seções da Página

- **Início:** banner de apresentação do projeto.
- **História:** trajetória e importância cultural do Arraial do Pavulagem.
- **Percurso das Décadas:** linha do tempo interativa.
- **Registro:** galeria de imagens com filtros e modal.
- **Agenda:** programação e mapa interativo do cortejo.
- **Álbum:** apresentação do Batalhão da Estrela.
- **Vídeo do Percurso:** registro audiovisual do cortejo.
- **Rodapé:** informações e links para redes sociais.

## ✨ Interatividade e Funcionalidades

### Navegação
- Menu hambúrguer responsivo.
- Botão para voltar ao topo.
- Scroll Spy para destacar a seção ativa durante a navegação.

### Animações
- Revelação progressiva das seções com IntersectionObserver.
- Respeito à preferência `prefers-reduced-motion` para usuários que reduzem animações.

### Galeria de Registros
- Filtros por categorias: Todos, Essenciais, Ritmos e Gestos.
- Contador de imagens.
- Modal com navegação entre imagens anteriores e próximas.

### Percurso das Décadas
- Linha do tempo horizontal com scroll snap.
- Navegação por setas, arraste e teclado.
- Chapéu animado sincronizado com a navegação.

### Agenda e Mapa Interativo
- Acordeão com as etapas do cortejo.
- Mapa SVG interativo.
- Pontos clicáveis e acessíveis por teclado.
- Alternância para visualização esquemática.

### Vídeo do Percurso
- Player com reprodução de vídeo local em HTML5.
- Fotografia de capa extraída do próprio vídeo.

## 🛠️ Tecnologias e Ferramentas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica e acessível |
| CSS3 | Estilização, responsividade e animações |
| JavaScript (ES6+) | Interatividade e manipulação do DOM |
| SVG | Mapa interativo do percurso |
| Google Fonts | Tipografia Shrikhand e Plus Jakarta Sans |
| Git e GitHub | Versionamento e hospedagem do código |
| VS Code | Ambiente de desenvolvimento |
| Live Server | Execução local do projeto |
| FFmpeg | Extração da imagem de capa do vídeo |

**Destaques técnicos:**
- JavaScript Vanilla, com aproximadamente 704 linhas de código.
- Sem dependências externas ou ferramentas de build.
- CSS organizado com variáveis personalizadas em `:root`.
- Utilização de Flexbox, CSS Grid e Media Queries.
- Acessibilidade com atributos ARIA, skip link e indicadores de foco visíveis.

## 🎨 Identidade Visual

- **Azul:** `#0017e2`
- **Amarelo:** `#fcec05`
- **Branco:** `#ffffff`

A identidade visual foi inspirada nas cores e elementos culturais do Arraial do Pavulagem.

## ▶️ Como executar o projeto

O projeto não precisa de instalação de dependências ou processo de build. Basta ter um navegador e um editor de código.

**1. Clone o repositório**

Abra o terminal e execute:

```bash
git clone https://github.com/RafaelaSantosF/SEU-REPOSITORIO.git
```

**2. Entre na pasta do projeto**

```bash
cd O-projeto-Arraial-do-Pavulagem
```

**3. Abra no Visual Studio Code**

```bash
code .
```

**4. Execute o projeto**

Você pode utilizar a extensão **Live Server** no VS Code:

- Abra o arquivo `index.html`.
- Clique com o botão direito do mouse.
- Selecione **Open with Live Server**.
- O projeto será aberto automaticamente no navegador.

Também é possível abrir o arquivo `index.html` diretamente no navegador, embora o Live Server seja recomendado durante o desenvolvimento.

## 📁 Estrutura do Projeto

```text
O-projeto-Arraial-do-Pavulagem/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── assets/
│   ├── img/
│   │   └── Fotos, logos e capas
│   │
│   └── video/
│       └── percurso.mp4
│
├── .vscode/
│   └── settings.json
│
├── .gitignore
│
└── README.md
```

## 💻 Ambiente de Desenvolvimento

- Editor: Visual Studio Code.
- Navegador: Google Chrome.
- Servidor local: Live Server (porta 5502).
- Versionamento: Git e GitHub.

## 📌 Status do Projeto

Projeto desenvolvido como parte da construção do meu portfólio Front-end, com foco em HTML, CSS, JavaScript, acessibilidade, responsividade e interatividade.

---

**Desenvolvido por Rafaela Santos de Freitas** 💙💛

