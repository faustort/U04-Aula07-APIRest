# API RESTful com Node.js e Express - Produtos

## 🎓 Contexto Educacional

Este projeto foi desenvolvido como **exemplo de aula prática** para a disciplina **Desenvolvimento Web Avançado** do curso de **Análise e Desenvolvimento de Sistemas** da **Universidade Positivo**.

### Duração da Aula
10 minutos de live coding

### Objetivos de Aprendizagem (Competências)

Ao final desta aula, o estudante será capaz de:

- **Conceitual**: Distinguir a semântica dos métodos HTTP (GET, POST, PUT, DELETE) e aplicar corretamente os Status Codes (2xx, 4xx, 5xx)
- **Procedimental**: Implementar rotas funcionais em uma API utilizando Express.js que respondam a requisições de clientes (Insomnia/Front-end)
- **Atitudinal**: Valorizar a padronização de código (Clean Code) e a clareza na comunicação da API (tratamento de erros amigável)

---

## 📋 Conteúdo Programático

### Tópicos Abordados
1. ✅ Revisão Rápida: O ciclo Request/Response
2. ✅ O Padrão REST: O que torna uma API "RESTful"? (Recursos vs. Ações)
3. ✅ Configuração do servidor Express
4. ✅ Criando endpoints de listagem (GET)
5. ✅ Criando endpoints de criação (POST) e uso do body-parser (JSON)
6. ✅ Retornando códigos corretos: 200 OK vs 201 Created vs 204 No Content
7. ✅ Tratamento de erros e status codes 4xx/5xx
8. ✅ Separação de responsabilidades (Clean Code) com helpers.js

---

## Como Rodar

### Pré-requisitos
- **Node.js** instalado na máquina (versão 14.0.0 ou superior)
- **npm** (Node Package Manager)

### Passos para Executar

```bash
# 1. Navegue até a pasta do projeto
cd api-rest-node-express-aula

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start
```

Você verá uma mensagem de boas-vindas no terminal:
```
╔══════════════════════════════════════════════════════════╗
║         Servidor iniciado com sucesso                   ║
║                                                          ║
║  Acesse a API em: http://localhost:3000                 ║
║  Documentação: http://localhost:3000/                   ║
║  Produtos: http://localhost:3000/api/v1/products        ║
║                                                          ║
║  Pressione CTRL + C para parar o servidor               ║
╚══════════════════════════════════════════════════════════╝
```

---

## 📚 Tecnologias Usadas

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **Node.js** | 14+ | Ambiente de execução JavaScript no servidor |
| **Express** | ^4.18.2 | Framework web minimalista para criar APIs |
| **Nodemon** | ^3.0.2 | Monitora mudanças e reinicia servidor automaticamente |

---

## 📁 Estrutura de Pastas Explicada

```
api-rest-node-express-aula/
│
├── app.js                 # 🎯 Ponto de entrada - configuração central
├── helpers.js             # 🧰 Funções utilitárias (validação, busca, etc)
├── package.json          # Dependências e scripts
├── README.md             # Documentação
│
├── routes/
│   └── products.js        # 🛣️  Todas as rotas relacionadas a produtos
│
└── data/
    └── products.js        # 💾 Base de dados simulada com produtos
```

### Explicação Detalhada

#### `app.js` - Configuração Central
- Importa Express e inicializa o servidor
- Define **middleware** (processadores de requisições)
- Carrega as **rotas** da aplicação
- Implementa **tratamento de erros global**

#### `helpers.js` - Funções Utilitárias (Clean Code)
Implementa o princípio **"Separação de Responsabilidades"**:
- `validarProduto()` - Valida dados de entrada
- `buscarProdutoPorId()` - Busca um produto
- `gerarProximoId()` - Gera próximo ID (simula auto-increment)
- `criarNovoProduto()` - Cria objeto de produto
- `formatarSucesso()` - Padroniza respostas bem-sucedidas
- `formatarErro()` - Padroniza respostas de erro

