# TODO - Gerenciador de Tarefas

Aplicação de gerenciamento de tarefas com quadro Kanban.

## User Flow

![user-flow](docs/user-flow-v2.png)

## Data Flow

![data-flow](docs/data-flow-v2.png)

## Funcionalidades

- Cadastro de tarefas
- Edição de tarefas
- Exclusão de tarefas
- Alteração de status
- Quadro Kanban com Drag & Drop

## Tecnologias

### Frontend

- React
- TypeScript
- TanStack Router
- TanStack Query (React Query)
- Shadcn/UI
- Tailwind CSS
- DnD Kit (Drag and Drop)

### Backend

- Go
- Gin

### Infraestrutura

- Docker
- Docker Compose
- Nginx

---

## Como executar

### 1. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta do frontend.

**Utilizando Docker:**

```env
VITE_BACKEND_URL="http://localhost:80/api"
```

**Executando sem Docker:**

```env
VITE_BACKEND_URL="http://localhost:8080"
```

### 2. Execute os containers

Na raiz do projeto, execute:

```bash
docker compose up
```

Isso iniciará: Frontend, Backend e Nginx.

---

## Portas e endpoints

| Serviço  | Sem Docker | Com Docker (via Nginx) |
| -------- | ---------: | ---------------------: |
| Frontend |   **5173** |                 **80** |
| Backend  |   **8080** |             **80/api** |

### Endpoints da API

| Método   | Rota              | Descrição            |
| -------- | ----------------- | -------------------- |
| `GET`    | `/api/tasks`      | Lista todas as tasks |
| `POST`   | `/api/tasks`      | Cria uma task        |
| `PUT`    | `/api/tasks/{id}` | Atualiza uma task    |
| `DELETE` | `/api/tasks/{id}` | Deleta uma task      |

### Modelo de dados

```typescript
type Task = {
  id: number; // 1
  title: string; // Deploy do repositório
  description: string; // Realizar deploy na AWS
  status: "to_do" | "in_progress" | "done"; // "to_do
};
```

---

## Estrutura do Frontend (Package by Feature)

src
├── features
└── shared

### `features`

Código organizado por domínio/entidade da aplicação:

feature
├── components <i># Componentes específicos daquela feature</i>
├── hooks <i># Hooks que encapsulam regras de negócio e integrações com o React Query</i>
├── services <i># Responsáveis pelas chamadas da API</i>
├── types <i># Tipos e interfaces utilizados pela feature</i>
└── consts <i># Constantes relacionadas à entidade</i>

### `shared`

Contém recursos reutilizáveis por toda a aplicação:

- componentes compartilhados
- configuração da API
- utilitários
- constantes globais
- configurações da aplicação
- helpers

---

## Bibliotecas principais

### React Query

Utilizado para:

- cache automático das requisições
- sincronização dos dados com o servidor
- atualização otimista
- redução do número de chamadas à API

### Shadcn/UI

Biblioteca utilizada para os componentes visuais da aplicação, permitindo alta personalização mantendo consistência na interface.
