describe('MyTest',()=>{
    it('verify title',()=>{
        cy.visit("https://app.tooljet.ai/login")

        cy.get('[data-cy="email-input"]').type("prateekj848@gmail.com")
        cy.get('[data-cy="password-input"]').type("Prateek@1234")

        cy.get('button[data-cy="sign-in-button"]>span').click();
        cy.title().should('eq','ToolJet')
        cy.wait(5000)


        cy.get("button[data-cy='import-dropdown-menu']").click()
        //trigger('contextmenu')

        cy.get('div[x-placement="bottom-start"]>a').click()
        //cy.get('.modal-title h4').should('have.text','Select template')
        cy.get('button[data-cy="all-categories-list-item"]').click()


        cy.get("div[class='mt-2 template-app-list list-group'] > button").each(($el,index,$list)=>{
            if($el.text()=='Admin Panel (ToolJet Database)')
            {
                cy.wrap($el).click()
            }
        })

        cy.get('button[data-cy="create-application-from-template-button"]').click()

        cy.get("input[placeholder='Enter app name']").should('have.value','Admin Panel (ToolJet Database)')

        cy.get("div[class='modal-divider  modal-footer']>:last-child").click()


         cy.on('uncaught:exception', (err, runnable) => {
             // Return false to prevent Cypress from failing the test
                if (err.message.includes('removeChild')) {
                    return false;
                }
                throw err;
                });

       // cy.get('.text-widget-section>div').should('have.length','3')
       //let count=cy.get('.text-widget-section>div').should('have.length')
       //cy.log(count)
       let v=cy.url()
        cy.url().should('contain','prateek')

    })
})