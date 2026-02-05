import test, { expect } from "@playwright/test";

test("Open Amazon.com page", async({page})=>{

    await page.goto("https://www.amazon.com/")
   var amazonPageTitle = await page.title()
   console.log(amazonPageTitle)
   expect(amazonPageTitle).toBe("Amazon.com. Spend less. Smile more.")

})