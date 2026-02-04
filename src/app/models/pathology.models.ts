export interface TestMaster {
  id?: number;
  name: string;
  code: string;
  sampleType: string;
  normalRange: string;
  price: number;
}

export interface TestOrder {
  id?: number;
  orderNumber?: string;
  patientName: string;
  phone: string;
  testMasterId: number;
  testName?: string;
  orderDate: string;
  status: 'PENDING' | 'COMPLETED';
  resultValue?: string;
}

export interface ResultEntry {
  id?: number;
  orderId: number;
  resultValue: string;
  technicianNotes: string;
  technicianName?: string;
  completedDate?: string;
}
