import { windowHandle, selectTodayDate } from '../utils/utils'

//Create Class
export class contactclass{
    constructor(page){
         this.page=page;
         this.contactButton=page.getByRole("link",{name:"Contacts"})
         this.createcontactimg=page.getByAltText('Create Contact...')
         this.salutationtype=page.locator('//select[@name="salutationtype"]')
         this.firstname=page.locator('//input[@name="firstname"]')
         this.lastName=page.locator('//input[@name="lastname"]')
         this.handlewindow=page.locator('(//img[@alt="Select"])[1]')
         this.birtdaycalander=page.locator('//img[@id="jscal_trigger_birthday"]')
         this.todaydate=page.getByText('Today', { exact: true })
        this.choosefiles=page.getByRole('button',{name:'Choose File'})
        this.save = page.locator('(//input[@title="Save [Alt+S]"])[1]')
       // this.verifyLastname=page.locator('//span[@id="dtlview_Last Name"]')
        this.verifyLastname=page.locator('//td[@id="mouseArea_Last Name"]')
        this.hover=page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout=page.locator('//a[text()="Sign Out"]')

    }
    

 // ONE method — the entire create-contact flow, top to bottom, in real order
    async createContact({ salutation, firstName, lastName, filePath }) {
        // Open the form
        await this.contactButton.click()
        await this.createcontactimg.click()
 
        // Fill basic details
        await this.salutationtype.selectOption({ value: salutation })
        await this.firstname.fill(firstName)
        await this.lastName.fill(lastName)
        const savedLastName = await this.lastName.inputValue()
 
        // // Handle "Select" popup window
        // let [popup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.handlewindow.click()
        // ])
        // await popup.locator('//a[@id="3"]').click()
        // await this.page.bringToFront()

         // Handle "Select" popup window — now just one line, using utils
        //  await handlePopupById(this.page, this.handlewindow, "3")

        let popup = await windowHandle(this.page, this.handlewindow.click())
        await popup.locator('//a[@id="3"]').click()
        await this.page.bringToFront()
 
        // // Calendar - select today's birthday
        // await this.birtdaycalander.click()
        // await this.todaydate.click()

        // const today = new Date()
        // const todayDay = today.getDate()
        // await this.page.getByRole("cell", { name: String(todayDay), exact: true }).click()

        // Calendar - select today's birthday — now just one line, using utils
        await selectTodayDate(this.page, this.birtdaycalander, this.todaydate)
         
        // Upload file
        await this.choosefiles.setInputFiles(filePath)
 
       // Save
        // await this.page.pause()   // ✅ add this line right before this.save.click()
        await this.save.click()
//     await this.page.waitForURL(/module=Contacts.*action=DetailView/, { timeout: 15000 })
// await this.page.waitForLoadState('domcontentloaded')
//     return savedLastName   // ✅ add this line

    }
 
    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}