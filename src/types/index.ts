export type BookingStatus =
  | 'IDLE'
  | 'LOCATIONS_CONFIRMED'
  | 'VEHICLE_SELECTED'
  | 'SEARCHING'
  | 'DRIVER_ASSIGNED'
  | 'NO_DRIVERS'
  | 'CANCELLED';

export type ServiceType = 'ride' | 'courier' | 'food' | 'medicine';

export type VehicleId = 'bike' | 'auto' | 'cab';

export interface VehicleOption {
  id: VehicleId;
  name: string;
  subtitle: string;
  description: string;
  baseFare: number;
  perKmRate: number;
  defaultFare: number;
  arrivalMinutes: number;
  capacity: number;
  capacityLabel: string;
  badgeText: string;
  iconKey: VehicleId;
  vehicleModelHint: string;
}

export interface DriverInfo {
  id: string;
  name: string;
  rating: number;
  totalTrips: number;
  vehicle: string;
  vehicleCategory: VehicleId;
  registrationNumber: string;
  etaMinutes: number;
  phoneMasked: string;
  avatarUrl: string;
  verified: boolean;
  languages: string[];
}

export interface LocationPoint {
  id: string;
  name: string;
  area: string;
  fullAddress: string;
  category: 'recent' | 'popular' | 'hub';
  coords: {
    x: number;
    y: number;
  };
}

export interface PromoOffer {
  code: string;
  title: string;
  description: string;
  discountAmount: number;
  minFare: number;
  validUntil: string;
}

export interface PastTrip {
  id: string;
  pickup: string;
  destination: string;
  vehicleName: string;
  fare: number;
  dateLabel: string;
  status: 'Completed' | 'Cancelled';
  distanceKm: number;
}

export interface BookingState {
  pickup: string;
  destination: string;
  selectedService: ServiceType;
  selectedVehicleId: VehicleId;
  distanceKm: number;
  estimatedMinutes: number;
  fare: number;
  baseFare: number;
  discountAmount: number;
  appliedPromoCode: string | null;
  etaMinutes: number;
  bookingStatus: BookingStatus;
  driver: DriverInfo | null;
  simulateNoDrivers: boolean;
  searchProgress: number;
  cancellationReason: string | null;
  tripHistory: PastTrip[];
}
