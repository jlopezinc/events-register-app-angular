import { MatchingCandidate } from './matching-candidate.model';

export class BankTransferBlock {
  data: Date | undefined;          // data da transferência
  descricao: string = "";          // linha de dados
  montante: number = 0;            // montante
  dc: string = "";                 // "D" ou "C"
  nomeOrdenante: string = "";      // Nome Ordenante
  nibIbanContaOrdenante: string = ""; // NIB/IBAN/Conta Ordenante
  nomeBeneficiario: string = "";   // Nome do Beneficiário
  referencia: string = "";         // Referência
  isDuplicate: boolean = false;    // true se duplicado exato (mesma data + valor + descrição)
  isFractionLine: boolean = false; // true se linha de fração (ex.: 0,70 € da mesma pessoa)
  fractionLines: BankTransferBlock[] = []; // linhas de fração associadas
  matchedEmail: string = "";       // email da inscrição matchada
  matchedTransferId: string = "";  // id da transferência já ligada
  isUsed: boolean = false;         // true se já ligada a inscrição confirmada
  confidence: number = 0;          // confiança do matching (0-100)
  candidates: MatchingCandidate[] = [];

  constructor() {}
}
