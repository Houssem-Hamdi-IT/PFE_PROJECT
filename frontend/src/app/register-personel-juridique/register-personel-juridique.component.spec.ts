import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterPersonelJuridiqueComponent } from './register-personel-juridique.component';

describe('RegisterPersonelJuridiqueComponent', () => {
  let component: RegisterPersonelJuridiqueComponent;
  let fixture: ComponentFixture<RegisterPersonelJuridiqueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegisterPersonelJuridiqueComponent]
    });
    fixture = TestBed.createComponent(RegisterPersonelJuridiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
