export const leadFormTypes = ["waitlist", "contact"] as const;

export type LeadFormType = (typeof leadFormTypes)[number];

export const organizationTypes = [
  { value: "healthcare", label: "Healthcare provider or clinic" },
  { value: "ngo", label: "NGO or humanitarian organization" },
  { value: "government", label: "Government or public agency" },
  { value: "commercial", label: "Shop, restaurant, or local business" },
  { value: "other", label: "Other organization" },
] as const;

export type OrganizationType = (typeof organizationTypes)[number]["value"];

export const referralSources = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "search", label: "Google or another search engine" },
  { value: "referral", label: "A friend, colleague or partner" },
  { value: "event", label: "An event or conference" },
  { value: "other", label: "Other" },
] as const;

export type LeadSubmission = {
  formType: LeadFormType;
  name: string;
  email: string;
  organization?: string;
  organizationType?: OrganizationType;
  service?: string;
  serviceLocation?: string;
  deliveryNeed?: string;
  referralSource?: (typeof referralSources)[number]["value"];
  message?: string;
};
