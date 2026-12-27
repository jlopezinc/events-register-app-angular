export class ReceiptOcr {
  provider: string = "";           // "aws-textract" | "tesseract" | "manual"
  extractedName: string = "";      // nome do titular/pagador extraído
  extractedAmount: number = 0;     // montante extraído (validação opcional)
  rawText: string = "";            // texto bruto OCR
  confidence: number = 0;          // confiança da extração (0-100)
  processedAt: Date | undefined;   // quando o OCR foi processado
  lines: ReceiptLine[] = [];

  constructor() {}
}

export class ReceiptLine {
  text: string = "";
  confidence: number = 0;
  top?: number;
  left?: number;
}
