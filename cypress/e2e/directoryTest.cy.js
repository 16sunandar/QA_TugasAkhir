
import loginPage from '../support/loginPage'
import directoryPage from '../support/directoryPage'
import loginData from '../fixtures/loginData.json'
import directoryData from '../fixtures/directoryData.json'
import intercept from '../support/intercept'

describe('Verifikasi menu Directory OrangeHRM', () => {
    beforeEach(() => {
        loginPage.masukHalamanLogin()
        loginPage.masukanUsername(loginData.username)
        loginPage.masukanPassword(loginData.password)
        loginPage.klikTombolLogin()
        loginPage.verifikasiDashboard()
        intercept.requestDirectory()
        directoryPage.klikMenuDirectory()
        intercept.tungguDirectory()
    })
    it('TC-012 Klik menu Directory', () => {
        directoryPage.verifikasiHalamanDirectory()
    })
    it('TC-013 Ketik pada Employee Name', () => {
        directoryPage.masukanNamaKaryawan(directoryData.namaKaryawan)
        directoryPage.verifikasiInputNama(directoryData.namaKaryawan)
    })
    it('TC-014 Klik filter Job Title', () => {
        directoryPage.klikJobTitle()
        directoryPage.verifikasiPilihanFilter()
    })
    it('TC-015 Klik filter Location', () => {
        directoryPage.klikLocation()
        directoryPage.verifikasiPilihanFilter()
    })
    it('TC-016 Klik Search tanpa filter', () => {
        directoryPage.klikSearch()
        intercept.tungguDirectory()
        directoryPage.verifikasiHasilSearch()
    })
    it('TC-017 Ketik nama Peter', () => {
        directoryPage.masukanNamaKaryawan(directoryData.namaKaryawan)
        directoryPage.verifikasiNamaDitemukan(directoryData.namaKaryawan)
    })
    it('TC-018 Ketik nama Peteer', () => {
        directoryPage.masukanNamaKaryawan(directoryData.namaKaryawanSalah)
        directoryPage.verifikasiNamaTidakDitemukan()
    })
    it('TC-023 Klik Reset', () => {
        directoryPage.masukanNamaKaryawan(directoryData.namaKaryawan)
        directoryPage.pilihNamaKaryawan(directoryData.namaKaryawan)
        directoryPage.klikJobTitle()
        directoryPage.pilihJobTitle(directoryData.jobTitle)
        directoryPage.klikLocation()
        directoryPage.pilihLocation(directoryData.location)
        directoryPage.klikReset()
        directoryPage.verifikasiReset()
    })
})
