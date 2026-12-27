export class MatchingCandidate {
  email: string = "";              // email da inscrição candidata
  driverName: string = "";         // nome do condutor
  expectedAmount: number = 0;      // valor esperado por pessoa
  score: number = 0;               // 0-100
  confidenceLevel: string = "";    // ALTA | MEDIA_AUTO | MEDIA_REVISAO | AMBIGUO | VALOR_DIFERENTE | SEM_MATCH | JA_CONFIRMADO
  autoConfirmable: boolean = false;
  matchFactor: MatchFactor | null = null;

  constructor() {}
}

export class MatchingCandidateMatchFactor {
  static readonly DRIVER = "DRIVER";           // condutor - peso 1.0
  static readonly ALTERNATIVE_HOLDER = "ALTERNATIVE_HOLDER"; // titular alternativo - peso 0.9
  static readonly PASSENGER = "PASSENGER";     // passageiros - peso 0.6
  static readonly RECEIPT_OCR = "RECEIPT_OCR"; // comprovativo - peso 0.85
}

export type MatchFactor = 'DRIVER' | 'ALTERNATIVE_HOLDER' | 'PASSENGER' | 'RECEIPT_OCR';
