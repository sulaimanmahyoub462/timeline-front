import {Component, inject, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';

import {ShipmentsBoardComponent} from './components/shipments-board/shipments-board.component';
import {ShipmentTimelineDto} from './models';

@Component({
  selector: 'app-root',
  imports: [ShipmentsBoardComponent],

  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'shipments-timeline';

  private http = inject(HttpClient);
  timeline = signal<ShipmentTimelineDto | null>(null);

  constructor() {
    this.load();
    setInterval(() => this.load(), 10000);
  }

  load() {
    // Using demo shipment id = 1
    this.http.get<ShipmentTimelineDto>('http://localhost:8080/api/shipments/1/timeline').subscribe(v => this.timeline.set(v));
  }
}
