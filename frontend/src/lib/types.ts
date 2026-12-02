export type PropertyType = 'Residential' | 'Commercial' | 'Agricultural';
export type AvailabilityStatus = 'Available' | 'Reserved' | 'Sold';

export interface PropertyImage {
  url: string;
  publicId?: string;
  caption?: string;
}

export interface PropertyVideo {
  url: string;
  publicId?: string;
  title?: string;
}

export interface PropertyLandmark {
  name: string;
  category: string;
  distanceKm: number | null;
  verified: boolean;
}

export interface PropertyAmenity {
  name: string;
  verified: boolean;
}

export interface PropertyListing {
  id: string;
  _id?: string;
  propertyId: string;
  title: string;
  city: 'Pune';
  locality: string;
  propertyType: PropertyType;
  availability: AvailabilityStatus;
  areaSqFt: number;
  areaGuntha: number;
  priceOnRequest: boolean;
  askingPrice: number | null;
  roadAccess?: {
    widthFt: number | null;
    roadType: string;
    verified: boolean;
    note: string;
  };
  amenities?: PropertyAmenity[];
  mapLocation?: {
    lat: number;
    lng: number;
    googleMapsUrl?: string;
    addressNote?: string;
  };
  images: PropertyImage[];
  videos: PropertyVideo[];
  landmarks?: PropertyLandmark[];
  localityInsight?: {
    summary: string;
    dataSourceNote: string;
    isVerified: boolean;
  };
  verification?: {
    isDemoData: boolean;
    ownershipNote: string;
    approvalNote: string;
    verificationStatus: 'Demo Sample' | 'Pending Verification' | 'Partially Verified' | 'Verified';
  };
  calculatedMetrics?: {
    pricePerSqFt: number | null;
    pricePerGuntha: number | null;
    formulaNote?: string;
  };
  featured: boolean;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PuneLocationSummary {
  name: string;
  zone: string;
  corridor: string;
  summary: string;
  highlights: string[];
  totalListings: number;
  availableListings: number;
  propertyTypes: PropertyType[];
}

export interface EnquiryRecord {
  _id: string;
  type: 'enquiry' | 'site_visit';
  name: string;
  phone: string;
  email?: string;
  propertyId?: string;
  propertyTitle?: string;
  message?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Closed';
  adminNotes?: string;
  createdAt: string;
}

