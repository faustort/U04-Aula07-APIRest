// ============================================================================
// ARQUIVO: helpers.js
// Descrição: Funções utilitárias para o projeto
//
// Princípio: separar responsabilidades (funções reutilizáveis)
// ============================================================================

// ============================================================================
// FUNÇÃO: Validar Dados do Produto
// ============================================================================
// Esta função verifica se os dados do produto estão no formato correto
// Retorna um objeto { valido: boolean, erro?: string }
//
// Validação básica de entrada
function validarProduto(dados) {
  // Verifica se dados foi passado
  if (!dados || typeof dados !== 'object') {
    return {
      valido: false,
      erro: 'Dados inválidos: esperado um objeto'
    };
  }

  // Desestrutura os dados para validar cada campo
  const { nome, preco, categoria, estoque } = dados;

  // Valida nome
  if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
    return {
      valido: false,
      erro: 'Nome é obrigatório e deve ser um texto'
    };
  }

  if (nome.trim().length < 3) {
    return {
      valido: false,
      erro: 'Nome deve ter pelo menos 3 caracteres'
    };
  }

  // Valida preço
  if (preco === undefined || preco === null) {
    return {
      valido: false,
      erro: 'Preço é obrigatório'
    };
  }

  const precoNum = parseFloat(preco);
  if (isNaN(precoNum) || precoNum <= 0) {
    return {
      valido: false,
      erro: 'Preço deve ser um número positivo'
    };
  }

  // Valida categoria
  if (!categoria || typeof categoria !== 'string' || categoria.trim().length === 0) {
    return {
      valido: false,
      erro: 'Categoria é obrigatória'
    };
  }

  // Valida estoque
  if (estoque === undefined || estoque === null) {
    return {
      valido: false,
      erro: 'Estoque é obrigatório'
    };
  }

  const estoqueNum = parseInt(estoque);
  if (isNaN(estoqueNum) || estoqueNum < 0) {
    return {
      valido: false,
      erro: 'Estoque deve ser um número igual ou maior que 0'
    };
  }

  // Se passou todas as validações
  return {
    valido: true
  };
}

// ============================================================================
// FUNÇÃO: Buscar Produto por ID
// ============================================================================
// Esta função busca um produto em um array pelo ID
// Extrai a lógica de busca para reutilizar em múltiplas rotas
//
// Evita repetição de código (DRY)
function buscarProdutoPorId(produtos, id) {
  // Converte id para número (pois vem da URL como string)
  const produtoId = parseInt(id);

  // Valida se é um número válido
  if (isNaN(produtoId)) {
    return null;
  }

  // Usa o método find() para buscar o primeiro produto com este ID
  return produtos.find(produto => produto.id === produtoId);
}

// ============================================================================
// FUNÇÃO: Gerar Próximo ID
// ============================================================================
// Esta função encontra o maior ID existente e retorna o próximo
// Simula o comportamento de um banco de dados auto-incremento
function gerarProximoId(produtos) {
  if (produtos.length === 0) {
    return 1;
  }
  // Encontra o maior ID, tira o Math.max de um array de IDs
  const maiorId = Math.max(...produtos.map(produto => produto.id));
  return maiorId + 1;
}

// ============================================================================
// FUNÇÃO: Criar Novo Produto
// ============================================================================
// Esta função cria um novo objeto de produto com dados validados
function criarNovoProduto(produtos, dados) {
  const novoProduto = {
    id: gerarProximoId(produtos),
    nome: dados.nome.trim(),
    preco: parseFloat(dados.preco),
    categoria: dados.categoria.trim(),
    estoque: parseInt(dados.estoque)
  };

  return novoProduto;
}

// ============================================================================
// FUNÇÃO: Formatar Resposta de Sucesso
// ============================================================================
// Esta função padroniza o formato de respostas bem-sucedidas
// Garante consistência em toda a API
function formatarSucesso(dados, mensagem = 'Operação realizada com sucesso', quantidade = null) {
  const resposta = {
    sucesso: true,
    mensagem: mensagem,
    dados: dados
  };

  // Adiciona quantidade se foi fornecida
  if (quantidade !== null) {
    resposta.quantidade = quantidade;
  }

  return resposta;
}

// ============================================================================
// FUNÇÃO: Formatar Resposta de Erro
// ============================================================================
// Esta função padroniza o formato de respostas de erro
// Garante uma experiência amigável para o usuário da API
function formatarErro(erro, status = 400) {
  return {
    sucesso: false,
    mensagem: erro,
    status: status
  };
}

// ============================================================================
// EXPORTAÇÃO
// ============================================================================

// Exporta todas as funções para uso em outros arquivos
module.exports = {
  validarProduto,
  buscarProdutoPorId,
  gerarProximoId,
  criarNovoProduto,
  formatarSucesso,
  formatarErro
};
