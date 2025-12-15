// ============================================================================
// ARQUIVO: routes/products.js
// Descrição: Define as rotas (endpoints) relacionadas aos produtos
//
// CONCEITO - Padrão REST:
// REST (Representational State Transfer) é um padrão arquitetural que usa
// métodos HTTP para indicar a ação desejada sobre um RECURSO:
//
// GET    /products      → Listar todos os produtos (READ)
// POST   /products      → Criar novo produto (CREATE)
// GET    /products/:id  → Buscar produto específico (READ)
// PUT    /products/:id  → Atualizar produto completo (UPDATE)
// DELETE /products/:id  → Deletar produto (DELETE)
//
// Isso é muito melhor que ações em URLs como:
// ❌ /criarProduto, /deletarProduto, /atualizarProduto
// ✅ POST /products, DELETE /products/1, PUT /products/1
// ============================================================================

// Importa o módulo Express
const express = require('express');

// Cria um roteador do Express
// O roteador permite definir rotas de forma organizada e modular
const router = express.Router();

// Importa os dados de produtos do arquivo data/products.js
// Isso traz o array de produtos fictícios para uso neste arquivo
const products = require('../data/products');

// Importa as funções helper (utilitárias)
// Isso segue o princípio de Clean Code: separação de responsabilidades
const {
  validarProduto,
  buscarProdutoPorId,
  gerarProximoId,
  criarNovoProduto,
  formatarSucesso,
  formatarErro
} = require('../helpers');

// ============================================================================
// ENDPOINT 1: GET /api/v1/products
// Método: GET
// Status esperado: 200 OK
// Descrição: Retorna a lista de todos os produtos
// ============================================================================
router.get('/products', (req, res) => {
  // Log simples da requisição
  console.log('GET /products');

  // Retorna os produtos com status 200 (sucesso)
  // 200 OK: Requisição bem-sucedida, dados retornados com sucesso
  res.status(200).json(
    formatarSucesso(products, 'Lista de produtos recuperada com sucesso!', products.length)
  );
});

// ============================================================================
// ENDPOINT 2: GET /api/v1/products/:id
// Método: GET
// Status esperado: 200 OK ou 404 Not Found
// Descrição: Busca um produto específico pelo ID
// ============================================================================
router.get('/products/:id', (req, res) => {
  console.log(`GET /products/:id (id=${req.params.id})`);

  // Busca o produto usando a função helper
  const produto = buscarProdutoPorId(products, req.params.id);

  if (produto) {
    // 200 OK: Produto encontrado
    return res.status(200).json(
      formatarSucesso(produto, `Produto com ID ${req.params.id} encontrado com sucesso!`)
    );
  }

  // 404 Not Found: Produto não existe
  // Este é um erro do CLIENTE (solicitou algo que não existe)
  return res.status(404).json(
    formatarErro(`Produto com ID ${req.params.id} não encontrado`, 404)
  );
});

// ============================================================================
// ENDPOINT 3: POST /api/v1/products
// Método: POST
// Status esperado: 201 Created ou 400 Bad Request
// Descrição: Cria um novo produto
//
// IMPORTANTE - Diferença entre 200 e 201:
// 200 OK: Operação bem-sucedida e retorna dados da resposta
// 201 Created: Novo recurso foi criado com sucesso
//
// Exemplo de requisição:
// POST http://localhost:3000/api/v1/products
// Body (JSON):
// {
//   "nome": "Webcam HD",
//   "preco": 180.00,
//   "categoria": "Periféricos",
//   "estoque": 20
// }
// ============================================================================
router.post('/products', (req, res) => {
  console.log('POST /products');

  // Validar dados recebidos
  // req.body contém os dados enviados pelo cliente
  const validacao = validarProduto(req.body);

  if (!validacao.valido) {
    // 400 Bad Request: Os dados enviados estão inválidos/incompletos
    // Este é um erro do CLIENTE (enviou dados mal formatados)
    return res.status(400).json(
      formatarErro(validacao.erro, 400)
    );
  }

  // Criar novo produto
  const novoProduto = criarNovoProduto(products, req.body);

  // Adicionar ao array (em banco de dados real, seria INSERT)
  products.push(novoProduto);

  // 201 Created: Recurso criado com sucesso
  // Boas práticas: retornar o objeto criado
  return res.status(201).json(
    formatarSucesso(novoProduto, 'Produto criado com sucesso!', 1)
  );
});

