"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Heart, ImagePlus, Loader2, X } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { useFavourites } from "@/lib/useFavourites";
import { submitInquiry } from "@/lib/inquiry";

const DRAFT_KEY = "vdc:inquiry-draft";
const STEPS = ["Contact", "Project", "Style & Budget", "Details", "Review"];
const PROJECT_TYPES = ["Full interior design", "Renovation / remodel", "New build", "Furnishing & styling", "Single room", "Consultation"];
const PROPERTY_TYPES = ["House", "Apartment / condo", "Townhouse", "Office / workplace", "Hospitality", "Retail", "Other"];
const STYLES = ["Warm Minimal", "Organic Modern", "Dark Luxe", "Contemporary", "Classic", "Not sure yet"];
const BUDGETS = ["Under $50k", "$50k – $150k", "$150k – $400k", "$400k – $1M", "$1M+", "Prefer to discuss"];
const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "6–12 months", "12+ months", "Flexible"];
const MAX_FILES = 8;
const MAX_MB = 10;

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  location: "",
  projectType: "",
  propertyType: "",
  services: [],
  style: [],
  budget: "",
  timeline: "",
  description: "",
  includeSaved: false,
  consent: false,
};

function validate(step, v) {
  const e = {};
  if (step === 0) {
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
    if (v.phone && !/^[+()\-\s\d.]{7,20}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (v.location.trim().length < 2) e.location = "Where is the project located?";
  }
  if (step === 1) {
    if (!v.projectType) e.projectType = "Choose the type of project.";
    if (!v.propertyType) e.propertyType = "Choose the property type.";
  }
  if (step === 2) {
    if (!v.style.length) e.style = "Pick at least one style (or “Not sure yet”).";
    if (!v.budget) e.budget = "Select an estimated budget.";
    if (!v.timeline) e.timeline = "Select a timeline.";
  }
  if (step === 3) {
    if (v.description.trim().length < 30) e.description = "Tell us a little more — at least 30 characters.";
  }
  if (step === 4) {
    if (!v.consent) e.consent = "Please confirm so we can contact you about your project.";
  }
  return e;
}

function Field({ id, label, error, hint, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="label flex justify-between text-warmgrey">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-warmgrey/60">Optional</span>}
      </label>
      {children}
      <p id={`${id}-msg`} className={`mt-2 min-h-[18px] text-[12px] ${error ? "text-[#a3442e]" : "text-warmgrey/70"}`} role={error ? "alert" : undefined}>
        {error || hint}
      </p>
    </div>
  );
}

function Choice({ name, options, value, onChange, multi = false, error, cols = "sm:grid-cols-3" }) {
  const selected = (o) => (multi ? value.includes(o) : value === o);
  const toggle = (o) => {
    if (!multi) return onChange(o);
    onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  };
  return (
    <div role={multi ? "group" : "radiogroup"} aria-labelledby={`${name}-label`} aria-describedby={`${name}-msg`} className={`mt-3 grid grid-cols-2 gap-2 ${cols}`}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          role={multi ? "checkbox" : "radio"}
          aria-checked={selected(o)}
          onClick={() => toggle(o)}
          className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-[14px] transition-all duration-300 ${
            selected(o)
              ? "border-espresso bg-espresso text-ivory"
              : `${error ? "border-[#a3442e]/50" : "border-espresso/15"} bg-ivory text-charcoal hover:border-espresso/50`
          }`}
        >
          {o}
          <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${selected(o) ? "border-bronze-light bg-bronze-light" : "border-espresso/25"}`}>
            {selected(o) && <Check size={10} strokeWidth={3} className="text-espresso" />}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function InquiryForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | done | error
  const [result, setResult] = useState(null);
  const formRef = useRef(null);
  const fileInput = useRef(null);
  const { ids: savedIds } = useFavourites();

  // restore draft + URL prefills (?service=slug, ?saved=1)
  useEffect(() => {
    let draft = {};
    try {
      draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}");
    } catch {}
    const p = new URLSearchParams(window.location.search);
    const svc = SERVICES.find((s) => s.slug === p.get("service"));
    setV((cur) => ({
      ...cur,
      ...draft,
      consent: false,
      services: svc ? Array.from(new Set([...(draft.services || []), svc.title])) : draft.services || [],
      includeSaved: p.get("saved") === "1" ? true : !!draft.includeSaved,
    }));
  }, []);

  // autosave draft (files are never persisted)
  useEffect(() => {
    if (status === "done") return;
    const t = setTimeout(() => {
      const { consent, ...rest } = v;
      localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    }, 400);
    return () => clearTimeout(t);
  }, [v, status]);

  // previews
  const [previews, setPreviews] = useState([]);
  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const set = (k) => (val) => {
    setV((cur) => ({ ...cur, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const input = (k) => ({
    id: k,
    name: k,
    value: v[k],
    onChange: (e) => set(k)(e.target.value),
    "aria-invalid": !!errors[k],
    "aria-describedby": `${k}-msg`,
  });

  const addFiles = (list) => {
    setFileError("");
    const incoming = Array.from(list || []);
    const ok = [];
    for (const f of incoming) {
      if (!f.type.startsWith("image/")) {
        setFileError(`“${f.name}” isn't an image.`);
        continue;
      }
      if (f.size > MAX_MB * 1024 * 1024) {
        setFileError(`“${f.name}” is larger than ${MAX_MB} MB.`);
        continue;
      }
      ok.push(f);
    }
    setFiles((cur) => {
      const merged = [...cur, ...ok].slice(0, MAX_FILES);
      if (cur.length + ok.length > MAX_FILES) setFileError(`You can attach up to ${MAX_FILES} images.`);
      return merged;
    });
  };

  const scrollTop = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    const e = validate(step, v);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      requestAnimationFrame(() => {
        const el = document.getElementById(first) || document.querySelector(`[aria-labelledby="${first}-label"] button`);
        el?.focus();
      });
      return;
    }
    setDir(1);
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    scrollTop();
  };
  const back = () => {
    setDir(-1);
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
    scrollTop();
  };
  const jump = (n) => {
    if (n >= step) return;
    setDir(-1);
    setStep(n);
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) return next();
    // validate every step before submitting
    for (let s = 0; s < STEPS.length; s++) {
      const e = validate(s, v);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(s);
        return;
      }
    }
    setStatus("submitting");
    try {
      const payload = { ...v, savedImages: v.includeSaved ? savedIds : [] };
      const r = await submitInquiry(payload, files);
      setResult(r);
      setStatus("done");
      localStorage.removeItem(DRAFT_KEY);
      scrollTop();
    } catch (err) {
      setStatus("error");
    }
  };

  const reset = () => {
    setV(EMPTY);
    setFiles([]);
    setStep(0);
    setStatus("idle");
    setResult(null);
  };

  const summary = [
    ["Name", v.name],
    ["Email", v.email],
    ["Phone", v.phone || "—"],
    ["Location", v.location],
    ["Project type", v.projectType],
    ["Property", v.propertyType],
    ["Services", v.services.join(", ") || "—"],
    ["Style", v.style.join(", ")],
    ["Budget", v.budget],
    ["Timeline", v.timeline],
    ["References", `${files.length} uploaded${v.includeSaved && savedIds.length ? ` · ${savedIds.length} saved images` : ""}`],
  ];

  const mailto = `mailto:studio@vitaldecordc.com?subject=${encodeURIComponent(`Project inquiry — ${v.name}`)}&body=${encodeURIComponent(
    summary.map(([k, x]) => `${k}: ${x}`).join("\n") + `\n\nDescription:\n${v.description}`
  )}`;

  if (status === "done") {
    return (
      <motion.div ref={formRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="scroll-mt-32 rounded-3xl bg-espresso p-8 text-ivory md:p-14">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze">
          <Check size={24} />
        </span>
        <h3 className="h-display mt-8 text-[clamp(36px,4vw,60px)]">
          Thank you, {v.name.split(" ")[0]}. <em className="italic text-champagne">Your brief is ready.</em>
        </h3>
        <p className="mt-4 font-mono text-[12px] text-ivory/50">Reference {result?.reference}</p>
        {result?.delivered ? (
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/75">
            Our studio has received your inquiry. A senior designer will be in touch within two working days.
          </p>
        ) : (
          <div className="mt-6 max-w-xl rounded-xl border border-ivory/15 bg-ivory/5 p-5 text-[14px] leading-relaxed text-ivory/75">
            <strong className="text-ivory">Prototype notice:</strong> this website isn't connected to a server yet, so your inquiry has
            <em> not</em> been sent anywhere. Your answers were validated and packaged for submission — use the button below to send them
            by email in the meantime.
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          {!result?.delivered && (
            <a href={mailto} className="btn btn-light">
              Send brief by email <ArrowRight size={15} />
            </a>
          )}
          <Link href="/projects" className="btn btn-ghost-light">
            Explore projects
          </Link>
          <button onClick={reset} className="btn btn-ghost-light">
            Start another inquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="scroll-mt-32 rounded-3xl border border-espresso/10 bg-ivory p-6 shadow-[0_40px_120px_-60px_rgba(26,20,16,.45)] md:p-12">
      {/* progress */}
      <div className="flex items-center justify-between">
        <p className="label text-warmgrey">
          Step {step + 1} of {STEPS.length}
        </p>
        <p className="label text-bronze">{STEPS[step]}</p>
      </div>
      <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-espresso/10" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1} aria-label="Form progress">
        <motion.div className="h-full bg-bronze" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <ol className="mt-5 hidden grid-cols-5 gap-2 md:grid">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => jump(i)}
              disabled={i >= step}
              className={`flex w-full items-center gap-2 text-left text-[12px] ${i === step ? "text-espresso" : i < step ? "text-warmgrey hover:text-espresso" : "text-warmgrey/50"}`}
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${i < step ? "border-bronze bg-bronze text-ivory" : i === step ? "border-espresso" : "border-espresso/20"}`}>
                {i < step ? <Check size={10} strokeWidth={3} /> : i + 1}
              </span>
              {s}
            </button>
          </li>
        ))}
      </ol>

      <div className="relative mt-10 min-h-[380px]">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.fieldset
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <legend className="sr-only">{STEPS[step]}</legend>

            {step === 0 && (
              <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                <h3 className="font-serif text-[34px] font-light leading-tight text-espresso md:col-span-2">Let's start with you.</h3>
                <Field id="name" label="Full name" error={errors.name}>
                  <input {...input("name")} autoComplete="name" className="field" placeholder="Jane Doe" />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input {...input("email")} type="email" autoComplete="email" className="field" placeholder="you@example.com" />
                </Field>
                <Field id="phone" label="Phone number" error={errors.phone} optional>
                  <input {...input("phone")} type="tel" autoComplete="tel" className="field" placeholder="+1 (202) 555-0123" />
                </Field>
                <Field id="location" label="Project location" error={errors.location} hint="City / neighbourhood is enough">
                  <input {...input("location")} autoComplete="address-level2" className="field" placeholder="Georgetown, Washington DC" />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <h3 className="font-serif text-[34px] font-light leading-tight text-espresso">Tell us about the project.</h3>
                <div>
                  <p id="projectType-label" className="label text-warmgrey">Project type</p>
                  <Choice name="projectType" options={PROJECT_TYPES} value={v.projectType} onChange={set("projectType")} error={errors.projectType} />
                  <p id="projectType-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.projectType ? "alert" : undefined}>{errors.projectType}</p>
                </div>
                <div>
                  <p id="propertyType-label" className="label text-warmgrey">Property type</p>
                  <Choice name="propertyType" options={PROPERTY_TYPES} value={v.propertyType} onChange={set("propertyType")} error={errors.propertyType} cols="sm:grid-cols-4" />
                  <p id="propertyType-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.propertyType ? "alert" : undefined}>{errors.propertyType}</p>
                </div>
                <div>
                  <p id="services-label" className="label text-warmgrey">Services of interest <span className="normal-case tracking-normal text-warmgrey/60">· optional</span></p>
                  <Choice name="services" multi options={SERVICES.map((s) => s.title)} value={v.services} onChange={set("services")} cols="sm:grid-cols-2" />
                  <p id="services-msg" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <h3 className="font-serif text-[34px] font-light leading-tight text-espresso">Style, budget & timing.</h3>
                <div>
                  <p id="style-label" className="label text-warmgrey">Preferred design style · choose any</p>
                  <Choice name="style" multi options={STYLES} value={v.style} onChange={set("style")} error={errors.style} />
                  <p id="style-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.style ? "alert" : undefined}>{errors.style}</p>
                </div>
                <div>
                  <p id="budget-label" className="label text-warmgrey">Estimated budget</p>
                  <Choice name="budget" options={BUDGETS} value={v.budget} onChange={set("budget")} error={errors.budget} />
                  <p id="budget-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.budget ? "alert" : undefined}>{errors.budget}</p>
                </div>
                <div>
                  <p id="timeline-label" className="label text-warmgrey">Project timeline</p>
                  <Choice name="timeline" options={TIMELINES} value={v.timeline} onChange={set("timeline")} error={errors.timeline} />
                  <p id="timeline-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.timeline ? "alert" : undefined}>{errors.timeline}</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="font-serif text-[34px] font-light leading-tight text-espresso">Describe your vision.</h3>
                <Field id="description" label="Project description" error={errors.description} hint={`${v.description.trim().length} characters · rooms, how you live, what isn't working today`}>
                  <textarea {...input("description")} rows={6} className="field resize-y" placeholder="We're renovating the ground floor of a 1920s rowhouse and want a warm, calm kitchen and living space…" />
                </Field>

                <div>
                  <p className="label text-warmgrey">Reference images <span className="normal-case tracking-normal text-warmgrey/60">· optional, up to {MAX_FILES} images, {MAX_MB} MB each</span></p>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragging(false);
                      addFiles(e.dataTransfer.files);
                    }}
                    className={`mt-3 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-10 text-center transition-colors ${
                      dragging ? "border-bronze bg-bronze/5" : "border-espresso/20"
                    }`}
                  >
                    <ImagePlus size={26} className="text-bronze" />
                    <p className="mt-3 text-[14px] text-charcoal">Drag images here, or</p>
                    <button type="button" onClick={() => fileInput.current?.click()} className="btn btn-ghost-dark mt-3 !py-2.5">
                      Browse files
                    </button>
                    <input
                      ref={fileInput}
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      aria-label="Upload reference images"
                      onChange={(e) => {
                        addFiles(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </div>
                  <p className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={fileError ? "alert" : undefined}>{fileError}</p>
                  {files.length > 0 && (
                    <ul className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {files.map((f, i) => (
                        <li key={f.name + i} className="group relative aspect-square overflow-hidden rounded-lg bg-sand/40">
                          {previews[i] && <img src={previews[i]} alt={f.name} className="h-full w-full object-cover" />}
                          <button
                            type="button"
                            onClick={() => setFiles((cur) => cur.filter((_, n) => n !== i))}
                            aria-label={`Remove ${f.name}`}
                            className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-espresso/80 text-ivory"
                          >
                            <X size={13} />
                          </button>
                          <span className="absolute inset-x-0 bottom-0 truncate bg-espresso/60 px-2 py-1 text-[10px] text-ivory">{f.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-espresso/10 p-4">
                  <input type="checkbox" checked={v.includeSaved} onChange={(e) => set("includeSaved")(e.target.checked)} className="mt-1 h-4 w-4 accent-[#A6774B]" />
                  <span className="text-[14px]">
                    <span className="flex items-center gap-2 font-medium text-espresso">
                      <Heart size={14} className="text-bronze" /> Include my saved inspiration ({savedIds.length})
                    </span>
                    <span className="text-warmgrey">
                      {savedIds.length ? "Images from your board will be attached to the brief." : (
                        <>
                          Your board is empty — <Link href="/inspiration" className="underline">browse inspiration</Link>.
                        </>
                      )}
                    </span>
                  </span>
                </label>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="font-serif text-[34px] font-light leading-tight text-espresso">Review your brief.</h3>
                <dl className="mt-6 grid gap-x-10 border-t border-espresso/10 sm:grid-cols-2">
                  {summary.map(([k, x]) => (
                    <div key={k} className="flex justify-between gap-6 border-b border-espresso/10 py-3 text-[14px]">
                      <dt className="text-warmgrey">{k}</dt>
                      <dd className="text-right text-espresso">{x}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 rounded-xl bg-champagne/50 p-5 text-[14px] leading-relaxed text-charcoal">{v.description}</div>
                {v.includeSaved && savedIds.length > 0 && (
                  <ul className="mt-4 flex gap-2 overflow-x-auto">
                    {savedIds.slice(0, 10).map((id) => (
                      <li key={id} className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md">
                        <Image src={id} alt="" fill sizes="80px" className="object-cover" />
                      </li>
                    ))}
                  </ul>
                )}
                <label className="mt-8 flex cursor-pointer items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    checked={v.consent}
                    onChange={(e) => set("consent")(e.target.checked)}
                    aria-invalid={!!errors.consent}
                    aria-describedby="consent-msg"
                    className="mt-1 h-4 w-4 accent-[#A6774B]"
                  />
                  <span className="text-[14px] text-charcoal">I agree to be contacted by Vital Decor DC about this project.</span>
                </label>
                <p id="consent-msg" className="mt-2 min-h-[18px] text-[12px] text-[#a3442e]" role={errors.consent ? "alert" : undefined}>{errors.consent}</p>
                {status === "error" && (
                  <p className="mt-2 rounded-lg bg-[#a3442e]/10 p-3 text-[13px] text-[#a3442e]" role="alert">
                    Something went wrong sending your inquiry. Please try again.
                  </p>
                )}
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-espresso/10 pt-6">
        <button type="button" onClick={back} disabled={step === 0} className="btn btn-ghost-dark disabled:pointer-events-none disabled:opacity-30">
          <ArrowLeft size={15} /> Previous
        </button>
        <p className="hidden text-[12px] text-warmgrey sm:block">Draft saved in this browser</p>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn btn-dark">
            Next <ArrowRight size={15} />
          </button>
        ) : (
          <button type="submit" disabled={status === "submitting"} className="btn btn-dark disabled:opacity-70">
            {status === "submitting" ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Submitting…
              </>
            ) : (
              <>
                Submit inquiry <ArrowRight size={15} />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
