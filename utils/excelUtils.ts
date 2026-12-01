
// write the comman logic for excel class 

import xlsx from 'xlsx'
export class ExcelUtils {

    // File path - which excel to be used. 
    // sheetname - which sheet to be read from excel 
// static keyword is used to access the properties of an class without creating an object. 
    static getExceldata(filePath:string ,sheetname:string){

        try {
            // readfile method is used to read the data from excel 
            // the returned data after reading the excel is in the formet workbook
            // workbook formet is nothing but excel formet having rowss and columna dn sheetname
            const wb = xlsx.readFile(filePath)
            const sheet = wb.Sheets[sheetname]
            const data = xlsx.utils.sheet_to_json(sheet)
            return data

        } catch(error){
            console.log(error);
        }
    }
}