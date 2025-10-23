import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as AWS from 'aws-sdk';

@Component({
  selector: 'app-mfm',
  templateUrl: './mfm.component.html',
  styleUrls: ['./mfm.component.css']
})
export class MfmComponent {
  TotalFlow:number=200;
  temperature1:any;
  temperature2:any;
  voltage:any;
  current:any;
  power:any;
  vibration:any;
  constructor(public rout:Router,private http: HttpClient) {
    this.exportexcel()
   }
  ngOnInit(): void {
 
    setInterval(()=>{
      this.exportexcel();

    },5000)
  }

  // temperature
  async exportexcel() {
    const s3 = new AWS.S3({

      accessKeyId: "",
      secretAccessKey: "",
    });
  
    const params = {
      Bucket: "powerlab3",
      Key: "temp",
    };
  
    return new Promise((resolve, reject) => {
      s3.getObject(params, (err, data) => {
        if (err) {
          reject(err);
        } else {
          const getvalues: any = data.Body;
  
          const decoder = new TextDecoder('utf-8');
          const stringValue = decoder.decode(getvalues);

  
          try {
            // Parse the string into an object
            const parsedData = JSON.parse(stringValue);
  
            // Extract the temperature string from the parsed data object
            const temperatureString = parsedData.temperature1;
  
            // Split the temperature string using comma as a delimiter
            const values = temperatureString.split(',');
  
            // Extract the values from the array
            const firstValue = values[1].trim(); // Value at index 1 (0 after trimming)
            const secondValue = values[2].trim(); // Value at index 2 (0 after trimming)
  
     
            this.temperature1 = firstValue
  
            this.temperature2 = secondValue
            this.exportexcel1();
          } catch (error) {

            reject(error);
          }
        }
      });
    });
  }
  // mfm for panel(voltage,current,power)
  async exportexcel1() {
    const s3 = new AWS.S3({
      accessKeyId: "",
      secretAccessKey: "",
    });
  
    const params = {
      Bucket: "powerlab3",
      Key: "MFM2VCP",
    };
  
    return new Promise((resolve, reject) => {
      s3.getObject(params, (err, data) => {
        if (err) {
          reject(err);
        } else {
          const getvalues: any = data.Body;
  
          const decoder = new TextDecoder('utf-8');
          const stringValue = decoder.decode(getvalues);

  
          try {
            // Parse the string into an object
            const parsedData = JSON.parse(stringValue);

            // Extract the temperature string from the parsed data object
            const temperatureString = parsedData.SP_VCP;

            // Split the temperature string using comma as a delimiter
            const values = temperatureString.split(',');
  
            // Extract the values from the array
            const firstValue = values[1].trim(); // Value at index 1 (0 after trimming)
            // Assuming firstValue is '0.000000'
const firstValueNumber = parseFloat(firstValue); // Convert string to number
const formattedFirstValue = firstValueNumber.toFixed(1); // Format number to one decimal place



            const secondValue = values[2].trim(); // Value at index 2 (0 after trimming)

                        // Assuming firstValue is '0.000000'
const secondValueNumber = parseFloat(secondValue); // Convert string to number
const formattedsecondValue = secondValueNumber.toFixed(1); // Format number to one decimal place



            const ThirdValue = values[3].trim();
                        // Assuming firstValue is '0.000000'
                        const thirtdValueNumber = parseFloat(ThirdValue); // Convert string to number
                        const formattedthirdValue = thirtdValueNumber.toFixed(1); // Format number to one decimal place
                        
                    




            this.voltage = formattedFirstValue
  
            this.current = formattedsecondValue
            this.power = formattedthirdValue
                 
      this.exportexcel2();
          } catch (error) {

            reject(error);
          }
        }
      });
    });
  }
    // Vibration
    async exportexcel2() {
      const s3 = new AWS.S3({
        accessKeyId: "",
        secretAccessKey: "",
      });
    
      const params = {
        Bucket: "powerlab3",
        Key: "temp",
      };
    
      return new Promise((resolve, reject) => {
        s3.getObject(params, (err, data) => {
          if (err) {
            reject(err);
          } else {
            const getvalues: any = data.Body;
    
            const decoder = new TextDecoder('utf-8');
            const stringValue = decoder.decode(getvalues);
  
    
            try {
              // Parse the string into an object
              const parsedData = JSON.parse(stringValue);
    
              // Extract the temperature string from the parsed data object
              const temperatureString = parsedData.temperature1;
    
              // Split the temperature string using comma as a delimiter
              const values = temperatureString.split(',');
    
              // Extract the values from the array
              const firstValue = values[1].trim(); // Value at index 1 (0 after trimming)
              const secondValue = values[2].trim(); // Value at index 2 (0 after trimming)
    
       
              this.temperature1 = firstValue
    
              this.temperature2 = secondValue
            } catch (error) {
  
              reject(error);
            }
          }
        });
      });
    }
}
