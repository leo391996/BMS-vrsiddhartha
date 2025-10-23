import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllmotorgraphComponent } from './allmotorgraph.component';

describe('AllmotorgraphComponent', () => {
  let component: AllmotorgraphComponent;
  let fixture: ComponentFixture<AllmotorgraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllmotorgraphComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllmotorgraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
