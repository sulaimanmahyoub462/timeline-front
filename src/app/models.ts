

// export interface TimelineItemDto {
//   label: string;
//   achieved: boolean;
//   achievedAt?: string | null;
// }



export type Category = 'GOOD' | 'WARNING' | 'DANGER' | 'INITIAL';


export interface ShipmentTimelineDto {
  shipmentId?: string;
  shipmentName?: string;
  shipmentType?: string;
  awb?: string;
  category: Category;
  items: TimelineItem[];
  daysDifference: number;
  updatedAt?: string;

}

export interface TimelineItem {
  status: string;
  statusDate: string ;
  achieved: boolean;
}

// export interface ShipmentTimelineDto {
//   items: TimelineItem[];
//   category: Category;
//   daysDifference: number;
// }
