# Frontend - AlphaSystem

Este diretório contém a interface web da aplicação, desenvolvida com HTML5, CSS3 e Vanilla JavaScript. O projeto foi estruturado para ser servido estaticamente pelo backend (Node.js/Express) ou por qualquer servidor web padrão.

## 📂 Estrutura de Pastas

```text
/web
  ├── index.html           # Painel Principal (Produtos, Clientes, Pedidos)
  ├── login.html           # Tela de Login
  ├── README.md            # Este arquivo
  └── /assets
      ├── /css
      │   └── style.css    # Estilização Global (Glassmorphism + Dark Mode)
      └── /js
          ├── script.js    # Lógica do Painel Principal
          └── login.js     # Lógica de Autenticação
```

## 🚀 Como Rodar

Como o projeto foi integrado ao servidor Express na pasta `../server`, você **não** precisa de extensões como Live Server.

1.  Abra o terminal na pasta `server`.
2.  Inicie o servidor:
    ```bash
    npm start
    ```
3.  Acesse no navegador:
    **[http://localhost:3000](http://localhost:3000)**

## 🛠️ Funcionalidades Implementadas

### 1. Autenticação e Segurança

- **Redirect Automático:** Se tentar acessar o painel (`index.html`) sem estar logado, o sistema redireciona automaticamente para o Login.
- **Login Seguro:** Usa JWT (via Cookie HTTP-Only). O Frontend apenas dispara a requisição e valida o retorno.

### 2. Gestão de Produtos

- Listagem dinâmica vinda da API.
- Adicionar novos produtos.
- Editar e Excluir produtos existentes.

### 3. Gestão de Clientes

- CRUD completo de clientes (Nome e Email).

### 4. Gestão de Pedidos

- Associação de Clientes (`customerId`) e Produtos aos pedidos.
- **Busca Avançada:** Filtro dinâmico por ID de Produto ou ID de Cliente.

## 💻 Detalhes Técnicos

- **Design:** Estilo "Glassmorphism" com fundo escuro e elementos translúcidos.
- **Arquitetura:** SPA (Single Page Application) simplificada. O JavaScript manipula o DOM diretamente (`document.createElement`, `fetch`) sem frameworks pesados.
- **Comunicação:** Todas as requisições usam caminhos relativos (`/api/...`), garantindo que funcionem sem problemas de CORS quando servidas pelo mesmo domínio do backend.
