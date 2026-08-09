import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { ArrowLeft, ArrowRight, Check, ImagePlus, Info, Loader2, X } from "lucide-react";
import { DAMAGE_TYPES, BUSINESS } from "@/data/site";
import { submitEstimate, type EstimatePayload } from "@/lib/estimate";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/estimate")({
  head: () => ({
    meta: [
      { title: "Free Estimate Request | Valley Painting & Collision, Bakersfield" },
      {
        name: "description",
        content:
          "Tell us about your vehicle and the damage. Send photos and get a written repair estimate from Valley Painting & Collision in Bakersfield — no obligation.",
      },
      { property: "og:title", content: "Free Estimate Request | Valley Painting & Collision" },
      {
        property: "og:description",
        content: "Three quick steps: vehicle, damage, contact. We reply within one business day.",
      },
    ],
  }),
  component: EstimatePage,
});

type Fields = {
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  damageType: string;
  description: string;
  name: string;
  phone: string;
  email: string;
  preferredContact: "Phone" | "Email";
};

const EMPTY: Fields = {
  vehicleYear: "",
  vehicleMake: "",
  vehicleModel: "",
  damageType: "",
  description: "",
  name: "",
  phone: "",
  email: "",
  preferredContact: "Phone",
};

const STEPS = ["Vehicle", "Damage", "Contact"];

