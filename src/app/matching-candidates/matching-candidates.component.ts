import { Component, OnInit, Input } from '@angular/core';
import { EventsRegisterApiService } from '../events-register-api.service';
import { MatchingCandidate } from '../models/matching-candidate.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-matching-candidates',
  templateUrl: './matching-candidates.component.html',
  styleUrls: ['./matching-candidates.component.css']
})
export class MatchingCandidatesComponent implements OnInit {
  @Input() email!: string;
  @Input() eventName!: string;
  candidates: MatchingCandidate[] = [];
  isLoading: boolean = false;

  constructor(private apiService: EventsRegisterApiService) {}

  ngOnInit(): void {
    // Load candidates on init - will be loaded via API call
  }

  loadCandidates(): void {
    if (!this.email || !this.eventName) {
      return;
    }
    this.isLoading = true;
    this.apiService.findCandidates(this.email, this.eventName, [], {}).subscribe({
      next: (candidates) => {
        this.candidates = candidates;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
