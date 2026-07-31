import { test, expect } from '../../fixtures/fixtures'

test("POM", async ({ createdLead }) => {
    const { leadsPage, savedLastName } = createdLead
    await expect(leadsPage.verifyLastName).toContainText(savedLastName)
})