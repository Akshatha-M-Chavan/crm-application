import { loginclass } from '../pages/login'

//for random names(like FirstName, Last Name etc we can use this)
export function random() {
    return Math.floor(Math.random() * 1000)
}

// Reusable helper functions used across multiple Page Object classes (Contact, Invoice, Quote, etc.)

export async function login(page, loginData) {
    const sign = new loginclass(page)
    await sign.launchurl(loginData.url)
    await sign.details(loginData.user_name, loginData.user_password)
}

// // Handles any "Select" popup window: waits for it, clicks a link inside it by id, brings main page back to front
// export async function handlePopupById(page, triggerLocator, elementId) {
//     let [popup] = await Promise.all([
//         page.waitForEvent('popup'),
//         triggerLocator.click()
//     ])
//     await popup.locator(`//a[@id="${elementId}"]`).click()
//     await page.bringToFront()
// }

// // Handles any "Select" popup window where you click a link by its visible text/role, instead of an id
// export async function handlePopupByRole(page, triggerLocator, linkName) {
//     let [popup] = await Promise.all([
//         page.waitForEvent('popup'),
//         triggerLocator.click()
//     ])
//     await popup.getByRole("link", { name: linkName, exact: true }).click()
//     await page.bringToFront()
// }

// Generic popup handler: waits for a popup triggered by "action", and returns the popup.
// The caller decides HOW to interact with it (by id, by role, by text, etc.) — this
// function only handles the one always-the-same part: waiting for and returning the popup.
export async function windowHandle(page, action) {
    let [popup] = await Promise.all([
        page.waitForEvent('popup'),
        action
    ])
    return popup
}

// Opens a date-picker calendar, clicks "Today", then clicks today's actual date cell
export async function selectTodayDate(page, calendarIconLocator, todayLinkLocator) {
    await calendarIconLocator.click()
    await todayLinkLocator.click()
    await page.locator('td.today').click()
}