#### `routes/products.js` - Todas as Rotas
Implementa os 5 endpoints REST padrão + bônus:

#### `data/products.js` - Base de Dados Simulada
Array com 5 produtos de exemplo. Em produção, seria um banco real.

#### `package.json` - Configuração do Projeto
Define dependências, versão e scripts

---

## 🔗 Endpoints da API

### 1. GET /api/v1/products (Listar Todos)
Retorna todos os produtos.

**Request:**
```bash
GET http://localhost:3000/api/v1/products
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Lista de produtos recuperada com sucesso!",
  "quantidade": 5,
  "dados": [
    {
      "id": 1,
      "nome": "Notebook Dell",
      "preco": 3500.00,
      "categoria": "Eletrônicos",
      "estoque": 15
    },
    {
      "id": 2,
      "nome": "Mouse Logitech",
      "preco": 85.00,
      "categoria": "Periféricos",
      "estoque": 50
    },
    ...
  ]
}
```

---

### 2. GET /api/v1/products/:id (Buscar por ID)
Retorna um produto específico.

**Request:**
```bash
GET http://localhost:3000/api/v1/products/1
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Produto com ID 1 encontrado com sucesso!",
  "dados": {
    "id": 1,
    "nome": "Notebook Dell",
    "preco": 3500.00,
    "categoria": "Eletrônicos",
    "estoque": 15
  }
}
```

**Response (404 Not Found) - se ID não existe:**
```json
{
  "sucesso": false,
  "mensagem": "Produto com ID 999 não encontrado",
  "status": 404
}
```

---

### 3. POST /api/v1/products (Criar Novo)
Cria um novo produto e retorna com status **201 Created**.

**Request:**
```bash
POST http://localhost:3000/api/v1/products
Content-Type: application/json

{
  "nome": "Webcam HD",
  "preco": 180.00,
  "categoria": "Periféricos",
  "estoque": 20
}
```

**Response (201 Created):**
```json
{
  "sucesso": true,
  "mensagem": "Produto criado com sucesso!",
  "quantidade": 1,
  "dados": {
    "id": 6,
    "nome": "Webcam HD",
    "preco": 180.00,
    "categoria": "Periféricos",
    "estoque": 20
  }
}
```

**Response (400 Bad Request) - dados inválidos:**
```json
{
  "sucesso": false,
  "mensagem": "Nome é obrigatório e deve ser um texto",
  "status": 400
}
```

---

### 4. PUT /api/v1/products/:id (Atualizar)
Atualiza um produto existente completo.

**Request:**
```bash
PUT http://localhost:3000/api/v1/products/1
Content-Type: application/json

{
  "nome": "Notebook Dell XPS",
  "preco": 4200.00,
  "categoria": "Computadores",
  "estoque": 10
}
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Produto atualizado com sucesso!",
  "quantidade": 1,
  "dados": {
    "id": 1,
    "nome": "Notebook Dell XPS",
    "preco": 4200.00,
    "categoria": "Computadores",
    "estoque": 10
  }
}
```

---

### 5. DELETE /api/v1/products/:id (Deletar)
Deleta um produto existente.

**Request:**
```bash
DELETE http://localhost:3000/api/v1/products/1
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Produto com ID 1 deletado com sucesso!",
  "dados": {
    "id": 1,
    "nome": "Notebook Dell",
    "preco": 3500.00,
    "categoria": "Eletrônicos",
    "estoque": 15
  }
}
```

---

### 6. GET /api/v1/categoria/:nome (Filtro Bônus)
Filtra produtos por categoria.

**Request:**
```bash
GET http://localhost:3000/api/v1/categoria/Periféricos
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Encontrados 2 produto(s) na categoria \"Periféricos\"",
  "quantidade": 2,
  "dados": [
    {
      "id": 2,
      "nome": "Mouse Logitech",
      "preco": 85.00,
      "categoria": "Periféricos",
      "estoque": 50
    },
    {
      "id": 3,
      "nome": "Teclado Mecânico",
      "preco": 450.00,
      "categoria": "Periféricos",
      "estoque": 30
    }
  ]
}
```

