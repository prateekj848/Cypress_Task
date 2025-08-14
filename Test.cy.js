describe('MyTest',()=>{
    it('verify title',()=>{


        const uuid = () => Cypress._.random(0, 1000)
        const id = uuid()
        const testname = `testname${id}`
        cy.log(testname)


        cy.visit("https://app.tooljet.ai/login")

        cy.get('[data-cy="email-input"]').type("prateekj848@gmail.com")
        cy.get('[data-cy="password-input"]').type("Prateek@1234")

        cy.get('button[data-cy="sign-in-button"]>span').click();
        cy.title().should('eq','ToolJet')
        cy.wait(5000)

        cy.get('button[data-cy="create-new-app-button"]').should('have.text','Create an app')
        cy.get('button[data-cy="create-new-app-button"]').click()

        cy.get('#createAppForm > div > div >input').type(testname)
        cy.get("button[form='createAppForm']").click();

        cy.wait(5000)
        //cy.get('[data-cy="cancel-button"]').should('be.visible')
       
            cy.on('uncaught:exception', (err, runnable) => {
             // Return false to prevent Cypress from failing the test
                if (err.message.includes('removeChild')) {
                    return false;
                }
                throw err;
                });
      
        //-----validation------
        // cy.title().contains('ToolJet')
        // cy.get('.app-text').contains(testname)
        // cy.get('div[class="page-name"]').should('have.value','Home')
        // cy.get('div[class="query-details  "]>div>div>div button').should('have.length','6')
        // cy.get('div[class="datasource-picker p-0"]>h4').should('include','Connect')
        
        cy.go(-1)   //cy.go('back')

        cy.url().should('contain','prateek')



    })
})