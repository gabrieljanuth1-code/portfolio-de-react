# Portfólio de Gabriel Januth

Portfólio pessoal em estilo **scrapbook** (colagem): letras recortadas de revista, bilhetes de papel presos com fita, fundo de papel amassado e ilustrações antigas que entram voando pela tela.

Feito para a matéria de **Interfaces Dinâmicas e Reativas** do curso de Engenharia de Computação da Universidade Ceuma.


## Prints

### Computador

| Início | Projetos | Repositórios |
|---|---|---|
| ![Início no computador](docs/prints/inicio-desktop.jpg) | ![Projetos no computador](docs/prints/projetos-desktop.jpg) | ![Repositórios no computador](docs/prints/repositorios-desktop.jpg) |

### Celular

| Início | Projetos | Repositórios |
|---|---|---|
| ![Início no celular](docs/prints/inicio-mobile.jpg) | ![Projetos no celular](docs/prints/projetos-mobile.jpg) | ![Repositórios no celular](docs/prints/repositorios-mobile.jpg) |

## Escopo do projeto

O que o portfólio precisa ter, e onde cada parte está:

| Página / parte | Endereço | O que mostra |
|---|---|---|
| **Início** | `/` | Nome em letras recortadas, foto estilo polaroid, "sobre mim", o que estou estudando e a cena do mar (bobo da corte nas pedras e a onda entrando pela tela) |
| **Projetos** | `/projetos` | O homem e a mulher com os pombos entrando voando, o jogo **Incolor** (Godot, 2 prêmios na Guilda Jam 2026, link para o itch.io) e o web app **Mapa Ceuma** |
| **Repositórios** | `/repositorios` | Meus repositórios buscados ao vivo na **API pública do GitHub** |
| Página 404 | qualquer outro | Aviso de "página não encontrada" com link para voltar |
| Header (todas as páginas) | — | Título "Portfólio", menu com as 3 páginas (`Link` do React Router) e botão de tema claro/escuro |
| Footer (todas as páginas) | — | Contato (celular e e-mail) e o gatinho dizendo "miau!" |
| Carrossel (todas as páginas) | — | Linguagens que conheço; só anda quando a rodinha do mouse gira para baixo |

## Tecnologias

| Tecnologia | Para que foi usada |
|---|---|
| [React](https://react.dev) | Componentes, estado (`useState`), efeitos (`useEffect`, `useRef`) e Context API |
| [React Router](https://reactrouter.com) | Rotas, Layout com `<Outlet />` e menu com `<Link>` |
| [Tailwind CSS](https://tailwindcss.com) | Todo o estilo, com classes direto no JSX |
| [Vite](https://vite.dev) | Servidor de desenvolvimento e build de produção |
| [API do GitHub](https://docs.github.com/pt/rest/repos/repos#list-repositories-for-a-user) | Lista de repositórios, buscada com `fetch` no `services/api.js` |
| `localStorage` | Guarda o tema escolhido (claro ou escuro) no navegador |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Linter que procura erros e avisos no código |

## Estrutura das pastas

```
src/
├── main.jsx              # liga o React, o BrowserRouter e o TemaProvider
├── App.jsx               # as rotas do site (todas dentro do Layout)
├── index.css             # liga o Tailwind e define as cores dos temas claro e escuro
│
├── pages/                # uma página para cada rota
│   ├── Inicio.jsx
│   ├── Projetos.jsx
│   ├── Repositorios.jsx  # usa o services/api.js
│   └── NaoEncontrada.jsx # página 404
│
├── components/           # peças reutilizáveis
│   ├── Layout.jsx        # Header + <Outlet /> (a página atual) + Footer
│   ├── Header.jsx        # título "Portfólio", menu e botão de tema
│   ├── Footer.jsx        # contato e o gato
│   ├── Botao.jsx         # componente base de botão (<button>)
│   ├── BotaoLink.jsx     # mesmo visual do Botao, mas é um link
│   ├── Cartao.jsx        # componente base de cartão (bilhete com fita)
│   ├── CartaoProjeto.jsx Carrossel.jsx Fita.jsx Gato.jsx NomeRecortado.jsx Voador.jsx
│
├── sections/             # partes grandes da página inicial
│   ├── SobreMim.jsx  Mar.jsx  Encontro.jsx
│
├── services/
│   └── api.js            # função buscarRepositorios() com o fetch da API do GitHub
│
├── contexts/
│   └── TemaContext.jsx   # tema claro/escuro, salvo no localStorage
│
└── hooks/
    └── useVisivel.js     # avisa quando um elemento aparece na tela (para as animações)

public/
├── imagens/              # fotos, recortes e ilustrações
└── mapa-ceuma.html       # o projeto Mapa Ceuma, aberto pelo botão do cartão
```

## Como funciona o tema claro/escuro

1. O `TemaContext.jsx` guarda o tema num `useState` e entrega para o site todo pelo **Context API**. Assim, qualquer componente pode usar `useTema()` sem receber props.
2. O botão do Header chama `alternarTema()`.
3. Um `useEffect` coloca (ou tira) a classe `dark` no `<html>` e salva a escolha no `localStorage`.
4. No `index.css`, a classe `.dark` troca o valor das cores (`--color-creme`, `--color-tinta`...). Como todas as classes do Tailwind usam essas cores, o site inteiro muda de uma vez.

## Como rodar no seu computador

Precisa ter o [Node.js](https://nodejs.org) **22.22 ou mais novo** e o [Git](https://git-scm.com) instalados.

```bash
# 1. Baixar o projeto
git clone https://github.com/gabrieljanuth1-code/repositorio-de-react.git

# 2. Entrar na pasta
cd repositorio-de-react

# 3. Instalar as bibliotecas
npm install

# 4. Rodar (abra o endereço que aparecer no terminal, normalmente http://localhost:5173)
npm run dev
```

O site só funciona enquanto o terminal com o `npm run dev` estiver aberto.

### Outros comandos

```bash
npm run build    # gera a versão de produção na pasta dist
npm run lint     # procura erros e avisos no código
npm run preview  # abre a versão de produção para testar
```

## Preparação para o deploy

O arquivo [`vercel.json`](vercel.json) já está pronto para a publicação na Vercel. Ele manda todos os endereços para o `index.html`, para que abrir um link direto como `/projetos` não dê erro 404 (o React Router é quem escolhe a página, no navegador).

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

vou fazer domingo juan se voce ver por favor nao briga cmg eu to cansado :(

## Créditos

- Letras recortadas, ilustrações e fotos de fundo: imagens de referência coletadas para o estilo scrapbook, usadas apenas para fins acadêmicos.
- Fontes: [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text) e [Caveat](https://fonts.google.com/specimen/Caveat), do Google Fonts e pinterest.
