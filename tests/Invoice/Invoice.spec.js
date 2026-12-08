import{test} from "@playwright/test"
//import login from '../../testdata/login.json'
import Invoice from '../../testdata/invoice.json'
//import { loginclass} from './../../pages/login';
import { invoiceclass } from './../../pages/invoice';
import loginData from '../../testdata/login.json'
import { login, random } from '../../utils/utils'



// test("Invoice", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//       //for creating Invoice
//   await page.locator('//a[text()="More"]').click()
//    await page.locator('//a[text()="Invoice"]').click()
   
//    await page.locator('//img[@title="Create Invoice..."]').click()
//    await page.locator('//input[@name="subject"]').fill(Invoice.subject)

//    //Calander
//    // STEP 1: Decide which locator field you're targeting 
//    await page.locator('//img[@id="jscal_trigger_duedate"]').click()
 
//     await page.getByText('Today', { exact: true }).click()
// const today = new Date()
// const todayDay = today.getDate()
// await page.getByRole("cell", { name: String(todayDay), exact: true }).click()
// await page.locator('(//input[@type="radio"])[2]').click()

//    //to handle the salesOrder  popup : 
//     let [popup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('(//img[@title="Select"])[1]').click()
//     ])
//     await popup.getByRole("link",{name:"testsubject"}).click()
//     console.log(popup.url());
//     await page.bringToFront()

//    //to handle the Organization Name  popup : 
//     let [Organizationpopup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('(//img[@title="Select"])[3]').click()
//     ])
//     await Organizationpopup.getByRole("link",{name:"Qspiders"}).click()
//     console.log(Organizationpopup.url());
//     await page.bringToFront()


// await page.locator('//textarea[@name="bill_street"]').fill(Invoice.bill_street)
// await page.locator('//textarea[@name="ship_street"]').fill(Invoice.ship_streettName)

//      //to handle the product  popup : 
//     let [productPopup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.locator('//img[@id="searchIcon1"]').click()
//     ])
//     await productPopup.getByRole("link",{name:"Product Test"}).click()
//     console.log(productPopup.url());
//     await page.bringToFront()

//    await page.locator('//input[@id="qty1"]').fill(Invoice.qty1)
//     await page.locator('(//a[text()="Discount"])[1]').click()
//     await page.locator('(//input[@name="discount1"])[3]').click()
//    await page.locator('//input[@id="listPrice1"]').fill(Invoice.listPrice1)
//    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()


//     await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
//   await page.locator('//a[text()="Sign Out"]').click()


// })

test("POM @Regression",async({page})=>{
     // let Signin=new loginclass(page)
     // await Signin.launchurl(login.url)
     // await Signin.details(login.user_name,login.user_password)
      await login(page, loginData)

     let obj=new invoiceclass(page)

      // One method call instead of ~10 lines
          await obj.createInvoice({
          Subject: Invoice.subject + random(),
          billstreet : Invoice.bill_street,
          shipstreet : Invoice.ship_streettName,
          quantity : Invoice.qty1,
          listprice : Invoice.listPrice1

     })
 

})