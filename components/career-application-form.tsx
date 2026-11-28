"use client";

import { useState, type FormEvent } from "react";
import { allCountries } from "country-region-data";
import FormField from "@/components/form-field";
import SearchableSelect from "@/components/searchable-select";

type CareerApplicationFormProps = {
  roleSlug: string;
  roleTitle: string;
};

type FormFeedback = {
  kind: "success" | "error" | "warning";
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const countries = [...allCountries].sort(([nameA], [nameB]) =>
  nameA.localeCompare(nameB),
);
const countryOptions = countries.map(([label, value]) => ({ label, value }));

export default function CareerApplicationForm({
  roleSlug,
  roleTitle,
}: CareerApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [countryResetKey, setCountryResetKey] = useState(0);
  const selectedCountry = countries.find(
    ([, countryCode]) => countryCode === selectedCountryCode,
  );
  const regions = selectedCountry?.[2] ?? [];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const submission = {
      roleSlug,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      countryCode: String(formData.get("countryCode") ?? ""),
      state: String(formData.get("state") ?? "").trim(),
      yearsExperience: String(formData.get("yearsExperience") ?? ""),
      previousExperience: String(formData.get("previousExperience") ?? ""),
      motivation: String(formData.get("motivation") ?? ""),
      salaryExpectation: String(formData.get("salaryExpectation") ?? ""),
      resumeLink: String(formData.get("resumeLink") ?? "").trim(),
      linkedinUrl: String(formData.get("linkedinUrl") ?? "").trim(),
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    };

    try {
      const requiredFields = [
        ["name", submission.name],
        ["email", submission.email],
        ["country", submission.countryCode],
        ["state or province", submission.state],
        ["years of experience", submission.yearsExperience],
        ["previous experience", submission.previousExperience],
        ["motivation", submission.motivation],
        ["salary expectation", submission.salaryExpectation],
      ] as const;
      const missingField = requiredFields.find(([, value]) => !value.trim());
      if (missingField) {
        throw new Error(`Please enter your ${missingField[0]}.`);
      }

      const country = countries.find(
        ([, countryCode]) => countryCode === submission.countryCode,
      );
      if (!country) {
        throw new Error("Please choose a valid country.");
      }
      if (
        country[2].length > 0 &&
        !country[2].some(([regionName]) => regionName === submission.state)
      ) {
        throw new Error("Please choose a state or province for that country.");
      }

      const yearsExperience = Number(submission.yearsExperience);
      if (
        !Number.isInteger(yearsExperience) ||
        yearsExperience < 0 ||
        yearsExperience > 60
      ) {
        throw new Error(
          "Years of relevant experience must be a whole number between 0 and 60.",
        );
      }

      if (submission.linkedinUrl) {
        const linkedinUrl = new URL(submission.linkedinUrl);
        if (
          linkedinUrl.protocol !== "https:" ||
          !["linkedin.com", "www.linkedin.com"].includes(linkedinUrl.hostname)
        ) {
          throw new Error("Please enter a valid LinkedIn profile link.");
        }
      }

      if (!submission.resumeLink) {
        throw new Error("Please provide a link to your resume.");
      }

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        let errorMessage =
          isRecord(result) && typeof result.error === "string"
            ? result.error
            : "We couldn't submit your application. Please try again.";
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

      const message =
        isRecord(result) && typeof result.message === "string"
          ? result.message
          : "Your application has been received.";
      const warning =
        isRecord(result) && typeof result.warning === "string"
          ? result.warning
          : null;
      setFeedback({
        kind: warning ? "warning" : "success",
        message: warning ? `${message} ${warning}` : message,
      });
      form.reset();
      setSelectedCountryCode("");
      setSelectedState("");
      setCountryResetKey((current) => current + 1);
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't submit your application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="lead-form career-application-form" onSubmit={handleSubmit}>
      <div aria-hidden="true" className="form-trap">
        <label htmlFor="career-company-website">Website</label>
        <input
          autoComplete="off"
          id="career-company-website"
          name="companyWebsite"
          tabIndex={-1}
          type="text"
        />
      </div>
      <div className="career-form-role">{roleTitle}</div>
      <div className="form-grid">
        <FormField id="career-applicant-name" label="Full name" required>
          <input
            autoComplete="name"
            id="career-applicant-name"
            maxLength={120}
            name="name"
            required
          />
        </FormField>
        <FormField id="career-applicant-email" label="Email address" required>
          <input
            autoComplete="email"
            id="career-applicant-email"
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </FormField>
        <FormField id="career-applicant-phone" label="Phone (optional)">
          <input
            autoComplete="tel"
            id="career-applicant-phone"
            maxLength={40}
            name="phone"
            type="tel"
          />
        </FormField>
        <FormField
          className="form-field-searchable"
          id="career-applicant-country"
          label="Country"
          required
        >
          <SearchableSelect
            id="career-applicant-country"
            name="countryCode"
            noResultsMessage="No countries found."
            onChange={(countryCode) => {
              setSelectedCountryCode(countryCode);
              setSelectedState("");
            }}
            options={countryOptions}
            placeholder="Search countries"
            resetKey={countryResetKey}
            value={selectedCountryCode}
          />
        </FormField>
        <FormField
          className="form-field-searchable"
          id="career-applicant-state"
          label="State / province"
          required
        >
          {regions.length > 0 ? (
            <SearchableSelect
              id="career-applicant-state"
              name="state"
              noResultsMessage="No states or provinces found."
              onChange={setSelectedState}
              options={regions.map(([regionName]) => ({
                label: regionName,
                value: regionName,
              }))}
              placeholder="Search states or provinces"
              resetKey={countryResetKey}
              value={selectedState}
              key={selectedCountryCode}
            />
          ) : (
            <input
              autoComplete="address-level1"
              disabled={!selectedCountry}
              id="career-applicant-state"
              key={selectedCountryCode}
              maxLength={100}
              name="state"
              placeholder={
                selectedCountry ? "Enter your state or province" : "Select a country first"
              }
              required
            />
          )}
        </FormField>
        <FormField
          id="career-years-experience"
          label="Years of relevant experience"
          required
        >
          <input
            id="career-years-experience"
            max={60}
            min={0}
            name="yearsExperience"
            required
            step={1}
            type="number"
          />
        </FormField>
        <FormField
          id="career-previous-experience"
          label="What have you worked on before?"
          required
          wide
        >
          <textarea
            id="career-previous-experience"
            maxLength={4000}
            name="previousExperience"
            required
            rows={5}
          />
        </FormField>
        <FormField
          id="career-motivation"
          label="Why are you interested in this role?"
          required
          wide
        >
          <textarea
            id="career-motivation"
            maxLength={2000}
            name="motivation"
            required
            rows={5}
          />
        </FormField>
        <FormField
          id="career-salary-expectation"
          label="Salary expectation (include currency and pay period)"
          required
          wide
        >
          <input
            id="career-salary-expectation"
            maxLength={160}
            name="salaryExpectation"
            placeholder="e.g. amount, currency, and monthly or annual"
            required
          />
        </FormField>
        <FormField
          id="career-resume-link"
          label="Resume link"
          required
          wide
          hint={
            <>
              Share a Google Drive or other HTTPS link. For Google Drive, set
              access to &quot;Anyone with the link — Viewer&quot; so the hiring
              team can open it. Anyone with the link can view it, so only share
              a resume you&apos;re comfortable making accessible that way.
            </>
          }
        >
          <input
            aria-describedby="career-resume-link-hint"
            autoComplete="url"
            id="career-resume-link"
            maxLength={2048}
            name="resumeLink"
            placeholder="https://drive.google.com/..."
            required
            type="url"
          />
        </FormField>
        <FormField
          id="career-linkedin-url"
          label="LinkedIn profile (optional)"
          wide
        >
          <input
            autoComplete="url"
            id="career-linkedin-url"
            maxLength={2048}
            name="linkedinUrl"
            placeholder="https://www.linkedin.com/in/your-profile"
            type="url"
          />
        </FormField>
      </div>
      <p className="form-privacy-note">
        Your application will be shared with the Diboruwa hiring team so they
        can review it and contact you about this role. We store the resume link
        you provide, not the resume file. Read our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
      <button
        className="button button-primary form-submit"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Submitting..." : "Submit application"}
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
