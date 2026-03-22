import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvocatInterfaceComponent } from './avocat-interface.component';

describe('AvocatInterfaceComponent', () => {
  let component: AvocatInterfaceComponent;
  let fixture: ComponentFixture<AvocatInterfaceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AvocatInterfaceComponent]
    });
    fixture = TestBed.createComponent(AvocatInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
