
export enum SIMStatus {
  AVAILABLE = 'AVAILABLE',
  SOLD = 'SOLD',
  EXPIRED = 'EXPIRED'
}

export enum SIMType {
  PHYSICAL = 'PHYSICAL',
  ESIM = 'ESIM'
}

export interface SIM {
  id: string;
  serialNumber: string;
  carrier: string;
  type: SIMType;
  dataLimitGB: number;
  remainingDataGB: number;
  expiryDate: string;
  price: number;
  status: SIMStatus;
  description?: string;
}

export interface SalesRecord {
  id: string;
  simId: string;
  soldAt: string;
  soldPrice: number;
  customerName: string;
}
