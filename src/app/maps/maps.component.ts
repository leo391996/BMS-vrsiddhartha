import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-maps',
  templateUrl: './maps.component.html',
  styleUrls: ['./maps.component.css']
})
export class MapsComponent {
   link: SafeResourceUrl;
  constructor(private sanitizer: DomSanitizer) {
    this.link = this.sanitizer.bypassSecurityTrustResourceUrl('https://server.traccar.org/');
    // this.link = this.sanitizer.bypassSecurityTrustResourceUrl('https://demo3.traccar.org/');
  }
 ngOnInit(){};
  ngAfterViewInit(): void {
    const iframe = document.getElementById('externalFrame') as HTMLIFrameElement;
    iframe.onload = () => {
      const iframeDocument = iframe.contentWindow?.document;
      if (iframeDocument) {
        const targetDiv = iframeDocument.querySelector('.container-fluid.custom-container') as HTMLElement;
        if (targetDiv) {
          targetDiv.style.display = 'block';
        }
      }
    };
  }
}
