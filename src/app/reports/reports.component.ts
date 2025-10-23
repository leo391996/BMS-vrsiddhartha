import { Component,ViewChild, ElementRef } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { HttpClient } from '@angular/common/http';
import * as AWS from 'aws-sdk';
import 'jspdf-autotable';
@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent {
  occurrencesOf1710827448:any;
  convertedTimestamps: string[] = [];
  Voltages:any;
  Current:any;
  Soc:any;
  alldata:any;

  occurrencesOf1710827448kmph:any;
  convertedTimestampskmph: string[] = [];
  kmph:any;


  occurrencesOf1710827448motorspeed:any;
  convertedTimestampmotorspeed: string[] = [];
  motorspeed:any;

  occurrencesOf1710827448motorcurrent:any;
  convertedTimestampmotorcurrent: string[] = [];
  motorcurrent:any;


  occurrencesOf1710827448motorvoltage:any;
  convertedTimestampmotorvoltage: string[] = [];
  motorvoltage:any;

  public socvalue:any[]=[];
  public kmphvalue:any[]=[];
  public sumvolt:any=[];
  public current:any=[];
  public socdate:any=[];
  public soctime:any=[];
  public kmphdate:any=[];
  public kmphtime:any=[];
  public alldataarrays:any=[];
  public allvoltagearrays:any=[];
  public allcurrentarrays:any=[];
  public allsocarrays:any=[];
  public alltimestamparrays1:any=[];
  public alltimestamparrays2: any[] = [];
  public allkmpharrays:any=[];
  public allkmphtimestamparrays:any=[];
  public speedappendtime:any=[];
  public speedappenddata:any=[];
  public currentappendtime:any=[];
  public currentappenddata:any=[];
  public voltageappendtime:string[]=[];
  public voltageappenddata:any=[];
  public temperature:any;
  public panelpower:any;
  public panelvoltage:any;
  public panelcurrent:any;
  currentPage = 1;
  itemsPerPage = 20;



  // currentPage: number = 0;
  // itemsPerPage: number = 10; // Adjust this value as needed
  allData: any[] = [];
  paginatedData: any[] = [];
  data: any[] = [];
  rowIndex: any;

  showSNoAndDateHeader: boolean = true; // Control the display of "S.No" and "Date" headers
  showSNoAndDate: boolean = true; // Control the display of "S.No" and "Date" rows

  // Add other necessary code

  constructor(public http: HttpClient) { }
  ngOnInit(){
    
    this.data1();
    // this.data2();
    // this.data3();
    // this.data4();
    // this.data5();
    // this.updatePagination();
    // this.data6();
    // this.data7();
   setInterval(() => {
    this.data1();
    // this.data2();
    // this.data3();
    // this.data4();
    // this.data5();
    // this.updatePagination();
    // this.data6();
    // this.data7();
   },10000);



 };

 updatePagination() {
  const startIndex = this.currentPage * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;
  this.paginatedData = this.allData.slice(startIndex, endIndex);
}
 @ViewChild('table', { static: false }) tableRef!: ElementRef;


exportToPDF() {
  this.data1();
  // this.data2();
  // this.data3();
  // this.data4();
  // this.data5();
 
  const doc = new jsPDF();

  // const columns = [
  //   '#', 'Date and Time', 'Voltage', 'Current', 'SOC', 'Date and Time (KMPH)',
  //   'KMPH', 'Date and Time (Motor Speed)', 'Motor Speed', 'Date and Time (Motor Voltage)',
  //   'Motor Voltage'
  // ];
  const columns = [
    '#', 'Date and Time', 'Voltage', 'Current', 'SOC',
    'KMPH', 'Motor Speed',
    'Motor Voltage'
  ];
  const options = {
    startY: 10,
    margin: { top: 10 },
    pageBreak: 'auto',
    beforePageContent: function (data: any) {
      doc.setFontSize(10);
    },
  };

  const tableData = [];

  for (let i = 0; i < this.convertedTimestamps.length; i++) {
    const rowData = [
      (i + 1).toString(),
      this.convertedTimestamps[i],
      this.Voltages[i],
      this.Current[i],
      this.Soc[i],
      // this.convertedTimestampskmph[i],
      this.kmph[i],
      // this.convertedTimestampmotorspeed[i],
      this.motorspeed[i],
      // this.convertedTimestampmotorvoltage[i],
      this.motorvoltage[i],
      // this.temperature[i],
      // this.panelpower[i],
      // this.panelvoltage[i],
      // this.panelcurrent[i]

    ];
    tableData.push(rowData);

    if ((i + 1) % this.itemsPerPage === 0 || i === this.convertedTimestamps.length - 1) {
      (doc as any).autoTable(columns, tableData, options);
      tableData.length = 0;
      doc.addPage();
    }
  }

  doc.save('table.pdf');
}

exportToExcel() {
  this.data1();
  // this.data2();
  // this.data3();
  // this.data4();
  // this.data5();
  const workbook = XLSX.utils.book_new();
  // const worksheetData = [['#', 'Date and Time', 'Voltage', 'Current', 'SOC', 'Date and Time (KMPH)',
  //                         'KMPH', 'Date and Time (Motor Speed)', 'Motor Speed', 'Date and Time (Motor Voltage)',
  //                         'Motor Voltage']];
                          const worksheetData = [['#', 'Date and Time', 'Voltage', 'Current', 'SOC',
                          'KMPH', 'Motor Speed',
                          'Motor Voltage']];
  for (let i = 0; i < this.convertedTimestamps.length; i++) {
    const rowData = [
      (i + 1).toString(),
      this.convertedTimestamps[i],
      this.Voltages[i],
      this.Current[i],
      this.Soc[i],
      // this.convertedTimestampskmph[i],
      this.kmph[i],
      // this.convertedTimestampmotorspeed[i],
      this.motorspeed[i],
      // this.convertedTimestampmotorvoltage[i],
      this.motorvoltage[i],
      // this.temperature[i],
      // this.panelpower[i],
      // this.panelvoltage[i],
      // this.panelcurrent[i]
    ];
    worksheetData.push(rowData);
  }

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const worksheetName = 'Sheet 1';
  XLSX.utils.book_append_sheet(workbook, worksheet, worksheetName);

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  this.saveAsExcelFile(excelBuffer, 'table');
}

saveAsExcelFile(buffer: any, fileName: string): void {
  const data: Blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
  });
  FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + '.xlsx');
}




