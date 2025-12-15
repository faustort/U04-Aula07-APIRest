// ============================================================================
// ARQUIVO: app.js
// Descrição: Arquivo principal da aplicação - Ponto de entrada do servidor
// 
// Este arquivo é responsável por:
// 1. Importar o framework Express
// 2. Criar e configurar a aplicação (middleware)
// 3. Importar as rotas (routes)
// 4. Implementar tratamento de erros global
// 5. Iniciar o servidor em uma porta específica
// 
// CONCEITO - O Ciclo Request/Response:
// Um cliente (navegador, Insomnia, aplicativo) envia uma REQUEST (requisição)
// para o servidor. O servidor processa a requisição e envia uma RESPONSE 
// (resposta) com dados e um STATUS CODE (código de status HTTP).
// ============================================================================

// Importa o framework Express
// Express é um framework web mínimo e flexível para Node.js
// que facilita a criação de APIs e servidores web
const express = require('express');

// Importa o arquivo com as rotas de produtos
// Este arquivo contém a lógica das endpoints (endpoints) da API
const productsRoutes = require('./routes/products');

// Cria uma instância da aplicação Express
// Esta instância será configurada e usada para definir rotas e middleware
const app = express();

// Define a porta em que o servidor irá rodar
// Pode ser sobrescrita por uma variável de ambiente, caso contrário usa 3000
const PORT = process.env.PORT || 3000;

// ============================================================================
// MIDDLEWARE - Configurações globais da aplicação
// ============================================================================

// Middleware para parsear JSON nas requisições
// Permite que o servidor entenda corpos de requisição em formato JSON
// Quando um cliente envia { "nome": "Notebook" }, este middleware converte
// a string JSON em um objeto JavaScript acessível via req.body
app.use(express.json());

// Middleware customizado para log de requisições
// Mostra no console informações sobre cada requisição recebida
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  // next() passa o controle para o próximo middleware/rota
  next();
});

// ============================================================================
// ROTAS - Define os endpoints da API
// ============================================================================

// Usa as rotas de produtos com o prefixo '/api/v1'
// Isso significa que as rotas definidas em routes/products.js serão acessíveis
// em URLs como: http://localhost:3000/api/v1/products
app.use('/api/v1', productsRoutes);

// Rota raiz simples (para testar se o servidor está funcionando)
app.get('/', (req, res) => {
  res.json({
    mensagem: 'Bem-vindo à API RESTful de Produtos',
    descricao: 'Esta é uma API educacional para a disciplina de Desenvolvimento Web Avançado',
    versao: '1.0.0',
    universidade: 'Universidade Positivo',
    endpoints: {
      documentacao: 'GET /',
      produtos: {
        listar_todos: 'GET /api/v1/products',
        buscar_por_id: 'GET /api/v1/products/:id',
        criar: 'POST /api/v1/products',
        atualizar: 'PUT /api/v1/products/:id',
        deletar: 'DELETE /api/v1/products/:id',
        filtrar_por_categoria: 'GET /api/v1/categoria/:nome',
        em_estoque: 'GET /api/v1/em-estoque'
      }
    }
  });
});

// ============================================================================
// TRATAMENTO DE ROTAS NÃO ENCONTRADAS (404)
// ============================================================================

// Este middleware captura qualquer rota que não foi definida anteriormente
// Deve ser colocado após todas as rotas válidas
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: `Rota não encontrada: ${req.method} ${req.path}`,
    erro: 'NOT_FOUND',
    status: 404
  });
});

// ============================================================================
// MIDDLEWARE DE TRATAMENTO DE ERROS GLOBAL
// ============================================================================

// IMPORTANTE: Este middleware deve ter EXATAMENTE 4 parâmetros (err, req, res, next)
// Express reconhece isso como um middleware de erro e o executa automaticamente
// quando um erro é passado via next(erro)
// 
// STATUS CODES PADRONIZADOS:
// 2xx (Sucesso):
//   - 200 OK: Requisição bem-sucedida
//   - 201 Created: Recurso criado com sucesso
//   - 204 No Content: Sucesso sem corpo de resposta
// 4xx (Erro do Cliente):
//   - 400 Bad Request: Requisição inválida (dados malformados)
//   - 404 Not Found: Recurso não encontrado
// 5xx (Erro do Servidor):
//   - 500 Internal Server Error: Erro não tratado no servidor
app.use((err, req, res, next) => {
  console.error('❌ Erro capturado:', err.message);

  // Status padrão é 500 (erro interno), mas pode ser personalizado
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    sucesso: false,
    mensagem: err.message || 'Erro interno do servidor',
    erro: err.erro || 'INTERNAL_SERVER_ERROR',
    status: statusCode,
    // Em desenvolvimento, podemos incluir detalhes; em produção, removemos
    detalhes: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// ============================================================================
// INICIALIZA O SERVIDOR
// ============================================================================

// Inicia o servidor na porta definida
// O servidor ficará aguardando requisições HTTP na URL especificada
const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║         Servidor iniciado com sucesso                    ║
║                                                          ║
║  Acesse a API em: http://localhost:${PORT}               ║
║  Documentação: http://localhost:${PORT}/                 ║
║  Produtos: http://localhost:${PORT}/api/v1/products      ║
║                                                          ║
║  Pressione CTRL + C para parar o servidor                ║
╚══════════════════════════════════════════════════════════╝
  `);
});

// Tratamento de erros não capturados
// Se algo der muito errado, o servidor não vai ficar em estado inconsistente
process.on('unhandledRejection', (err) => {
  console.error('Promise rejeitada não tratada:', err);
  server.close(() => process.exit(1));
});

// Exporta a aplicação (útil para testes)
module.exports = app;
