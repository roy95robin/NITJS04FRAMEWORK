
//Understanding Reports in playwright:: 
/*
There are two variant/type of report 
1. Inbuilt playwright reports 
2. Third party dependent reports (Allure reports)

Inbuilt playwright reports:: 
html, list, line , dot .....



Allure report -- advance and pictorial representation of the test result. 

// Installation of an allure report :: 
1. npm install --save-dev allure-commandline
2. npm install --save-dev allure-playwright

we need to add allure report inside the config file. 
 reporter: [['html'],["allure-playwright"]],

 *** Allure report folder will get created automatically wheen you run the testcase for firsttime. 

 Execute the file for the first time. 
 Post execution, allure-result folder will get generated
 open the allure report using below command 
 npx allure serve allure-results

 now run the below command to capture the history 
 npx allure generate allure-results --clean-o allure-report 
 in the newly generated folder copy the history folder and put it inside the allure-results



*/