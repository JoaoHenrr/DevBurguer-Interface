# 🍔 DevBurguer
 
Aplicação de delivery de hambúrguer com cardápio online, carrinho, pagamento com cartão e painel administrativo. Front-end e API publicados no Render.
 
> 🚧 Projeto desenvolvido com fins de estudo e portfólio.

## 🔗 Demonstração
 
| Parte | Link |
|---|---|
| 🌐 Interface (front-end) | [LINK_DO_PROJETO](https://devburguer-1.onrender.com/login) |


> ⏳ O Render pode levar cerca de 30 a 60 segundos para "acordar" a API no primeiro acesso, por estar no plano gratuito.


## 📸 Imagens
 
<!-- Layout sugerido: 1 imagem grande + 2 menores lado a lado -->
 
<p align="center">
  <img src="./devburguer-interface/src/img/telaLoginDevBurguer.png" alt="Tela inicial" width="48%">
  <img src="./devburguer-interface/src/img/telaHome.png" alt="Tela home" width="48%">
</p>
 
<p align="center">
  <img src="./devburguer-interface/src/img/telaCardapio.png" alt="Tela inicial" width="48%">
  <img src="./devburguer-interface/src/img/telaAdmin.png" alt="Tela home" width="48%">
</p>
 
Tela inicial /  Home  /  Cardápio  /  Painel de Admin

## ✨ Funcionalidades
 
**Para clientes**
- Cadastro e login com autenticação por token (JWT)
- Visualização do cardápio por categoria, com carrossel de categorias e de ofertas
- Carrinho de compras com ajuste de quantidades e cálculo do total
- Checkout com taxa de entrega fixa de R$ 5,00
- Pagamento com cartão via Stripe
- Acompanhamento dos próprios pedidos
 
**Para administradores**
- Cadastro de novos produtos com foto, preço, categoria e marcação de oferta
- Edição e listagem de produtos
- Painel de pedidos com filtro por status e atualização do andamento do pedido
- Remoção de pedidos


## 🛠️ Tecnologias
 
**Front-end (`devburguer-interface`)**
- React
- React Router para navegação
- Styled-components para estilização
- React Hook Form + Yup para formulários e validação
- Axios para comunicação com a API
- Stripe (`@stripe/react-stripe-js`) para pagamentos
- React Toastify para notificações e React Multi Carousel para os carrosséis
 
**Back-end (`dev-burguer-api`)**
- Node.js com Express 5
- PostgreSQL com Sequelize (produtos, categorias e usuários)
- MongoDB com Mongoose (pedidos)
- JWT para autenticação e Bcrypt para criptografia de senhas
- Multer para upload de imagens
- Yup para validação dos dados recebidos
- Stripe para criação de intenções de pagamento
 
**Infraestrutura**
- Render para hospedagem da interface e da API


## 🗂️ Estrutura do repositório
 
```
DevBurguer/
├── dev-burguer-api/          # API (back-end)
│   ├── src/
│   │   ├── app/
│   │   │   ├── controllers/  # Regras de cada rota
│   │   │   ├── middlewares/  # Autenticação e permissão de admin
│   │   │   ├── models/       # Modelos Sequelize (PostgreSQL)
│   │   │   └── schemas/      # Modelo Mongoose (pedidos)
│   │   ├── config/           # Banco, autenticação, Stripe e upload
│   │   ├── database/         # Conexões e migrations
│   │   ├── routes.js         # Todas as rotas da API
│   │   └── server.js         # Inicia o servidor na porta 3001
│   └── uploads/              # Imagens de produtos e categorias
└── devburguer-interface/     # Interface (front-end)
    └── src/
        ├── components/       # Componentes reutilizáveis
        ├── containers/       # Telas (Home, Cardápio, Carrinho, Admin...)
        ├── layouts/          # Layouts de usuário e de administrador
        ├── hooks/            # Contextos de usuário e de carrinho
        ├── routes/           # Definição das rotas do front
        ├── services/         # Configuração do Axios
        └── styles/           # Tema e estilos globais
```


## 🧠 O que aprendi com este projeto
 
- Organizar um back-end em camadas (rotas, controllers, models, middlewares)
- Trabalhar com dois bancos de dados, PostgreSQL e MongoDB, no mesmo projeto
- Proteger rotas com JWT e separar permissões de cliente e de administrador
- Integrar pagamentos com Stripe, calculando o valor sempre no servidor
- Fazer upload de arquivos e validar dados nas duas pontas
- Publicar uma aplicação completa em produção no Render
 
 
## 👨‍💻 Dev
 
Feito por **João Henrique** — [GitHub](https://github.com/JoaoHenrr)
