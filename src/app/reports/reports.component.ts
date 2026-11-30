import { Component } from '@angular/core';
import { Counters, EventsRegisterApiService, ReconcileCountersResponse } from '../events-register-api.service';
import { EVENT_NAME } from '../shared/event-name';

@Component({
    selector: 'reports',
    templateUrl: './reports.component.html',
    styleUrls: ['./reports.component.css'],
    standalone: false
})
export class ReportsComponent {

  constructor(private eventsRegisterApiService: EventsRegisterApiService) {

  }

  counters: Counters = new Counters();
  checkedInPercentage: number = 0;
  checkedInCarPercentage: number = 0;
  checkedInMotorcyclePercentage: number = 0;
  checkedInQuadPercentage: number = 0;

  participantsCheckedInPercentage: number = 0;
  participantsNotCheckedInPercentage: number = 0;

  paidPercentage: number = 0;
  paidCarPercentage: number = 0;
  paidMotorcyclePercentage: number = 0;
  paidQuadPercentage: number = 0;

  isReconciling: boolean = false;
  reconcileResult: ReconcileCountersResponse | null = null;
  showReconcilePanel: boolean = false;
  reconcileError: string | null = null;

  ngAfterViewInit(): void {
    this.loadCounters();
  }

  loadCounters(): void {
    this.eventsRegisterApiService.getCounters(EVENT_NAME)
      .subscribe({
        next: (data) => {
          this.counters = { ...data };
          this.checkedInPercentage = (this.counters.checkedInCar + this.counters.checkedInMotorcycle + this.counters.checkedInQuad) / this.counters.total * 100;
          if (Number.isNaN(this.checkedInPercentage)) {
            this.checkedInPercentage = 0;
          }
          this.checkedInCarPercentage = (this.counters.checkedInCar / this.counters.totalCar) * 100;
          if (Number.isNaN(this.checkedInCarPercentage)) {
            this.checkedInCarPercentage = 0;
          }
          this.checkedInMotorcyclePercentage = (this.counters.checkedInMotorcycle / this.counters.totalMotorcycle) * 100;
          if (Number.isNaN(this.checkedInMotorcyclePercentage)) {
            this.checkedInMotorcyclePercentage = 0;
          }
          this.checkedInQuadPercentage = (this.counters.checkedInQuad / this.counters.totalQuad) * 100;
          if (Number.isNaN(this.checkedInQuadPercentage)) {
            this.checkedInQuadPercentage = 0;
          }

          this.participantsCheckedInPercentage = (this.counters.participantsCheckedIn / this.counters.totalParticipants) * 100;
          if (Number.isNaN(this.participantsCheckedInPercentage)) {
            this.participantsCheckedInPercentage = 0;
          }
          this.participantsNotCheckedInPercentage = 100 - this.participantsCheckedInPercentage;

          this.paidPercentage = this.counters.paid / this.counters.total * 100;
          if (Number.isNaN(this.paidPercentage)) {
            this.paidPercentage = 0;
          }
          this.paidCarPercentage = (this.counters.paidCar / this.counters.totalCar) * 100;
          if (Number.isNaN(this.paidCarPercentage)) {
            this.paidCarPercentage = 0;
          }
          this.paidMotorcyclePercentage = (this.counters.paidMotorcycle / this.counters.totalMotorcycle) * 100;
          if (Number.isNaN(this.paidMotorcyclePercentage)) {
            this.paidMotorcyclePercentage = 0;
          }
          this.paidQuadPercentage = (this.counters.paidQuad / this.counters.totalQuad) * 100;
          if (Number.isNaN(this.paidQuadPercentage)) {
            this.paidQuadPercentage = 0;
          }
        }
      })
  }

  reconcileCounters(): void {
    this.isReconciling = true;
    this.reconcileError = null;
    this.eventsRegisterApiService.reconcileCounters(EVENT_NAME)
      .subscribe({
        next: (data) => {
          this.reconcileResult = data;
          this.showReconcilePanel = true;
          this.isReconciling = false;
          // Refresh counters
          this.loadCounters();
        },
        error: (error) => {
          this.isReconciling = false;
          this.reconcileError = 'Erro ao recalcular contadores. Por favor, tente novamente.';
          this.showReconcilePanel = true;
          console.error('Error reconciling counters:', error);
        }
      });
  }

  closeReconcilePanel(): void {
    this.showReconcilePanel = false;
    this.reconcileResult = null;
    this.reconcileError = null;
  }
}