function EstimatePage() {
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [photos, setPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (which: number) => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (which === 0) {
      if (!fields.vehicleYear.trim()) next.vehicleYear = "Add the model year.";
      else if (!/^(19|20)\d{2}$/.test(fields.vehicleYear.trim()))
        next.vehicleYear = "Enter a four-digit year, e.g. 2018.";
      if (!fields.vehicleMake.trim()) next.vehicleMake = "Which make is it?";
      if (!fields.vehicleModel.trim()) next.vehicleModel = "Which model is it?";
    }
    if (which === 1) {
      if (!fields.damageType) next.damageType = "Pick the closest damage type.";
      if (fields.description.trim().length < 15)
        next.description = "A sentence or two helps us quote accurately.";
    }
    if (which === 2) {
      if (!fields.name.trim()) next.name = "We need a name for the estimate.";
      if (!/^[\d\s()+-]{10,}$/.test(fields.phone.trim()))
        next.phone = "Enter a reachable phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
        next.email = "Enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const names = Array.from(e.target.files ?? []).map((f) => f.name);
    setPhotos((p) => [...p, ...names].slice(0, 6));
    e.target.value = "";
  };

  const submit = async () => {
    if (!validate(2)) return;
    setSubmitting(true);
    const payload: EstimatePayload = {
      ...fields,
      photoNames: photos,
      submittedAt: new Date().toISOString(),
    };
    const res = await submitEstimate(payload);
    setSubmitting(false);
    if (res.ok) setDone(true);
  };

  return (
    <>
      <section className="panel-dark hairline-b">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-16 lg:px-10 lg:pt-44 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-primary">Free estimate</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
              Three steps. One written estimate.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Tell us what you drive and what happened. We reply within one business day — or call{" "}
              <a href={BUSINESS.phoneHref} className="nav-link text-foreground">
                {BUSINESS.phone}
              </a>{" "}
              if it is urgent.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
          {done ? (
            <div className="hairline bg-card p-10 text-center lg:p-16">
              <span className="mx-auto flex size-12 items-center justify-center bg-primary text-primary-foreground">
                <Check className="size-6" />
              </span>
              <h2 className="mt-8 font-display text-3xl font-extrabold">Request received</h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
                Thanks, {fields.name.split(" ")[0]}. Your {fields.vehicleYear}{" "}
                {fields.vehicleMake} {fields.vehicleModel} is in our queue. An estimator will reach
                out by {fields.preferredContact.toLowerCase()} within one business day.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a
                  href={BUSINESS.phoneHref}
                  className="cta-glow eyebrow inline-flex items-center gap-2 bg-primary px-6 py-3 text-primary-foreground"
                >
                  Call the shop
                </a>
                <Link to="/gallery" className="eyebrow nav-link inline-flex items-center gap-2 py-3">
                  See past repairs <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="hairline bg-card">
              {/* Step indicator */}
              <ol className="hairline-b grid grid-cols-3">
                {STEPS.map((label, i) => (
                  <li
                    key={label}
                    className={cn(
                      "eyebrow flex items-center gap-2 px-4 py-4 sm:px-6",
                      i <= step ? "text-foreground" : "text-muted-foreground",
                      i > 0 && "border-l-[0.5px] border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center",
                        i < step
                          ? "bg-primary text-primary-foreground"
                          : i === step
                            ? "bg-foreground text-background"
                            : "hairline",
                      )}
                    >
                      {i < step ? <Check className="size-3" /> : i + 1}
                    </span>
                    <span className="truncate">{label}</span>
                  </li>
                ))}
              </ol>

              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-in-out"
                  style={{ transform: `translateX(-${step * 100}%)` }}
                >
                  {/* Step 1 */}
                  <div className="w-full shrink-0 p-8 lg:p-10" aria-hidden={step !== 0}>
                    <h2 className="font-display text-2xl font-semibold">Vehicle information</h2>
                    <div className="mt-8 grid gap-6 sm:grid-cols-3">
                      <Field
                        label="Year"
                        value={fields.vehicleYear}
                        onChange={(v) => set("vehicleYear", v)}
                        error={errors.vehicleYear}
                        placeholder="2018"
                        inputMode="numeric"
                      />
                      <Field
                        label="Make"
                        value={fields.vehicleMake}
                        onChange={(v) => set("vehicleMake", v)}
                        error={errors.vehicleMake}
                        placeholder="Freightliner"
                      />
                      <Field
                        label="Model"
                        value={fields.vehicleModel}
                        onChange={(v) => set("vehicleModel", v)}
                        error={errors.vehicleModel}
                        placeholder="Cascadia"
                      />
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="w-full shrink-0 p-8 lg:p-10" aria-hidden={step !== 1}>
                    <h2 className="font-display text-2xl font-semibold">Damage details</h2>

                    <fieldset className="mt-8">
                      <legend className="eyebrow text-muted-foreground">Damage type</legend>
                      <div className="mt-4 flex flex-wrap gap-px">
                        {DAMAGE_TYPES.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => set("damageType", d)}
                            className={cn(
                              "hairline px-4 py-2.5 text-sm transition-colors duration-150",
                              fields.damageType === d
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                      <FieldError message={errors.damageType} />
                    </fieldset>

                    <div className="mt-8">
                      <label className="eyebrow text-muted-foreground" htmlFor="description">
                        What happened?
                      </label>
                      <textarea
                        id="description"
                        rows={5}
                        value={fields.description}
                        onChange={(e) => set("description", e.target.value)}
                        placeholder="Rear-ended at low speed on Airport Drive. Bumper cover cracked and the tailgate no longer closes flush."
                        className={cn(
                          "mt-3 w-full hairline bg-background p-4 text-sm outline-none focus:border-primary",
                          errors.description && "border-primary",
                        )}
                      />
                      <FieldError message={errors.description} />
                    </div>

                    <div className="mt-8">
                      <p className="eyebrow text-muted-foreground">Photos (optional)</p>
                      <label className="lift mt-3 flex cursor-pointer items-center gap-4 hairline bg-background p-5 text-sm">
                        <ImagePlus className="size-5 shrink-0 text-primary" />
                        <span className="text-muted-foreground">
                          Attach up to six photos of the damage — wide shot plus close-ups helps
                          most.
                        </span>
                        <input type="file" accept="image/*" multiple onChange={onPhotos} className="sr-only" />
                      </label>
                      {photos.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {photos.map((p, i) => (
                            <li
                              key={`${p}-${i}`}
                              className="flex items-center gap-2 hairline px-3 py-1.5 text-xs"
                            >
                              <span className="max-w-40 truncate">{p}</span>
                              <button
                                type="button"
                                aria-label={`Remove ${p}`}
                                onClick={() => setPhotos((list) => list.filter((_, n) => n !== i))}
                              >
                                <X className="size-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="w-full shrink-0 p-8 lg:p-10" aria-hidden={step !== 2}>
                    <h2 className="font-display text-2xl font-semibold">Contact details</h2>
                    <div className="mt-8 grid gap-6 sm:grid-cols-2">
                      <Field
                        label="Full name"
                        value={fields.name}
                        onChange={(v) => set("name", v)}
                        error={errors.name}
                        placeholder="Marcus Delgado"
                      />
                      <Field
                        label="Phone"
                        value={fields.phone}
                        onChange={(v) => set("phone", v)}
                        error={errors.phone}
                        placeholder="(661) 555-0134"
                        inputMode="tel"
                      />
                      <div className="sm:col-span-2">
                        <Field
                          label="Email"
                          value={fields.email}
                          onChange={(v) => set("email", v)}
                          error={errors.email}
                          placeholder="you@example.com"
                          inputMode="email"
                        />
                      </div>
                    </div>

                    <fieldset className="mt-8">
                      <legend className="eyebrow text-muted-foreground">
                        Preferred contact method
                      </legend>
                      <div className="mt-4 flex gap-px">
                        {(["Phone", "Email"] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => set("preferredContact", m)}
                            className={cn(
                              "hairline px-5 py-2.5 text-sm transition-colors duration-150",
                              fields.preferredContact === m
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                </div>
              </div>

              <div className="hairline-t flex items-center justify-between gap-4 p-6 lg:px-10">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="eyebrow inline-flex items-center gap-2 py-2 text-muted-foreground disabled:opacity-40"
                >
                  <ArrowLeft className="size-4" /> Back
                </button>

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={() => validate(step) && setStep((s) => s + 1)}
                    className="cta-glow eyebrow inline-flex items-center gap-2 bg-primary px-6 py-3 text-primary-foreground"
                  >
                    Continue <ArrowRight className="size-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={submitting}
                    className="cta-glow eyebrow inline-flex items-center gap-2 bg-primary px-6 py-3 text-primary-foreground disabled:opacity-70"
                  >
                    {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
                    {submitting ? "Sending" : "Send request"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p className="mt-2 inline-flex items-center gap-2 text-xs text-primary">
      <Info className="size-3.5" /> {message}
    </p>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  placeholder?: string | undefined;
  inputMode?: "numeric" | "tel" | "email" | undefined;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        value={value}
        inputMode={inputMode ?? "text"}
        placeholder={placeholder ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "mt-3 w-full hairline bg-background px-4 py-3 text-sm outline-none focus:border-primary",
          error && "border-primary",
        )}
      />
      <FieldError message={error} />
    </div>
  );
}
