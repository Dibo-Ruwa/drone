"use client";

import { createPortal } from "react-dom";
import { useEffect, useState, type FormEvent } from "react";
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
    <aside aria-label="Advertising cookies" style={{
      ...(!inline && { position: "fixed" as const, bottom: 12, left: 12,
        width: "min(410px, calc(100vw - 24px))", zIndex: 10000,
        boxShadow: "0 6px 32px #002c2330", maxHeight: "55vh", overflow: "auto" }),
      background: "#fff", color: "#123d34", border: "1px solid #ccdcd5",
      borderRadius: 16, padding: 18, fontSize: 15, lineHeight: 1.5
    }}>
      <strong>Advertising cookies</strong>
      {inline ? (
        <div role="status">Current choice: {choice === "accept" ? "Accepted" :
          choice === "reject" ? "Rejected" : "Off by default"}</div>
      ) : (
        <div>Diboruwa uses optional Meta Pixel cookies to see which ads lead to
          waitlist signups. You can join either way.{" "}
          <a style={{ textDecoration: "underline" }} href="/privacy#cookies">Privacy and settings</a>
        </div>
      )}
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        {(["reject", "accept"] as const).map(value => (
          <button type="button" key={value} onClick={() => choose(value)}
            style={{ flex: 1, background: "#095747", color: "white", cursor: "pointer",
              padding: "11px 6px", borderRadius: 8, border: 0, fontWeight: 600 }}>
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
