import{test} from "@playwright/test"
//import login from '../../testdata/login.json'
import loginData from '../../testdata/login.json'
import Opportunity from '../../testdata/opportunity.json'
import { OpportyniyClass } from './../../pages/opportunity';
import { loginclass } from './../../pages/login';
import { login, random } from '../../utils/utils'


// test("Opportunity", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//     //for creating Contact
//     await page.getByRole("link",{name:"OPPORTUNITIES"}).click()
//     await page.getByAltText('Create Opportunity...').click() 
//     await page.locator('//input[@name="potentialname"]').fill(Opportunity.potentialname)
//     await page.locator('//select[@id="related_to_type"]').selectOption({value:"Contacts"})
//     //Handle Window
//     let [popup]=await Promise.all([
//        page.waitForEvent('popup'),
//        page.locator('(//img[@alt="Select"])[1]').click()
//    ])
//     await popup.locator('//a[@id="2"]').click()
//     console.log(popup.url());
//     await page.bringToFront()


//      await page.locator('//select[@name="opportunity_type"]').selectOption({value:"Existing Business"})
//      await page.locator('//select[@name="leadsource"]').selectOption({value:"Existing Customer"})
//      await page.locator('(//input[@name="assigntype"])[2]').click()
//      let Assigned_to=await page.locator('(//input[@name="assigntype"])[2]').isChecked()
//      console.log(Assigned_to)

//   await page.locator('#jscal_trigger_closingdate').click()
//   await page.getByRole('cell',{name:"30"}).nth(1).click()
//   await page.locator('//select[@name="sales_stage"]').selectOption({value:"Needs Analysis"})
//   await page.getByRole('button',{name:'Save '}).nth(1).click()

//   await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
// await page.locator('//a[text()="Sign Out"]').click()

// })

test("POM", async({page})=>{
await login(page, loginData)

    let obj=new OpportyniyClass(page)
    
    await obj.CreateOpppage({
     potentialename:Opportunity.potentialname + random(),
 selectOption : Opportunity.selectOption,
selectexistingBusiness:Opportunity.selectexistingBusiness,
selectexistingcustomer:Opportunity.selectexistingcustomer,
selectsalesstage:Opportunity.selectsalesstage

    })

await obj.signOut()   // ✅ optional but recommended, since your POM has this method



})