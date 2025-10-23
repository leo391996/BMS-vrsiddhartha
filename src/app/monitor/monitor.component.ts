import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-monitor',
  templateUrl: './monitor.component.html',
  styleUrls: ['./monitor.component.css']
})
export class MonitorComponent {

  public sumvolt:any=[];
  public current:any=[];
  public soc:any=[];
  public maxvolt:any=[];
  public maxcellpos:any=[];
  public maxtemp:any=[];
  public maxtemspos:any=[];
  public chgmos:any=[];
  public chgmos1:any;
  public minvolt:any=[];
  public mincellpos:any=[];
  public mintemp:any=[];
  public mintemppos:any=[];
  public dischargemos:any=[];
  public dischargemos1:any;
  public cellnum:any=[];
  public ntcnum:any=[];
  public remaincap:any=[];
  public bmslife:any=[];

  public di1status:any=[];
  public di2status:any=[];
  public di3status:any=[];
  public di4status:any=[];

  public di1status1:any;
  public di2status2:any;
  public di3status3:any;
  public di4status4:any;

  public cycletimes:any=[];

  public do1status:any=[];
  public do2status:any=[];
  public do3status:any=[];
  public do4status:any=[];

  public do1status1:any;
  public do2status2:any;
  public do3status3:any;
  public do4status4:any;


  public soh:any=[];
  public chargingsop:any=[];
  public dischargesop:any=[];
  public cellvoltage1:any=[];
  public cellvoltage2:any=[];
  public cellvoltage3:any=[];
  public cellvoltage4:any=[];
  public cellvoltage5:any=[];
  public cellvoltage6:any=[];
  public cellvoltage7:any=[];
  public cellvoltage8:any=[];
  public cellvoltage9:any=[];
  public cellvoltage10:any=[];
  public cellvoltage11:any=[];
  public cellvoltage12:any=[];
  public cellvoltage13:any=[];
  public cellvoltage14:any=[];
  public cellvoltage15:any=[];
  public cellvoltage16:any=[];
  public cellvoltage17:any=[];
  public cellvoltage18:any=[];
  public cellvoltage19:any=[];
  public batterytemperatue1:any=[];
  public batterytemperatue2:any=[];

  public mapUrl: SafeResourceUrl | undefined;
  constructor(public http: HttpClient,private sanitizer: DomSanitizer) { }
  ngOnInit(){
    setInterval(() => {
      this.getdata1();
      }, 5000);
    };

