export class ConfirmPaymentRequest {
  payment: string = "";             // link do comprovativo / id da transferência
  amount: number = 0;              // valor total pago
  transferId: string = "";         // id do bloco de transferência no extrato
  confidence: string = "MEDIA";    // ALTA | MEDIA | BAIXA
  byWho: string = "";              // quem está a confirmar (admin email)
}
