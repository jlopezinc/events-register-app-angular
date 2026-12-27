import { Counters } from './counters.model';

export class ReconcileCountersResponse {
  eventId: string = "";
  status: string = "";
  before: Counters = new Counters();
  after: Counters = new Counters();
  message: string = "";
}
