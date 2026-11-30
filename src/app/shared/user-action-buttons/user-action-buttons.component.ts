import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserModel } from '../../events-register-api.service';

/**
 * Renders the standard user action buttons (CHECK IN, CANCELAR CHECK IN, EDITAR, LIMPAR)
 * for the bound user and emits an event when each is clicked.
 */
@Component({
  selector: 'app-user-action-buttons',
  templateUrl: './user-action-buttons.component.html',
  standalone: false
})
export class UserActionButtonsComponent {
  @Input() public user!: UserModel;

  @Output() public manualCheckInEvent = new EventEmitter<void>();
  @Output() public cancelCheckInEvent = new EventEmitter<void>();
  @Output() public editUserEvent = new EventEmitter<void>();
  @Output() public clearSelectedUserEvent = new EventEmitter<void>();

  public manualCheckIn(): void {
    this.manualCheckInEvent.emit();
  }

  public cancelCheckIn(): void {
    this.cancelCheckInEvent.emit();
  }

  public editUser(): void {
    this.editUserEvent.emit();
  }

  public clearSelectedUser(): void {
    this.clearSelectedUserEvent.emit();
  }
}
