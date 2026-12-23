"use client";

import { createPortal } from "react-dom";
import { useEffect, useState, type FormEvent } from "react";
import {
  organizationTypes,
  referralSources,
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

const preferenceKey = "diboruwa:meta:v1";

function readPreference() {
  try {
    const value = localStorage.getItem(preferenceKey);
    return value === "accept" || value === "reject" ? value : null;
  } catch {
    return null;
  }
}

export function CookiePreferences({ inline = false }: { inline?: boolean }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const sync = () => setChoice(readPreference());
    sync();
    setReady(true);
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  function choose(value: "accept" | "reject") {
    try {
      localStorage.setItem(preferenceKey, value);
      setChoice(value);
      setFailed(false);
    } catch {
      setFailed(true);
    }
    if (value === "reject") {
      const host = window as Window & { fbq?: (...args: string[]) => void };
      host.fbq?.("consent", "revoke");
      for (const key of ["_fbp", "_fbc"]) {
        for (const domain of ["", "; Domain=diboruwa.com"]) {
          document.cookie = key + "=; Max-Age=0; Path=/" + domain;
        }
      }
    }
  }

  if (!ready || (!inline && choice)) return null;
  const panel = (
    <aside aria-label="Cookie preferences" style={{
      ...(!inline && {
        position: "fixed" as const, bottom: "max(12px, env(safe-area-inset-bottom))",
        left: 0, right: 0, margin: "0 auto", width: "min(1120px, calc(100% - 24px))",
        zIndex: 10000, boxShadow: "0 6px 32px #002c2330",
        maxHeight: "55vh", overflow: "auto"
      }),
      boxSizing: "border-box", display: "flex", flexWrap: "wrap",
      alignItems: "center", gap: "14px 28px", background: "#fff",
      color: "#123d34", border: "1px solid #ccdcd5", borderRadius: 16,
      padding: "16px clamp(16px, 2vw, 26px)", fontSize: 15, lineHeight: 1.5
    }}>
      <div style={{ flex: "1 1 440px", minWidth: 0 }}>
        <strong style={{ fontSize: 17 }}>{inline ? "Advertising cookies" : "Allow advertising cookies?"}</strong>
        {inline ? (
          <div role="status">Current choice: {choice === "accept" ? "Accepted" :
            choice === "reject" ? "Rejected" : "Off by default"}</div>
        ) : (
          <div style={{ marginTop: 4 }}>
            Diboruwa uses optional Meta Pixel cookies to see which ads lead to
            signups. You can join the waitlist either way and change your choice at any time.{" "}
            <a style={{ color: "inherit", textDecoration: "underline" }} href="/privacy#cookies">
              Manage preferences
            </a>{" · "}
            <a style={{ color: "inherit", textDecoration: "underline" }} href="/privacy">
              Privacy Policy
            </a>
          </div>
        )}
      </div>
      <div style={{ display: "flex", flex: "1 1 275px", flexWrap: "wrap", gap: 10 }}>
        {(["reject", "accept"] as const).map(value => (
          <button type="button" key={value} onClick={() => choose(value)}
            style={{ flex: "1 1 126px", background: "#095747", color: "white", cursor: "pointer",
              minHeight: 44, padding: "10px 6px", borderRadius: 9, border: 0,
              fontSize: 14, fontWeight: 600 }}>
            {value === "accept" ? "Accept" : "Reject"}
          </button>
        ))}
      </div>
      {failed && <div role="alert">Your browser could not save this choice. Check site storage settings.</div>}
    </aside>
  );
  return inline ? panel : createPortal(panel, document.body);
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
      ...(isWaitlist && { referralSource: String(formData.get("referralSource") ?? "") }),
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

      measureSignup(isWaitlist, response.status, readPreference() === "accept");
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
    <>
    {isWaitlist && <CookiePreferences />}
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
        <FormField id={`${formType}-email`} label={isWaitlist ? "Email address" : "Work email"} required>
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
              label="What do you need delivered?"
              required
              wide
            >
              <input
                id="waitlist-service"
                maxLength={200}
                name="service"
                placeholder="e.g. medicines, vaccines, lab samples or food"
                required
              />
            </FormField>
            <FormField
              id="waitlist-service-location"
              label="Where do you need deliveries?"
              required
              wide
            >
              <input
                autoComplete="address-level2"
                id="waitlist-service-location"
                maxLength={200}
                name="serviceLocation"
                placeholder="e.g. Kano, nearby towns or rural communities"
                required
              />
            </FormField>
            <FormField
              id="waitlist-source"
              label="How did you hear about us? (optional)"
              wide
            >
              <select id="waitlist-source" name="referralSource" defaultValue="">
                <option value="">Select a source</option>
                {referralSources.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </FormField>
            <FormField
              id="waitlist-message"
              label="Additional details (optional)"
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
    </>
  );
}
