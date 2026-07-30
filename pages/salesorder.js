import { windowHandle, selectTodayDate } from '../utils/utils'

export class salesOrderClass {
    constructor(page) {
        this.page = page;

        // Locators only
        this.moreLink = page.locator('//a[text()="More"]')
        this.salesOrderLink = page.locator('//a[text()="Sales Order"]')
        this.createSalesOrder = page.locator('//img[@title="Create Sales Order..."]')
        this.subject = page.locator('//input[@name="subject"]')
        this.calendarIcon = page.locator('//img[@id="jscal_trigger_duedate"]')
        this.todayDate = page.getByText('Today', { exact: true })
        this.carrier = page.locator('//select[@name="carrier"]')
        this.radioButton = page.locator('(//input[@type="radio"])[2]')
        this.soStatus = page.locator('//select[@name="sostatus"]')
        this.opportunityPopup = page.locator('(//img[@title="Select"])[1]')
        this.organizationPopup = page.locator('(//img[@title="Select"])[4]')
        this.invoiceStatus = page.locator('//select[@name="invoicestatus"]')
        this.billStreet = page.locator('//textarea[@name="bill_street"]')
        this.shipStreet = page.locator('//textarea[@name="ship_street"]')
        this.productPopup = page.locator('//img[@id="searchIcon1"]')
        this.quantity = page.locator('//input[@id="qty1"]')
        this.discountLink = page.locator('(//a[text()="Discount"])[1]')
        this.discount1 = page.locator('(//input[@name="discount1"])[3]')
        this.listPrice = page.locator('//input[@id="listPrice1"]')
        this.save = page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.hover = page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout = page.locator('//a[text()="Sign Out"]')
    }

    // ONE method — the entire create-sales-order flow, top to bottom, in real order
    async createSalesOrderEntry({ subject, bill_street, ship_street, qty1, listPrice1 }) {
        // Open the form
        await this.moreLink.click()
        await this.salesOrderLink.click()
        await this.createSalesOrder.click()

        // Fill subject
        await this.subject.fill(subject)

        // Calendar - select today's date
        // await this.calendarIcon.click()
        // await this.todayDate.click()
        // const today = new Date()
        // const todayDay = today.getDate()
        // await this.page.getByRole("cell", { name: String(todayDay), exact: true }).click()
         await selectTodayDate(this.page, this.calendarIcon, this.todayDate)

        // Carrier + radio button + SO status
        await this.carrier.selectOption({ value: "DHL" })
        await this.radioButton.click()
        await this.soStatus.selectOption({ value: 'Approved' })

        // Opportunity popup
        // let [popup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.opportunityPopup.click()
        // ])
        // await popup.getByRole("link", { name: "TestOpportunity" }).click()
        // console.log(popup.url())
        // await this.page.bringToFront()
       
          // Opportunity popup — using windowHandle
        let popup = await windowHandle(this.page, this.opportunityPopup.click())
        await popup.getByRole("link", { name: "TestOpportunity", exact: true }).click()
        await this.page.bringToFront()

        // Organization Name popup
        // let [organizationPopup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.organizationPopup.click()
        // ])
        // await organizationPopup.getByRole("link", { name: "Qspiders" }).click()
        // console.log(organizationPopup.url())
        // await this.page.bringToFront()
        
        // Organization Name popup — using windowHandle
        let organizationPopup = await windowHandle(this.page, this.organizationPopup.click())
        await organizationPopup.getByRole("link", { name: "Qspiders", exact: true }).click()
        await this.page.bringToFront()

        // Invoice status + addresses
        await this.invoiceStatus.selectOption({ value: "Approved" })
        await this.billStreet.fill(bill_street)
        await this.shipStreet.fill(ship_street)

        // Product popup
        // let [productPopup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.productPopup.click()
        // ])
        // await productPopup.getByRole("link", { name: "Product Test" }).click()
        // console.log(productPopup.url())
        // await this.page.bringToFront()
        
        // Product popup — using windowHandle
        let productPopup = await windowHandle(this.page, this.productPopup.click())
        await productPopup.getByRole("link", { name: "Product Test", exact: true }).click()
        await this.page.bringToFront()

        // Quantity, discount, list price
        await this.quantity.fill(qty1)
        await this.discountLink.click()
        await this.discount1.click()
        await this.listPrice.fill(listPrice1)

        // Save
        await this.save.click()
    }

    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}