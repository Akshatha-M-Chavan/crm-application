import {test,expect} from "@playwright/test";
//import login from '../../testdata/login.json'
import loginData from '../../testdata/login.json'
import leads from '../../testdata/leads.json'
import { loginclass } from './../../pages/login';
import { leadsclass } from './../../pages/leads';
import { login, random } from '../../utils/utils'


// test("Leads Creation", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
//     let title = await page.title()
//     console.log(title);

//     //for creating Leads
//     await page.getByRole("link",{name:"Leads"}).click()
//     await page.getByAltText('Create Lead...').click()
//     await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
//     await page.locator('//input[@name="firstname"]').fill(leads.firstname)
//     await page.locator('//input[@name="lastname"]').fill(leads.lastname)
//    let lastname= await page.locator('//input[@name="lastname"]').fill(leads.lastname).inputValue()
//     await page.locator('//input[@name="company"]').fill(leads.company)
//     await page.locator('(//input[@type="radio"])[1]').click()
//     let radiobutton= await page.locator('(//input[@type="radio"])[1]').isChecked()
//      console.log(radiobutton);

//     await page.locator('(//input[@type="submit"])[1]').click()

//     //verification of company:
//     // let verify_lastName=await page.locator('//td[@id="mouseArea_Last Name"]').textContent()
//     // if(lastname===verify_lastName){
//     //     console.log("Created Leads Successfully");
        
//     // }else{
//     //     console.log("Leads Not Created.");
        
//     // }
// //verification of lastname:
// await expect(page.locator('//td[@id="mouseArea_Last Name"]')).toContainText(lastname)
     
// await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
// await page.locator('//a[text()="Sign Out"]').click()

// })

// test("POM1", async({page})=>{
//     let sign=new loginclass(page)
//     await page.goto(login.url)
//     await sign.username.fill(login.user_name)
//     await sign.password.fill(login.user_password)
//     await sign.button.click()

//})

test("POM", async ({ page }) => {
    // let sign = new loginclass(page)
    // await sign.launchurl(login.url)
    // await sign.details(login.user_name, login.user_password)
    await login(page, loginData)
 
    let leadpage = new leadsclass(page)
 
    let savedLastName = await leadpage.createLeadEntry({
        salutation: 'Ms.',
        firstname: leads.firstname,
        lastname: leads.lastname,
        company: leads.company
    })
 
    // verification of lastname
    await expect(leadpage.verifyLastName).toContainText(savedLastName)
 
    await leadpage.signOut()
})