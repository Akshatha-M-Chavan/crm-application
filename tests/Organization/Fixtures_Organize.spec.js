import { test, expect } from '../../fixtures/fixtures'

test("POM", async ({ createdOrganization }) => {
    const { organizationPage, savedOrgName } = createdOrganization
    await expect(organizationPage.verifyOrgName).toContainText(savedOrgName, { timeout: 15000 })
})