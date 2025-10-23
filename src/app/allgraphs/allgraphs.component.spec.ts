import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllgraphsComponent } from './allgraphs.component';

describe('AllgraphsComponent', () => {
  let component: AllgraphsComponent;
  let fixture: ComponentFixture<AllgraphsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllgraphsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllgraphsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
