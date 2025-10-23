import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import { HighchartsChartModule } from 'highcharts-angular';
import { HttpClientModule } from '@angular/common/http';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { NgxSpinnerModule } from 'ngx-spinner';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { ChartModule } from 'angular2-highcharts';
import { HighchartsStatic } from 'angular2-highcharts/dist/HighchartsService';
import { BmsComponent } from './bms/bms.component';
import { MonitorComponent } from './monitor/monitor.component';
import { MapsComponent } from './maps/maps.component';
import { AllgraphsComponent } from './allgraphs/allgraphs.component';
import { VoltagechartComponent } from './voltagechart/voltagechart.component';
import { AllmotorgraphComponent } from './allmotorgraph/allmotorgraph.component';
import { ReportsComponent } from './reports/reports.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { MotorComponent } from './motor/motor.component';
import { GpsComponent } from './gps/gps.component';
import { MfmComponent } from './mfm/mfm.component';

export function highchartsfactory() {
  const hc = require('highcharts');
  const hcm = require('highcharts/highcharts-more');
  const sg = require('highcharts/modules/solid-gauge');
  hcm(hc);
  sg(hc);
  return hc;
}

@NgModule({
  declarations: [
    AppComponent,
    DataComponent,
    BmsComponent,
    MonitorComponent,
    MapsComponent,
    AllgraphsComponent,
    VoltagechartComponent,
    AllmotorgraphComponent,
    ReportsComponent,
    MotorComponent,
    GpsComponent,
    MfmComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    HighchartsChartModule,
    HttpClientModule,
    NgApexchartsModule,
    LazyLoadImageModule,
    NgxSpinnerModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    ChartModule,
    NgxPaginationModule 
  ],
  providers: [
    {
     provide: HighchartsStatic,
     useFactory: highchartsfactory
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }