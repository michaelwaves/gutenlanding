"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/header";
import Footer from "../components/footer";
import { submitWaitlist } from "../actions/waitlist";

const USE_CASES = [
  "Product Analytics",
  "Model Training",
  "Content Moderation",
  "Fraud Detection",
];

const HEADCOUNT_OPTIONS = [
  "1-10",
  "11-50",
  "51-200",
  "201-1000",
  "1000+",
];

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main className="mx-auto max-w-lg px-6 pt-36 pb-24">
        <h1 className="mb-2 text-center font-serif text-3xl font-medium text-foreground">
          Request a demo to{" "}
          <span className="text-brown italic">get started</span>
        </h1>
        <p className="mb-10 text-center text-sm text-stone-400">
          By submitting, I agree to{" "}
          <Link href="/privacy" className="text-brown underline">
            Gutenberg&apos;s Privacy Policy
          </Link>
        </p>
        <SignupForm />
      </main>
      <Footer />
    </div>
  );
}

function SignupForm() {
  const [submitted, setSubmitted] = useState(false);
  const [otherChecked, setOtherChecked] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const useCases = USE_CASES.filter(
      (uc) => formData.get(`usecase-${uc}`) === "on"
    );
    if (otherChecked) useCases.push("Other");

    await submitWaitlist({
      email: formData.get("email") as string,
      companyHeadcount: formData.get("headcount") as string,
      useCases,
      otherDetails: (formData.get("other-details") as string) || "",
    });

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
        <h2 className="font-serif text-2xl font-medium text-foreground">
          Thank you!
        </h2>
        <p className="mt-3 text-stone-500">We&apos;ll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormField label="Work email" required>
        <input
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm text-foreground placeholder-stone-400 outline-none focus:border-brown"
        />
      </FormField>

      <FormField label="Company headcount" required>
        <select
          name="headcount"
          required
          className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm text-foreground outline-none focus:border-brown"
        >
          <option value="">Please select</option>
          {HEADCOUNT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </FormField>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-foreground">
          How can we help?*
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {USE_CASES.map((uc) => (
            <CheckboxField key={uc} name={`usecase-${uc}`} label={uc} />
          ))}
          <CheckboxField
            name="usecase-other"
            label="Other"
            onChange={(checked) => setOtherChecked(checked)}
          />
        </div>
        {otherChecked && (
          <input
            name="other-details"
            placeholder="Tell us more..."
            className="mt-3 w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm text-foreground placeholder-stone-400 outline-none focus:border-brown"
          />
        )}
      </fieldset>

      <button
        type="submit"
        className="w-full rounded-full bg-brown py-3 text-sm font-medium text-white transition-colors hover:bg-brown-light"
      >
        Request a demo
      </button>
    </form>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-foreground">
        {label}{required && "*"}
      </label>
      {children}
    </div>
  );
}

function CheckboxField({
  name,
  label,
  onChange,
}: {
  name: string;
  label: string;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-stone-600">
      <input
        name={name}
        type="checkbox"
        onChange={onChange ? (e) => onChange(e.target.checked) : undefined}
        className="h-4 w-4 rounded border-stone-300 accent-brown"
      />
      {label}
    </label>
  );
}