---

### 7. GET /api/v1/em-estoque (Em Estoque Bônus)
Retorna apenas produtos com estoque disponível.

**Request:**
```bash
GET http://localhost:3000/api/v1/em-estoque
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "5 produto(s) disponível(is) em estoque",
  "quantidade": 5,
  "dados": [
    {
      "id": 1,
      "nome": "Notebook Dell",
      "preco": 3500.00,
      "categoria": "Eletrônicos",
      "estoque": 15
    },
    ...
  ]
}
```

---

## 🧪 Como Testar

### Opção 1: Navegador (Apenas GET)
```
http://localhost:3000/api/v1/products
http://localhost:3000/api/v1/products/1
http://localhost:3000/api/v1/categoria/Periféricos
http://localhost:3000/api/v1/em-estoque
```

### Opção 2: Terminal (curl)
```bash
# GET - Listar todos
curl http://localhost:3000/api/v1/products

# GET - Buscar por ID
curl http://localhost:3000/api/v1/products/1

# POST - Criar novo
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"nome":"Monitor Samsung","preco":900.00,"categoria":"Monitores","estoque":5}'

# PUT - Atualizar
curl -X PUT http://localhost:3000/api/v1/products/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Notebook Positivo","preco":2800.00,"categoria":"Eletrônicos","estoque":12}'

# DELETE - Deletar
curl -X DELETE http://localhost:3000/api/v1/products/1
```

### Opção 3: Insomnia ou Postman (Recomendado)
1. Crie uma nova requisição
2. Escolha o método (GET, POST, PUT, DELETE)
3. Informe a URL
4. Para POST/PUT, adicione o body em JSON
5. Clique "Send"

---

## Tabela de Status Codes

| Código | Significado | Quando Usar | Exemplo |
|--------|-----------|-----------|---------|
| **200** | OK | Sucesso com resposta | GET bem-sucedido |
| **201** | Created | Novo recurso criado | POST bem-sucedido |
| **204** | No Content | Sucesso sem resposta | DELETE bem-sucedido (opcional) |
| **400** | Bad Request | Erro do cliente (dados inválidos) | JSON malformado, campo obrigatório vazio |
| **404** | Not Found | Recurso não existe | GET /products/999 (ID não existe) |
| **500** | Server Error | Erro do servidor não tratado | Falha inesperada no servidor |

---

## 🏗️ Padrão REST Explicado

### O que é REST?
**REST** (Representational State Transfer) é um padrão arquitetural que usa **métodos HTTP** para indicar **ações sobre RECURSOS**.

### Paradigma Antigo (❌ Não RESTful)
```
GET  /criarProduto
GET  /deletarProduto?id=1
POST /atualizarProduto
```

### Paradigma Moderno (✅ RESTful)
```
POST   /products          → Criar
GET    /products          → Listar
GET    /products/1        → Obter um
PUT    /products/1        → Atualizar
DELETE /products/1        → Deletar
```

### Conceitos-Chave
- **Recurso**: Coisa que a API gerencia (produtos, usuários, comentários, etc)
- **Método HTTP**: Ação que você deseja fazer (GET=ler, POST=criar, PUT=atualizar, DELETE=apagar)
- **URI**: Endereço do recurso (/products, /products/1, etc)

---

## 💡 Princípios de Clean Code Aplicados

### 1. Separação de Responsabilidades
✅ Cada arquivo tem uma função clara:
- `app.js`: Configuração
- `routes/products.js`: Rotas
- `helpers.js`: Lógica reutilizável
- `data/products.js`: Dados

### 2. DRY (Don't Repeat Yourself)
✅ Funções reutilizáveis em `helpers.js`:
- `buscarProdutoPorId()` usada em GET, PUT, DELETE
- `validarProduto()` usada em POST e PUT
- `formatarSucesso()` / `formatarErro()` padronizam respostas

