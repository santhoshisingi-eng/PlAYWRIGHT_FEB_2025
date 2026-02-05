
/*Feature: Launching browser and opening Elements page
Scenario: Open the Playwright Elements page

Given I launch the browser

When I navigate to https://playwrightautomationtesting.blogspot.com/2025/04/elements.html

Then I close the browser*/

import test from "@playwright/test";




test("Launching Browser Test",async({page})=>{
await page.goto("https://playwrightautomationtesting.blogspot.com/2025/04/elements.html")
page.close

})

/*
eature: Launching browser and opening Google
Scenario: Open the Google homepage

Given I launch the browser

When I navigate to https://www.google.com

Then I close the browser*/

test("Launching Browser with Google.com.",async({page})=>{
  await page.goto("https://www.google.com/")
  page.close
})


/*Scenario: Visit Senthil Smart QA Hub YouTube

Given I launch the browser

When I navigate to https://www.youtube.com/@SenthilSmartQAHub

Then I close the browser*/

test("Launch browser with SenthilQAhub",async({page})=>{
    await page.goto("https://www.youtube.com/@SenthilSmartQAHub")
})