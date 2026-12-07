import { expect } from '@playwright/test'
export class LoginPage {
    constructor(page) {
        this.page = page
        this.loginlink = page.locator('#login2')
        this.loginusernamefield = page.locator('#loginusername')
        this.loginpasswordfield = page.locator('#loginpassword')
        this.loginbutton = page.locator("//button[text()='Log in']")
        this.logoutbutton = page.locator('#logout2')
    }
    async urlnavigation() {
        await this.page.goto("https://www.demoblaze.com/")
    }
    async clickonlogin() { 
        await this.loginlink.click()
    }
    async entervalidusername(loginusername) {
        await this.loginusernamefield.fill(loginusername)
    }
    async enterinvalidusername(logininvalidusername) {
        await this.loginusernamefield.fill(logininvalidusername)
    }
    async entervalidpassword(loginpassword) {
        await this.loginpasswordfield.fill(loginpassword)
    }
    async enterinvalidpassword(logininvalidpassword) {
        await this.loginpasswordfield.fill(logininvalidpassword)
    }
    async loginbuttonclick() {
        await this.loginbutton.click()
    }
    async validassertionforlogin() {
        await expect(this.logoutbutton).toHaveText("Log out")
    }
    async assertionforinvalidlogin() {

        await expect(this.page).toHaveURL("https://www.demoblaze.com")
    }
    async handlealertforinvalidusername() {
        this.page.on('dialog', async alertbox => {
            expect(alertbox.message()).toBe('User does not exist.')
            await alertbox.accept()
        }
        )
    }
    async handlealertforinvalidpassword() {
        this.page.on('dialog', async alertbox => {
            expect(alertbox.message()).toBe('Wrong password.')
            await alertbox.accept()
        }
        )
    }
    async handlealertforinvalidusernameandpassword() {
        this.page.on('dialog', async alertbox => {
            expect(alertbox.message()).toBe('User does not exist.')
            await alertbox.accept()
        }
        )
    }

}