### 3. Nomes Claros e Significativos
✅ Nomes descritivos:
- `validarProduto()` em vez de `validar()`
- `buscarProdutoPorId()` em vez de `buscar()`
- `gerarProximoId()` em vez de `nextId()`

### 4. Comentários Didáticos
✅ Comentários explicam **por quê**, não **o quê**

### 5. Tratamento de Erros
✅ Erros tratados amigavelmente:
- Status codes corretos (400, 404, 500)
- Mensagens claras para o usuário
- Validação de entrada antes de processar

### 6. Padronização de Respostas
✅ Todas as respostas seguem padrão:
```json
{
  "sucesso": true/false,
  "mensagem": "...",
  "dados": {...},
  "status": 200
}
```

---

## 🎯 Desafios Sugeridos para Pós-Aula

### Code Challenge 1: DELETE (Obrigatório)
Você chegou vendo a aula até o PUT. Implemente o **DELETE /api/v1/products/:id** no arquivo `routes/products.js`.

**Dica**: Use `array.splice()` para remover um elemento do array.

---

### Code Challenge 2: Validação Avançada
Melhore a validação em `helpers.js`:
- Validar preço mínimo (ex: não permitir menores que 10)
- Validar categoria contra lista pré-aprovada
- Limitar tamanho máximo do nome

---

### Code Challenge 3: Filtro Avançado
Implementar busca com filtros múltiplos:
```
GET /api/v1/products/filtro?preco_min=100&preco_max=500&categoria=Periféricos
```

---

### Code Challenge 4: Ordenação
Implementar ordenação de produtos:
```
GET /api/v1/products?orderBy=preco&order=asc
GET /api/v1/products?orderBy=nome&order=desc
```

---

### Code Challenge 5: Persistência
Salvar dados em arquivo JSON usando `fs` (file system)

---

### Code Challenge 6: Banco de Dados Real
Conectar a um banco de dados real:
- MongoDB + Mongoose
- PostgreSQL + Sequelize
- Firebase

---

## Referências e Leitura

### Material Pré-Aula (App Duda)
- "O que é REST?" - Conceitos fundamentais
- "HTTP Status Codes" - Tabela de status
- "Express.js Basics" - Primeiros passos

