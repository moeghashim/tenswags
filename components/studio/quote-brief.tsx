"use client";

import { type FormEvent, useRef, useState } from "react";

import { ideas } from "./quote-options";

import styles from "@/app/studio.module.css";

type Brief = { category: string; quantity: number; zip: string; date: string };

function todayLocal() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function QuoteBrief() {
  const [brief, setBrief] = useState<Brief | null>(null);
  const [error, setError] = useState("");
  const dateInput = useRef<HTMLInputElement>(null);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const elements = event.currentTarget.elements;
    const category = (elements.namedItem("category") as HTMLSelectElement).value;
    const quantity = (elements.namedItem("quantity") as HTMLInputElement).valueAsNumber;
    const zip = (elements.namedItem("zip") as HTMLInputElement).value.trim();
    const date = dateInput.current?.value ?? "";

    if (!date || date < todayLocal()) {
      setBrief(null);
      setError("Choose a needed-by date that hasn’t passed.");
      dateInput.current?.focus();
      return;
    }

    setError("");
    setBrief({ category, date, quantity, zip });
  }

  function clearResult() {
    if (brief) setBrief(null);
    if (error) setError("");
  }

  const selected = brief && ideas.find((idea) => idea.value === brief.category);

  return (
    <section aria-labelledby="quote-heading" className={styles.quote} id="quote">
      <div className={styles.quoteCopy}>
        <p className={styles.kicker}>Quote studio</p>
        <h2 id="quote-heading">Start with your date.</h2>
        <p>Put the details in one place. We won’t guess at price, inventory or arrival.</p>
      </div>
      <div className={styles.quoteBody}>
        <form onChange={clearResult} onSubmit={review}>
          <div className={styles.fields}>
            <label>
              Merch type
              <select defaultValue="event-tees" id="category">
                {ideas.map((idea) => (
                  <option key={idea.value} value={idea.value}>
                    {idea.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Quantity
              <input defaultValue={25} max={100000} min={1} id="quantity" required type="number" />
            </label>
            <label>
              Delivery ZIP
              <input
                autoComplete="off"
                inputMode="numeric"
                maxLength={5}
                id="zip"
                pattern="[0-9]{5}"
                placeholder="77002"
                required
              />
            </label>
            <label>
              Needed by
              <input
                aria-describedby={error ? "quote-error" : undefined}
                aria-invalid={!!error}
                id="date"
                ref={dateInput}
                required
                type="date"
              />
            </label>
          </div>
          <button className={styles.button} type="submit">
            Review my brief
          </button>
          {error && (
            <p className={styles.error} id="quote-error" role="alert">
              {error}
            </p>
          )}
        </form>
        <div aria-live="polite" className={styles.quoteResult}>
          {brief && selected ? (
            <>
              <h3>
                {selected.label}: {brief.quantity} to {brief.zip}
              </h3>
              <p>
                Needed by{" "}
                <time dateTime={brief.date}>
                  {new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
                    new Date(brief.date + "T00:00:00Z"),
                  )}
                </time>
                .
              </p>
              <dl>
                <div>
                  <dt>Delivered price</dt>
                  <dd>Not yet priced</dd>
                </div>
                <div>
                  <dt>Proof approval cutoff</dt>
                  <dd>Not yet confirmed</dd>
                </div>
                <div>
                  <dt>Arrival and exact quantities</dt>
                  <dd>Supplier confirmation needed</dd>
                </div>
              </dl>
              <p>Nothing was sent. This preview doesn’t place orders.</p>
            </>
          ) : (
            <p>US delivery planning preview. No data is submitted from this form.</p>
          )}
        </div>
      </div>
    </section>
  );
}
