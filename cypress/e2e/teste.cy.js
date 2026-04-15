describe('Teste de Login', () => {

  beforeEach(() => {
    cy.visit('http://127.0.0.1:5500/index.html'); // ajuste conforme seu servidor
  });

  it('Login com sucesso', () => {
    cy.get('#username').type('admin');
    cy.get('#password').type('1234');
    cy.contains('Entrar').click();

    cy.get('#message').should('contain', 'Login realizado com sucesso!');
  });

  it('Login inválido', () => {
    cy.get('#username').type('errado');
    cy.get('#password').type('0000');
    cy.contains('Entrar').click();

    cy.get('#message').should('contain', 'Usuário ou senha inválidos!');
  });

});