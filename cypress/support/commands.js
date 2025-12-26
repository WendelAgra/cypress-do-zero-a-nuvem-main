Cypress.Commands.add('fillMandatoryFieldsAndSubmit', (data = {
  firstName: 'Teste',
  lastName: 'Teste',
  email: 'teste@example.com',
  text: 'Teste.'
}) => {
  cy.get('#firstName').type(data.firstName);
  cy.get('#lastName').type(data.lastName);
  cy.get('#email').type(data.email);
  cy.get('#open-text-area').type(data.text);
  cy.contains('button', 'Enviar').click();
});