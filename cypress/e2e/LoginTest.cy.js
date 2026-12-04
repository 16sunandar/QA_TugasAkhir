
import loginPage from '../support/loginPage'
import loginData from '../fixtures/loginData.json'
import intercept from '../support/intercept'

describe('Verifikasi fitur Login OrangeHRM', () => {
    beforeEach(() => {
        loginPage.masukHalamanLogin()
    })
    it('TC-001 Login dengan username dan password benar', () => {
        intercept.requestLogin()
        loginPage.masukanUsername(loginData.username)
        loginPage.masukanPassword(loginData.password)
        loginPage.klikTombolLogin()
        intercept.tungguLogin()
        loginPage.verifikasiDashboard()
    })
    it('TC-002 Login dengan username dan password salah', () => {
        intercept.requestLogin()
        loginPage.masukanUsername(loginData.usernameSalah)
        loginPage.masukanPassword(loginData.passwordSalah)
        loginPage.klikTombolLogin()
        intercept.tungguLogin()
        loginPage.verifikasiLoginGagal()
    })
    it('TC-003 Login dengan username benar dan password salah', () => {
        intercept.requestLogin()
        loginPage.masukanUsername(loginData.username)
        loginPage.masukanPassword(loginData.passwordSalah2)
        loginPage.klikTombolLogin()
        intercept.tungguLogin()
        loginPage.verifikasiLoginGagal()
    })
    it('TC-004 Login dengan username salah dan password benar', () => {
        intercept.requestLogin()
        loginPage.masukanUsername(loginData.usernameSalah2)
        loginPage.masukanPassword(loginData.password)
        loginPage.klikTombolLogin()
        intercept.tungguLogin()
        loginPage.verifikasiLoginGagal()
    })
    it('TC-005 Klik Forgot your password', () => {
        loginPage.klikForgotPassword()
        loginPage.verifikasiUrlResetPassword()
    })
    it('TC-006 Melihat tampilan reset password', () => {
        loginPage.klikForgotPassword()
        loginPage.verifikasiFormResetPassword()
    })
    it('TC-009 Klik Cancel', () => {
        loginPage.klikForgotPassword()
        loginPage.klikCancel()
        loginPage.verifikasiHalamanLogin()
    })
    it('TC-010 Login tanpa username dan password', () => {
        loginPage.klikTombolLogin()
        loginPage.verifikasiRequired()
    })
})
