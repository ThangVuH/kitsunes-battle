import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KitsuneAdd } from './kitsune-add';

describe('KitsuneAdd', () => {
  let component: KitsuneAdd;
  let fixture: ComponentFixture<KitsuneAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitsuneAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(KitsuneAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
