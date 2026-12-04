import loginData from '../fixtures/loginData.json'

class LoginPage {
    masukHalamanLogin() {
        cy.visit(loginData.url)
    }
    masukanUsername(username) {
        cy.get('input[name="username"]').type(username)
    }
    masukanPassword(password) {
        cy.get('input[name="password"]').type(password)
    }
    klikTombolLogin() {
        cy.contains('button', 'Login').click()
    }
    klikForgotPassword() {
        cy.contains('Forgot your password?').click()
    }
    klikCancel() {
        cy.contains('button', 'Cancel').click()
    }
    verifikasiDashboard() {
        cy.url().should('include', '/dashboard')
        cy.contains('h6', 'Dashboard').should('be.visible')
    }
    verifikasiLoginGagal() {
        cy.contains('Invalid credentials').should('be.visible')
    }
    verifikasiUrlResetPassword() {
        cy.url().should('include', 'requestPasswordResetCode')
    }
    verifikasiFormResetPassword() {
        cy.contains('Reset Password').should('be.visible')
        cy.get('input[name="username"]').should('be.visible')
        cy.contains('button', 'Reset Password').should('be.visible')
    }
    verifikasiHalamanLogin() {
        cy.url().should('include', '/auth/login')
    }
    verifikasiRequired() {
        cy.get('.oxd-input-field-error-message').should('have.length', 2)
        cy.contains('Required').should('be.visible')
    }
}

export default new LoginPage()