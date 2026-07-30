import { test as base } from '@playwright/test'
import { login, random } from '../utils/utils'

import loginData from '../testdata/login.json'
import contacts from '../testdata/contacts.json'
import Invoice from '../testdata/invoice.json'
import leads from '../testdata/leads.json'
import Opportunity from '../testdata/opportunity.json'
import Organization from '../testdata/organization.json'
import Product from '../testdata/product.json'
import Quote from '../testdata/quote.json'
import salesOrder from '../testdata/salesorder.json'

import { contactclass } from '../pages/contacts'
import { invoiceclass } from '../pages/invoice'
import { leadsclass } from '../pages/leads'
import { OpportyniyClass } from '../pages/opportunity'
import { organizationclass } from '../pages/organization'
import { productclass } from '../pages/product'
import { quoteclass } from '../pages/quote'
import { salesOrderClass } from '../pages/salesorder'

// Custom fixtures: each pair is (1) a logged-in Page Object, (2) the completed
// "create" action already run as SETUP, with sign-out handled as TEARDOWN.
// The spec file only needs to ASSERT — no login, no method calls, no sign-out.
export const test = base.extend({

    // ---------------- CONTACT ----------------
    contactPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new contactclass(page))
    },
    createdContact: async ({ contactPage }, use) => {
            const savedLastName = await contactPage.createContact({
            salutation: "Ms.",
            firstName: contacts.FirstName + random(),
            lastName: contacts.LastName,
            filePath: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/-page-1780025643536.png'
        })
        await use({ contactPage})          // test runs here
        await contactPage.signOut()                        // teardown
    },

    // ---------------- INVOICE ----------------
    invoicePage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new invoiceclass(page))
    },
    createdInvoice: async ({ invoicePage }, use) => {
        await invoicePage.createInvoice({
            Subject: Invoice.subject + random(),
            billstreet: Invoice.bill_street,
            shipstreet: Invoice.ship_streettName,
            quantity: Invoice.qty1,
            listprice: Invoice.listPrice1
        })
        await use({ invoicePage })
        await invoicePage.signOut()
    },

    // ---------------- LEADS ----------------
    leadsPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new leadsclass(page))
    },
    createdLead: async ({ leadsPage }, use) => {
        const savedLastName = await leadsPage.createLeadEntry({
            salutation: 'Ms.',
            firstname: leads.firstname,
            lastname: leads.lastname + random(),
            company: leads.company
        })
        await use({ leadsPage, savedLastName })
        await leadsPage.signOut()
    },

    // ---------------- OPPORTUNITY ----------------
    opportunityPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new OpportyniyClass(page))
    },
    createdOpportunity: async ({ opportunityPage }, use) => {
        await opportunityPage.CreateOpppage({
            potentialename: Opportunity.potentialname + random(),
            selectOption: Opportunity.selectOption,
            selectexistingBusiness: Opportunity.selectexistingBusiness,
            selectexistingcustomer: Opportunity.selectexistingcustomer,
            selectsalesstage: Opportunity.selectsalesstage
        })
        await use({ opportunityPage })
        await opportunityPage.signOut()
    },

    // ---------------- ORGANIZATION ----------------
    organizationPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new organizationclass(page))
    },
    createdOrganization: async ({ organizationPage }, use) => {
        const savedOrgName = await organizationPage.createOrganization({
            organizationName: Organization.Organization_Name + random(),
            website: Organization.website,
            tickerSymbol: Organization.Ticker_Symbol
        })
        await use({ organizationPage, savedOrgName })
        await organizationPage.signOut()
    },

    // ---------------- PRODUCT ----------------
    productPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new productclass(page))
    },
    createdProduct: async ({ productPage }, use) => {
        await productPage.createProductEntry({
            productname: Product.productname + random(),
            tax1: Product.tax1,
            tax2: Product.tax2,
            tax3: Product.tax3,
            filePath1: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/example.png',
            filePath2: 'H:/Akshatha Automation/PLAYWRIGHT/screenshot/flipkart.png'
        })
        await use({ productPage })
        await productPage.signOut()
    },

    // ---------------- QUOTE ----------------
    quotePage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new quoteclass(page))
    },
    createdQuote: async ({ quotePage }, use) => {
        await quotePage.createQuoteEntry({
            subject: Quote.subject + random(),
            qty1: Quote.qty1,
            listPrice1: Quote.listPrice1
        })
        await use({ quotePage })
        await quotePage.signOut()
    },

    // ---------------- SALES ORDER ----------------
    salesOrderPage: async ({ page }, use) => {
        await login(page, loginData)
        await use(new salesOrderClass(page))
    },
    createdSalesOrder: async ({ salesOrderPage }, use) => {
        await salesOrderPage.createSalesOrderEntry({
            subject: salesOrder.subject + random(),
            bill_street: salesOrder.bill_street,
            ship_street: salesOrder.ship_street,
            qty1: salesOrder.qty1,
            listPrice1: salesOrder.listPrice1
        })
        await use({ salesOrderPage })
        await salesOrderPage.signOut()
    },
})

export { expect } from '@playwright/test'