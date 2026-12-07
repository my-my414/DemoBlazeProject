import { expect } from '@playwright/test'
export class ProductPage {
    constructor(page) {
        this.page = page
        this.productclick = page.locator('//a[text()="Nokia lumia 1520"]')
        this.addtocartbutton = page.locator('//a[text()="Add to cart"]')
    }
    async clickonproduct() {
        await this.productclick.click()
    }
    async clickonaddtocart() {
        await this.addtocartbutton.click()
    }
    async productaddedpopup() {
        this.page.on('dialog', async alertbox => {
            expect(alertbox.message()).toBe('Product added.')
            await alertbox.accept()
        }
        )
    }
    async assertionforaddtocart() {
        await expect(this.page).toHaveURL("https://www.demoblaze.com/prod.html?idp_=2#")
    }
}
