import { Component} from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
HC_more(Highcharts);
import { HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent {
  
  public socvalue:any;
  public kmphvalue:any;
  public sumvolt:any=[];
  public current:any=[];
  public MotorSpeed:any=[];
 
  constructor(public http: HttpClient) { }
 ngOnInit(){
  // this.getdatakmph();
  this.getdatasoc();
  setInterval(() => {
    // this.getdatakmph();
    this.getdatasoc();
  }, 5000);

   

};
public soc: any = {
  series: [75],
  chart: {
    height: 400,
    width: 500,
    type: "radialBar",
  },
  colors: ["#51CB5E"],
  plotOptions: {
    radialBar: {
      hollow: {
        margin: 0,
        size: "70%",
      },
      track: {
        background: "#289A48",
        dropShadow: {
          enabled: true,
          top: 2,
          left: 0,
          blur: 4,
          opacity: 0.15,
        },
      },
      dataLabels: {
        name: {
          offsetY: -60,
          color: "#fff",
          fontSize: "20px",
        },
        value: {
          color: "#fff",
          fontSize: "50px",
          show: true,
        },
      },
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 0.5,
      gradientToColors: ["#87D4F9"],
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
      color:["#4EC95C"],
    },
  },
  stroke: {
    lineCap: "round",
  },
  responsive: {
    rules: [
      {
        condition: {
          maxWidth: 320,
        },
        chartOptions: {
          chart: {
            height: 100,
            width: 180,
             },
        },
      },
    ],
  },
  labels: ["SOC"],
};

public kmph: any = {
  series: [75],
  chart: {
    height: 400,
    width: 500,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      hollow: {
        margin: 0,
        size: "70%",
        },
      track: {
        background: "#E53D30",   //circle background
        dropShadow: {
          enabled: true,
          top: 2,
          left: 0,
          blur: 4,
          opacity: 0.15,

        },
      },
      dataLabels: {
        name: {
          offsetY: -60,
          color: "#fff",
          fontSize: "20px",
        },
        value: {
          color: "#fff",
          fontSize: "50px",
          show: true,
          formatter: function (val: any) {
            if (typeof val === 'number' && !isNaN(val)) {
              return val.toFixed(6);
            } else {
              return val;
            }
          },
          
        },
      },
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 0.5,
      gradientToColors: [], // Empty array to be populated dynamically
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
      color:["#4EC95C"]
    },
    colors: ['#51CB5E']
  },
  stroke: {
    lineCap: "round",
  },
  theme: {
    monochrome: {
      enabled: true,
      color: '#51CB5E', // Set the color of the progress bar to green
    },
  },
  responsive: {
    rules: [
      {
        condition: {
          maxWidth: 320, 
        },

        chartOptions: {
          chart: {
            height: 200, 
            width: 280, 
          },
        },
      },

    ],
  },
  colors: ['#51CB5E'],
  labels: ["KMPH"],
};

//soc,current,value
getdatasoc(){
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
             const bmsValue = jsonObject.BMS.split(',')[1];
       

             let totalvoltage=bmsValue /10
             this.sumvolt=totalvoltage

             const power=jsonObject.BMS.split(',')[2];
             let totalpower=(power-30000)/10
             this.current=totalpower
             const Value2= jsonObject.BMS.split(',')[3];
              let totalsoc=Value2/10
              this.socvalue= [totalsoc]


              const valuemotorspeed = jsonObject.BMS.split(',')[85];
              const numberValuemotorspeed = parseFloat(valuemotorspeed);
              const formattedmotorspeed = numberValuemotorspeed.toFixed(1);
              this.MotorSpeed = [formattedmotorspeed]




              const valuekmph = jsonObject.BMS.split(',')[86];
              const numberValuekmph = parseFloat(valuekmph);
              const formattedValue = numberValuekmph.toFixed(1);
              this.kmphvalue= [formattedValue]

         
              this.updatechartskmph();
              // this.getmotorspeed();
              this.updatechartssoc();
            };
          }
      )});
       } );
};

//motorspeed
getmotorspeed(){
  const s3 = new AWS.S3({

    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "powerlab2023",
  Bucket: "powerlab3",
  Key: "motorspeed",
  };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      // Bucket: "powerlab2023",
      Bucket: "powerlab3",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {
             let getvalues:any =data.Body;
             let stringgetvalues =getvalues.toString('utf-8')
             const jsonObject = JSON.parse(stringgetvalues);
        
             const obj = jsonObject;
const value = obj.MOTOR_SPEED.split(',')[1].trim();
const numberValue = parseFloat(value);
let formattedValue1 = numberValue.toFixed(2);
this.MotorSpeed = formattedValue1

            };
          }
      )});
       } );
};

updatechartssoc() {
  this.soc.series = [this.socvalue];
};
updatechartskmph() {
  this.kmph.series = [this.kmphvalue];
};
}
