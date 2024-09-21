import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipleDropdownSelectionComponent } from './multiple-dropdown-selection.component';

describe('MultipleDropdownSelectionComponent', () => {
  let component: MultipleDropdownSelectionComponent;
  let fixture: ComponentFixture<MultipleDropdownSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultipleDropdownSelectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MultipleDropdownSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
