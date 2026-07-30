import{test} from "@playwright/test"
//import login from '../../testdata/login.json'
import loginData from '../../testdata/login.json'
import Product from '../../testdata/product.json'
import { productclass } from "../../pages/product"
import { loginclass } from './../../pages/login';
import { login, random } from '../../utils/utils'

// test("Product", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//     //for creating Contact
//     await page.getByRole("link",{name:"PRODUCTS"}).click()
//     await page.getByAltText('Create Product...').click()
//     await page.locator('//input[@name="productname"]').fill(Product.productname)
//     await page.getByRole("checkbox").first().click()
//     await page.locator('#tax1_check').click()
//     await page.locator('#tax1').fill(Product.tax1)
//     await page.locator('#tax2_check').click()
//     await page.locator('#tax2').fill(Product.tax2)
//     await page.locator('#tax3_check').click()
//     await page.locator('#tax3').fill(Product.tax3)

// await page.locator('input[type="file"]').nth(0).setInputFiles('H:/Akshatha Automation/PLAYWRIGHT/screenshot/example.png')
// await page.locator('input[type="file"]').nth(1).setInputFiles('H:/Akshatha Automation/PLAYWRIGHT/screenshot/flipkart.png')

// await page.getByRole('button',{name:'Save '}).nth(1).click()

//   await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
//   await page.locator('//a[text()="Sign Out"]').click()

// })


test("POM", async ({ page }) => {
    // let sign = new loginclass(page)
    // await sign.launchurl(login.url)
    // await sign.details(login.user_name, login.user_password)
    await login(page, loginData)
 
    let productpage = new productclass(page)
 
    await productpage.createProductEntry({
        productname: Product.productname+ random(),
        tax1: Product.tax1,
        tax2: Product.tax2,
        tax3: Product.tax3,
        filePath1: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/example.png',
        filePath2: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/flipkart.png'
    })
 
    await productpage.signOut()
})