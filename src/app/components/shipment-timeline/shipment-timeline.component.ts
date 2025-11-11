import {Component, Input, OnChanges, SimpleChanges} from '@angular/core';
import {NgFor, NgIf, NgStyle} from '@angular/common';
import {Category, ShipmentTimelineDto} from '../../models';


@Component({
  selector: 'app-shipment-timeline',
  imports: [NgIf, NgFor, NgStyle],
  templateUrl: './shipment-timeline.component.html',
  standalone: true,
  styleUrls: ['./shipment-timeline.component.scss']
})
export class ShipmentTimelineComponent implements OnChanges {
  @Input() data!: ShipmentTimelineDto | null;
  lastAchievedIndex = -1;

  ngOnChanges(_: SimpleChanges) {
    this.lastAchievedIndex = this.data ? this.data.items.reduce((acc, it, i) => it.achieved ? i : acc, -1) : -1;
  }

  color(c: Category) {
    return ({
      GOOD: 'var(--good)',
      WARNING: 'var(--warn)',
      DANGER: 'var(--danger)',
      INITIAL: 'var(--initial)'
    } as any)[c];
  }

  colorL(c: Category) {
    return ({
      GOOD: 'var(--goodL)',
      WARNING: 'var(--warnL)',
      DANGER: 'var(--dangerL)',
      INITIAL: 'var(--initialL)'
    } as any)[c];
  }

  circleStyle(i: number) {
    if (!this.data) return {};
    const on = i <= this.lastAchievedIndex;
    const cat = this.data.category as Category;
    return {
      'background-color': on ? this.color(cat) : 'var(--initial)',
      'border-color': on ? this.colorL(cat) : 'var(--initialL)'
    };
  }

  lineStyle(i: number) {
    if (!this.data) return {};
    const on = i <= this.lastAchievedIndex;
    const cat = this.data.category as Category;
    return {
      'background-color': on ? this.color(cat) : 'var(--initial)',
      'border-color': on ? this.colorL(cat) : 'var(--initialL)'
    };
  }

  formatDate(d: string | null) {
    if (!d) return '00/00/0000 T 00:00';
    const x = new Date(d);
    const mm = String(x.getMonth() + 1).padStart(2, '0');
    const dd = String(x.getDate()).padStart(2, '0');
    const yyyy = x.getFullYear();
    const hh = String(x.getHours()).padStart(2, '0');
    const mi = String(x.getMinutes()).padStart(2, '0');
    return `${mm}/${dd}/${yyyy} T ${hh}:${mi}`;
  }

}
