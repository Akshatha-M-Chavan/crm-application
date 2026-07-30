import{test,expect } from "@playwright/test"
//import login from '../../testdata/login.json'
import Organization from '../../testdata/organization.json'
import loginData from '../../testdata/login.json'
import { organizationclass } from "../../pages/organization"
import { loginclass } from './../../pages/login';
import { login, random } from '../../utils/utils'



// test("Leads Organization", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//     //for creating Organization
//     await page.getByRole("link",{name:"Organizations"}).click()
//     await page.getByAltText('Create Organization...').click()
//     await page.locator('(//input[@type="text"])[2]').fill(Organization.Organization_Name)
//     let Organization1= await page.locator('(//input[@type="text"])[2]').inputValue()

//     await page.locator('//input[@name="website"]').fill(Organization.website)
//     await page.locator('//input[@id="tickersymbol"]').fill(Organization.Ticker_Symbol)

//     //to handle the popup : 
//     let [popup]=await Promise.all([
//         page.waitForEvent('popup'),
//         page.getByRole("img",{name:"Select"}).click()
//     ])
//     await popup.getByRole("link",{name:"TestOrganization"}).first().click()
//     console.log(popup.url());
//     await page.bringToFront()


//     await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

// //validation:
//     let Organization_name=await page.locator('//span[@id="dtlview_Organization Name"]').textContent()
//     if(Organization1===Organization_name){
//         console.log("Organization Created Successfully");
        
//     }else{
//         console.log("Organization Created Successfully");
//     }

// await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
// await page.locator('//a[text()="Sign Out"]').click()


// })

test("POM",async({page})=>{
 
// let sign = new loginclass(page)
    // await sign.launchurl(login.url)
    // await sign.details(login.user_name, login.user_password)
 await login(page, loginData)

    let obj=new organizationclass(page)

let savedOrgName = await obj.createOrganization({
    organizationName: Organization.Organization_Name  + random(),
    website: Organization.website,
    tickerSymbol: Organization.Ticker_Symbol
})

console.log("Saved Organization Name:", savedOrgName)   // ✅ prints the returned value to your terminal

await expect(obj.verifyOrgName).toContainText(savedOrgName, { timeout: 15000 })

})