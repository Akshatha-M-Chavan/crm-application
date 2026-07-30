import { selectTodayDate, windowHandle } from '../utils/utils'
export class invoiceclass{
    constructor(page){
        this.page=page;
    this.More=page.locator('//a[text()="More"]')
    this.CreateInvoiceLink=page.locator('//a[text()="Invoice"]')
    this.CreateInvoiceButton=page.locator('//img[@title="Create Invoice..."]')
    this.Subject=page.locator('//input[@name="subject"]')
    this.TargetDateLocator= page.locator('//img[@id="jscal_trigger_duedate"]')
    this.todaydate=page.getByText('Today', { exact: true })
    // const today = new Date()
    // const todayDay = today.getDate()
    this.radioButton=page.locator('(//input[@type="radio"])[2]')
    this.Organizationpopup2= page.locator('(//img[@title="Select"])[3]')
    this.billstreet= page.locator('//textarea[@name="bill_street"]')
    this.shipstreet= page.locator('//textarea[@name="ship_street"]')
    this.salespopup2=page.locator('(//img[@title="Select"])[1]')
    this.productpopup2 = page.locator('//img[@id="searchIcon1"]')
    this.quantity= page.locator('//input[@id="qty1"]')
    this.discount= page.locator('(//a[text()="Discount"])[1]')
    this.discount1= page.locator('(//input[@name="discount1"])[3]')
    this.listprice= page.locator('//input[@id="listPrice1"]')
    this.save= page.locator('(//input[@title="Save [Alt+S]"])[1]')
    this.hover= page.locator('//img[@src="themes/softed/images/user.PNG"]')
    this.signout= page.locator('//a[text()="Sign Out"]')
    }

// ONE method — the entire create-invoice flow, top to bottom, in real order
    async createInvoice({Subject, billstreet, shipstreet, quantity, listprice}) {
        // Open the form
        await this.More.click()
        await this.CreateInvoiceLink.click()
        await this.CreateInvoiceButton.click()

        // Fill Subject
        await this.Subject.fill(Subject)

        // // Sales Order popup
        // let [salesPopup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.salespopup2.click()
        // ])
        // await salesPopup.getByRole("link", {name: "testsubject"}).click()
        // await this.page.bringToFront()

         // Sales Order popup — using windowHandle
        let salesPopup = await windowHandle(this.page, this.salespopup2.click())
        await salesPopup.getByRole("link", { name: "testsubject", exact: true }).click()
        await this.page.bringToFront()
 
        // Organization popup — using windowHandle
        let orgPopup = await windowHandle(this.page, this.Organizationpopup2.click())
        await orgPopup.locator('//a[@id="3"]').click()
        await this.page.bringToFront()

        // Fill address fields
        await this.billstreet.fill(billstreet)
        await this.shipstreet.fill(shipstreet)

        // // Calendar - select today
        // await this.TargetDateLocator.click()
        // await this.todaydate.click()

        // const today = new Date()
        // const todayDay = today.getDate()
        // await this.page.getByRole("cell", { name: String(todayDay), exact: true }).click()

         // Calendar - select today — now one line, using utils
        await selectTodayDate(this.page, this.TargetDateLocator, this.todaydate)

        // // Product popup
        // let [productPopup] = await Promise.all([
        //     this.page.waitForEvent('popup'),
        //     this.productpopup2.click()
        // ])
        // await productPopup.getByRole("link", {name: "Product Test"}).click()
        // await this.page.bringToFront()

         // Product popup — using windowHandle
        let productPopup = await windowHandle(this.page, this.productpopup2.click())
        await productPopup.getByRole("link", { name: "Product Test", exact: true }).click()
        await this.page.bringToFront()

        // Fill quantity, list price
        await this.quantity.fill(quantity)
        await this.listprice.fill(listprice)

        // Discount
        await this.discount.click()
        await this.discount1.click()

        // Save
        await this.save.click()
    }

    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}



    


