const {test: basetest}= require("playwright/test");
const LoginPageMS = require('../pages/loginPageMS.js');
const HomepageMS=require('../pages/homePageMS.js');
const ManageCoursePageMS=require('../pages/manageCoursePageMS.js');
const ManageCategoryPageMS=require('../pages/manageCategoryPageMS.js')
const SignUpPageMS = require('../pages/signUpPageMS.js');

const test =basetest.extend({
    loginpage : async ({page},use)=>{
        await use(new LoginPageMS(page))
    },
    authenticatedpage: async ({page},use)=>{
        const login=new LoginPageMS(page);
        await login.Openbaseurl();
        await login.SignIn();
        await use(page)
    },

    homepage : async({page},use)=>{
        await use(new HomepageMS(page))
    },

    managecoursepage : async({page},use)=>{
        await use(new ManageCoursePageMS(page))
    },

    managecategorypage : async({page},use)=>{
        await use(new ManageCategoryPageMS(manageCategory,"Faah","C"))
    },

   signuppage : async({page},use)=>{
        await use(new SignUpPageMS(page))
    },
})

module.exports={test};