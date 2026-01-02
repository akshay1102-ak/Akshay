
import { SIM, SIMStatus, SIMType } from './types';

export const INITIAL_SIMS: SIM[] = [
  {
    id: '1',
    serialNumber: '8901234567890123456',
    carrier: 'T-Mobile',
    type: SIMType.PHYSICAL,
    dataLimitGB: 50,
    remainingDataGB: 45.2,
    expiryDate: '2025-12-31',
    price: 25.00,
    status: SIMStatus.AVAILABLE,
    description: 'High-speed 5G connectivity with unlimited nationwide talk and text.'
  },
  {
    id: '2',
    serialNumber: '8944123456789012345',
    carrier: 'Verizon',
    type: SIMType.ESIM,
    dataLimitGB: 100,
    remainingDataGB: 100,
    expiryDate: '2025-06-15',
    price: 45.00,
    status: SIMStatus.AVAILABLE,
    description: 'Premium network access with mobile hotspot included.'
  },
  {
    id: '3',
    serialNumber: '8933567890123456789',
    carrier: 'Vodafone',
    type: SIMType.PHYSICAL,
    dataLimitGB: 20,
    remainingDataGB: 2,
    expiryDate: '2024-11-20',
    price: 15.00,
    status: SIMStatus.AVAILABLE,
    description: 'International roaming SIM ideal for travelers in Europe.'
  }
];

export const CARRIERS = ['T-Mobile', 'Verizon', 'AT&T', 'Vodafone', 'Orange', 'Claro', 'Airtel'];
