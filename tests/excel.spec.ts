
// Reading data from excel:: 
/*
    *** Reading data from excel is not inbuilt in playwright ***

    1. Create an excel with some data in your local system. 
    2. Provide the sheetname and save the file. 
    3. Drag and drop the excel file inside the testdata folder. 
    4. Download the office viewer from the extension inside your project folder.
    5. Download the xlsx library from the terminal 
            Use the third party dependecies to read the data from excel 
        Download the xlsx library from terminal using below command ::
        1. Using below command: 
            npm install xlsx
        there are some limitation on the above line, we have to manually add the dependencies
        2. npm install --save -dev xlsx
    6. Write the logic for excel inside the utils 
    7. Create the spec file and perform the action. 



*/