//Verificar o funcionamento do app
describe('TODOMvc App', () => {
  it('Verifica se app está abrindo', () => {
    cy.visit('')
  })

  //Teste de inserção de tarefa no to-do list
  it('Insere uma tarefa', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}');

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1)
      .first()
      .should('have.text', 'Engenharia de Software');
  });

  //Teste de inserção e deleção de tarefa no to-do list
  it('Insere e deleta uma tarefa', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}');

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1);

    cy.get('[data-cy=todos-list] > li [data-cy=remove-todo-btn]')
      .invoke('show')
      .click();

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 0);
  });

  //Teste de filtro das tarefas completas e ativas do to-do list
  it('Filtra tarefas completas e ativas', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Atividade de ES{enter}')
      .type('Artigo de ES{enter}');

    cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
      .first()
      .click();

    cy.get('[data-cy=filter-active-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1)
      .first()
      .should('have.text', 'Artigo de ES');

    cy.get('[data-cy=filter-completed-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 1)
      .first()
      .should('have.text', 'Atividade de ES');

    cy.get('[data-cy=filter-all-link')
      .click();
    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 2);
  });

  // 1- Teste de alteração de tarefa
  it('Verifica a alteração da tarefa', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}')

    cy.get('[data-cy=todos-list] > li')
      .first()
      .dblclick()

    cy.get('.edit')
      .clear()
      .should('have.text', '')
      .type('Banco de Dados{enter}')

    cy.get('[data-cy=todos-list] > li')
      .first()
      .should('have.text', 'Banco de Dados')
  })

  // 2 - Teste do texto do contador
  it('Verifica o texto do contador para singular e plural', () => {
    cy.visit('');
    cy.get('[data-cy=todo-input]').type('GAAL{enter}');
    cy.get('[class=todo-count]').should('contain', '1 item left');

    cy.get('[data-cy=todo-input]').type('EDO {enter}');
    cy.get('[class=todo-count]').should('contain', '2 items left');

    cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
      .first()
      .click();

    cy.get('[class=todo-count]').should('contain', '1 item left');
  });

  // 3 - Teste de estado das checkboxs

  it('Verifica o estado das checkboxs', () => {
    cy.visit('');

    cy.get('[data-cy=todo-input]')
      .type('Engenharia de Software{enter}');

    cy.get('[data-cy=todo-input]')
      .type('Programação III {enter}');

    cy.get('[data-cy=todo-input]')
      .type('Estrutura de dados {enter}');

    cy.get('[data-cy=todos-list]')
      .children()
      .should('have.length', 3);

    cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
      .click({ multiple: true })

    cy.get('[class=todo-count]')
      .should('contain', '0 items left')

    cy.get('[data-cy=todos-list] > li [data-cy=toggle-todo-checkbox]')
      .click({ multiple: true })

    cy.get('[class=todo-count]')
      .should('contain', '3 items left')
  })

});