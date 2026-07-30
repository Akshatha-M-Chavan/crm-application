export class leadsclass {
    constructor(page) {
        this.page = page;
 
        // Locators only
        this.leadsLink = page.getByRole("link", { name: "Leads" })
        this.createLead = page.getByAltText('Create Lead...')
        this.salutationType = page.locator('//select[@name="salutationtype"]')
        this.firstName = page.locator('//input[@name="firstname"]')
        this.lastName = page.locator('//input[@name="lastname"]')
        this.company = page.locator('//input[@name="company"]')
        this.radioButton = page.locator('(//input[@type="radio"])[1]')
        this.submitButton = page.locator('(//input[@type="submit"])[1]')
        this.verifyLastName = page.locator('//td[@id="mouseArea_Last Name"]')
        this.hover = page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout = page.locator('//a[text()="Sign Out"]')
    }
 
    // ONE method — the entire create-lead flow, top to bottom, in real order
    async createLeadEntry({ salutation, firstname, lastname, company }) {
        // Open the form
        await this.leadsLink.click()
        await this.createLead.click()
 
        // Fill basic details
        await this.salutationType.selectOption({ value: salutation })
        await this.firstName.fill(firstname)
        await this.lastName.fill(lastname)
        const savedLastName = await this.lastName.inputValue()
 
        await this.company.fill(company)
 
        // Radio button + verification value
        await this.radioButton.click()
        const isRadioChecked = await this.radioButton.isChecked()
        console.log("Radio button checked:", isRadioChecked)
 
        // Submit
        await this.submitButton.click()
 
        return savedLastName   // used in spec.js for verification
    }
 
    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}