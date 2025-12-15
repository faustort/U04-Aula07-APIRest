// ============================================================================
// ARQUIVO: data/products.js
// Descrição: Base de dados simulada com informações de produtos
//
// Este arquivo contém um array com dados fictícios de produtos.
// Em uma aplicação real, esses dados viriam de um banco de dados (como MongoDB
// ou MySQL), mas para fins educacionais usamos um array JavaScript.
// ============================================================================

// Array com dados de exemplo de produtos
// Cada produto tem: id, nome, preco, categoria e estoque
const products = [
  {
    id: 1,
    nome: 'Notebook Dell',
    preco: 3500.00,
    categoria: 'Eletrônicos',
    estoque: 15
  },
  {
    id: 2,
    nome: 'Mouse Logitech',
    preco: 85.00,
    categoria: 'Periféricos',
    estoque: 50
  },
  {
    id: 3,
    nome: 'Teclado Mecânico',
    preco: 450.00,
    categoria: 'Periféricos',
    estoque: 30
  },
  {
    id: 4,
    nome: 'Monitor LG 24"',
    preco: 800.00,
    categoria: 'Monitores',
    estoque: 8
  },
  {
    id: 5,
    nome: 'Fone Bluetooth',
    preco: 250.00,
    categoria: 'Áudio',
    estoque: 25
  }
];

// Exporta o array de produtos para que possa ser utilizado em outros arquivos
// Usa-se module.exports para disponibilizar este array globalmente no projeto
module.exports = products;
