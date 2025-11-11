import {Component, inject, OnInit} from '@angular/core';
import {map, Observable} from 'rxjs';
import {AsyncPipe, NgFor, NgIf} from '@angular/common';
import {ShipmentsService} from '../../services/shipments.service';
import {ShipmentTimelineDto} from '../../models';
import {ShipmentCardComponent} from '../shipment-card/shipment-card.component';

@Component({
  selector: 'app-shipments-board',
  imports: [NgIf, NgFor, AsyncPipe, ShipmentCardComponent],
  templateUrl: './shipments-board.component.html',
  standalone: true,
  styleUrl: './shipments-board.component.scss'
})
export class ShipmentsBoardComponent implements OnInit{
  private svc = inject(ShipmentsService);


  shipments$!: Observable<ShipmentTimelineDto[]>;


  ngOnInit(): void {
    this.shipments$ = this.svc.pollAll(10000).pipe(
      map(list => {
        const arr = [...(list ?? [])];
// newest first by updatedAt, then slice top 10
        arr.sort((a, b) => (new Date(b.updatedAt ?? 0).getTime()) - (new Date(a.updatedAt ?? 0).getTime()));
        return arr.slice(0, 10);
      })
    );
  }


  trackById = (_: number, s: ShipmentTimelineDto) => (s as any).shipmentId ?? (s as any).id ?? s.awb ?? _;

}
