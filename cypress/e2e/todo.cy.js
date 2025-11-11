describe('pruebas TODO site', () => {
  it('crear tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    
    
  })
})

describe('pruebas TODO site', () => {
  it('1marcar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    cy.get('[data-testid="todo-item-toggle"]').click()

  })
})

describe('pruebas TODO site', () => {
  it('2desmarcar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="todo-item-toggle"]').click()

     })
})

describe('pruebas TODO site', () => {
  it('3editar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    cy.get('[data-testid="todo-item-label"]').dblclick()

     })
})

describe('pruebas TODO site', () => {
  it('4eliminar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    cy.get('[data-testid="todo-item-label"]').dblclick()

     })
})

describe('pruebas TODO site', () => {
  it('6filtro tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA1").type('{enter}')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA2").type('{enter}')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA3").type('{enter}')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA4").type('{enter}')
    cy.get(':nth-child(1) > .view > [data-testid="todo-item-toggle"]').click()
    cy.get(':nth-child(3) > .view > [data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="footer-navigation"] > :nth-child(2) > a').click()
    cy.get('[data-testid="footer-navigation"] > :nth-child(1) > a').click()


    

     })
})

describe('pruebas TODO site', () => {
  it('5eliminar tarea', () => {
    cy.visit('https://todomvc.com/examples/react/dist/')
    cy.get('[data-testid="text-input"]').type("hacer ejercico curso QA").type('{enter}')
    



  })
})