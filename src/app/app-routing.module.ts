import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DataComponent } from './data/data.component';
import { BmsComponent } from './bms/bms.component';
import { MapsComponent } from './maps/maps.component';
import { AllgraphsComponent } from './allgraphs/allgraphs.component';
import { MotorComponent } from './motor/motor.component';
import { GpsComponent } from './gps/gps.component';
import { MfmComponent } from './mfm/mfm.component';
const routes: Routes = [
  {path:'main',component:AppComponent},
  {path:'Home',component:DataComponent},
  {path:'Bms',component:BmsComponent},
  {path:'maps',component:MapsComponent},
  {path:'allgraphs',component:AllgraphsComponent},
  {path:'motor',component:MotorComponent},
  {path:'map',component:GpsComponent},
  {path:'mfm',component:MfmComponent},
  {path: '**', component: DataComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
