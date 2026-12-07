import { expect } from '@playwright/test'

export class ProductPurchase {
  constructor(page) {
    this.page = page
    this.phonelink = page.locator("//a[text()='Phones']")
    this.monitorlink = page.locator("//a[text()='Monitors']")
    this.phoneproduct = page.locator('//a[text()="Nexus 6"]')
    this.monitorproduct = page.locator("//a[text()='Apple monitor 24']")
    this.cart = page.locator('//a[text()="Cart"]')
    this.placeorderbutton = page.locator("//button[text()='Place Order']")
    this.namefield = page.locator('#name')
    this.countryfield = page.locator('#country')
    this.cityfield = page.locator('#city')
    this.creditcardfield = page.locator('#card')
    this.monthfield = page.locator('#month')
    this.yearfield = page.locator('#year')
    this.purchasebutton = page.locator("//button[text()='Purchase']")
    this.successmessage = page.locator('//h2[text()="Thank you for your purchase!"]')
    this.okbutton = page.locator("//button[text()='OK']")
  }
  async clickonphonelink() {
    await this.phonelink.click()
  }
  async clickonmonitorlink() {
    await this.monitorlink.click()
  }
  async clickonphone() {
    await this.phoneproduct.click()
  }
  async clickonmonitor() {
    await this.monitorproduct.click()
  }
  async clickoncart() {
    await this.cart.click()
  }
  async clickonplaceorder() {
    await this.placeorderbutton.click()
  }
  async entername(name) {
    await this.namefield.fill(name)
  }
  async entercountryname(countryname) {
    await this.countryfield.fill(countryname)
  }
  async entercityname(cityname) {
    await this.cityfield.fill(cityname)
  }
  async creditcardname(ccname) {
    await this.creditcardfield.fill(ccname)
  }
  async monthname(month) {
    await this.monthfield.fill(month)
  }
  async yearvalue(year) {
    await this.yearfield.fill(year)
  }
  async clickonpurchasebutton() {
    await this.purchasebutton.click()
  }
  async successmessageassertion() {
    await expect(this.successmessage).toHaveText('Thank you for your purchase!')
  }
  async clickonokbutton() {
    await this.okbutton.click()
  }
}