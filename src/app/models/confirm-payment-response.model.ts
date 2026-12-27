export class ConfirmPaymentResponse {
  status: string = "";             // CONFIRMED | FAILED | ALREADY_CONFIRMED | PENDING_REVIEW | IN_FLIGHT
  email: string = "";
  transferId: string = "";
  amount: number = 0;
  message: string = "";
}
