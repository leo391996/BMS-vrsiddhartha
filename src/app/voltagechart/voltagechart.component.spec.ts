import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoltagechartComponent } from './voltagechart.component';

describe('VoltagechartComponent', () => {
  let component: VoltagechartComponent;
  let fixture: ComponentFixture<VoltagechartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VoltagechartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoltagechartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
