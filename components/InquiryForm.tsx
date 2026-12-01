"use client";
import { useEffect, useRef, useState } from "react";
import { inquirySchema, type FieldErrors, fieldErrors } from "@/lib/inquiry";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; reference: string } | { kind: "failed"; message: string; mailto: string };

export function InquiryForm({ programs, email, application, wanted }: {
  programs: { slug: string; title: string }[]; email: string; application: boolean; wanted: string;
}) {
  const [program, setProgram] = useState(wanted);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => setProgram(wanted), [wanted]);
  useEffect(() => { if (state.kind === "sent" || state.kind === "failed") result.current?.focus(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setState({ kind: "sending" });
    const title = programs.find((p) => p.slug === data.program)?.title ?? "Not decided";
    const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nProgram: ${title}\n\n${data.message}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(application ? "Application enquiry" : "Course enquiry")}&body=${encodeURIComponent(body)}`;
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setState({ kind: "sent", reference: json.reference }); form.reset(); setProgram(""); return; }
      if (json.errors) setErrors(json.errors);
      setState({ kind: "failed", message: json.message ?? "Your enquiry was not sent.", mailto });
    } catch {
      setState({ kind: "failed", message: "Your enquiry was not sent because the connection failed.", mailto });
    }
  }

  const field = (name: keyof FieldErrors) => ({
    name, id: `f-${name}`, className: "field", "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `e-${name}` : undefined,
  });
  const error = (name: keyof FieldErrors) => errors[name] && <p id={`e-${name}`} className="mt-1 font-medium text-accent">{errors[name]}</p>;

  return (
    <div>
      <h2 id="enquiry">{application ? "Start your application enquiry" : "Send an enquiry"}</h2>
      <p className="mt-3 max-w-xl">{application
        ? "This is not an online application. Admissions will receive your details and tell you how to apply."
        : "All fields are required unless marked optional."}</p>
      <form noValidate method="post" action="/api/inquiry" onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <input type="hidden" name="type" value={application ? "application" : "enquiry"} />
        <div><label className="label" htmlFor="f-name">Name</label><input {...field("name")} autoComplete="name" required maxLength={100} />{error("name")}</div>
        <div><label className="label" htmlFor="f-email">Email</label><input {...field("email")} type="email" autoComplete="email" required maxLength={200} />{error("email")}</div>
        <div><label className="label" htmlFor="f-phone">Phone <span className="font-normal">(optional)</span></label><input {...field("phone")} type="tel" autoComplete="tel" maxLength={30} />{error("phone")}</div>
        <div><label className="label" htmlFor="f-program">Program of interest</label>
          <select {...field("program")} value={program} onChange={(e) => setProgram(e.target.value)}>
            <option value="">I have not decided</option>
            {programs.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
          </select>{error("program")}</div>
        <div className="sm:col-span-2"><label className="label" htmlFor="f-message">Message</label>
          <textarea {...field("message")} rows={5} required maxLength={3000} />{error("message")}</div>
        <div className="hidden" aria-hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="sm:col-span-2">
          <label className="flex gap-3"><input {...field("consent")} type="checkbox" value="yes" className="mt-1.5 h-5 w-5 shrink-0 accent-brand" />
            <span>Nova 782 Campus may use these details to reply to my enquiry. <a href="/privacy" className="link">Privacy information</a></span></label>
          {error("consent")}
        </div>
        <div className="sm:col-span-2"><button type="submit" className="btn btn-solid" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : "Send enquiry"}</button></div>
      </form>
      <div ref={result} tabIndex={-1} aria-live="polite" className="mt-5">
        {state.kind === "sent" && <div className="border-l-4 border-brand bg-mist p-4"><p><strong>Enquiry sent.</strong> Your reference is {state.reference}.</p></div>}
        {state.kind === "failed" && (
          <div className="border-l-4 border-accent bg-[#fdeced] p-4">
            <p><strong>{state.message}</strong></p>
            <p className="mt-1"><a className="link" href={state.mailto}>Send it from your email app</a> or telephone the campus.</p>
          </div>
        )}
      </div>
    </div>
  );
}
