"use client";

import { useState, type FormEvent } from "react";
import {
  organizationTypes,
  type LeadFormType,
} from "@/lib/lead-types";
import FormField from "@/components/form-field";

type LeadFormProps = {
  formType: LeadFormType;
};

type FormFeedback = {
  kind: "success" | "error" | "warning";
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Only load Meta after a consenting visitor's waitlist entry is saved.
function measureSignup(waitlist: boolean, status: number, consent: boolean) {
  if (!waitlist || status !== 201 || !consent ||
      window.location.hostname !== "www.diboruwa.com") return;
  const id = "1978120556505083";
  type Pixel = ((...args: unknown[]) => void) & {
    queue: unknown[][];
    callMethod?: (...args: unknown[]) => void;
    loaded: boolean;
    version: string;
    push?: Pixel;
  };
  const host = window as Window & { fbq?: Pixel; _fbq?: Pixel };
  try {
    if (!host.fbq) {
      const pixel: Pixel = Object.assign(function (...args: unknown[]) {
        if (pixel.callMethod) pixel.callMethod(...args);
        else pixel.queue.push(args);
      }, { queue: [] as unknown[][], loaded: true, version: "2.0" });
      pixel.push = pixel;
      host.fbq = host._fbq = pixel;
      pixel("set", "autoConfig", false, id);
      pixel("init", id);
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    host.fbq("trackSingle", id, "CompleteRegistration");
  } catch {
    // Tracking failures must never turn a saved signup into an error.
  }
}

export default function LeadForm({ formType }: LeadFormProps) {
  const isWaitlist = formType === "waitlist";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const submission = {
      formType,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      organizationType: String(formData.get("organizationType") ?? ""),
      service: String(formData.get("service") ?? ""),
      serviceLocation: String(formData.get("serviceLocation") ?? ""),
      message: String(formData.get("message") ?? ""),
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        let errorMessage =
          isRecord(result) && typeof result.error === "string"
            ? result.error
            : "We couldn't submit your request. Please try again.";
        if (isRecord(result) && isRecord(result.fieldErrors)) {
          const fieldMessages = Object.values(result.fieldErrors).filter(
            (value): value is string => typeof value === "string",
          );
          if (fieldMessages.length > 0) {
            errorMessage = fieldMessages.join(" ");
          }
        }
        throw new Error(errorMessage);
      }

      measureSignup(isWaitlist, response.status, formData.has("metaConsent"));
      const message =
        isRecord(result) && typeof result.message === "string"
          ? result.message
          : "Your request has been received.";
      const warning =
        isRecord(result) && typeof result.warning === "string"
          ? result.warning
          : null;
      setFeedback({
        kind: warning ? "warning" : "success",
        message: warning ? `${message} ${warning}` : message,
      });
      form.reset();
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't submit your request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div aria-hidden="true" className="form-trap">
        <label htmlFor={`${formType}-company-website`}>Website</label>
        <input
          autoComplete="off"
          id={`${formType}-company-website`}
          name="companyWebsite"
          tabIndex={-1}
          type="text"
        />
      </div>
      <div className="form-grid">
        <FormField id={`${formType}-name`} label="Full name" required>
          <input
            autoComplete="name"
            id={`${formType}-name`}
            maxLength={120}
            name="name"
            required
          />
        </FormField>
        <FormField id={`${formType}-email`} label="Work email" required>
          <input
            autoComplete="email"
            id={`${formType}-email`}
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </FormField>
        <FormField
          id={`${formType}-organization`}
          label={`Organization${isWaitlist ? "" : " (optional)"}`}
          required={isWaitlist}
        >
          <input
            autoComplete="organization"
            id={`${formType}-organization`}
            maxLength={160}
            name="organization"
            required={isWaitlist}
          />
        </FormField>

        {isWaitlist ? (
          <>
            <FormField
              id="waitlist-organization-type"
              label="Organization type"
              required
            >
              <select
                defaultValue=""
                id="waitlist-organization-type"
                name="organizationType"
                required
              >
                <option disabled value="">
                  Select an organization type
                </option>
                {organizationTypes.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField
              id="waitlist-service"
              label="What delivery service do you provide or operate?"
              required
              wide
            >
              <input
                id="waitlist-service"
                maxLength={200}
                name="service"
                placeholder="e.g. local parcel delivery or medical logistics"
                required
              />
            </FormField>
            <FormField
              id="waitlist-service-location"
              label="Where does your service operate?"
              required
              wide
            >
              <input
                autoComplete="address-level2"
                id="waitlist-service-location"
                maxLength={200}
                name="serviceLocation"
                placeholder="Town, district, or region"
                required
              />
            </FormField>
            <FormField
              id="waitlist-message"
              label="Anything else you'd like us to know? (optional)"
              wide
            >
              <textarea
                id="waitlist-message"
                maxLength={2000}
                name="message"
                rows={6}
              />
            </FormField>
          </>
        ) : (
          <FormField id="contact-message" label="How can we help?" required wide>
            <textarea
              id="contact-message"
              maxLength={2000}
              name="message"
              required
              rows={6}
            />
          </FormField>
        )}
      </div>

      {isWaitlist && (
        <label className="form-privacy-note">
          <input type="checkbox" name="metaConsent" disabled={isSubmitting}
            style={{ width: "auto", height: "auto" }} />{" "}
          Optional: Allow Meta Pixel to use cookies and share my signup event
          and browser information with Meta to measure ad performance.
          I can join without agreeing.
        </label>
      )}
      <p className="form-privacy-note">
        We&apos;ll use your details to respond to your{" "}
        {isWaitlist ? "early-access request" : "message"}. Read our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
      <button
        className="button button-primary form-submit"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting
          ? "Submitting..."
          : isWaitlist
            ? "Join the waitlist"
            : "Send message"}
        <span aria-hidden="true">↗</span>
      </button>
      {feedback && (
        <p
          className={`form-feedback form-feedback-${feedback.kind}`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}
