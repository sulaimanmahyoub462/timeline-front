import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ShipmentTimelineDto} from '../models';
import {Observable, switchMap, timer} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShipmentsService {

  constructor() {
  }

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/shipments/timeline'; // <- change if needed


  /** One-shot fetch */
  getAllOnce(): Observable<ShipmentTimelineDto[]> {
    return this.http.get<ShipmentTimelineDto[]>(this.baseUrl);
  }


  /** Polling fetch (default ~10s). You can add jitter if you like. */
  pollAll(intervalMs = 10000): Observable<ShipmentTimelineDto[]> {
    return timer(0, intervalMs).pipe(switchMap(() => this.getAllOnce()));
  }
}