getTotalPages(): number {
  const totalEntries = this.allvoltagearrays.length; 
  const totalPages = Math.ceil(totalEntries / this.itemsPerPage);
  return totalPages;
}
setCurrentPage(page: number) {
  this.currentPage = page;
}
getPageData(): any[][] {
  const pageData: any[][] = [];
  const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;

  for (let i = startIndex; i < endIndex; i++) {
    const rowData = [
      (i + 1).toString(),
      this.alltimestamparrays2[i],
      this.allvoltagearrays[i],
      this.allcurrentarrays[i],
      this.allsocarrays[i],
      this.allkmphtimestamparrays[i],
      this.allkmpharrays[i],
      this.speedappendtime[i],
      this.speedappenddata[i],
      this.voltageappendtime[i],
      this.voltageappenddata[i]
    ];
    pageData.push(rowData);
  }

  return pageData;
}

async data1() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab3",
    Prefix: "vcsappend/",
  };

  const getAllObjects = async (params:any) => {
    try {
      let allObjects:any = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object: { Key: any; }) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);
      const occurrences = await Promise.all(objects.map((object:any) => getObjectData(object)));
      this.alldata = occurrences;

      const timestamps = occurrences.map(data => parseInt(data.BMS.split(',')[0]));
      timestamps.forEach(timestamp => {
        const date = new Date(timestamp * 1000);
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        const hours = date.getHours() % 12 || 12;
        const period = date.getHours() >= 12 ? 'PM' : 'AM';
        const formattedHours = hours.toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        const formattedDateTime = `${year}-${month}-${day} ${formattedHours}:${minutes}:${seconds} ${period}`;
        this.convertedTimestamps.push(formattedDateTime);
      });

      const voltage = occurrences.map(data => parseInt(data.BMS.split(',')[1]));
      const dividedVoltages = voltage.map(value => value / 10);
      this.Voltages = dividedVoltages;

      const current = occurrences.map(data => parseInt(data.BMS.split(',')[2]));
      const dividedcurrent = current.map(value => (value - 30000) / 10);
      this.Current = dividedcurrent;

      const soc = occurrences.map(data => parseInt(data.BMS.split(',')[3]));
      const dividedsoc = soc.map(value => value / 10);
      this.Soc = dividedsoc;

      const Kmph = occurrences.map(data => parseInt(data.BMS.split(',')[86]));
      const dividedKmph = Kmph.map(value => value);
      this.kmph = dividedKmph;

      const 	MotorSpeed = occurrences.map(data => parseInt(data.BMS.split(',')[85]));
      const dividedMotorSpeed = MotorSpeed.map(value => value);
      this.motorspeed = dividedMotorSpeed;


      const 	MotorCurrent = occurrences.map(data => parseInt(data.BMS.split(',')[100]));
      const dividedMotorCurrent  = MotorCurrent .map(value => value/1000);
      this.motorcurrent = dividedMotorCurrent;

      const 	MotorMotorVoltage= occurrences.map(data => parseInt(data.BMS.split(',')[99]));
      const dividedMotorMotorVoltage  = MotorMotorVoltage .map(value => value);
      this.motorvoltage = dividedMotorMotorVoltage;


    } catch (error) {

    }
  };

  await getAnalyzervalues();
}




