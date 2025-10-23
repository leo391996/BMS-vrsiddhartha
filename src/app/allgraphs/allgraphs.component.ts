import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-allgraphs',
  templateUrl: './allgraphs.component.html',
  styleUrls: ['./allgraphs.component.css']
})
export class AllgraphsComponent {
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
    setInterval(() => {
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

}
