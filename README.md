# 🚀 TaskManager - Full Stack (ASP.NET Web API + React)

Este é um sistema de gerenciamento de tarefas completo, desenvolvido para demonstrar habilidades em C# no Backend e React no Frontend. O projeto utiliza uma arquitetura RESTful e persiste dados em um banco SQLite.

## 🛠️ Tecnologias Utilizadas

### Backend
- **C# / .NET 10**: Framework principal.
- **ASP.NET Core Web API**: Criação dos endpoints REST.
- **Entity Framework Core**: ORM para comunicação com o banco de dados.
- **SQLite**: Banco de dados relacional leve.
- **Swagger/OpenAPI**: Documentação e testes da API.

### Frontend
- **React (Vite)**: Biblioteca para interface do usuário.
- **Axios**: Cliente HTTP para consumo da API.
- **JavaScript/JSX**: Lógica e estruturação de componentes.

## 📋 Funcionalidades (CRUD)
- [x] **Create**: Adicionar novas tarefas através da interface.
- [x] **Read**: Listagem dinâmica de tarefas vindas do banco de dados.
- [x] **Update**: Marcar tarefas como concluídas ou pendentes.
- [x] **Delete**: Excluir tarefas permanentemente.

## 🔧 Como rodar o projeto

### Pré-requisitos
- .NET SDK (Versão 10 ou superior)
- Node.js e npm

### 1. Preparando o Backend
1. Navegue até a pasta `TaskManager.API`.
2. Execute o comando para criar o banco de dados:
   ```bash
   dotnet ef database update
3. Inicie a API:
    ```bash
    dotnet run
2. Preparando o Frontend
- Navegue até a pasta frontend.
- Instale as dependências:
    ```Bash
    npm install
- Inicie o servidor de desenvolvimento:
    ```Bash
    npm run dev
### Desenvolvido por Hugo Nascimento Gonçalves
- https://www.linkedin.com/in/hugo-nascimento-gon%C3%A7alves-973b29362/