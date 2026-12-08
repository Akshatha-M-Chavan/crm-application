// import{test,expect} from "@playwright/test"
// //import login from '../../testdata/login.json'
// import contacts from '../../testdata/contacts.json'
// import { loginclass } from '../pages/login'
// import { contactclass } from "../../pages/contacts";
// import { login } from '../../utils/utils'
// import loginData from '../../testdata/login.json'

import { test, expect } from "@playwright/test"
import contacts from '../../testdata/contacts.json'
import loginData from '../../testdata/login.json'
import { contactclass } from "../../pages/contacts"
import { login } from '../../utils/utils'
import { random } from '../../utils/utils'

// test("Contacts", async({page})=>{
//     await page.goto(login.url)
//     await page.locator('//input[@name="user_name"]').fill(login.user_name)
//     await page.locator('//input[@name="user_password"]').fill(login.user_password)
//     await page.getByRole('button',{name:'Login'}).click()
    
//     //for creating Contact
//     await page.getByRole("link",{name:"Contacts"}).click() 
//     await page.getByAltText('Create Contact...').click() 
//     await page.locator('//select[@name="salutationtype"]').selectOption({value:"Ms."})
//     await page.locator('//input[@name="firstname"]').fill(contacts.FirstName)
//     await page.locator('//input[@name="lastname"]').fill(contacts.LastName)
//     let lastname=await page.locator('//input[@name="lastname"]').inputValue()
//     //Handle Window
//     let [popup]=await Promise.all([
//        page.waitForEvent('popup'),
//        page.locator('(//img[@alt="Select"])[1]').click()
//    ])
//     await popup.locator('//a[@id="3"]').click()
//     console.log(popup.url());
//     await page.bringToFront()


//     // //datepicker
//     //   await page.locator('#jscal_trigger_birthday').click()
//     //   await page.getByRole('cell',{name:'14'}).click()

//       //Calander
//    // STEP 1: Decide which locator field you're targeting 
//    await page.locator('//img[@id="jscal_trigger_birthday"]').click()
 
//     await page.getByText('Today', { exact: true }).click()
// const today = new Date()
// const todayDay = today.getDate()
// await page.getByRole("cell", { name: String(todayDay), exact: true }).click()



//     //file upload
//     await page.getByRole('button',{name:'Choose File'}).setInputFiles('H:/Akshatha Automation/PLAYWRIGHT/screenshot/-page-1780025643536.png')
  
//     //Save
//     await page.getByRole("button",{name:"Save"}).first().click()

//     // //verification
//     // let lastname_check=await page.locator('//td[@id="mouseArea_Last Name"]').textContent({timeout:10000})
//     // if (lastname===lastname_check)
//     // {
//     //     console.log("Contacts Created Successfully");
        
        
//     // }else{
//     //     console.log("Contacts Not Created Successfully");
        
//     // }
    
//     await expect(page.locator('//td[@id="mouseArea_Last Name"]')).toContainText(lastname)

//     await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
// await page.locator('//a[text()="Sign Out"]').click()

// })

// test("POM2", async({page})=>{
//     let sign=new loginclass(page)
//     await sign.launchurl(login.url)
//     await sign.details(login.user_name,login.user_password)

// //for creating Contact
// let contactpage=new contactclass(page)

//     await contactpage.contactButton.click()
//     await contactpage.createcontact.click() 
//     await contactpage.salutationtype.selectOption({value:"Ms."})
//     await contactpage.firstname.fill(contacts.FirstName)
//     await contactpage.lastName.fill(contacts.LastName)
//     let lastname=await contactpage.lastName.inputValue()
//     //Handle Window
//     await contactpage.selectFromPopup()
    
//    //Calander 
//    await contactpage.birtdaycalander.click()
 
//     await contactpage.todaydate.click()
//     const today = new Date()
//     const todayDay = today.getDate()
//     await contactpage.currentdate.click()

//     //file upload
//     await contactpage.choosefiles.setInputFiles('H:/Akshatha Automation/PLAYWRIGHT/screenshot/-page-1780025643536.png')
  
//     //Save
//     await contactpage.save.click()
    
//     // await expect(contactpage.verifyLastname).toContainText(lastname, { timeout: 15000 })
//     // await page.screenshot({ path: 'after-save-debug.png', fullPage: true })

//     await contactpage.hover.hover()
//     await contactpage.signout.click()

// })


test("POM2 Testfile 2 @smoke", async ({page}) => {
    // let sign = new loginclass(page)
    // await sign.launchurl(login.url)
    // await sign.details(login.user_name, login.user_password)
     await login(page, loginData)   // ✅ one line instead of 3

    let contactpage = new contactclass(page)

    // One method call instead of ~10 lines
    let lastname = await contactpage.createContact({
        salutation: "Ms.",
        firstName: contacts.FirstName + random(), 
        lastName: contacts.LastName + random(), 
        filePath: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/-page-1780025643536.png'
    })

     // Fixtures_contacts.spec.js
//await expect(contactpage.verifyLastname).toContainText(savedLastName , { timeout: 15000 })
    await contactpage.signOut()
})