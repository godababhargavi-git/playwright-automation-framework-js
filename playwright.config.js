
const { defineConfig, devices } = require('@playwright/test');
const capabilities = require("./config/capabilities"); 


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
 
  fullyParallel: true,

  forbidOnly: !!process.env.CI,
 
  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

 


  projects: capabilities.map(capability => ({  
     
    name: capability["LT:Options"]["name"],
    use: {
      browserName: 'chromium',
      ...capability["LT:Options"]
    },
  }))
    

   
  ,

 
});

