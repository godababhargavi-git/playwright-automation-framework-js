const {expect} = require('@playwright/test');
const {test}=require('../fixtures/basewithauthfixture.js');

//const { setMaxIdleHTTPParsers } = require('node:http');
test("CourseMgmt",async  ({page,authenticatedpage,homepage,managecoursepage})=>
{

 /*1.	End-to-End: Course Management :
•	Log in to the application.
•	Mouse hover over Manage Courses and select Add New Course.
•	Handle a file uploader, calendar controls, and dropdowns.
•	Validate that uploading a file larger than 1MB triggers a JavaScript alert.
•	Save the course and verify it appears in the web table.
•	Delete the entry and confirm its removal.
*/
 await expect(authenticatedpage).toHaveTitle(/Courses/);
 await homepage.GoToManageCourses();

 const coursename = "PlayWright";
 await managecoursepage.addNewCourse(coursename);

 const WrongFilePath="C:\\Users\\Hp\\Pictures\\Roblox\\RobloxScreenShot20260605_140026772.png";
 await page.pause();
 page.on("dialog", async(d)=>{
    console.log(d.message());
    await expect(d.message()).toContain("File size should be less than 1MB");
    await d.accept();
 })
 await managecoursepage.uploadThumbnail(WrongFilePath);

 const CorrectFilePath="D:\\illusion. dragon looking at you.png";
 await managecoursepage.uploadThumbnail(CorrectFilePath);

 const startDate = new Date( "2027-06-15");  
 await managecoursepage.selectDate(managecoursepage.chooseStartDate,startDate);
 const endDate = new Date( "2027-06-20");  
 await managecoursepage.selectDate(managecoursepage.chooseEndDate,endDate);

 await managecoursepage.saveCourse();

await expect(page.getByText(coursename,{exact:true})).toBeVisible();

 await page.locator(`//td[text()="${coursename}"] /preceding-sibling::td/div/input`).click();
 await page.locator("//button[text()='Delete Courses']").click();

 await expect(page.getByText(coursename,{exact:true})).not.toBeVisible();
})