data2() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab3",
    Prefix: "pl3kmphappend/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      let allObjects: any[] = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object:any) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);

      const occurrences = await Promise.all(objects.map((object) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.BMS_KMPH.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      this.occurrencesOf1710827448kmph = numericValues;
      this.convertTimestampsToLocalTime1();

      const numericValues1 = occurrences.map(object => {
        const value1 = object.BMS_KMPH.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });

      this.kmph = numericValues1;


    } catch (error) {

    }
  };

  getAnalyzervalues();
}



data3() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab3",
    Prefix: "pl2motorspeedappend/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      let allObjects:any = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object: { Key: any; }) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);

      const occurrences = await Promise.all(objects.map((object: { Key: any; }) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.MOTOR_SPEED.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      this.occurrencesOf1710827448motorspeed = numericValues;
      this.convertTimestampsToLocalTime2();

      const numericValues1 = occurrences.map(object => {
        const value1 = object.MOTOR_SPEED.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });

      this.motorspeed = numericValues1;
  

    } catch (error) {

    }
  };

  getAnalyzervalues();
}


data4() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab3",
    Prefix: "pl2motorcurrentappend/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      let allObjects:any = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object:any) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);

      const occurrences = await Promise.all(objects.map((object:any) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.MOTORCURRENT_MFM1.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      this.occurrencesOf1710827448motorcurrent = numericValues;
      this.convertTimestampsToLocalTime3();

      const numericValues1 = occurrences.map(object => {
        const value1 = object.MOTORCURRENT_MFM1.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });
      this.motorcurrent = numericValues1;

  
    } catch (error) {

    }
  };

  getAnalyzervalues();
}



data5() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab3",
    Prefix: "pl2motorvoltageappend/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      let allObjects:any = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object:any) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);
   
      const occurrences = await Promise.all(objects.map((object:any) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.MOTORVOLTAGE_MFM1.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      this.occurrencesOf1710827448motorvoltage = numericValues;
      this.convertTimestampsToLocalTime4();

      const numericValues1 = occurrences.map(object => {
        const value1 = object.MOTORVOLTAGE_MFM1.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });

      this.motorvoltage = numericValues1;

      // this.data6();

    } catch (error) {

    }
  };

  getAnalyzervalues();
}


//temp
data6() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlabpr2",
    Prefix: "tempappend/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      // List the objects in the bucket
      const data = await s3.listObjectsV2(params).promise();

      // Sort the objects by LastModified date in descending order
      const sortedObjects = data.Contents.sort((a: { LastModified: string | number | Date; }, b: { LastModified: string | number | Date; }) => {
        return new Date(b.LastModified).getTime() - new Date(a.LastModified).getTime();
      });

      // Get the most recent 200 objects or less if there are fewer than 200
      const recentObjects = sortedObjects.slice(0, 200);

      // Return the recent objects
      return recentObjects;
    } catch (err) {
      throw err;
    }
  };
  // const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
  //   try {
  //     // List the objects in the bucket
  //     const data = await s3.listObjectsV2(params).promise();
  
  //     // Extract the contents from the response
  //     const objects = data.Contents;
  
  //     // Return the list of objects
  //     return objects;
  //   } catch (err) {
  //     throw err;
  //   }
  // };
  
  const getObjectData = async (object: { Key: any; }) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);
   
      const occurrences = await Promise.all(objects.map((object: any) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.temperature1.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      // this.occurrencesOf1710827448motorvoltage = numericValues;
      // this.convertTimestampsToLocalTime4();

      const numericValues1 = occurrences.map(object => {
        const value1 = object.temperature1.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });

      this.temperature = numericValues1;
      // this.data7();

    } catch (error) {

    }
  };

  getAnalyzervalues();
}
//solarpanel cvp
data7() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlabpr2",
    Prefix: "MFM2VCPAPPEND/",
  };

  const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
    try {
      // List the objects in the bucket
      const data = await s3.listObjectsV2(params).promise();

      // Sort the objects by LastModified date in descending order
      const sortedObjects = data.Contents.sort((a: { LastModified: string | number | Date; }, b: { LastModified: string | number | Date; }) => {
        return new Date(b.LastModified).getTime() - new Date(a.LastModified).getTime();
      });

      // Get the most recent 200 objects or less if there are fewer than 200
      const recentObjects = sortedObjects.slice(0, 200);

      // Return the recent objects
      return recentObjects;
    } catch (err) {
      throw err;
    }
  };
  // const getAllObjects = async (params: { Bucket: string; Prefix: string; }) => {
  //   try {
  //     // List the objects in the bucket
  //     const data = await s3.listObjectsV2(params).promise();
  
  //     // Extract the contents from the response
  //     const objects = data.Contents;
  
  //     // Return the list of objects
  //     return objects;
  //   } catch (err) {
  //     throw err;
  //   }
  // };
  
  const getObjectData = async (object: { Key: any; }) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);
   
      const occurrences = await Promise.all(objects.map((object: any) => getObjectData(object)));

      const numericValues = occurrences.map(object => {
        const value = object.SP_VCP.split(',')[0]; // Extract numeric part before comma
        return parseFloat(value); // Convert string to float
      });

      // this.occurrencesOf1710827448motorvoltage = numericValues;
      // this.convertTimestampsToLocalTime4();
      // public panelpower:any;
      // public panelvoltage:any;
      // public panelcurrent:any;
      const numericValues1 = occurrences.map(object => {
        const value1 = object.SP_VCP.split(',')[1]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });
      
      this.panelvoltage = numericValues1;
      
      const numericValues2 = occurrences.map(object => {
        const value1 = object.SP_VCP.split(',')[2]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });
      
      this.panelcurrent = numericValues2;

      
      const numericValues3 = occurrences.map(object => {
        const value1 = object.SP_VCP.split(',')[3]; // Extract numeric part before comma
        return parseFloat(value1); // Convert string to float
      });

      this.panelpower = numericValues3;


    } catch (error) {

    }
  };

  getAnalyzervalues();
}


