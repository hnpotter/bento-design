export enum PackageType {
  BASIC = 'Basic',
  CLASSIC = 'Classic',
  PREMIUM = 'Premium',
  ROYALE = 'Royale'
}

export interface PackageDetails {
  type: PackageType;
  pricePerSqFt: number;
  description: string;
  features: string[];
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface CostBreakdown {
  materials: number;
  labor: number;
  services: number;
  total: number;
}
