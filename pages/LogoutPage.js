import { expect } from '@playwright/test'

export class LogoutPage {
    constructor(page) {
        this.page = page
        this.logoutlink = page.locator('#logout2')
        this.loginlink = page.locator('#login2')
    }
    async clickonlogout() {
        await this.logoutlink.click()
    }
    async assertionforsuccessfullogout() {
        await expect(this.loginlink).toHaveText('Log in') //login visible assertion login button visible 
    }
}