// ============================================================================
// ENDPOINT 4: PUT /api/v1/products/:id
// Método: PUT
// Status esperado: 200 OK, 404 Not Found, ou 400 Bad Request
// Descrição: Atualiza um produto completo
//
// DIFERENÇA entre PUT e PATCH:
// PUT: Substitui o recurso INTEIRO
// PATCH: Atualiza apenas os campos fornecidos (não implementado aqui)
//
// Exemplo de requisição:
// PUT http://localhost:3000/api/v1/products/1
// Body (JSON):
// {
//   "nome": "Notebook Dell XPS",
//   "preco": 4200.00,
//   "categoria": "Computadores",
//   "estoque": 10
// }
// ============================================================================
router.put('/products/:id', (req, res) => {
  console.log(`PUT /products/:id (id=${req.params.id})`);

  // Buscar o produto
  const produto = buscarProdutoPorId(products, req.params.id);

  if (!produto) {
    // 404 Not Found: Tentou atualizar algo que não existe
    return res.status(404).json(
      formatarErro(`Produto com ID ${req.params.id} não encontrado`, 404)
    );
  }

  // Validar novos dados
  const validacao = validarProduto(req.body);

  if (!validacao.valido) {
    // 400 Bad Request: Dados inválidos
    return res.status(400).json(
      formatarErro(validacao.erro, 400)
    );
  }

  // Atualizar o produto (substitui os dados antigos pelos novos)
  produto.nome = req.body.nome.trim();
  produto.preco = parseFloat(req.body.preco);
  produto.categoria = req.body.categoria.trim();
  produto.estoque = parseInt(req.body.estoque);

  // 200 OK: Atualização bem-sucedida
  return res.status(200).json(
    formatarSucesso(produto, 'Produto atualizado com sucesso!', 1)
  );
});

// ============================================================================
// ENDPOINT 5: DELETE /api/v1/products/:id
// Método: DELETE
// Status esperado: 200 OK ou 404 Not Found
// Descrição: Deleta um produto
//
// IMPORTANTE - Status 204 No Content:
// 204: Sucesso, mas sem corpo de resposta
// Isso é comum para DELETE porque a resposta é "o recurso foi deletado"
//
// Exemplo de requisição:
// DELETE http://localhost:3000/api/v1/products/1
// ============================================================================
router.delete('/products/:id', (req, res) => {
  console.log(`DELETE /products/:id (id=${req.params.id})`);

  // Encontrar o índice do produto no array
  const indice = products.findIndex(produto => produto.id === parseInt(req.params.id));

  if (indice === -1) {
    // 404 Not Found: Tentou deletar algo que não existe
    return res.status(404).json(
      formatarErro(`Produto com ID ${req.params.id} não encontrado`, 404)
    );
  }

  // Remove o produto do array
  // splice(indice, 1) remove 1 elemento a partir da posição 'indice'
  const produtoDeletado = products.splice(indice, 1);

  // 200 OK: Sucesso, retornando o produto deletado
  // Ou poderia ser 204 sem corpo de resposta, ambos são válidos
  return res.status(200).json({
    sucesso: true,
    mensagem: `Produto com ID ${req.params.id} deletado com sucesso!`,
    dados: produtoDeletado[0]
  });
});

// ============================================================================
// ENDPOINT BÔNUS: GET /api/v1/categoria/:nome
// Método: GET
// Status esperado: 200 OK ou 404 Not Found
// Descrição: Filtra produtos por categoria
// ============================================================================
router.get('/categoria/:nome', (req, res) => {
  console.log(`GET /categoria/:nome (categoria=${req.params.nome})`);

  const nomeCategoria = req.params.nome.toLowerCase();

  // Filter retorna um novo array com elementos que atendem a condição
  const produtosPorCategoria = products.filter(
    produto => produto.categoria.toLowerCase() === nomeCategoria
  );

  if (produtosPorCategoria.length > 0) {
    return res.status(200).json(
      formatarSucesso(
        produtosPorCategoria,
        `Encontrados ${produtosPorCategoria.length} produto(s) na categoria "${req.params.nome}"`,
        produtosPorCategoria.length
      )
    );
  }

  // 404 Not Found: Nenhum produto nesta categoria
  return res.status(404).json(
    formatarErro(
      `Nenhum produto encontrado na categoria "${req.params.nome}"`,
      404
    )
  );
});

// ============================================================================
// ENDPOINT BÔNUS 2: GET /api/v1/em-estoque
// Método: GET
// Status esperado: 200 OK
// Descrição: Retorna apenas produtos com estoque disponível
// ============================================================================
router.get('/em-estoque', (req, res) => {
  console.log('GET /em-estoque');

  const produtosEmEstoque = products.filter(produto => produto.estoque > 0);

  res.status(200).json(
    formatarSucesso(
      produtosEmEstoque,
      `${produtosEmEstoque.length} produto(s) disponível(is) em estoque`,
      produtosEmEstoque.length
    )
  );
});

// ============================================================================
// EXPORTAÇÃO
// ============================================================================

// Exporta o roteador para que possa ser utilizado no arquivo app.js
module.exports = router;
