import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ProductPage } from '../pages/AddToCartPage'
import value from '../utils/LogInCredential.json'

test('Login With Valid Credentials -> Select a popup -> Add to Cart -> Click Ok on popup', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const loginpassword = value.validpasswordvalue
    const login = new LoginPage(page)
    const product = new ProductPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.entervalidpassword(loginpassword)
        await login.loginbuttonclick()
        await product.clickonproduct()
        await product.productaddedpopup()
        await product.clickonaddtocart()
        await product.assertionforaddtocart() //assertionafteraddtocart
})