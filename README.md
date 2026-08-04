TODO de tarefas

Como rodar:
Configuração de variáveis de ambiente:

`

# Valor ao usar docker: "http://localhost:80/api"

# Valor ao caso não use: "http://localhost:8080"

VITE_BACKEND_URL="ADICIONAR"

`

para rodar todos os containers, baixe o repositório e rode 'docker compose up'

arquitetura de pastar front end:
/routes: pasta para adicionar as páginas do projeto.

/features: pasta para adicionar código relacionado a uma certa entidade a ser manipulada na aplicação

- //services:configuração de api
- //hooks:configuração do reactquery para usar via hook no frontend
- //types: tipagens geral da entidade
- //consts: constantes de uso da entidade

/shared: código relacionado a modelos compartilhados, configurações de variáveis, contantes gerais, configuração de chamada de api, etc.

usando react query e router para cache do conteúdo no frontend, para economizar requisições ao backend e ter uma melhor formalização de rotas

uso de shadcn para componentes gerais

# backend

go usando gin

usando docker para rodar o projeto inteiro
usando nginx no docker para centralizar a url

portas com nginx: 80
portas sem nginx: 8080 para backend e 5173 para frontend
