import { Component } from '@angular/core';
import { EventsRegisterApiService, UserModel } from '../events-register-api.service';
import { BankTransferBlock } from '../models/bank-transfer-block.model';
import { EVENT_NAME } from '../shared/event-name';

@Component({
  selector: 'app-reconciliation',
  templateUrl: './reconciliation.component.html',
  styleUrls: ['./reconciliation.component.css'],
  standalone: false
})
export class ReconciliationComponent {
  csvContent: string = '';
  blocks: BankTransferBlock[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  confirmMessage: string = '';
  confirmingKey: string = '';

  constructor(private apiService: EventsRegisterApiService) {}

  onFileSelected(event: any): void {
    const file: File = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.csvContent = reader.result as string;
    };
    reader.readAsText(file);
  }

  analyze(): void {
    if (!this.csvContent.trim()) {
      this.errorMessage = 'Cole ou carregue o extrato bancário (CSV).';
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';
    this.apiService.analyzeStatement(EVENT_NAME, this.csvContent).subscribe({
      next: (blocks) => {
        this.blocks = blocks;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Erro ao analisar o extrato.';
      }
    });
  }

  confirm(block: BankTransferBlock, candidate: any): void {
    const key = block.data + '|' + block.montante + '|' + candidate.email;
    this.confirmingKey = key;
    this.confirmMessage = '';
    this.apiService.confirmPayment(candidate.email, EVENT_NAME, {
      payment: block.descricao,
      amount: block.montante,
      transferId: block.referencia || (String(block.data) + '|' + block.montante),
      confidence: candidate.confidenceLevel || 'MEDIA',
      byWho: ''
    } as any).subscribe({
      next: (resp) => {
        this.confirmingKey = '';
        this.confirmMessage = 'Pagamento confirmado para ' + candidate.email + ' (' + resp.status + ')';
        candidate.autoConfirmable = false;
        block.isUsed = true;
      },
      error: () => {
        this.confirmingKey = '';
        this.errorMessage = 'Erro ao confirmar pagamento para ' + candidate.email;
      }
    });
  }

  trackByBlock(index: number, block: BankTransferBlock): any {
    return index + '|' + block.data + '|' + block.montante;
  }
}
