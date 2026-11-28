"use client";

import { useMemo, useState } from "react";
import {
  formatCareerLocation,
  nigeriaLocations,
  type CareerRole,
} from "@/lib/career-roles";

type CareerOpeningsProps = {
  roles: readonly CareerRole[];
};

export default function CareerOpenings({ roles }: CareerOpeningsProps) {
  const [titleQuery, setTitleQuery] = useState("");
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [state, setState] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [level, setLevel] = useState("");

  const unique = (values: string[]) =>
    Array.from(new Set(values)).sort((first, second) =>
      first.localeCompare(second),
    );

  const countries = unique(nigeriaLocations.map((location) => location.country));
  const regions = unique(
    nigeriaLocations
      .filter((location) => !country || location.country === country)
      .map((location) => location.region),
  );
  const states = unique(
    nigeriaLocations
      .filter(
        (location) =>
          (!country || location.country === country) &&
          (!region || location.region === region),
      )
      .flatMap((location) => [...location.states]),
  );
  const jobFamilies = unique(roles.map((role) => role.category));
  const levels = unique(roles.map((role) => role.level));

  const filteredRoles = useMemo(() => {
    const title = titleQuery.trim().toLocaleLowerCase();

    return roles.filter(
      (role) =>
        role.title.toLocaleLowerCase().includes(title) &&
        role.locations.some(
          (location) =>
            (!country || location.country === country) &&
            (!region || location.region === region) &&
            (!state || location.states.some((value) => value === state)),
        ) &&
        (!jobFamily || role.category === jobFamily) &&
        (!level || role.level === level),
    );
  }, [country, jobFamily, level, region, roles, state, titleQuery]);

  function clearFilters() {
    setTitleQuery("");
    setCountry("");
    setRegion("");
    setState("");
    setJobFamily("");
    setLevel("");
  }

  return (
    <div className="career-browser">
      <aside className="career-filters" aria-label="Filter job openings">
        <div className="career-filter-field">
          <label htmlFor="career-title-search">Search job title</label>
          <input
            autoComplete="off"
            id="career-title-search"
            onChange={(event) => setTitleQuery(event.target.value)}
            placeholder="e.g. Drone Pilot"
            type="search"
            value={titleQuery}
          />
        </div>
        <div className="career-filter-field">
          <label htmlFor="career-country-filter">Country</label>
          <select
            id="career-country-filter"
            onChange={(event) => {
              setCountry(event.target.value);
              setRegion("");
              setState("");
            }}
            value={country}
          >
            <option value="">All countries</option>
            {countries.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="career-filter-field">
          <label htmlFor="career-region-filter">Region</label>
          <select
            disabled={!country}
            id="career-region-filter"
            onChange={(event) => {
              setRegion(event.target.value);
              setState("");
            }}
            value={region}
          >
            <option value="">All regions</option>
            {regions.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="career-filter-field">
          <label htmlFor="career-state-filter">State / territory</label>
          <select
            disabled={!region}
            id="career-state-filter"
            onChange={(event) => setState(event.target.value)}
            value={state}
          >
            <option value="">All states</option>
            {states.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="career-filter-field">
          <label htmlFor="career-family-filter">Job family</label>
          <select
            id="career-family-filter"
            onChange={(event) => setJobFamily(event.target.value)}
            value={jobFamily}
          >
            <option value="">All job families</option>
            {jobFamilies.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="career-filter-field">
          <label htmlFor="career-level-filter">Level</label>
          <select
            id="career-level-filter"
            onChange={(event) => setLevel(event.target.value)}
            value={level}
          >
            <option value="">All levels</option>
            {levels.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        {(titleQuery || country || region || state || jobFamily || level) && (
          <button
            className="career-clear-filters"
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        )}
      </aside>

      <div className="career-results">
        <p className="career-result-count" role="status">
          {filteredRoles.length}{" "}
          {filteredRoles.length === 1 ? "role" : "roles"} available
        </p>
        {filteredRoles.length > 0 ? (
          <div className="career-list">
            {filteredRoles.map((role) => (
              <article className="career-listing" key={role.slug}>
                <div className="career-listing-main">
                  <div className="career-listing-heading">
                    <span className="career-status">Open</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p className="career-description">{role.summary}</p>
                  <div className="career-listing-meta">
                    <span>{role.category}</span>
                    <span>{formatCareerLocation(role)}</span>
                    <span>{role.level}</span>
                  </div>
                </div>
                <a className="career-listing-link" href={`/careers/${role.slug}`}>
                  View job description <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="career-no-results">
            <h3>No matching roles</h3>
            <p>Try a different title or location.</p>
            <button
              className="career-clear-filters"
              onClick={clearFilters}
              type="button"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
