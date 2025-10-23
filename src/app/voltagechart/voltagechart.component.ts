import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
@Component({
  selector: 'app-voltagechart',
  templateUrl: './voltagechart.component.html',
  styleUrls: ['./voltagechart.component.css']
})
export class VoltagechartComponent {
  Highcharts: typeof Highcharts = Highcharts;
  public modbus:any=[];
  public modbusdate: any=[];
  public modbusdate1: any=[];
  public timeStrArray = [];
  public socvalue:any[]=[];
  public kmphvalue:any[]=[];
  public sumvolt:any=[];
  public current:any=[];
  public time:any=[];
  public time1:number[]=[];
  updateFlag = false;

  constructor(public http: HttpClient) {}
  ngOnInit(){
    this.getdatasoc();
    setInterval(() => {
      this.getdatasoc();

      }, 5000);
   
 };
public voltagechart:any={
    chart: {
        type: 'spline',
        height: 350,
        backgroundColor: 'var(--chart-backgroundColor)',
    },
    credits: {
      enabled: false
      },
      legend: {
        enabled: false
     },
    
    title: {
        text: 'Voltage',
        align: 'left',
        style: {
          color: 'var(--chart-weather)',
       }
    },
    xAxis: {
       categories: this.time,
      min: 0,
      title: {
          text: 'Time',
          align: 'high',
          style: {
            color:'var(--chart-weathers)'
          }
      },
      labels: {
          style: {
            color:'var(--chart-weathers)'
          }
      },
      },
    plotOptions: {
      series: {
        color: '#F23482'
      },
    },
    series: [{
        name: 'value',

data:[this.sumvolt],
tooltip: {
  valueSuffix: 'V'
},
    },
  ],
    navigation: {
        menuItemStyle: {
            fontSize: '10px'
        }
}  
}
public currentchart:any={
    chart: {
      type: 'spline',
      height: 350,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
    legend: {
      enabled: false
   },
  
  title: {
      text: 'Current',
      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  xAxis: {
     categories: this.time,
    min: 0,
    title: {
        text: 'Time',
        align: 'high',
        style: {
          color:'var(--chart-weathers)'
        }
    },
    labels: {
        style: {
          color:'var(--chart-weathers)'
        }
    },
    },
  plotOptions: {
      spline: {
          lineWidth: 4,
          states: {
              hover: {
                  lineWidth: 5
              }
          },
          marker: {
              enabled: false
          },
      }
  },
  series: [{
      name: 'value',
data:[this.current],
tooltip: {
valueSuffix: 'A'
},
},
],
  navigation: {
      menuItemStyle: {
          fontSize: '10px'
      }
} 
}
public socchart:any={
    chart: {
      type: 'spline',
      height: 350,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
    legend: {
      enabled: false
   },
  
  title: {
      text: 'SOC',
      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  xAxis: {
     categories: this.time,
    min: 0,
    title: {
        text: 'Time',
        align: 'high',
        style: {
          color:'var(--chart-weathers)'
        }
    },
    labels: {
        style: {
          color:'var(--chart-weathers)'
        }
    },
    },
  plotOptions: {
      spline: {
          lineWidth: 4,
          states: {
              hover: {
                  lineWidth: 5
              }
          },
          marker: {
              enabled: false
          },
      }
  },
  series: [{
      name: 'value',

data:[this.socvalue],
tooltip: {
valueSuffix: '%'
},
  },
],
  navigation: {
      menuItemStyle: {
          fontSize: '10px'
      }
} 
}
public kmphchart:any={
    chart: {
      type: 'spline',
      height: 350,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
    legend: {
      enabled: false
   },
  
  title: {
      text: 'KMPH',
      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  xAxis: {
     categories: this.time,
    min: 0,
    title: {
        text: 'Time',
        align: 'high',
        style: {
          color:'var(--chart-weathers)'
        }
    },
    labels: {
        style: {
          color:'var(--chart-weathers)'
        }
    },
    },
  plotOptions: {
    series: {
      color: '#F23482'
    },
  },
  series: [{
      name: 'value',
data:[this.kmphvalue],
tooltip: {
valueSuffix: 'km/h'
},
  },
],
  navigation: {
      menuItemStyle: {
          fontSize: '10px'
      }
}
}

//current,voltage,soc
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

            //  const dates = jsonObject[0];
             const dates = jsonObject.BMS.split(',')[0];


             const timestamp = dates; // Your input timestamp

             const date = new Date(timestamp * 1000); // Convert to milliseconds
             const hours = date.getHours() % 12 || 12; // Get hours in 12-hour format
             const period = date.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM or PM
             const formattedHours = hours.toString().padStart(2, '0'); // Ensure 2-digit format
             const minutes = date.getMinutes().toString().padStart(2, '0'); // Ensure 2-digit format
             const seconds = date.getSeconds().toString().padStart(2, '0'); // Ensure 2-digit format
             
             const formattedTime = `${formattedHours}:${minutes}:${seconds} ${period}`;
             

              this.time=formattedTime
             const datar = jsonObject.BMS.split(',')[1];
             let totalvoltage=datar/10
             this.sumvolt=totalvoltage
             const power=jsonObject.BMS.split(',')[2];
             let totalpower=(power-30000)/10
             this.current=totalpower
             const Value2= jsonObject.BMS.split(',')[3];
              let totalsoc=Value2/10
              this.socvalue= [totalsoc]
              const Value3= jsonObject.BMS.split(',')[86];
              const finalkmph = Number(Value3);
              this.kmphvalue= [finalkmph]


              this.updatevoltage();
              this.updatecurrent();
              this.updatesoc();
              this.updatechartskmph();
              // this.getdatakmph();
            };
          }
      )});
       } );
};
//kmph
getdatakmph(){
  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = { 
  Bucket: "powerlab3",
  Key: "bms_kmph",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      Bucket: "powerlabpr3",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {
            let getvalues: any = data.Body;
            let stringgetvalues = getvalues.toString('utf-8');
            const jsonObject = JSON.parse(stringgetvalues);

const value = jsonObject.BMS_KMPH.split(',')[1].trim();
const numberValue = parseFloat(value);
const formattedValue1 = numberValue.toFixed(2);
const numberValue1 = parseFloat(formattedValue1);
this.kmphvalue= [numberValue1]
            this.updatechartskmph();
            };
          }
      )});
       } );
};
updatevoltage(){
  const newDatas3 = this.sumvolt;
  const seriesDatas3 = this.voltagechart.series[0].data.concat(newDatas3);
  this.voltagechart.series[0].data = seriesDatas3.slice(-10);

  const newData3 = this.time;
  const seriesData3 = this.voltagechart.xAxis.categories.concat(newData3);
  this.voltagechart.xAxis.categories= seriesData3.slice(-10);

  this.updateFlag = true;
};
updatecurrent(){
  const newDatascurrent = this.current;
  const seriesDatascurrent = this.currentchart.series[0].data.concat(newDatascurrent);
  this.currentchart.series[0].data = seriesDatascurrent.slice(-10);

  const newDatacurrenttime = this.time;
  const seriesDatacurrenttime = this.currentchart.xAxis.categories.concat(newDatacurrenttime);
  this.currentchart.xAxis.categories= seriesDatacurrenttime.slice(-10);

  this.updateFlag = true;
};
updatesoc(){
  const newDatassoc = this.socvalue;
  const seriesDatassoc = this.socchart.series[0].data.concat(newDatassoc);
  this.socchart.series[0].data = seriesDatassoc.slice(-10);

  const newDatasoctime = this.time;
  const seriesDatasoctime = this.socchart.xAxis.categories.concat(newDatasoctime);
  this.socchart.xAxis.categories= seriesDatasoctime.slice(-10);

  this.updateFlag = true;
};
updatechartskmph(){
  const newDataskmph = this.kmphvalue;
  const seriesDataskmph = this.kmphchart.series[0].data.concat(newDataskmph);
  this.kmphchart.series[0].data = seriesDataskmph.slice(-10);

  const newDatakmphtime = this.time;
  const seriesDatakmphtime = this.kmphchart.xAxis.categories.concat(newDatakmphtime);
  this.kmphchart.xAxis.categories= seriesDatakmphtime.slice(-10);

  this.updateFlag = true;
};
}
