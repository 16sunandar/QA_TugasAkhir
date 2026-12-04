import loginPage from '../support/loginPage'
import recruitmentPage from '../support/recruitmentPage'
import loginData from '../fixtures/loginData.json'
import recruitmentData from '../fixtures/recruitmentData.json'
import intercept from '../support/intercept'

describe('Verifikasi menu Recruitment OrangeHRM', () => {
    beforeEach(() => {
        loginPage.masukHalamanLogin()
        loginPage.masukanUsername(loginData.username)
        loginPage.masukanPassword(loginData.password)
        loginPage.klikTombolLogin()
        loginPage.verifikasiDashboard()
        intercept.requestRecruitment()
        recruitmentPage.klikMenuRecruitment(recruitmentData.menu)
        recruitmentPage.verifikasiHalamanRecruitment()
        intercept.tungguRecruitment()
    })
    it('TC-025 Klik menu Recruitment', () => {
        recruitmentPage.verifikasiHalamanRecruitment()
    })
    it('TC-026 Klik tab Candidates dan Vacancies', () => {
        recruitmentPage.klikTab(recruitmentData.vacancies)
        recruitmentPage.verifikasiHalamanVacancies()
        recruitmentPage.klikTab(recruitmentData.candidates)
        recruitmentPage.verifikasiHalamanCandidates()
    })
    it('TC-027 Klik filter Job Title', () => {
        recruitmentPage.klikFilter(recruitmentData.jobTitle)
        recruitmentPage.verifikasiPilihanFilter()
    })
    it('TC-028 Klik filter Vacancy', () => {
        recruitmentPage.klikFilter(recruitmentData.vacancy)
        recruitmentPage.verifikasiPilihanFilter()
    })
    it('TC-029 Klik filter Hiring Manager', () => {
        recruitmentPage.klikFilter(recruitmentData.hiringManager)
        recruitmentPage.verifikasiPilihanFilter()
    })
    it('TC-030 Klik filter Status', () => {
        recruitmentPage.klikFilter(recruitmentData.status)
        recruitmentPage.verifikasiPilihanFilter()
    })
    it('TC-031 Klik Search tanpa filter', () => {
        recruitmentPage.klikSearch()
        intercept.tungguRecruitment()
        recruitmentPage.verifikasiHasilSearch()
    })
    it('TC-034 Klik tombol Add', () => {
        recruitmentPage.klikAdd()
        recruitmentPage.verifikasiFormAdd()
    })
})
