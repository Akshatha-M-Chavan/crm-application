import { windowHandle } from '../utils/utils'

export class OpportyniyClass {
    constructor(page) {
        this.page = page;

        this.oppbutton = page.getByRole("link", { name: "OPPORTUNITIES" })
        this.createopp = page.getByAltText('Create Opportunity...')
        this.potentialename = page.locator('//input[@name="potentialname"]')
        this.selectvontacts = page.locator('//select[@id="related_to_type"]')
        this.selectexistingBusiness = page.locator('//select[@name="opportunity_type"]')
        this.selectexistingcustomer = page.locator('//select[@name="leadsource"]')
        this.assigntype = page.locator('(//input[@name="assigntype"])[2]')
        this.closingdate = page.locator('#jscal_trigger_closingdate')
        this.cell = page.getByRole('cell', { name: "30" }).nth(1)
        this.selectsalesstage = page.locator('//select[@name="sales_stage"]')
        this.save = page.getByRole('button', { name: 'Save ' }).nth(1)
        this.selectPopup = page.locator('(//img[@alt="Select"])[1]')
        this.hover = page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout = page.locator('//a[text()="Sign Out"]')
    }

    async CreateOpppage({ potentialename, selectOption, selectexistingBusiness, selectexistingcustomer, selectsalesstage }) {
        await this.oppbutton.click()
        await this.createopp.click()
        await this.potentialename.fill(potentialename)
        await this.selectvontacts.selectOption({ value: selectOption })

        // let [popup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.selectPopup.click()
        // ])
        // await popup.locator('//a[@id="2"]').click()
        // console.log(popup.url())
        // await this.page.bringToFront()

            // Select popup — using windowHandle
        let popup = await windowHandle(this.page, this.selectPopup.click())
        await popup.locator('//a[@id="2"]').click()
        await this.page.bringToFront()
        

        await this.selectexistingBusiness.selectOption({ value: selectexistingBusiness })
        await this.selectexistingcustomer.selectOption({ value: selectexistingcustomer })

        await this.assigntype.click()
        const isAssignedChecked = await this.assigntype.isChecked()
        console.log("Assigned to checked:", isAssignedChecked)

        await this.closingdate.click()
        await this.cell.click()
        await this.selectsalesstage.selectOption({ value: selectsalesstage })
        await this.save.click()

        return isAssignedChecked
    }

    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}