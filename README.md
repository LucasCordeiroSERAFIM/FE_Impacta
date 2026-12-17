# Cibo Gustoso

Página responsiva de um restaurante italiano fictício, desenvolvida durante as aulas de desenvolvimento front-end da Impacta. O projeto pratica HTML semântico, layout com Flexbox, media queries e manipulação do DOM, sem frameworks.

**[Ver demonstração online](https://lucascordeiroserafim.github.io/FE_Impacta/)**

![Banner da página inicial no desktop](docs/screenshots/desktop-banner.jpg)

## Tecnologias utilizadas

- **HTML5**: estrutura das páginas
- **CSS3**: Flexbox, variáveis CSS, media queries, transições e fontes locais com `@font-face`
- **JavaScript**: abertura e fechamento do menu lateral, sem bibliotecas
- **GitHub Pages**: hospedagem da demonstração

## Funcionalidades

- Layout adaptado para desktop e celular, com ajustes para telas de até 768 px
- Menu lateral no celular, aberto pelo ícone de hambúrguer e fechado pelo botão ou ao escolher um link
- Seção "Who are we?" com texto de apresentação e fotos do restaurante
- Cardápio com categorias, pratos e preços
- Seção de bebidas
- Apresentação da equipe
- Página de contato com formulário e validação nativa de campos obrigatórios

> Projeto de estudo: as categorias do cardápio são apenas visuais, o formulário não envia dados a um servidor e a página interna `pages/menu.html` ainda tem conteúdo provisório.

## Imagens da aplicação

### Desktop

| Quem somos | Cardápio |
| --- | --- |
| ![Seção Who are we no desktop](docs/screenshots/desktop-quem-somos.jpg) | ![Cardápio no desktop](docs/screenshots/desktop-menu.jpg) |

| Bebidas | Equipe |
| --- | --- |
| ![Seção de bebidas no desktop](docs/screenshots/desktop-drinks.jpg) | ![Seção da equipe no desktop](docs/screenshots/desktop-equipe.jpg) |

### Celular

| Menu lateral | Quem somos | Cardápio |
| --- | --- | --- |
| ![Menu lateral aberto no celular](docs/screenshots/mobile-menu-lateral.jpg) | ![Seção Who are we no celular](docs/screenshots/mobile-quem-somos.jpg) | ![Cardápio no celular](docs/screenshots/mobile-menu.jpg) |

## Como executar

Não há dependências para instalar. Basta ter o Git e um navegador.

1. Clone o repositório:

   ```bash
   git clone https://github.com/LucasCordeiroSERAFIM/FE_Impacta.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd FE_Impacta
   ```

3. Abra o arquivo `index.html` no navegador.

Se preferir recarregar a página automaticamente ao editar, use a extensão **Live Server** do VS Code: clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Estrutura do projeto

```text
FE_Impacta/
├── index.html          # Página inicial
├── pages/              # Páginas de cardápio e contato
├── style/              # Folhas de estilo
├── js/                 # Scripts
├── images/             # Imagens usadas no site
├── fonts/              # Fontes locais
└── docs/screenshots/   # Imagens deste README
```

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
