import { test, expect } from '@playwright/test'
import { SignupPage } from '../pages/SignUpPage'
import value from '../utils/LogInCredential.json'

test('Signup->Enter Data->Click Sign Up', async ({ page }) => {
    const username = value.validusernamevalue
    const password = value.validpasswordvalue
    const signup = new SignupPage(page)
        await signup.urlnavigation()
        await signup.clickonsignup()
        await signup.enterusername(username)
        await signup.enterpassword(password)
        await signup.handlealert()//alert popup handling
        await signup.clickonsignupbutton()
        await signup.assertionforsignupandclose()//assertion retain to home page 
})

test('Signup->Enter Data->Click Close', async ({ page }) => {
    const username = value.validusernamevalue
    const password = value.validpasswordvalue
    const signup = new SignupPage(page)
        await signup.urlnavigation()
        await signup.clickonsignup()
        await signup.enterusername(username)
        await signup.enterpassword(password)
        await signup.clickonclosebutton()
        await signup.assertionforsignupandclose()//assertion after close
})

