import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultantJuridiqueInterfaceComponent } from './consultant-juridique-interface.component';

describe('ConsultantJuridiqueInterfaceComponent', () => {
  let component: ConsultantJuridiqueInterfaceComponent;
  let fixture: ComponentFixture<ConsultantJuridiqueInterfaceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConsultantJuridiqueInterfaceComponent]
    });
    fixture = TestBed.createComponent(ConsultantJuridiqueInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