    getdata1(){
      const s3 = new AWS.S3({
        accessKeyId: "",
        secretAccessKey: "",
       });
     const params = {
      Bucket: "powerlab3", 
      Key: "data",
      
       };
     return new Promise((resolve, reject) => {
       s3.createBucket({ 
        Bucket: "powerlab3",
      },  () => {
          s3.getObject(params,(err, data) => {
              if (err) {
                  reject(err);
              } else {
                 let getvalues:any =data.Body;
                 let stringgetvalues =getvalues.toString('utf-8')
                 const jsonObject = JSON.parse(stringgetvalues);
                 const datar = jsonObject;
            
                //  const normalArray = datar.split(",");
                  // const Value0 = datar[1];
                  const Value0 = datar.BMS.split(',')[1];
                  this.sumvolt=Value0
              
                  const Value1 = datar.BMS.split(',')[2];
                  this.current=Value1
                  const Value2= datar.BMS.split(',')[3];
                  this.soc=Value2
                  const Value3 = datar.BMS.split(',')[4];
                  let Value3convert=Value3 /1000
                  this.maxvolt=Value3convert
                  const Value4 = datar.BMS.split(',')[5];
                  let Value4convert=Value4/1000
                  this.minvolt=Value4convert
                  const Value5 = datar.BMS.split(',')[6];
                  this.maxcellpos=Value5 
                  const Value6 = datar.BMS.split(',')[7];
                  this.maxtemp=Value6
                  const Value7 = datar.BMS.split(',')[8];
                  this.mintemppos=Value7
                  const Value8 = datar.BMS.split(',')[9];
                  this.mintemp=Value8
                  const Value9 = datar.BMS.split(',')[10];
                  this.maxtemspos=Value9
                  const Value10 = datar.BMS.split(',')[11];
                  const Value11 = datar.BMS.split(',')[12];
                  this.chgmos=Value11

                  if (this.chgmos == 1) {
                    this.chgmos1 = 'ON';
                  } else if (this.chgmos == 0) {
                    this.chgmos1 = 'OFF';
                  } else {

                    this.chgmos1 = 'OFF';
                  }

                  const Value12= datar.BMS.split(',')[13];
                  this.dischargemos=Value12

                if (this.dischargemos== 1) {
                    this.dischargemos1 = 'ON';
                  } else if (this.dischargemos == 0) {
                    this.dischargemos1 = 'OFF';
                  } else {

                    this.dischargemos1 = 'OFF';
                  }

                  const Value13 = datar.BMS.split(',')[14];
                  this.bmslife=Value13
                  const Value14 = datar.BMS.split(',')[15];
                  const Value15 = datar.BMS.split(',')[16];
                  const Value16 = datar.BMS.split(',')[17];
                  this.cellnum=Value16
                  const Value17 = datar.BMS.split(',')[18];
                  this.ntcnum=Value17
                  const Value18 = datar.BMS.split(',')[19];
                  const Value19 = datar.BMS.split(',')[20];
                  const Value20= datar.BMS.split(',')[21];
                    let number:number=Value20
        
                    const binaryNumber = number.toString(2);
                    const binaryNumber1 = parseInt(binaryNumber).toString(2);
             
                    let binaryNumber2 =binaryNumber1[0]
                    this.di1status=binaryNumber2

                  if (this.di1status== 1) {
                    this.di1status1 = 'ON';
                  } else if (this.di1status == 0) {
                    this.di1status1 = 'OFF';
                  } else {

                    this.di1status1 = 'OFF';
                  }

                  let binaryNumber3 =binaryNumber1[1]
                  this.di2status=binaryNumber3
                  if (this.di2status== 1) {
                    this.di2status2 = 'ON';
                  } else if (this.di2status == 0) {
                    this.di2status2= 'OFF';
                  } else {

                    this.di2status2 = 'OFF';
                  }

                  let binaryNumber4 =binaryNumber1[2]
                  this.di3status=binaryNumber4
                  if (this.di3status== 1) {
                    this.di3status3 = 'ON';
                  } else if (this.di3status == 0) {
                    this.di3status3= 'OFF';
                  } else {

                    this.di3status3 = 'OFF';
                  }

                  let binaryNumber5 =binaryNumber1[3]
                  this.di4status=binaryNumber5
                  if (this.di4status== 1) {
                    this.di4status4 = 'ON';
                  } else if (this.di4status == 0) {
                    this.di4status4= 'OFF';
                  } else {

                    this.di4status4 = 'OFF';
                  }

                    let binaryNumber6 =binaryNumber1[4]
                    this.do1status=binaryNumber6
                    if (this.do1status== 1) {
                      this.do1status1 = 'ON';
                    } else if (this.do1status == 0) {
                      this.do1status1= 'OFF';
                    } else {
  
                      this.do1status1 = 'OFF';
                    }
                    let binaryNumber7 =binaryNumber1[5]
                    this.do2status=binaryNumber7
                    if (this.do2status== 1) {
                      this.do2status2 = 'ON';
                    } else if (this.do2status == 0) {
                      this.do2status2= 'OFF';
                    } else {
  
                      this.do2status2 = 'OFF';
                    }
                    let binaryNumber8 =binaryNumber1[6]
                    this.do3status=binaryNumber8
                    if (this.do3status== 1) {
                      this.do3status3 = 'ON';
                    } else if (this.do3status == 0) {
                      this.do3status3= 'OFF';
                    } else {
  
                      this.do3status3= 'OFF';
                    }
                    let binaryNumber9 =binaryNumber1[7]
                    this.do4status=binaryNumber9
                    if (this.do4status== 1) {
                      this.do4status4 = 'ON';
                    } else if (this.do4status == 0) {
                      this.do4status4= 'OFF';
                    } else {
  
                      this.do4status4= 'OFF';
                    }
                  
                  const Value21 = datar.BMS.split(',')[22];
                  let Value21convert=Value21/1000
                  this.cellvoltage1=Value21convert

                  const Value22 = datar.BMS.split(',')[23];
                  let Value22convert=Value22/1000
                  this.cellvoltage2=Value22convert

                  const Value23 = datar.BMS.split(',')[24];
                  let Value23convert=Value23/1000
                  this.cellvoltage3=Value23convert

                  const Value24 = datar.BMS.split(',')[25];
                  let Value24convert=Value24/1000
                  this.cellvoltage4=Value24convert

                  const Value25 = datar.BMS.split(',')[26];
                   let Value25convert=Value25/1000
                  this.cellvoltage5=Value25convert

                  const Value26 = datar.BMS.split(',')[27];
                   let Value26convert=Value26/1000
                  this.cellvoltage6=Value26convert

                  const Value27 = datar.BMS.split(',')[28];
                   let Value27convert=Value27/1000
                  this.cellvoltage7=Value27convert

                  const Value28 = datar.BMS.split(',')[29];
                   let Value28convert=Value28/1000
                  this.cellvoltage8=Value28convert

                  const Value29 = datar.BMS.split(',')[30];
                  let Value29convert=Value29/1000
                  this.cellvoltage9=Value29convert

                  const Value30 = datar.BMS.split(',')[31];
                  let Value30convert=Value30/1000
                  this.cellvoltage10=Value30convert

                  const Value31 = datar.BMS.split(',')[32];
                   let Value31convert=Value31/1000
                  this.cellvoltage11=Value31convert

                  const Value32 = datar.BMS.split(',')[33];
                   let Value32convert=Value32/1000
                  this.cellvoltage12=Value32convert

                  const Value33 = datar.BMS.split(',')[34];
                   let Value33convert=Value33/1000
                  this.cellvoltage13=Value33convert

                  const Value34 = datar.BMS.split(',')[35];
                   let Value34convert=Value34/1000
                  this.cellvoltage14=Value34convert

                  const Value35 = datar.BMS.split(',')[36];
                   let Value35convert=Value35/1000
                  this.cellvoltage15=Value35convert

                  const Value36 = datar.BMS.split(',')[37];
                   let Value36convert=Value36/1000
                  this.cellvoltage16=Value36convert

                  const Value37 = datar.BMS.split(',')[38];
                   let Value37convert=Value37/1000
                  this.cellvoltage17=Value37convert

                  const Value38 = datar.BMS.split(',')[39];
                   let Value38convert=Value38/1000
                  this.cellvoltage18=Value38convert

                  const Value39 = datar.BMS.split(',')[40];
                   let Value39convert=Value39/1000
                  this.cellvoltage19=Value39convert

                  const Value40 = datar.BMS.split(',')[41];
                  this.batterytemperatue1=Value40


                  const Value41 = datar.BMS.split(',')[42];
                  this.batterytemperatue2=Value41
  

                  const Value42 = datar.BMS.split(',')[43];
                  const valueFromBackend = Value42; 
                  const cleanedValue = valueFromBackend.slice(0, -1); 
                  this.mincellpos=cleanedValue

                  const Value45 = datar.BMS.split(',')[45];   //voltage
                  const Value46 = datar.BMS.split(',')[46];   //current
                  const Value47 = datar.BMS.split(',')[75];   //current
                  const totalremaincap = Value47 / 1000;
                  this.remaincap=totalremaincap


                  // this.getdata2();
                };
              }
          )});
           } );
    };
    getdata2(){
      const s3 = new AWS.S3({
        accessKeyId: "",
        secretAccessKey: "",
       });
     const params = {
      Bucket: "powerlab3", 
      Key: "remain",
      
       };
     return new Promise((resolve, reject) => {
       s3.createBucket({ 
        Bucket: "powerlab3",
      },  () => {
          s3.getObject(params,(err, data) => {
              if (err) {
                  reject(err);
              } else {
    
                 let getvalues:any =data.Body;
                 let stringgetvalues =getvalues.toString('utf-8')
                 const jsonObject = JSON.parse(stringgetvalues);
                 const datar = jsonObject;
                const data1 = datar;
  
                // Split the string by comma and get the second part, then remove any leading or trailing spaces
                const remainCapacityString = data1.REMAINCAPACITY.split(',')[1].trim();
                // Convert the string to a number
                const remainCapacity = parseInt(remainCapacityString);
                const totalremaincap = remainCapacity / 1000;
                this.remaincap=totalremaincap

                };
              }
          )});
           } );
    };
}