import { windowHandle } from '../utils/utils'

export class organizationclass{
   constructor(page){
   this.page=page

        // Locators only — no actions here
        this.orgname = page.getByRole("link", { name: "Organizations" })
        this.createorg = page.getByAltText('Create Organization...')
        this.organizationNameField = page.locator('(//input[@type="text"])[2]')
        this.orgwebsite = page.locator('//input[@name="website"]')
        this.orgticket = page.locator('//input[@id="tickersymbol"]')
        this.selectPopup = page.getByRole("img", { name: "Select" })
        this.save = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.verifyOrgName = page.locator('//span[@id="dtlview_Organization Name"]')
        this.hover = page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout = page.locator('//a[text()="Sign Out"]')
    }
 
    // ONE method — the entire create-organization flow, top to bottom, in real order
    async createOrganization({ organizationName, website, tickerSymbol }) {
        // Open the form
        await this.orgname.click()
        await this.createorg.click()
 
        // Fill organization name
        await this.organizationNameField.fill(organizationName)
        const savedOrgName = await this.organizationNameField.inputValue()
 
        // Fill website & ticker symbol
        await this.orgwebsite.fill(website)
        await this.orgticket.fill(tickerSymbol)
 
        // // Handle "Select" popup window
        // let [popup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.selectPopup.click()
        // ])
        // await popup.getByRole("link", { name: "TestOrganization" }).first().click()
        // console.log(popup.url())
        // await this.page.bringToFront()
        
        // Select popup — using windowHandle
        let popup = await windowHandle(this.page, this.selectPopup.click())
        await popup.getByRole("link", { name: "TestOrganization", exact: true }).click()
        await this.page.bringToFront()
 
        // Save
        await this.save.click()
 
        return savedOrgName   // used in spec.js for verification
        
    }
 
    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}

