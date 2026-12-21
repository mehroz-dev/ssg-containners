"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { getProduct, products } from "@/data/products";
import { formSizeOptions, site } from "@/lib/site";

const OTHER = "Other";
const CUSTOM_SIZE = "Custom size";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  containerType: "",
  size: "",
  customSize: "",
  quantity: "1",
  deliveryCity: "",
  features: "",
  timeline: "",
  message: "",
};

type Field = keyof typeof emptyForm;

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition placeholder:text-ink/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

function Label({
  children,
  optional = false,
  required = false,
}: {
  children: React.ReactNode;
  optional?: boolean;
  required?: boolean;
}) {
  return (
    <span className="mb-1.5 block font-medium text-ink">
      {children}
      {required ? <span className="text-accent"> *</span> : null}
      {optional ? (
        <span className="font-normal text-muted"> (optional)</span>
      ) : null}
    </span>
  );
}

/**
 * Quote request form. It keeps the site's existing handler: on submit it
 * opens the visitor's email client with every field pre-filled, addressed
 * to the company email.
 */
export function ContactForm({ defaultType }: { defaultType?: string }) {
  const preselected = defaultType ? getProduct(defaultType)?.name : undefined;
  const [values, setValues] = useState({
    ...emptyForm,
    containerType: preselected ?? "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.name.trim() || !values.phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      setError("Please enter a valid email address, or leave it empty.");
      return;
    }
    if (values.size === CUSTOM_SIZE && !values.customSize.trim()) {
      setError("Please enter the custom size you need.");
      return;
    }

    const or = (value: string) => value.trim() || "Not specified";
    const size =
      values.size === CUSTOM_SIZE
        ? `Custom size: ${values.customSize.trim()}`
        : or(values.size);
    const body = [
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${or(values.email)}`,
      `Container type: ${or(values.containerType)}`,
      `Required size: ${size}`,
      `Quantity: ${or(values.quantity)}`,
      `Delivery city: ${or(values.deliveryCity)}`,
      `Required features: ${or(values.features)}`,
      `Expected delivery timeline: ${or(values.timeline)}`,
      "",
      `Message: ${or(values.message)}`,
    ].join("\n");
    const subject = `Quote request: ${values.containerType || "Container"}`;

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        id="quote-form"
        className="flex min-h-[420px] scroll-mt-28 flex-col justify-center rounded-[2rem] border border-line bg-card p-8 shadow-[0_30px_80px_-40px_rgb(15_23_42/0.35)] sm:p-10"
      >
        <h2 className="font-serif text-3xl text-ink">Request ready</h2>
        <p className="mt-4 text-sm leading-6 text-muted">
          Your email app should open with the request addressed to{" "}
          {site.email}. Please press send there. If it does not open, email us
          directly or call / WhatsApp {site.phone.display}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setValues({ ...emptyForm, containerType: preselected ?? "" });
          }}
          className="mt-8 inline-flex w-fit rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={onSubmit}
      className="scroll-mt-28 rounded-[2rem] border border-line bg-card p-6 shadow-[0_30px_80px_-40px_rgb(15_23_42/0.35)] sm:p-10"
      noValidate
    >
      <h2 className="font-serif text-3xl text-ink">Request a Quote</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Fields marked <span className="text-accent">*</span> are required.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <Label required>Name</Label>
          <input
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label required>Phone</Label>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+92 ..."
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label optional>Email</Label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label>Container type</Label>
          <select
            name="containerType"
            value={values.containerType}
            onChange={(event) => update("containerType", event.target.value)}
            className={fieldClass}
          >
            <option value="">Select one</option>
            {products.map((product) => (
              <option key={product.slug}>{product.name}</option>
            ))}
            <option>{OTHER}</option>
          </select>
        </label>
        <label className="block text-sm">
          <Label>Required size</Label>
          <select
            name="size"
            value={values.size}
            onChange={(event) => update("size", event.target.value)}
            className={fieldClass}
          >
            <option value="">Select one</option>
            {formSizeOptions.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        {values.size === CUSTOM_SIZE ? (
          <label className="block text-sm sm:col-span-2">
            <Label required>Custom size</Label>
            <input
              name="customSize"
              value={values.customSize}
              onChange={(event) => update("customSize", event.target.value)}
              placeholder="e.g. 9 ft × 16 ft"
              className={fieldClass}
            />
          </label>
        ) : null}
        <label className="block text-sm">
          <Label>Quantity</Label>
          <input
            type="number"
            name="quantity"
            min={1}
            inputMode="numeric"
            value={values.quantity}
            onChange={(event) => update("quantity", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm">
          <Label>Delivery city</Label>
          <input
            name="deliveryCity"
            autoComplete="address-level2"
            value={values.deliveryCity}
            onChange={(event) => update("deliveryCity", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label>Required features</Label>
          <textarea
            name="features"
            value={values.features}
            onChange={(event) => update("features", event.target.value)}
            placeholder="e.g. insulation, AC provision, washroom, serving window"
            rows={3}
            className={`${fieldClass} resize-y`}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label>Expected delivery timeline</Label>
          <input
            name="timeline"
            value={values.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            placeholder="e.g. within 2 months"
            className={fieldClass}
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <Label optional>Message</Label>
          <textarea
            name="message"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            rows={4}
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgb(35_123_233/0.6)] transition hover:bg-primary-hover"
      >
        Request a Quote
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
