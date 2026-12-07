import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { LogoutPage } from '../pages/LogoutPage'
import value from '../utils/LogInCredential.json'

test('Login with Valid Credentials -> Logout', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const loginpassword = value.validpasswordvalue
    const login = new LoginPage(page)
    const logout = new LogoutPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.entervalidpassword(loginpassword)
        await login.loginbuttonclick()
        await logout.clickonlogout()
        await logout.assertionforsuccessfullogout() //verify login button visible 
})