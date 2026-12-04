class Intercept {
    requestLogin() {
        cy.intercept('POST', '**/auth/validate').as('login')
    }
    tungguLogin() {
        cy.wait('@login')
    }
    requestDirectory() {
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directory')
    }
    tungguDirectory() {
        cy.wait('@directory', { requestTimeout: 30000 }).its('response.statusCode').should('eq', 200)
    }
    requestRecruitment() {
        cy.intercept('GET', '**/api/v2/recruitment/candidates*').as('recruitment')
    }
    tungguRecruitment() {
        cy.wait('@recruitment', { requestTimeout: 30000 }).its('response.statusCode').should('eq', 200)
    }
}

export default new Intercept()