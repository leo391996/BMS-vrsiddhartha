import { Component } from '@angular/core';
import * as L from 'leaflet';
import * as AWS from 'aws-sdk';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-gps',
  templateUrl: './gps.component.html',
  styleUrls: ['./gps.component.css']
})
export class GpsComponent {
  iconUrl = 'https://powerlabpr2host.s3.ap-south-1.amazonaws.com/car.png';
  map: any;
  latitudeNumber!:number;
  longitudeNumber!:number;
  constructor(public rout:Router,private http: HttpClient) {
    this.exportexcel()
   }
  ngOnInit(): void {
    // this.initMap(); 
    this.exportexcel()
    setInterval(()=>{
      this.exportexcel()
    },1000)
  }
  private initMap() {
        const customIcon = L.icon({
      iconUrl: this.iconUrl,
      iconSize: [80, 60],
      iconAnchor: [15, 30],
      popupAnchor: [0, -25]
    });
    
    const locationName1 = "location1";
    this.map = L.map('map').setView([this.latitudeNumber, this.longitudeNumber], 15);
    // this.map = L.map('map').setView([13.042658, 80.247505], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);


    const locationName16 = "location1";
      const marker16 = L.marker([this.latitudeNumber, this.longitudeNumber], { icon: customIcon }).addTo(this.map);
      const textOverlay16 = L.marker([this.latitudeNumber, this.longitudeNumber], {
        // const marker16 = L.marker([13.042658, 80.247505], { icon: customIcon }).addTo(this.map);
        // const textOverlay16 = L.marker([13.042658, 80.247505], {
  
      icon: L.divIcon({
        className: 'location-label',
        html: 
        `
        <div style="color: #A08763; margin-left: 0px; border: 1px solid #DDC7AA; display: inline-block; background-color:#F4D7CE; margin-top: 10px; padding: 1px;">
  
        </div>`,
        iconSize: [5, 0]
      })
    }).addTo(this.map);
    // const popupContent16 = 
    // `
    // <div class="card" style="width: 13rem; height:15.5rem">
     
    //   <div class="card-body">
    //   <h3 class="card-title" [style.color]="getTextColor()"><b>Date: ${this.date1}</b></h3>
    //   <h3 class="card-title" [style.color]="getTextColor()"><b>Pressure: ${this.pressure1} Pa</b></h3>
    //   <h3 class="card-title" [style.color]="getTextColor()"><b>Pressure: ${this.pressure2} Pa</b></h3>
    //   <h3 class="card-title" [style.color]="getTextColor()"><b>Pressure: ${this.pressure3} Pa</b></h3>
    //   <h3 class="card-title" [style.color]="getTextColor()"><b>Pressure: ${this.pressure4} Pa</b></h3>
    //   </div>
    // </div>
    // `;
    // const popup16 = L.popup().setContent(popupContent16);
    // marker16.bindPopup(popup16);

    this.map.on('zoomend', () => {
      const currentZoom = this.map.getZoom();
      if (currentZoom < 15) { // Adjust the zoom level as needed
  
        this.map.removeLayer(marker16);

        this.map.removeLayer(textOverlay16);

      } else {
  
        if (!this.map.hasLayer(marker16)) {
          marker16.addTo(this.map);
        }

        if (!this.map.hasLayer(textOverlay16)) {
          textOverlay16.addTo(this.map);
        }
      }
    });
  
    marker16.on('mouseover', () => {
      marker16.openPopup();
    });

  }
async exportexcel(){
  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  Bucket: "powerlabpr2",
  Key: "map",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      Bucket: "powerlabpr2",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {
let getvalues: any = data.Body;
const decoder = new TextDecoder('utf-8');
const stringValue = decoder.decode(getvalues);
const jsonData1 = stringValue;
const parsedData = JSON.parse(jsonData1);
const gpsValues = parsedData.gps.split(',');
const latitude = parseFloat(gpsValues[1]);
const longitude = parseFloat(gpsValues[2]);
    this.latitudeNumber=latitude
    this.longitudeNumber=longitude

this.initMap();
// this.updateMap(latitude, longitude);

            };
          }
      )});
       } );
};
}
