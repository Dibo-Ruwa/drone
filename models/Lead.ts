import { model, models, Schema } from "mongoose";
import {
  leadFormTypes,
  organizationTypes,
  referralSources,
  type LeadSubmission,
} from "@/lib/lead-types";

type NotificationStatus = "pending" | "sent" | "failed";

type LeadRecord = LeadSubmission & {
  emailNotifications?: {
    admin: NotificationStatus;
    submitter: NotificationStatus;
  };
};

const leadSchema = new Schema<LeadRecord>(
  {
    formType: {
      type: String,
      enum: leadFormTypes,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    organization: {
      type: String,
      trim: true,
      maxlength: 160,
    },
    organizationType: {
      type: String,
      enum: organizationTypes.map(({ value }) => value),
    },
    service: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    serviceLocation: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    deliveryNeed: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    referralSource: {
      type: String,
      enum: referralSources.map((option) => option.value),
    },
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    emailNotifications: {
      admin: {
        type: String,
        enum: ["pending", "sent", "failed"],
        default: "pending",
      },
      submitter: {
        type: String,
        enum: ["pending", "sent", "failed"],
        default: "pending",
      },
    },
  },
  {
    timestamps: true,
    collection: "drone_delivery_leads",
  },
);

export const Lead = models.Lead || model<LeadRecord>("Lead", leadSchema);
