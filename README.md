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
- Menu lateral aberto pelo ícone de hambúrguer e fechado pelo botão ou ao escolher um link
- Seção "Who are we?" com texto de apresentação e fotos do restaurante
- Cardápio com categorias e carrossel de 10 pratos, com botões para avançar e voltar (mostra 4, 2 ou 1 prato conforme a largura da tela e também aceita arrastar com o dedo)
- Página de cardápio com o mesmo carrossel
- Seção de bebidas
- Apresentação da equipe
- Página de contato com formulário, validação dos campos obrigatórios e aviso de demonstração ao enviar

> Projeto de estudo: as categorias do cardápio são apenas visuais e o formulário de contato não envia a mensagem, só mostra um aviso.

## Imagens da aplicação

### Desktop

| Quem somos | Cardápio |
| --- | --- |
| ![Seção Who are we no desktop](docs/screenshots/desktop-quem-somos.jpg) | ![Cardápio no desktop](docs/screenshots/desktop-menu.jpg) |

| Bebidas | Equipe |
| --- | --- |
| ![Seção de bebidas no desktop](docs/screenshots/desktop-drinks.jpg) | ![Seção da equipe no desktop](docs/screenshots/desktop-equipe.jpg) |

| Contato |
| --- |
| ![Página de contato no desktop](docs/screenshots/desktop-contato.jpg) |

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

## Créditos das fotos

As fotos de bruschetta, minestrone, risoto, tiramisù e panna cotta vêm do [Wikimedia Commons](https://commons.wikimedia.org/) e foram recortadas para o formato dos cards:

| Prato | Autor | Licença |
| --- | --- | --- |
| [Bruschetta](https://commons.wikimedia.org/wiki/File:Bruschetta.jpg) | Popo le Chien | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Minestrone](https://commons.wikimedia.org/wiki/File:Minestrone_soup_(2).jpg) | Robert Judge | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [Risoto de camarão](https://commons.wikimedia.org/wiki/File:Risotto_de_gambas,_restaurant_Danieli_(Vienne,_Autriche).jpg) | Benoît Prieur | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Tiramisù](https://commons.wikimedia.org/wiki/File:Tiramisu_at_Italian_restaurant_in_Japan.jpg) | Syced | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Panna cotta](https://commons.wikimedia.org/wiki/File:ELDERFLOWER_PANNA_COTTA_-_The_Meeting_Place_2025-06-28.jpg) | Andy Li | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