### Documentação Oficial
- [Express.js](https://expressjs.com/)
- [HTTP Status Codes - MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status)
- [REST API Design - RESTful API Tutorial](https://restfulapi.net/)

### Ferramentas Recomendadas
- [Insomnia](https://insomnia.rest/) - Testar APIs
- [Postman](https://www.postman.com/) - Testar APIs
- [VS Code REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) - Extensão VS Code

---

## 🎓 Próximos Tópicos (Aulas Futuras)

1. **Banco de Dados**: Conectar MongoDB/PostgreSQL
2. **Autenticação**: JWT (JSON Web Tokens)
3. **Validação Avançada**: Joi, Yup
4. **Testes Automatizados**: Jest, Mocha
5. **Deploy**: Heroku, AWS, Railway
6. **Documentação Automática**: Swagger/OpenAPI

---

## 📞 Dúvidas Frequentes

**P: Por que usar status 201 em POST em vez de 200?**  
R: 201 explicitamente indica que um novo recurso foi criado, permitindo que clientes saibam fazer algo especial (como redirecionar).

**P: Qual a diferença entre PUT e PATCH?**  
R: PUT substitui o recurso inteiro, PATCH atualiza apenas campos específicos. Não implementamos PATCH aqui.

**P: Por que separar helpers.js?**  
R: Separação de responsabilidades. Torna testes mais fáceis e código mais reutilizável.

**P: E se eu tiver 1000 produtos?**  
R: Em produção, usaríamos um banco de dados. Aqui simulamos com array para fins educacionais.

---

## 📄 Licença

MIT - Livre para uso em fins educacionais

---

## 👨‍🏫 Desenvolvido para

**Universidade Positivo**  
**Disciplina**: Desenvolvimento Web Avançado  
**Curso**: Análise e Desenvolvimento de Sistemas  
**Duração da Aula**: 10 minutos de live coding  

**Alunos**: Use este código como referência. Adapte, modifique e crie suas próprias versões!

---

**Última atualização**: Dezembro de 2025

## 🎓 Contexto Educacional

Este projeto foi desenvolvido como **exemplo de aula prática** para a disciplina **Desenvolvimento Web Avançado** do curso de **Análise e Desenvolvimento de Sistemas** da **Universidade Positivo**.

### Duração da Aula
⏱️ **10 minutos** de live coding

### Objetivos de Aprendizagem (Competências)

Ao final desta aula, o estudante será capaz de:

- **Conceitual**: Distinguir a semântica dos métodos HTTP (GET, POST, PUT, DELETE) e aplicar corretamente os Status Codes (2xx, 4xx, 5xx)
- **Procedimental**: Implementar rotas funcionais em uma API utilizando Express.js que respondam a requisições de clientes (Insomnia/Front-end)
- **Atitudinal**: Valorizar a padronização de código (Clean Code) e a clareza na comunicação da API (tratamento de erros amigável)

---

## 📋 Conteúdo Programático

### Tópicos Abordados
1. ✅ Revisão Rápida: O ciclo Request/Response
2. ✅ O Padrão REST: O que torna uma API "RESTful"? (Recursos vs. Ações)
3. ✅ Configuração do servidor Express
4. ✅ Criando endpoints de listagem (GET)
5. ✅ Criando endpoints de criação (POST) e uso do body-parser (JSON)
6. ✅ Retornando códigos corretos: 200 OK vs 201 Created vs 204 No Content
7. ✅ Tratamento de erros e status codes 4xx/5xx
8. ✅ Separação de responsabilidades (Clean Code) com helpers.js

---

## 🚀 Como Rodar

### Pré-requisitos
- **Node.js** instalado na máquina (versão 14.0.0 ou superior)
- **npm** (Node Package Manager)

### Passos para Executar

```bash
# 1. Navegue até a pasta do projeto
cd api-rest-node-express-aula

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start
```

Você verá uma mensagem de boas-vindas no terminal:
```
╔══════════════════════════════════════════════════════════╗
║         Servidor iniciado com sucesso! 🚀               ║
║                                                          ║
║  Acesse a API em: http://localhost:3000                 ║
║  Documentação: http://localhost:3000/                   ║
║  Usuários: http://localhost:3000/api/v1/users           ║
║                                                          ║
║  Pressione CTRL + C para parar o servidor               ║
╚══════════════════════════════════════════════════════════╝
```

---

## 📚 Tecnologias Usadas

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **Node.js** | 14+ | Ambiente de execução JavaScript no servidor |
| **Express** | ^4.18.2 | Framework web minimalista para criar APIs |
| **Nodemon** | ^3.0.2 | Monitora mudanças e reinicia servidor automaticamente |

---

## 📁 Estrutura de Pastas Explicada

```
api-rest-node-express-aula/
│
├── app.js                 # 🎯 Ponto de entrada - configuração central
├── helpers.js             # 🧰 Funções utilitárias (validação, busca, etc)
├── package.json          # 📦 Dependências e scripts
├── README.md             # 📖 Esta documentação
│
├── routes/
│   └── users.js          # 🛣️  Todas as rotas relacionadas a usuários
│
└── data/
    └── users.js          # 💾 Base de dados simulada com usuários
```

### Explicação Detalhada

#### `app.js` - Configuração Central
- Importa Express e inicializa o servidor
- Define **middleware** (processadores de requisições)
- Carrega as **rotas** da aplicação
- Implementa **tratamento de erros global**
- Requer: **node app.js** ou **npm start**

#### `helpers.js` - Funções Utilitárias (Clean Code)
Implementa o princípio **"Separação de Responsabilidades"**:
- `validarUsuario()` - Valida dados de entrada
- `buscarUsuarioPorId()` - Busca um usuário
- `gerarProximoId()` - Gera próximo ID (simula auto-increment)
- `criarNovoUsuario()` - Cria objeto de usuário
- `formatarSucesso()` - Padroniza respostas bem-sucedidas
- `formatarErro()` - Padroniza respostas de erro

#### `routes/users.js` - Todas as Rotas
Implementa os 5 endpoints REST padrão + bônus:

#### `data/users.js` - Base de Dados Simulada
Array com 5 usuários de exemplo. Em produção, seria um banco real.

#### `package.json` - Configuração do Projeto
Define dependências, versão e scripts:
- Script `npm start`: Inicia com Nodemon (recarrega em mudanças)

---

## 🔗 Endpoints da API

### 📖 1. GET /api/v1/users (Listar Todos)
Retorna todos os usuários.

**Request:**
```bash
GET http://localhost:3000/api/v1/users
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Lista de usuários recuperada com sucesso!",
  "quantidade": 5,
  "dados": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao.silva@gmail.com",
      "departamento": "Desenvolvimento"
    },
    ...
  ]
}
```

---

### 🔍 2. GET /api/v1/users/:id (Buscar por ID)
Retorna um usuário específico.

**Request:**
```bash
GET http://localhost:3000/api/v1/users/1
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Usuário com ID 1 encontrado com sucesso!",
  "dados": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao.silva@gmail.com",
    "departamento": "Desenvolvimento"
  }
}
```

**Response (404 Not Found) - se ID não existe:**
```json
{
  "sucesso": false,
  "mensagem": "Usuário com ID 999 não encontrado",
  "status": 404
}
```

---

### ✏️ 3. POST /api/v1/users (Criar Novo)
Cria um novo usuário e retorna com status **201 Created**.

**Request:**
```bash
POST http://localhost:3000/api/v1/users
Content-Type: application/json

{
  "nome": "Lucas Almeida",
  "email": "lucas@email.com",
  "departamento": "RH"
}
```

**Response (201 Created):**
```json
{
  "sucesso": true,
  "mensagem": "Usuário criado com sucesso!",
  "quantidade": 1,
  "dados": {
    "id": 6,
    "nome": "Lucas Almeida",
    "email": "lucas@email.com",
    "departamento": "RH"
  }
}
```

**Response (400 Bad Request) - dados inválidos:**
```json
{
  "sucesso": false,
  "mensagem": "Nome é obrigatório e deve ser um texto",
  "status": 400
}
```

---

### 📝 4. PUT /api/v1/users/:id (Atualizar)
Atualiza um usuário existente completo.

**Request:**
```bash
PUT http://localhost:3000/api/v1/users/1
Content-Type: application/json

{
  "nome": "João Silva Atualizado",
  "email": "joao.novo@email.com",
  "departamento": "Gerenciamento"
}
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Usuário atualizado com sucesso!",
  "quantidade": 1,
  "dados": {
    "id": 1,
    "nome": "João Silva Atualizado",
    "email": "joao.novo@email.com",
    "departamento": "Gerenciamento"
  }
}
```

---

### 🗑️ 5. DELETE /api/v1/users/:id (Deletar)
Deleta um usuário existente.

**Request:**
```bash
DELETE http://localhost:3000/api/v1/users/1
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Usuário com ID 1 deletado com sucesso!",
  "dados": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao.silva@gmail.com",
    "departamento": "Desenvolvimento"
  }
}
```

---

### 📊 6. GET /api/v1/departamento/:nome (Filtro Bônus)
Filtra usuários por departamento.

**Request:**
```bash
GET http://localhost:3000/api/v1/departamento/Desenvolvimento
```

**Response (200 OK):**
```json
{
  "sucesso": true,
  "mensagem": "Encontrados 2 usuário(s) no departamento \"Desenvolvimento\"",
  "quantidade": 2,
  "dados": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao.silva@gmail.com",
      "departamento": "Desenvolvimento"
    },
    {
      "id": 5,
      "nome": "Pedro Ferreira",
      "email": "pedro.ferreira@gmail.com",
      "departamento": "Desenvolvimento"
    }
  ]
}
```

---

## 🧪 Como Testar

### Opção 1: Navegador (Apenas GET)
```
http://localhost:3000/api/v1/users
http://localhost:3000/api/v1/users/1
http://localhost:3000/api/v1/departamento/Desenvolvimento
```

### Opção 2: Terminal (curl)
```bash
# GET - Listar todos
curl http://localhost:3000/api/v1/users

# GET - Buscar por ID
curl http://localhost:3000/api/v1/users/1

# POST - Criar novo
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana Silva","email":"ana@email.com","departamento":"TI"}'

# PUT - Atualizar
curl -X PUT http://localhost:3000/api/v1/users/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Novo","email":"joao.novo@email.com","departamento":"Vendas"}'

# DELETE - Deletar
curl -X DELETE http://localhost:3000/api/v1/users/1
```

### Opção 3: Insomnia ou Postman (Recomendado)
1. Crie uma nova requisição
2. Escolha o método (GET, POST, PUT, DELETE)
3. Informe a URL
4. Para POST/PUT, adicione o body em JSON
5. Clique "Send"

---

## 📊 Tabela de Status Codes

| Código | Significado | Quando Usar | Exemplo |
|--------|-----------|-----------|---------|
| **200** | OK | Sucesso com resposta | GET bem-sucedido |
| **201** | Created | Novo recurso criado | POST bem-sucedido |
| **204** | No Content | Sucesso sem resposta | DELETE bem-sucedido (opcional) |
| **400** | Bad Request | Erro do cliente (dados inválidos) | JSON malformado, campo obrigatório vazio |
| **404** | Not Found | Recurso não existe | GET /users/999 (ID não existe) |
| **500** | Server Error | Erro do servidor não tratado | Falha inesperada no servidor |

---

## 🏗️ Padrão REST Explicado

### O que é REST?
**REST** (Representational State Transfer) é um padrão arquitetural que usa **métodos HTTP** para indicar **ações sobre RECURSOS**.

### Paradigma Antigo (❌ Não RESTful)
```
GET  /criarUsuario
GET  /deletarUsuario?id=1
POST /atualizarUsuario
```

### Paradigma Moderno (✅ RESTful)
```
POST   /users          → Criar
GET    /users          → Listar
GET    /users/1        → Obter um
PUT    /users/1        → Atualizar
DELETE /users/1        → Deletar
```

### Conceitos-Chave
- **Recurso**: Coisa que a API gerencia (usuários, posts, comentários, etc)
- **Método HTTP**: Ação que você deseja fazer (GET=ler, POST=criar, PUT=atualizar, DELETE=apagar)
- **URI**: Endereço do recurso (/users, /users/1, etc)

---

## 💡 Princípios de Clean Code Aplicados

### 1. Separação de Responsabilidades
✅ Cada arquivo tem uma função clara:
- `app.js`: Configuração
- `routes/users.js`: Rotas
- `helpers.js`: Lógica reutilizável
- `data/users.js`: Dados

### 2. DRY (Don't Repeat Yourself)
✅ Funções reutilizáveis em `helpers.js`:
- `buscarUsuarioPorId()` usada em GET /users/:id, PUT, DELETE
- `validarUsuario()` usada em POST e PUT
- `formatarSucesso()` / `formatarErro()` padronizam respostas

### 3. Nomes Claros e Significativos
✅ Nomes descritivos:
- `validarUsuario()` em vez de `validar()`
- `buscarUsuarioPorId()` em vez de `buscar()`
- `gerarProximoId()` em vez de `nextId()`

### 4. Comentários Didáticos
✅ Comentários explicam **por quê**, não **o quê**:
```javascript
// ❌ Ruim (óbvio pelo código)
// Incrementa i
i++;

// ✅ Bom (explica a razão)
// Incrementa para pular o primeiro usuário (admin)
i++;
```

### 5. Tratamento de Erros
✅ Erros tratados amigavelmente:
- Status codes corretos (400, 404, 500)
- Mensagens claras para o usuário
- Validação de entrada antes de processar

### 6. Padronização de Respostas
✅ Todas as respostas seguem padrão:
```json
{
  "sucesso": true/false,
  "mensagem": "...",
  "dados": {...},
  "status": 200
}
```

---

## 🎯 Desafios Sugeridos para Pós-Aula

### Code Challenge 1: DELETE (Obrigatório)
Você chegou vendo a aula até o PUT. Implemente o **DELETE /api/v1/users/:id** no arquivo `routes/users.js`.

**Dica**: Use `array.splice()` para remover um elemento do array.

---

### Code Challenge 2: Validação Avançada
Melhore a validação em `helpers.js`:
- Validar email com regex
- Validar departamento contra lista pré-aprovada
- Limitar tamanho máximo do nome

---

### Code Challenge 3: Persistência
Salvar dados em arquivo JSON usando `fs` (file system):
```javascript
const fs = require('fs');
// Salvar: fs.writeFileSync('data.json', JSON.stringify(users))
// Carregar: JSON.parse(fs.readFileSync('data.json'))
```

---

### Code Challenge 4: Busca Avançada
Implementar busca por nome:
```
GET /api/v1/users/search?nome=João
```

---

### Code Challenge 5: Banco de Dados Real
Conectar a um banco de dados real:
- MongoDB + Mongoose
- PostgreSQL + Sequelize
- Firebase

---

## 📖 Referências e Leitura

### Material Pré-Aula (App Duda)
- "O que é REST?" - Conceitos fundamentais
- "HTTP Status Codes" - Tabela de status
- "Express.js Basics" - Primeiros passos

### Documentação Oficial
- [Express.js](https://expressjs.com/)
- [HTTP Status Codes - MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status)
- [REST API Design - RESTful API Tutorial](https://restfulapi.net/)

### Ferramentas Recomendadas
- [Insomnia](https://insomnia.rest/) - Testar APIs
- [Postman](https://www.postman.com/) - Testar APIs
- [VS Code REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) - Extensão VS Code

---

## 🎓 Próximos Tópicos (Aulas Futuras)

1. **Banco de Dados**: Conectar MongoDB/PostgreSQL
2. **Autenticação**: JWT (JSON Web Tokens)
3. **Validação Avançada**: Joi, Yup
4. **Testes Automatizados**: Jest, Mocha
5. **Deploy**: Heroku, AWS, Railway
6. **Documentação Automática**: Swagger/OpenAPI

---

## 📞 Dúvidas Frequentes

**P: Por que usar status 201 em POST em vez de 200?**  
R: 201 explicitamente indica que um novo recurso foi criado, permitindo que clientes saibam fazer algo especial (como redirecionar).

**P: Qual a diferença entre PUT e PATCH?**  
R: PUT substitui o recurso inteiro, PATCH atualiza apenas campos específicos. Não implementamos PATCH aqui.

**P: Por que separar helpers.js?**  
R: Separação de responsabilidades. Torna testes mais fáceis e código mais reutilizável.

**P: E se eu tiver 100 usuários?**  
R: Em produção, usaríamos um banco de dados. Aqui simulamos com array para fins educacionais.

---

## 📄 Licença

MIT - Livre para uso em fins educacionais

---

## 👨‍🏫 Desenvolvido para

**Universidade Positivo**  
**Disciplina**: Desenvolvimento Web Avançado  
**Curso**: Análise e Desenvolvimento de Sistemas  
**Duração da Aula**: 10 minutos de live coding  

**Alunos**: Use este código como referência. Adapte, modifique e crie suas próprias versões!

---

**Última atualização**: Dezembro de 2025
