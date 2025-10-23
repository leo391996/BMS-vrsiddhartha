import { Component, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
    screenWidth!: number;
    @Input('appTextColor') textColor: string='leo'; 
constructor(public rout:Router,private routes:Router,private el: ElementRef, private renderer: Renderer2) {
    this.screenWidth = window.innerWidth;
    this.renderer.setStyle(this.el.nativeElement, 'color', this.textColor);
};
ngOnInit(): void {
    setTimeout(() => {

}, 5000); 
}
@HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.screenWidth = window.innerWidth;
}
gotovoew1(){
    this.routes.navigateByUrl('/Bms')
}
shouldDisplayLogoutButton1(): boolean {
    const currentUrl = this.rout.url;
    return !(currentUrl === '/Bms'); 
}
shouldDisplayLogoutButton3(): boolean {
    const currentUrl = this.rout.url;
    return !(currentUrl === '/allgraphs'); 
}
gotovoew2(){
    this.routes.navigateByUrl('/maps')
}
gotovoew3(){
    this.routes.navigateByUrl('/motor')
}

gotoallgarph(){
    this.routes.navigateByUrl('/allgraphs')
}
shouldDisplayLogoutButton2(): boolean {
    const currentUrl = this.rout.url;
    return !(currentUrl === '/maps'); 
}
shouldDisplayLogoutButton4(): boolean {
    const currentUrl = this.rout.url;
    return !(currentUrl === '/motor'); 
}
// openLink(): void {
//     window.open('https://server.traccar.org/', '_blank');
//   }
//   openLink(): void {
    // window.open('https://server.traccar.org/', '_blank');
    // this.routes.navigateByUrl('/map')
    // this.routes.navigateByUrl('/maps')
//   }
  openLink(): void {
    window.open('https://demo4.traccar.org/', '_blank');
  }
  routehome(){
    this.routes.navigateByUrl('/Home')
}
routemfm(){
    this.routes.navigateByUrl('/mfm')
}
}