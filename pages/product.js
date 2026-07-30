export class productclass{
    constructor(page) {
        this.page = page;
 
        // Locators only — no actions, no await here (constructor can't be async)
        this.productButton = page.getByRole("link", { name: "PRODUCTS" })
        this.createProduct = page.getByAltText('Create Product...')
        this.productName = page.locator('//input[@name="productname"]')
        this.firstCheckbox = page.getByRole("checkbox").first()
        this.tax1Check = page.locator('#tax1_check')
        this.tax1 = page.locator('#tax1')
        this.tax2Check = page.locator('#tax2_check')
        this.tax2 = page.locator('#tax2')
        this.tax3Check = page.locator('#tax3_check')
        this.tax3 = page.locator('#tax3')
        this.fileInput1 = page.locator('input[type="file"]').nth(0)
        this.fileInput2 = page.locator('input[type="file"]').nth(1)
        this.save = page.getByRole('button', { name: 'Save ' }).nth(1)
        this.hover = page.locator('//img[@src="themes/softed/images/user.PNG"]')
        this.signout = page.locator('//a[text()="Sign Out"]')
    }
 
    // ONE method — the entire create-product flow, top to bottom, in real order
    async createProductEntry({ productname, tax1, tax2, tax3, filePath1, filePath2 }) {
        // Open the form
        await this.productButton.click()
        await this.createProduct.click()
 
        // Fill product name
        await this.productName.fill(productname)
        await this.firstCheckbox.click()
 
        // Tax 1
        await this.tax1Check.click()
        await this.tax1.fill(tax1)
 
        // Tax 2
        await this.tax2Check.click()
        await this.tax2.fill(tax2)
 
        // Tax 3
        await this.tax3Check.click()
        await this.tax3.fill(tax3)
 
        // File uploads
        await this.fileInput1.setInputFiles(filePath1)
        await this.fileInput2.setInputFiles(filePath2)
 
        // Save
        await this.save.click()
    }
 
    // SECOND method — sign out
    async signOut() {
        await this.hover.hover()
        await this.signout.click()
    }
}
 


