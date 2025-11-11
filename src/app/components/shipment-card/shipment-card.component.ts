import {Component, Input} from '@angular/core';
import {ShipmentTimelineComponent} from '../shipment-timeline/shipment-timeline.component';
import {NgIf} from '@angular/common';
import {Category, ShipmentTimelineDto} from '../../models';


@Component({
  selector: 'app-shipment-card',
  imports: [
    ShipmentTimelineComponent,
    NgIf
  ],
  templateUrl: './shipment-card.component.html',
  standalone: true,
  styleUrl: './shipment-card.component.scss'
})
export class ShipmentCardComponent {
  @Input() data!: ShipmentTimelineDto;


  shipName(s: any) {
    return s?.shipmentName ?? s?.name ?? s?.title ?? 'Shipment';
  }

  shipType(s: any) {
    return s?.shipmentType ?? s?.type ?? 'PACKAGE';
  }

  shipId(s: any) {
    return s?.shipmentId ?? s?.id ?? null;
  }

  awb(s: any) {
    return s?.awb ?? null;
  }


  catClass(cat?: Category) {
    switch (cat) {
      case 'GOOD':
        return 'chip good';
      case 'WARNING':
        return 'chip warn';
      case 'DANGER':
        return 'chip danger';
      default:
        return 'chip initial';
    }
  }


  typeClass(type?: string) {
    const t = (type || '').toUpperCase();
    if (t.includes('DOC')) return 'chip type doc';
    if (t.includes('FREIGHT')) return 'chip type freight';
    return 'chip type pkg';
  }
}
