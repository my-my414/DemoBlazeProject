import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import value from '../utils/LogInCredential.json'

test('Verify Login With Valid Credentials', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const loginpassword = value.validpasswordvalue
    const login = new LoginPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.entervalidpassword(loginpassword)
        await login.loginbuttonclick()
        await login.validassertionforlogin()//assertion after login
})

test('Verify Login With Invalid Username and Valid Password', async ({ page }) => {
    const logininvalidusername = value.invalidusernamevalue
    const loginpassword = value.validpasswordvalue
    const login = new LoginPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.enterinvalidusername(logininvalidusername)
        await login.entervalidpassword(loginpassword)
        await login.handlealertforinvalidusername()
        await login.loginbuttonclick()
        await login.assertionforinvalidlogin()//assertion for invalid credentials
})

test('Verify Login With Valid Username and Invalid Password', async ({ page }) => {
    const loginusername = value.validusernamevalue
    const logininvalidpassword = value.invalidpasswordvalue
    const login = new LoginPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.entervalidusername(loginusername)
        await login.enterinvalidpassword(logininvalidpassword)
        await login.handlealertforinvalidpassword()
        await login.loginbuttonclick()
        await login.assertionforinvalidlogin()//assertion for invalid credentials
})

test('Verify Login With Invalid Username and Invalid Password', async ({ page }) => {
    const logininvalidusername = value.invalidusernamevalue
    const logininvalidpassword = value.invalidpasswordvalue
    const login = new LoginPage(page)
        await login.urlnavigation()
        await login.clickonlogin()
        await login.enterinvalidusername(logininvalidusername)
        await login.enterinvalidpassword(logininvalidpassword)
        await login.handlealertforinvalidusernameandpassword()
        await login.loginbuttonclick()
        await login.assertionforinvalidlogin()//assertion for invalid credentials
})