import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema(
  {
    propertyId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      default: 'Pune',
      enum: ['Pune'],
    },
    locality: {
      type: String,
      required: true,
      trim: true,
    },
    propertyType: {
      type: String,
      required: true,
      enum: ['Residential', 'Commercial', 'Agricultural'],
    },
    availability: {
      type: String,
      required: true,
      enum: ['Available', 'Reserved', 'Sold'],
      default: 'Available',
    },
    areaSqFt: {
      type: Number,
      required: true,
      min: 100,
    },
    areaGuntha: {
      type: Number,
      required: true,
      min: 0.1,
    },
    priceOnRequest: {
      type: Boolean,
      default: false,
    },
    askingPrice: {
      type: Number,
      default: null,
      min: 0,
    },
    roadAccess: {
      widthFt: { type: Number, default: null },
      roadType: { type: String, default: '' },
      verified: { type: Boolean, default: false },
      note: { type: String, default: '' },
    },
    amenities: [
      {
        name: { type: String, required: true },
        verified: { type: Boolean, default: false },
      },
    ],
    mapLocation: {
      lat: { type: Number, default: 18.5204 },
      lng: { type: Number, default: 73.8567 },
      googleMapsUrl: { type: String, default: '' },
      addressNote: { type: String, default: '' },
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, default: '' },
        caption: { type: String, default: '' },
      },
    ],
    videos: [
      {
        url: { type: String, required: true },
        publicId: { type: String, default: '' },
        title: { type: String, default: '' },
      },
    ],
    landmarks: [
      {
        name: { type: String, required: true },
        category: { type: String, default: 'Infrastructure' },
        distanceKm: { type: Number, default: null },
        verified: { type: Boolean, default: false },
      },
    ],
    localityInsight: {
      summary: { type: String, default: '' },
      dataSourceNote: { type: String, default: '' },
      isVerified: { type: Boolean, default: false },
    },
    verification: {
      isDemoData: { type: Boolean, default: true },
      ownershipNote: {
        type: String,
        default: 'Demo sample entry — verify 7/12 extract & ownership records directly with Gokarna Realty.',
      },
      approvalNote: {
        type: String,
        default: 'Approvals & zoning to be verified from official PMC/PMRDA records prior to transaction.',
      },
      verificationStatus: {
        type: String,
        enum: ['Demo Sample', 'Pending Verification', 'Partially Verified', 'Verified'],
        default: 'Demo Sample',
      },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Property = mongoose.models.Property || mongoose.model('Property', PropertySchema);

