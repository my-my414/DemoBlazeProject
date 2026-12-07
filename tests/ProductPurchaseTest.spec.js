import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ProductPurchase } from '../pages/ProductPurchasePage'
import { ProductPage } from '../pages/AddToCartPage'
import value from '../utils/LogInCredential.json'
import purchasevalue from '../utils/PurchaseData.json'

test('Login -> Select A Product Under Phones -> Add to cart ->click ok ->add details->purchase', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const loginpassword = value.validpasswordvalue
    const name = purchasevalue.namefield
    const countryname = purchasevalue.country
    const cityname = purchasevalue.city
    const ccname = purchasevalue.creditcard
    const month = purchasevalue.month
    const year = purchasevalue.year
    const login = new LoginPage(page)
    const purchase = new ProductPurchase(page)
    const product = new ProductPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.entervalidpassword(loginpassword)
        await login.loginbuttonclick()
        await purchase.clickonphonelink()
        await purchase.clickonphone()
        await product.clickonaddtocart()
        await product.productaddedpopup()
        await purchase.clickoncart()
        await purchase.clickonplaceorder()
        await purchase.entername(name)
        await purchase.entercountryname(countryname)
        await purchase.entercityname(cityname)
        await purchase.creditcardname(ccname)
        await purchase.monthname(month)
        await purchase.yearvalue(year)
        await purchase.clickonpurchasebutton()
        await purchase.clickonokbutton()
        await login.validassertionforlogin() //verify logout button visible
})

test('Login -> Select A Product Under Monitors -> Add to cart ->click ok ->add details->purchase', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const loginpassword = value.validpasswordvalue
    const name = purchasevalue.namefield
    const countryname = purchasevalue.country
    const cityname = purchasevalue.city
    const ccname = purchasevalue.creditcard
    const month = purchasevalue.month
    const year = purchasevalue.year
    const login = new LoginPage(page)
    const purchase = new ProductPurchase(page)
    const product = new ProductPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.entervalidpassword(loginpassword)
        await login.loginbuttonclick()
        await purchase.clickonmonitorlink()
        await purchase.clickonmonitor()
        await product.clickonaddtocart()
        await product.productaddedpopup()
        await purchase.clickoncart()
        await purchase.clickonplaceorder()
        await purchase.entername(name)
        await purchase.entercountryname(countryname)
        await purchase.entercityname(cityname)
        await purchase.creditcardname(ccname)
        await purchase.monthname(month)
        await purchase.yearvalue(year)
        await purchase.clickonpurchasebutton()
        await purchase.clickonokbutton()
        await login.validassertionforlogin() //verify logout button visible
})
