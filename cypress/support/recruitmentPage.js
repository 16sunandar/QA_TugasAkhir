
class RecruitmentPage {
    klikMenuRecruitment(menu) {
        cy.contains('a', menu).click()
    }
    klikTab(namaTab) {
        cy.contains('a', namaTab).click()
    }
    klikFilter(namaFilter) {
        cy.contains('label', namaFilter).parents('.oxd-input-group').find('.oxd-select-text').click()
    }
    klikSearch() {
        cy.contains('button', 'Search').click()
    }
    klikAdd() {
        cy.contains('button', 'Add').click()
    }
    verifikasiHalamanRecruitment() {
        cy.url().should('include', '/recruitment')
        cy.contains('h5', 'Candidates').should('be.visible')
    }
    verifikasiHalamanVacancies() {
        cy.url().should('include', '/viewJobVacancy')
        cy.contains('h5', 'Vacancies').should('be.visible')
    }
    verifikasiHalamanCandidates() {
        cy.url().should('include', '/viewCandidates')
        cy.contains('h5', 'Candidates').should('be.visible')
    }
    verifikasiPilihanFilter() {
        cy.get('[role="listbox"]').should('be.visible')
        cy.get('[role="option"]').should('have.length.greaterThan', 1)
    }
    verifikasiHasilSearch() {
        cy.contains('Records Found').should('be.visible')
        cy.get('.oxd-table-card').should('exist')
    }
    verifikasiFormAdd() {
        cy.contains('h6', 'Add Candidate').should('be.visible')
        cy.get('input[name="firstName"]').should('be.visible')
    }
}

export default new RecruitmentPage()
