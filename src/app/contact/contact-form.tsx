"use client";
import { useActionState } from "react";
import { submitContact, type ContactActionState } from "@/app/actions/contact";
const initialState: ContactActionState = { status: "idle", message: "" };
export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialState);
  return <form action={action} className="contact-form">
    <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Subject<input name="subject" required minLength={3} maxLength={140} /></label>
    <label>Project details<textarea name="message" required minLength={20} maxLength={5000} rows={6} /></label>
    <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button type="submit" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}</button>
    <p aria-live="polite" className={state.status === "error" ? "form-message error" : "form-message"}>{state.message}</p>
  </form>;
}
