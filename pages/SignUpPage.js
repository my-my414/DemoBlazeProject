import { expect } from '@playwright/test'
export class SignupPage {
    constructor(page) {
        this.page = page
        this.signuplink = page.locator('#signin2')
        this.usernamefield = page.locator('#sign-username')
        this.passwordfield = page.locator('#sign-password')
        this.signupbutton = page.locator("//button[text()='Sign up']")
        this.closebutton = page.locator("#signInModal button.btn-secondary")//id+tag+class combination becaz matching two more elements

    }
    async urlnavigation() {
        await this.page.goto("https://www.demoblaze.com/")
    }
    async clickonsignup() {
        await this.signuplink.click()
    }
    async enterusername(username) {
        await this.usernamefield.fill(username)
    }
    async enterpassword(password) {
        await this.passwordfield.fill(password)
    }
    async clickonsignupbutton() {
        await this.signupbutton.click()
    }
    async handlealert() {
        this.page.on('dialog', async alertbox => {
            expect(alertbox.message()).toBe('This user already exist.')
            await alertbox.accept()
        }
        )
    }
    async clickonclosebutton() {
        await this.closebutton.click()
    }
    async assertionforsignupandclose() {
        await expect(this.page).toHaveURL("https://www.demoblaze.com")
    }
}
