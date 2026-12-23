import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import {
  leadFormTypes,
  organizationTypes,
  referralSources,
  type LeadFormType,
  type LeadSubmission,
  type OrganizationType,
} from "@/lib/lead-types";
import { sendEmail, type LeadEmailTemplate } from "@/lib/email/send-email";
import { consumeSubmissionQuota } from "@/lib/submission-rate-limit";
import { Lead } from "@/models/Lead";

export const runtime = "nodejs";

type EmailNotification = {
  recipient: "admin" | "submitter";
  to: string;
  subject: string;
  template: LeadEmailTemplate;
  replacements: Record<string, string>;
  replyTo?: string;
};

type NotificationStatus = "sent" | "failed";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLeadFormType(value: unknown): value is LeadFormType {
  return (
    typeof value === "string" &&
    leadFormTypes.some((formType) => formType === value)
  );
}

function isOrganizationType(value: string): value is OrganizationType {
  return organizationTypes.some((option) => option.value === value);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  if (!isRecord(payload)) {
    return NextResponse.json(
      { error: "Please submit a valid form." },
      { status: 400 },
    );
  }

  const data = payload;
  if (
    typeof data.companyWebsite === "string" &&
    data.companyWebsite.trim()
  ) {
    return NextResponse.json(
      { error: "We couldn't accept this submission." },
      { status: 400 },
    );
  }

  const formTypeValue = data.formType;
  if (!isLeadFormType(formTypeValue)) {
    return NextResponse.json(
      { error: "Please submit a valid form." },
      { status: 400 },
    );
  }
  const formType = formTypeValue;
  const fieldErrors: Record<string, string> = {};

  function readText(
    field: string,
    label: string,
    maxLength: number,
    required: boolean,
  ) {
    const rawValue = data[field];
    const value = typeof rawValue === "string" ? rawValue.trim() : "";

    if (required && !value) {
      fieldErrors[field] = `${label} is required.`;
    } else if (value.length > maxLength) {
      fieldErrors[field] = `${label} must be ${maxLength} characters or fewer.`;
    }

    return value;
  }

  const name = readText("name", "Name", 120, true);
  const email = readText("email", "Email", 254, true).toLowerCase();
  const organization = readText("organization", "Organization", 160, false);
  const organizationTypeValue = readText(
    "organizationType",
    "Organization type",
    40,
    formType === "waitlist",
  );
  const service = readText(
    "service",
    formType === "waitlist" ? "Delivery needs" : "Delivery service",
    200,
    formType === "waitlist",
  );
  const serviceLocation = readText(
    "serviceLocation",
    formType === "waitlist" ? "Delivery location" : "Operating area",
    200,
    formType === "waitlist",
  );
  const message = readText(
    "message",
    "Message",
    2000,
    formType === "contact",
  );

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  let organizationType: OrganizationType | undefined;
  if (organizationTypeValue) {
    if (isOrganizationType(organizationTypeValue)) {
      organizationType = organizationTypeValue;
    } else if (formType === "waitlist") {
      fieldErrors.organizationType = "Choose an organization type.";
    }
  }

  const source = formType === "waitlist" ? data.referralSource : undefined;
  const referralSource = referralSources.find(({ value }) => value === source)?.value;
  if (source !== undefined && source !== "" && !referralSource) {
    fieldErrors.referralSource = "Choose a listed source or leave it blank.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted information.", fieldErrors },
      { status: 400 },
    );
  }

  const submission: LeadSubmission = {
    formType,
    name,
    email,
    ...(organization ? { organization } : {}),
    ...(organizationType ? { organizationType } : {}),
    ...(service ? { service } : {}),
    ...(serviceLocation ? { serviceLocation } : {}),
    ...(referralSource ? { referralSource } : {}),
    ...(message ? { message } : {}),
  };

  let lead;
  try {
    await connectToDatabase();
    const quota = await consumeSubmissionQuota(request, "lead");
    if (!quota.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait before trying again." },
        {
          status: 429,
          headers: { "Retry-After": String(quota.retryAfterSeconds) },
        },
      );
    }
    lead = await Lead.create(submission);
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError";
    console.error(`Lead submission could not be processed (${errorName}).`);
    return NextResponse.json(
      {
        error:
          "We couldn't save your request right now. Please try again shortly.",
      },
      { status: 503 },
    );
  }

  const organizationTypeLabel =
    organizationTypes.find((option) => option.value === organizationType)?.label ??
    "Not provided";
  const formTypeLabel =
    formType === "waitlist" ? "early-access request" : "contact message";
  const submittedAt = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date());
  const replacements = {
    formType: formTypeLabel,
    submittedAt: `${submittedAt} UTC`,
    name,
    email,
    organization: organization || "Not provided",
    organizationType: organizationTypeLabel,
    service: service || "Not provided",
    serviceLocation: serviceLocation || "Not provided",
    message: message || "Not provided",
  };
  const emailNotifications: EmailNotification[] = [
    {
      recipient: "admin",
      to: process.env.LEAD_NOTIFICATION_TO ?? "",
      subject:
        formType === "waitlist"
          ? "New drone delivery early-access request"
          : "New Diboruwa Drone contact message",
      template: "lead-admin",
      replacements,
      replyTo: email,
    },
    {
      recipient: "submitter",
      to: email,
      subject:
        formType === "waitlist"
          ? "We received your Diboruwa early-access request"
          : "We received your message to Diboruwa",
      template: "lead-confirmation",
      replacements: { formType: formTypeLabel, name },
    },
  ];

  const sendNotification = async (
    notification: EmailNotification,
  ): Promise<NotificationStatus> => {
    try {
      await sendEmail(notification);
      return "sent";
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";
      console.error(
        `Lead ${notification.recipient} email failed for ${lead._id} (${errorName}).`,
      );
      return "failed";
    }
  };
  const [adminEmailStatus, submitterEmailStatus] = await Promise.all([
    sendNotification(emailNotifications[0]),
    sendNotification(emailNotifications[1]),
  ]);

  try {
    const updateResult = await Lead.updateOne(
      { _id: lead._id },
      {
        $set: {
          "emailNotifications.admin": adminEmailStatus,
          "emailNotifications.submitter": submitterEmailStatus,
        },
      },
    );
    if (updateResult.matchedCount !== 1) {
      throw new Error("Saved lead was not found when updating email status.");
    }
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError";
    console.error(`Lead email status could not be saved (${errorName}).`);
  }

  const hasEmailFailure =
    adminEmailStatus === "failed" || submitterEmailStatus === "failed";
  return NextResponse.json(
    {
      message:
        formType === "waitlist"
          ? "Thanks for your interest. Your early-access request has been received."
          : "Thanks for getting in touch. Your message has been received.",
      ...(hasEmailFailure
        ? {
            warning:
              "Your submission was saved, but one or more email notifications could not be sent.",
          }
        : {}),
    },
    { status: 201 },
  );
}
