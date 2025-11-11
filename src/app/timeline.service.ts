import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ShipmentTimelineDto } from './api';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TimelineService {
  private http = inject(HttpClient);
  load(id: number): Observable<ShipmentTimelineDto> {
    return this.http.get<ShipmentTimelineDto>(`http://localhost:8080/api/shipments/${id}/timeline`);
  }
}
