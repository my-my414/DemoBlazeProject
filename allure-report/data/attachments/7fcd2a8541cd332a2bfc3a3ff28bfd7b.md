# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTest.spec.js >> Verify Login With Invalid Username and Invalid Password
- Location: tests\LoginTest.spec.js:43:1

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://www.demoblaze.com/", waiting until "load"

```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | export class LoginPage {
  3  |     constructor(page) {
  4  |         this.page = page
  5  |         this.loginlink = page.locator('#login2')
  6  |         this.loginusernamefield = page.locator('#loginusername')
  7  |         this.loginpasswordfield = page.locator('#loginpassword')
  8  |         this.loginbutton = page.locator("//button[text()='Log in']")
  9  |         this.logoutbutton = page.locator('#logout2')
  10 |     }
  11 |     async urlnavigation() {
> 12 |         await this.page.goto("https://www.demoblaze.com/")
     |                         ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  13 |     }
  14 |     async clickonlogin() { 
  15 |         await this.loginlink.click()
  16 |     }
  17 |     async entervalidusername(loginusername) {
  18 |         await this.loginusernamefield.fill(loginusername)
  19 |     }
  20 |     async enterinvalidusername(logininvalidusername) {
  21 |         await this.loginusernamefield.fill(logininvalidusername)
  22 |     }
  23 |     async entervalidpassword(loginpassword) {
  24 |         await this.loginpasswordfield.fill(loginpassword)
  25 |     }
  26 |     async enterinvalidpassword(logininvalidpassword) {
  27 |         await this.loginpasswordfield.fill(logininvalidpassword)
  28 |     }
  29 |     async loginbuttonclick() {
  30 |         await this.loginbutton.click()
  31 |     }
  32 |     async validassertionforlogin() {
  33 |         await expect(this.logoutbutton).toHaveText("Log out")
  34 |     }
  35 |     async assertionforinvalidlogin() {
  36 | 
  37 |         await expect(this.page).toHaveURL("https://www.demoblaze.com")
  38 |     }
  39 |     async handlealertforinvalidusername() {
  40 |         this.page.on('dialog', async alertbox => {
  41 |             expect(alertbox.message()).toBe('User does not exist.')
  42 |             await alertbox.accept()
  43 |         }
  44 |         )
  45 |     }
  46 |     async handlealertforinvalidpassword() {
  47 |         this.page.on('dialog', async alertbox => {
  48 |             expect(alertbox.message()).toBe('Wrong password.')
  49 |             await alertbox.accept()
  50 |         }
  51 |         )
  52 |     }
  53 |     async handlealertforinvalidusernameandpassword() {
  54 |         this.page.on('dialog', async alertbox => {
  55 |             expect(alertbox.message()).toBe('User does not exist.')
  56 |             await alertbox.accept()
  57 |         }
  58 |         )
  59 |     }
  60 | 
  61 | }
```