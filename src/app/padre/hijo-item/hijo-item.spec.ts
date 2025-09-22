import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HijoItem } from './hijo-item';

describe('HijoItem', () => {
  let component: HijoItem;
  let fixture: ComponentFixture<HijoItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HijoItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HijoItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
