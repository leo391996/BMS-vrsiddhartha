import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MfmComponent } from './mfm.component';

describe('MfmComponent', () => {
  let component: MfmComponent;
  let fixture: ComponentFixture<MfmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MfmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MfmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
