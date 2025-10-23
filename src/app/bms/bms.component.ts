import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
@Component({
  selector: 'app-bms',
  templateUrl: './bms.component.html',
  styleUrls: ['./bms.component.css']
})
export class BmsComponent {
  Highcharts: typeof Highcharts = Highcharts;
  public soc:any=[];
  public current: any=[60];
  public sumvolt:any=[60];

  showDiv1 = false;
  showDiv2 = false;
  showDiv3 = false;
  showDiv4 = false;
  showDiv5 = false;
  showDiv6 = false;
  showDiv7 = false;
  updateFlag = false;

  constructor(public http: HttpClient) { }
  ngOnInit(){
    this.getdata1();
    setInterval(() => {
      this.getdata1();
  
    }, 5000);
  
    this.showComponent1();
    
 };

  showComponent1() {
    this.showDiv1 = true;
    this.showDiv2 = false;
    this.showDiv3 = false;
    this.showDiv4 = false;
    this.showDiv5 = false;
    this.showDiv6 = false;
    this.showDiv7 = false;

  }
  showComponent2() {
    this.showDiv1 = false;
    this.showDiv2 = true;
    this.showDiv3 = false;
    this.showDiv4 = false;
    this.showDiv5 = false;
    this.showDiv6 = false;
    this.showDiv7 = false;
  }
  showComponent3() {
    this.showDiv1 = false;
    this.showDiv2 = false;
    this.showDiv3 = true;
    this.showDiv4 = false;
    this.showDiv5 = false;
    this.showDiv6 = false;
    this.showDiv7 = false;
  }
  showComponent4() {
    this.showDiv1 = false;
    this.showDiv2 = false;
    this.showDiv3 = false;
    this.showDiv4 = true;
    this.showDiv5 = false;
    this.showDiv6 = false;
    this.showDiv7 = false;
  }
  showComponent5() {
    this.showDiv1 = false;
    this.showDiv2 = false;
    this.showDiv3 = false;
    this.showDiv4 = false;
    this.showDiv5 = true;
    this.showDiv6 = false;
    this.showDiv7 = false;
  }
  showComponent6() {
    this.showDiv1 = false;
    this.showDiv2 = false;
    this.showDiv3 = false;
    this.showDiv4 = false;
    this.showDiv5 = false;
    this.showDiv6 = true;
    this.showDiv7 = false;
  }
  showComponent7() {
    this.showDiv1 = false;
    this.showDiv2 = false;
    this.showDiv3 = false;
    this.showDiv4 = false;
    this.showDiv5 = false;
    this.showDiv6 = false;
    this.showDiv7 = true;
  }
public batterychart:any={
    series: [
        {
          name: 'Battery',
          colorByPoint: true,
          data: [
            {
              name: 'SOC',
              y: this.soc,
              drilldown: 'Chrome',
              color: null as string | null // Add the color property with an initial value of null
            }
          ].map((point) => {
            // Set the color property based on the value
            if (point.y >= 0 && point.y <= 50) {
            //   point.color = '#00FF00'; // Green
              point.color = '#FF0000'; // Red
            } else if (point.y > 50 && point.y <= 75) {
              point.color = '#FFFF00'; // Yellow
            } else if (point.y > 75 && point.y <= 100) {
                point.color = '#00FF00'; // Green
            }
            return point;
          })
        }
      ],
   
      legend: {
        show: false ,// Hide the legend
            enabled: false
      },
        chart: {
        type: 'bar',
        backgroundColor: 'transparent',
        plotBackgroundColor: null,
        plotBackgroundImage: null,
        plotBorderWidth: 0,
        plotShadow: false,
        height: 100,
      },
      plotOptions: {
        series: {
            colors: ['#00FF00', '#FFFF00', '#FF0000'], // Green, Yellow, Red
            borderWidth: 0,
            dataLabels: {
                enabled: true,
                format: '{point.y:.1f}%'
            }
        }
    },
  
    tooltip: {
        headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
        pointFormat: '<span style="color:{point.color}">{point.name}</span>: <b>{point.y:.2f}%</b><br/>'
    },
  
      dataLabels: {
        enabled: false
      },
      xaxis: {
        categories: ['South Korea'],
        color:'#FFFFFB',
        labels: {
            style: {
              colors: ['#FFFFFB',] // Specify the colors for each category
            }
          },
        lineWidth: 0 ,
        lineColor: '#FFFFFB',
        gridLineWidth: -20, // Hide the background grid lines
        tickLength: 0, // Hide the y-axis tick marks
      },
      yAxis: {
        title: {
             text:null
        },
        gridLineWidth: 0, // Hide the background grid lines
        labels: {
          enabled: false // Hide the y-axis labels
        },
        tickLength: 0, // Hide the y-axis tick marks
        min: 1 
    },
    drilldown: {
        breadcrumbs: {
            position: {
                align: 'right'
            }
        },
      },
      credits: {
        enabled: false // Hide Highcharts logo
      },
      title: {
        text:null
    },
}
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
              //  console.log(jsonObject)
              //  const datar = jsonObject[3];
               const datar = jsonObject.BMS.split(',')[3];
                let totalsoc=datar/10
                this.soc=totalsoc
                this.updates();
              };
            }
        )});
         } );
};
updates(){
  this.batterychart.series[0].data[0].y = this.soc;
  if (this.soc>= 0 && this.soc <= 50) {
    this.batterychart.series[0].data[0].color = '#FF0000'; // Red      
  } else if (this.soc > 50 && this.soc <= 75) {
    this.batterychart.series[0].data[0].color = '#FFFF00'; // Yellow
  } else if (this.soc > 75 && this.soc <= 100) {
    this.batterychart.series[0].data[0].color = '#00FF00'; // Green
  } else {
    this.batterychart.series[0].data[0].color = null; // Default color if no condition is met
  }
  this.updateFlag = true;
}
}
