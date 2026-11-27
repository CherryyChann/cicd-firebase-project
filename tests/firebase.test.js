const verificarProjeto = require('../index');

test('deve verificar se o projeto foi iniciado corretamente', () => {
  expect(verificarProjeto()).toBe(true);
});