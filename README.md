# TODO - Gerenciador de Tarefas

Aplicação de gerenciamento de tarefas desenvolvida com **React** no frontend e **Go (Gin)** no backend.

O projeto utiliza **Docker** para facilitar a execução do ambiente completo, além de **Nginx** como proxy reverso para unificar o acesso aos serviços.

---

# Tecnologias

## Frontend

- React
- TypeScript
- TanStack Router
- TanStack Query (React Query)
- Shadcn/UI
- Tailwind CSS
- DnD Kit (Drag and Drop)

## Backend

- Go
- Gin

## Infraestrutura

- Docker
- Docker Compose
- Nginx

---

# Como executar

## 1. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta do frontend.

### Utilizando Docker

```env
VITE_BACKEND_URL="http://localhost:80/api"
```

### Executando sem Docker

```env
VITE_BACKEND_URL="http://localhost:8080"
```

---

## 2. Execute os containers

Na raiz do projeto, execute:

```bash
docker compose up
```

Isso iniciará:

- Frontend
- Backend
- Nginx

---

# Portas

## Utilizando Docker + Nginx

| Serviço   |  Porta |
| --------- | -----: |
| Aplicação | **80** |

---

## Executando sem Docker

| Serviço  |    Porta |
| -------- | -------: |
| Backend  | **8080** |
| Frontend | **5173** |

---

# Estrutura do Frontend

```
src
├── routes
├── features
└── shared
```

## routes

Contém todas as páginas da aplicação utilizando o TanStack Router.

## features

Código organizado por domínio/entidade da aplicação.

Cada feature pode conter:

```
feature
├── components
├── hooks
├── services
├── types
└── consts
```

### components

Componentes específicos daquela feature.

### hooks

Hooks que encapsulam regras de negócio e integrações com o React Query.

### services

Responsáveis pelas chamadas da API.

### types

Tipos e interfaces utilizados pela feature.

### consts

Constantes relacionadas à entidade.

---

## shared

Contém recursos reutilizáveis por toda a aplicação, como:

- componentes compartilhados;
- configuração da API;
- utilitários;
- constantes globais;
- configurações da aplicação;
- helpers.

---

# Arquitetura

## React Query

O projeto utiliza o **TanStack Query** para:

- cache automático das requisições;
- sincronização dos dados com o servidor;
- atualização otimista;
- redução do número de chamadas à API.

---

## Shadcn/UI

Biblioteca utilizada para os componentes visuais da aplicação, permitindo alta personalização mantendo consistência na interface.

---

# Funcionalidades

- Cadastro de tarefas
- Edição de tarefas
- Exclusão de tarefas
- Alteração de status
- Quadro Kanban com Drag & Drop
- Atualização automática do cache utilizando React Query

---

# Backend

O backend foi desenvolvido em **Go** utilizando o framework **Gin**, expondo uma API REST consumida pelo frontend.

Quando executado com Docker, o **Nginx** centraliza o acesso aos serviços por meio de uma única URL, simplificando a comunicação entre frontend e backend.

---

# Decisões Técnicas

- Utilização do TanStack Query para gerenciamento de cache e sincronização com a API.
- Organização do frontend por features para facilitar escalabilidade e manutenção.
- Utilização do TanStack Router para rotas tipadas.
- Utilização do Shadcn/UI para acelerar o desenvolvimento de componentes reutilizáveis.
- Docker Compose para padronizar o ambiente de desenvolvimento.
- Nginx como proxy reverso para centralizar o acesso ao frontend e backend.

---

# Limitações

- Os dados são armazenados em memória, sendo perdidos ao reiniciar o backend.
- Não há autenticação de usuários.
- Não existe paginação ou busca de tarefas.

---

# Melhorias Futuras

- Persistência utilizando banco de dados.
- Autenticação e autorização.
- Filtros e pesquisa.
- Testes automatizados.
- Responsividade para dispositivos móveis.
