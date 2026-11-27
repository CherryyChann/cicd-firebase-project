
describe('Teste de Cadastro de Usuário', () => {

    it('Deve cadastrar um novo usuário com sucesso', () => {

        // Abre a página de cadastro
        cy.visit('http://localhost:3000/cadastro');

        // Preenche os campos
        cy.get('input[name="nome"]').type('João Silva');
        cy.get('input[name="email"]').type('joao@example.com');
        cy.get('input[name="senha"]').type('senha123');

        // Clica no botão Cadastrar
        cy.get('button[type="submit"]').click();

        // Verifica a mensagem de sucesso
        cy.contains('Cadastro realizado com sucesso!')
          .should('be.visible');

    });

    it('Deve impedir o cadastro com e-mail inválido', () => {

        // Abre a página de cadastro
        cy.visit('http://localhost:3000/cadastro');

        // Preenche os campos com e-mail inválido
        cy.get('input[name="nome"]').type('Maria Silva');
        cy.get('input[name="email"]').type('email-invalido');
        cy.get('input[name="senha"]').type('senha123');

        // Tenta realizar o cadastro
        cy.get('button[type="submit"]').click();

        // Verifica se o navegador identifica o e-mail inválido
        cy.get('input[name="email"]').then(($campo) => {
            expect($campo[0].checkValidity()).to.be.false;
        });

        // Confirma que a mensagem de sucesso não apareceu
        cy.contains('Cadastro realizado com sucesso!')
          .should('not.exist');

    });

});
