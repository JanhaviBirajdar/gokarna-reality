import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['enquiry', 'site_visit'],
      default: 'enquiry',
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      default: '',
      trim: true,
    },
    propertyId: {
      type: String,
      default: '',
      trim: true,
    },
    propertyTitle: {
      type: String,
      default: '',
      trim: true,
    },
    message: {
      type: String,
      default: '',
      trim: true,
    },
    preferredDate: {
      type: String,
      default: '',
    },
    preferredTimeSlot: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Scheduled', 'Closed'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);

