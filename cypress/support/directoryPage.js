
class DirectoryPage {
    klikMenuDirectory() {
        cy.contains('a', 'Directory').click()
    }
    masukanNamaKaryawan(nama) {
        cy.get('input[placeholder="Type for hints..."]').type(nama)
    }
    pilihNamaKaryawan(nama) {
        cy.contains('.oxd-autocomplete-option', nama).click()
    }
    klikJobTitle() {
        cy.get('.oxd-select-text').eq(0).click()
    }
    klikLocation() {
        cy.get('.oxd-select-text').eq(1).click()
    }
    pilihJobTitle(jobTitle) {
        cy.contains('[role="option"]', jobTitle).click()
    }
    pilihLocation(location) {
        cy.contains('[role="option"]', location).click()
    }
    klikSearch() {
        cy.contains('button', 'Search').click()
    }
    klikReset() {
        cy.contains('button', 'Reset').click()
    }
    verifikasiHalamanDirectory() {
        cy.url().should('include', '/directory')
        cy.contains('h5', 'Directory').should('be.visible')
    }
    verifikasiInputNama(nama) {
        cy.get('input[placeholder="Type for hints..."]').should('have.value', nama)
    }
    verifikasiPilihanFilter() {
        cy.get('[role="listbox"]').should('be.visible')
        cy.get('[role="option"]').should('have.length.greaterThan', 1)
    }
    verifikasiHasilSearch() {
        cy.get('.orangehrm-directory-card').should('exist')
    }
    verifikasiNamaDitemukan(nama) {
        cy.contains('.oxd-autocomplete-option', nama).should('be.visible')
    }
    verifikasiNamaTidakDitemukan() {
        cy.contains('.oxd-autocomplete-option', 'No Records Found').should('be.visible')
    }
    verifikasiReset() {
        cy.get('input[placeholder="Type for hints..."]').should('have.value', '')
        cy.get('.oxd-select-text').eq(0).should('contain.text', '-- Select --')
        cy.get('.oxd-select-text').eq(1).should('contain.text', '-- Select --')
    }
}

export default new DirectoryPage()
