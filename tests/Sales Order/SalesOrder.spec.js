import{test} from "@playwright/test"
//import login from '../../testdata/login.json'
import salesOrder from '../../testdata/salesorder.json'
import loginData from '../../testdata/login.json'
import { salesOrderClass } from "../../pages/salesorder"
import { loginclass } from './../../pages/login';
import { login, random } from '../../utils/utils'

// test("Sales Order", async({page})=>{
//        await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//     //for creating salesOrder
//   await page.locator('//a[text()="More"]').click()
//    await page.locator('//a[text()="Sales Order"]').click()
   
//    await page.locator('//img[@title="Create Sales Order..."]').click()
//    await page.locator('//input[@name="subject"]').fill(salesOrder.subject)

//    //Calander
//    // STEP 1: Decide which locator field you're targeting 
//    await page.locator('//img[@id="jscal_trigger_duedate"]').click()
 
//     await page.getByText('Today', { exact: true }).click()
// const today = new Date()
// const todayDay = today.getDate()
// await page.getByRole("cell", { name: String(todayDay), exact: true }).click()

 

//    await page.locator('//select[@name="carrier"]').selectOption({value:"DHL"})
//    await page.locator('(//input[@type="radio"])[2]').click()

//    await page.locator('//select[@name="sostatus"]').selectOption({value:'Approved'})



//    //to handle the Opportunity  popup : 
//     let [popup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('(//img[@title="Select"])[1]').click()
//     ])
//     await popup.getByRole("link",{name:"TestOpportunity"}).click()
//     console.log(popup.url());
//     await page.bringToFront()

//    //to handle the Organization Name  popup : 
//     let [Organizationpopup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('(//img[@title="Select"])[4]').click()
//     ])
//     await Organizationpopup.getByRole("link",{name:"Qspiders"}).click()
//     console.log(Organizationpopup.url());
//     await page.bringToFront()

// await page.locator('//select[@name="invoicestatus"]').selectOption({value:"Approved"})
// await page.locator('//textarea[@name="bill_street"]').fill(salesOrder.bill_street)
// await page.locator('//textarea[@name="ship_street"]').fill(salesOrder.ship_street)


//      //to handle the product  popup : 
//     let [productPopup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('//img[@id="searchIcon1"]').click()
//     ])
//     await productPopup.getByRole("link",{name:"Product Test"}).click()
//     console.log(productPopup.url());
//     await page.bringToFront()

//    await page.locator('//input[@id="qty1"]').fill(salesOrder.qty1)
//     await page.locator('(//a[text()="Discount"])[1]').click()
//     await page.locator('(//input[@name="discount1"])[3]').click()
//    await page.locator('//input[@id="listPrice1"]').fill(salesOrder.listPrice1)
//    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()


//     await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
//   await page.locator('//a[text()="Sign Out"]').click()
// })

test("POM", async ({ page }) => {
    // let sign = new loginclass(page)
    // await sign.launchurl(login.url)
    // await sign.details(login.user_name, login.user_password)
     await login(page, loginData)
 
    let salesOrderPage = new salesOrderClass(page)
 
    await salesOrderPage.createSalesOrderEntry({
        subject: salesOrder.subject  + random(),
        bill_street: salesOrder.bill_street,
        ship_street: salesOrder.ship_street,
        qty1: salesOrder.qty1,
        listPrice1: salesOrder.listPrice1
    })
 
    await salesOrderPage.signOut()
})