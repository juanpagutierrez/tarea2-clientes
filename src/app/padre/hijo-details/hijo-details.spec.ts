import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HijoDetails } from './hijo-details';

describe('HijoDetails', () => {
  let component: HijoDetails;
  let fixture: ComponentFixture<HijoDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HijoDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HijoDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