// convertTimestampsToLocalTime() {
//   this.convertedTimestamps = this.occurrencesOf1710827448.map((timestamp: string | number | Date) => {
//     const date = new Date(timestamp);
//     const hours = date.getHours();
//     const minutes = date.getMinutes();
//     const seconds = date.getSeconds();
//     const ampm = hours >= 12 ? 'pm' : 'am';
//     const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
//     return `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${ampm}`;
//   });
 
// }

convertTimestampsToLocalTime() {
  this.convertedTimestamps = this.occurrencesOf1710827448.map((timestamp: string | number | Date) => {
    if (typeof timestamp === 'number') {
      const date = new Date(timestamp * 1000); // Multiply by 1000 for milliseconds

      // Format hours, minutes, and seconds with leading zeros if necessary
      const hours = this.formatWithLeadingZero(date.getHours());
      const minutes = this.formatWithLeadingZero(date.getMinutes());
      const seconds = this.formatWithLeadingZero(date.getSeconds());

      // Format the date in dd/mm/yy format
      const formattedDate = this.formatDate(date);

      // Determine if it's AM or PM
      const ampm = date.getHours() >= 12 ? 'pm' : 'am';

      // Format hours in 12-hour format
      const formattedHours = (date.getHours() % 12 === 0) ? 12 : (date.getHours() % 12);

      // Combine all parts to form the final timestamp
      return `${formattedDate} ${formattedHours}:${minutes}:${seconds} ${ampm}`;
    } else {
      // If timestamp is not a number, return an empty string
      return '';
    }
  });
}

formatWithLeadingZero(value: number): string {
  return value < 10 ? '0' + value : value.toString();
}

formatDate(date: Date): string {
  const day = this.formatWithLeadingZero(date.getDate());
  const month = this.formatWithLeadingZero(date.getMonth() + 1); // Months are zero-based
  const year = date.getFullYear().toString().substr(-2); // Get last two digits of the year

  return `${day}/${month}/${year}`;
}


convertTimestampsToLocalTime1() {
  this.convertedTimestampskmph = this.occurrencesOf1710827448kmph.map((timestamp: string | number | Date) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${ampm}`;
  });

}
convertTimestampsToLocalTime2() {
  this.convertedTimestampmotorspeed = this.occurrencesOf1710827448kmph.map((timestamp: string | number | Date) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${ampm}`;
  });

}
convertTimestampsToLocalTime3() {
  this.convertedTimestampmotorcurrent = this.occurrencesOf1710827448motorcurrent.map((timestamp: string | number | Date) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${ampm}`;
  });

}
convertTimestampsToLocalTime4() {
  this.convertedTimestampmotorvoltage = this.occurrencesOf1710827448motorvoltage.map((timestamp: string | number | Date) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'pm' : 'am';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds} ${ampm}`;
  });

}
}