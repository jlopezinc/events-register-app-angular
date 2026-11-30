import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserActionButtonsComponent } from './user-action-buttons.component';
import { UserModel, Metadata } from 'src/app/events-register-api.service';
import { MatButtonModule } from '@angular/material/button';

describe('UserActionButtonsComponent', () => {
  let component: UserActionButtonsComponent;
  let fixture: ComponentFixture<UserActionButtonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserActionButtonsComponent],
      imports: [MatButtonModule]
    });
    fixture = TestBed.createComponent(UserActionButtonsComponent);
    component = fixture.componentInstance;
    component.user = new UserModel();
    component.user.metadata = new Metadata();
    fixture.detectChanges();
  });

  function buttons(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('button'));
  }

  it('should emit manualCheckInEvent when CHECK IN is clicked', () => {
    spyOn(component.manualCheckInEvent, 'emit');
    component.user.paid = true;
    component.user.checkedIn = false;
    fixture.detectChanges();
    buttons()[0].click();
    expect(component.manualCheckInEvent.emit).toHaveBeenCalled();
  });

  it('should emit cancelCheckInEvent when CANCELAR is clicked', () => {
    spyOn(component.cancelCheckInEvent, 'emit');
    component.user.checkedIn = true;
    fixture.detectChanges();
    buttons()[0].click();
    expect(component.cancelCheckInEvent.emit).toHaveBeenCalled();
  });

  it('should emit editUserEvent when EDITAR is clicked', () => {
    spyOn(component.editUserEvent, 'emit');
    component.user.paid = false;
    component.user.checkedIn = false;
    fixture.detectChanges();
    const editButton = buttons().find(b => b.textContent?.includes('EDITAR')) as HTMLButtonElement;
    editButton.click();
    expect(component.editUserEvent.emit).toHaveBeenCalled();
  });

  it('should emit clearSelectedUserEvent when LIMPAR is clicked', () => {
    spyOn(component.clearSelectedUserEvent, 'emit');
    const clearButton = buttons().find(b => b.textContent?.includes('LIMPAR')) as HTMLButtonElement;
    clearButton.click();
    expect(component.clearSelectedUserEvent.emit).toHaveBeenCalled();
  });
});
