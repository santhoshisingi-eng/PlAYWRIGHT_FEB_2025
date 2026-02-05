
/*Navigate to a Web Page and Log Info
Task: Perform the following steps using Playwright:

Navigate to the web page:
https://playwrightautomationtesting.blogspot.com/2025/04/elements.html
Log the Page Title to the console.
Log the Current URL to the console.
Close the page after logging the information.*/

import test from "@playwright/test";

test("Page Title",async({page})=>{
   var pageTitle= await page.title()
   console.log(pageTitle)
   var pageUrl:string =  await page.url()
   console.log(pageUrl)
} )