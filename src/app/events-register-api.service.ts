import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { MatchingCandidate, MatchingCandidateMatchFactor } from './models/matching-candidate.model';
import { ReceiptOcr } from './models/receipt-ocr.model';
import { BankTransferBlock } from './models/bank-transfer-block.model';
import { Counters } from './models/counters.model';
import { ReconcileCountersResponse } from './models/reconcile-counters-response.model';
import { ConfirmPaymentRequest } from './models/confirm-payment-request.model';
import { ConfirmPaymentResponse } from './models/confirm-payment-response.model';

export { Counters, ReconcileCountersResponse };

export class UserModel {
  eventName: string = "";
  userEmail: string = "";
  paid: boolean = false;
  checkedIn: boolean = false;
  vehicleType: string = "";
  metadata: Metadata = new Metadata();
  transferId: string = "";
  alternativeHolder: string = "";
  originalEmail: string = "";
  confirmationConfidence: string = "";
}

export class Metadata {
  vehicle: Vehicle = new Vehicle();
  people: People[] = [];
  phoneNumber: string = "";
  registeredAt: Date | undefined;
  paidAt: Date | undefined;
  checkIn: CheckIn = new CheckIn();
  paymentInfo: PaymentInfo = new PaymentInfo();
  receiptOcr: ReceiptOcr | undefined;
  comment: string | undefined;
  changeHistory: ChangeHistoryEntry[] = [];
}

export class Vehicle {
  plate: string = "";
  make: string = "";
  model: string = "";
}

export class PaymentInfo {
  amount: number = 0;
  byWho: string = "";
  confirmedAt: Date | undefined;
  paymentFile: string = "";
  transferId: string = "";
  alternativeHolder: string = "";
  originalEmail: string = "";
  confirmationConfidence: string = "";
}

export class People {
  type: string = "";
  name: string = "";
  driversLicense: string = "";
  phoneNumber: string = "";
  cc: string = "";
}

export class CheckIn {
  checkInAt: Date | undefined;
  byWho: string = "";
}

export class ChangeHistoryEntry {
  timestamp: Date | undefined;
  action: string = "";
  description: string = "";
}


@Injectable({
  providedIn: 'root'
})
export class EventsRegisterApiService {

  constructor(private http: HttpClient) { }

  api = 'https://3692kus1h1.execute-api.eu-north-1.amazonaws.com';


  // ===== USER & CHECK-IN =====

  getUser(email: string, eventName: string) {
    return this.http.get<UserModel>(this.api + '/v1/' + eventName + '/' + email)
      .pipe(catchError(this.handleError));
  }

  getUserByPhone(phoneNumber: string, eventName: string) {
    return this.http.get<UserModel>(this.api + '/v1/' + eventName + '/phone/' + phoneNumber)
      .pipe(catchError(this.handleError));
  }

  getCounters(eventName: string) {
    return this.http.get<Counters>(this.api + '/v1/' + eventName + '/counters')
      .pipe(catchError(this.handleError));
  }

  checkInUser(email: string, eventName: string) {
    // todo, send byWho
    return this.http.put<UserModel>(this.api + '/v2/' + eventName + '/' + email + '/checkin', null)
      .pipe(catchError(this.handleError));
  }

  cancelCheckInUser(email: string, eventName: string) {
    // todo, send byWho
    return this.http.delete<UserModel>(this.api + '/v2/' + eventName + '/' + email + '/checkin')
      .pipe(catchError(this.handleError));
  }

  updateUser(email: string, eventName: string, userData: UserModel) {
    return this.http.put<UserModel>(this.api + '/v2/' + eventName + '/' + email, userData)
      .pipe(catchError(this.handleError));
  }

  reconcileCounters(eventName: string) {
    return this.http.post<ReconcileCountersResponse>(this.api + '/v1/reconcile-counters/' + eventName, null)
      .pipe(catchError(this.handleError));
  }

  // ===== NEW: CONFIRM PAYMENT =====

  confirmPayment(email: string, eventName: string, request: ConfirmPaymentRequest): Observable<ConfirmPaymentResponse> {
    return this.http.post<ConfirmPaymentResponse>(this.api + '/v2/' + eventName + '/' + email + '/confirm-payment', request)
      .pipe(catchError(this.handleError));
  }

  // ===== NEW: MATCHING =====

  listUsers(eventName: string): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(this.api + '/v2/' + eventName + '/users')
      .pipe(catchError(this.handleError));
  }

  analyzeStatement(eventName: string, csvContent: string): Observable<BankTransferBlock[]> {
    return this.http.post<BankTransferBlock[]>(this.api + '/v2/' + eventName + '/statement/analyze', csvContent, {
      headers: { 'Content-Type': 'text/plain' }
    }).pipe(catchError(this.handleError));
  }

  // ===== NEW: RECEIPT OCR PROCESSING =====

  processReceiptOcr(email: string, eventName: string): Observable<UserModel> {
    return this.http.post<UserModel>(this.api + '/v2/' + eventName + '/' + email + '/process-receipt', null)
      .pipe(catchError(this.handleError));
  }

  // ===== ERROR HANDLER =====

  private handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error.message);
    } else {
      // The backend returned an unsuccessful response code.
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // return an observable with a user-facing error message
    return throwError(
      'Something bad happened; please try again later.');
  }
}
