import { test, expect } from '../../fixtures/fixtures'

test.only("POM", async ({ createdLead }) => {
    const { leadsPage, savedLastName } = createdLead
    await expect(leadsPage.verifyLastName).toContainText(savedLastName)
})